// Plays one visit of an activity: walks its state model (content/model/states/), lets the station script
// stage each event, and asks the questions the controller chooses. No DOM here: the stage comes in from
// outside (src/stage/stage.js in the browser, a fake in the tests).
//
// Who speaks follows from the role (src/core/cast.js, docs/concept.md "Who says what"): Piko asks the maths
// questions, takes up every answer without a verdict, invites the child to count or look together, counts along
// and says the result; the guest claims and asks the child for help. What does not go to the child, Piko does
// aloud, and a claim of the guest is tried out without asking anybody. The player's character asks questions
// from the story and says the child's answer; it says nothing else on its own.
//
//   model       the data model (content/model/index.js)
//   sm          the activity's state model
//   plan        from controller.plan(): setup, questions to the child, age group
//   script      the station script: { words, phrasings, begin, end, events: { eventId: scene } }; words: per
//               language { things, singular, figure } (the defaults for the placeholders, see fill);
//               phrasings: optional, per language { questionType: { group: [sentences] } }, the station's own
//               wording of its questions (content/model/index.js, checkOwnPhrasings)
//   stage       the stage as scripts see it (src/stage/script-stage.js; a fake in the tests)
//   cast        { player, guest }: the characters chosen for the player and the guest (null without guest)
//   state       the child's stored state; returned updated with the answers
//   day         'YYYY-MM-DD'
//   random      chance (seeded in tests)
//
// A scene of the script:
//   show(ctx)            the situation appears (ducks land, ...). Returns the facts the questions use; all
//                        chance is drawn here, so questions(ctx) give the same spec each time they are called.
//   prepare(ctx, type)   optional: after the question is chosen (type, or null for the group), before it is asked
//   questions            { questionType: (ctx) => spec | null }   null: the type does not fit this situation
//   reveal(ctx, result)  afterwards somebody shows how it is; never judges. result: { mine, correct, value, type }
//                        (null when nothing was asked)
//   next(ctx, options)   optional: which successor state comes (e.g. the follow-up only when bread is short)
//
// The script may also have prefer(ctx, options, world): the ways on it prefers before an event is chosen (each option
// { event, state }); none preferred means all stay (the ducks: one lands for a child who practises one more).
//
// A question spec:
//   vars     values for the placeholders: { n, m, k, place, hideout, things, figure, food, foods }
//   answer   what the child does: { kind: 'number' | 'picture' | 'yesno' | 'side' | 'pick' | 'countAlong' | 'tapEach' | 'putOut' | 'split', ... }
//   correct  the right value, or check(value) => bool
//   claim    check questions: the claimed value, shown by the claimant
//   say      (value) => text: how somebody in the group says the answer
//   who      the role who did what the question is about (claims, puts out bread); default: chosen by the cast.
//            That role does not ask the question: nobody names themselves.
//   pointAt  (value) => id: what the one who says the answer points at (what the child chose; for a group
//            question, a duck in the bay with more), so that "this one", "here" and "there" are clear
//   claimAt  id: what the claimant points at while making the claim ("This one is wrong.")
//   askAt    id: what the one who asks points at while asking ("This one has 3. The next one has one more.");
//            never an option of the answer, so the pointer gives nothing away. A check question points at
//            claimAt by itself ("Mia says this one is wrong. Is that right?").
//   before   () => promise: what happens between the question and the answer (ducks dive, fly away)
//   childOnly  only the child is asked, never the group: "you" in the question is the child (the picnic's
//            "How many are on your plate?")
import { situation, successors } from '../core/state-tree.js';
import { chooseQuestion, phrase, recordAnswer, recordTaskVisit } from '../core/controller.js';
import { rangeOf, levelQuestion, always, startLevel } from '../core/main-task.js';
import { claimFits, groupQuestion, heardClaim, said, whoBrings, TEACHER, PARTNER } from '../core/cast.js';
import { phrasingsFor } from '../../content/model/index.js';
import { CHARACTERS } from '../../content/characters.js';
import { PACKS, table } from '../../content/lang/index.js';
import { language, SOURCE } from '../core/languages.js';
import { greetingsNow, speak } from '../core/greeting-pattern.js';
import { plain, marks } from '../stage/pointer.js';

// Without an answer for this long the scene goes on, and nothing is recorded.
export const WAIT_MS = 30000;
// An answer slower than this counts as slow (it still counts, but not toward secure).
export const SLOW_MS = 12000;
// Counting by hand after the child's answer: without a tap for this long, Piko counts alone.
export const HAND_WAIT_MS = 20000;

// The number word in the language that holds ("three", "drei"); above twenty the digits.
export const word = (n, code = language()) => PACKS[code]?.numbers?.[n] ?? String(n);
export const Word = (n, code = language()) => capital(word(n, code));
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);

const TALK = table('talk');
// The shared lines in the language that holds (content/lang/<language>/talk.js).
export const talkNow = () => TALK[language()] ?? TALK[SOURCE];

// A character's name as a sentence uses it, in the language that holds. A language with cases brings them in
// its names ("der Bär", "den Bären", "dem Bären"); without them the name stands in every case, as in English
// ("the bear"). String(name) is who does something.
export function characterName(c, code = language()) {
  const own = PACKS[code]?.names?.[c];
  const plain = own?.nom ?? own?.name ?? CHARACTERS[c]?.name ?? c;
  const n = { ...own, nom: plain, acc: own?.acc ?? plain, dat: own?.dat ?? plain };
  return { ...n, toString: () => n.nom };
}

// A character's own greeting or goodbye in the language that holds (talk.greetings): kind 'hello' or 'bye'.
// Unknown characters use Piko's words.
// With the greetings that hold now (src/core/greeting-pattern.js) the character may say words it borrowed from
// somebody else, in its own pattern; every call is one greeting said, and the pattern counts on.
export function greeting(c, kind = 'hello', code = language()) {
  const g = greetingsNow();
  return greetingWords(g ? speak(g, c, kind) : c, kind, code);
}
// The words a character's greeting or goodbye has, without counting anything.
export function greetingWords(c, kind = 'hello', code = language()) {
  const all = (TALK[code] ?? TALK[SOURCE]).greetings ?? {};
  return (all[c] ?? all.piko)?.[kind] ?? '';
}
// A line with {hello} or {bye} gets the words of whoever says it.
export function withGreeting(text, c) {
  let t = String(text);
  for (const kind of ['hello', 'bye']) if (t.includes(`{${kind}}`)) t = t.replaceAll(`{${kind}}`, greeting(c, kind));
  return t;
}

// Fills the placeholders of a sentence. {figure.dat} takes the case of a value that has cases (a name, the
// station's figure); {figure} is who does something. Numbers are written as digits. After the number 1 a
// plural becomes singular; singular: { plural: what "1 <plural>" becomes } of the station's things, like
// { ducks: '1 duck' } or { Enten: 'eine Ente' }.
export function fill(sentence, vars = {}, singular = {}, code = language()) {
  let out = sentence.replace(/\{(\w+)(?:\.(\w+))?\}/g, (all, k, c) => {
    const v = vars[k];
    if (v === undefined) return all;
    return String(typeof v === 'object' && v !== null ? v[c ?? 'nom'] ?? v.nom : v);
  });
  if (/\{[\w.]+\}/.test(out)) throw new Error(`Missing placeholder in: ${out}`);
  for (const [plural, one] of Object.entries(singular)) out = out.replaceAll(`1 ${plural}`, one);
  // After the number 1 the verb becomes singular: the language's own rules (content/lang/<code>/grammar.js).
  for (const [pattern, to] of PACKS[code]?.grammar?.one ?? []) out = out.replace(pattern, to);
  // A name filled in after a full stop starts the sentence: "… dazu. Der Fuchs sagt: 5."
  return capital(out).replace(/([.!?] )(\p{Ll})/gu, (_, end, c) => end + c.toUpperCase());
}

// The scene context the scripts work with.
export function makeContext({ model, plan, stage, cast, random, script, brought = [], claims = [] }) {
  const roles = ['player', 'piko', ...(cast.guest ? ['guest'] : [])];
  const character = { player: cast.player, piko: 'piko', guest: cast.guest };
  // Roles that joined without maths lines (ctx.join(role, c, { maths: false })).
  const quiet = new Set();
  const ctx = {
    model, plan, stage, random, script, roles,
    character: (role) => character[role] ?? role,
    name: (role) => characterName(character[role] ?? role),
    // The station's words in the language that holds (script.words).
    words: () => script.words[language()] ?? script.words[SOURCE],
    // The station's own wording of a question type in the language that holds, or null (script.phrasings).
    // script.eventPhrasings: { eventId: { language: { type: ... } } }, for an event that asks the same type as
    // another event of the script in other words (the slide: who is first, which place are you in now).
    own: (type) => script.eventPhrasings?.[ctx.event]?.[language()]?.[type] ?? script.phrasings?.[language()]?.[type] ?? null,
    talk: {},
    // Who brought what lately (the memory entry "brought"); ctx.brings() adds to it.
    brought,
    // Whether the guest's claims the child heard lately were right (the memory entry "claims").
    claims,
    // Whether the guest's claim in this scene is right: drawn once per scene, about half and half over the days
    // (src/core/cast.js, claimFits). A script draws it in show() and then makes the claim fit it: the true
    // number, or a typical child's mistake.
    guestRight() {
      if (ctx.claimFits === undefined) ctx.claimFits = claimFits(ctx.claims, random);
      return ctx.claimFits;
    },
    asked: [],
    // Every answer of the child in this visit: { question, event, text, day, value, expected, none, correct, slow }.
    answers: [],
    facts: {},
    pick: (list) => list[Math.floor(random() * list.length)],
    // Somebody says a sentence. role: 'player' | 'piko' | 'guest'.
    // keep: the sentence stays with this speaker whatever was said before (a script pins what only they can say).
    // at: what the line's pointing marks mean ({@name}, src/stage/pointer.js): { name: thing id }. Or one thing
    // id (a character, a place), or a list of them (one ring around all): the speaker points at it for the whole
    // line, from its mark {@it} or else from the first word.
    async say(role, text, { keep = false, at = null } = {}) {
      if (at != null && (typeof at !== 'object' || Array.isArray(at) || 'x' in at)) {
        at = { it: at };
        if (!marks(text).length) text = `{@it}${text}`;
      }
      // Piko may talk as much as the child needs, a monologue included (decided 9 December 2026). The guest does
      // not lecture: a third sentence in a row goes to Piko, unless it speaks of the guest themselves ("I will
      // get the spoons."), belongs to what they are doing (counting) or is part of a question.
      const counting = /^[\p{L}-]+[.!]$/u.test(plain(text));
      if (role === PARTNER && ctx.turn?.who === role && ctx.turn.n >= 2 && roles.includes(TEACHER) && !keep && !counting && !ctx.keepSpeaker && !OWN.test(plain(text))) role = TEACHER;
      if (!counting) ctx.turn = ctx.turn?.who === role ? { who: role, n: ctx.turn.n + 1 } : { who: role, n: 1 };
      ctx.talk = said(ctx.talk, role);
      await stage.say(character[role], withGreeting(text, character[role]), at ? { at } : undefined);
    },
    // Story talk anybody may say (arriving, noticing, enjoying): of the given roles (default all present),
    // somebody other than the one who spoke last, by chance, so that it sounds like friends on an outing. Never
    // the player's character: it only asks, or says the child's answer (docs/concept.md).
    // at: what the line's pointing marks mean, as for say.
    async anyone(text, among = roles, { at = null } = {}) {
      const may = among.filter((r) => roles.includes(r) && r !== 'player');
      const others = may.filter((r) => r !== ctx.turn?.who);
      const who = ctx.pick(others.length ? others : may.length ? may : [TEACHER]);
      await ctx.say(who, text, { at });
      return who;
    },
    // Who brings an item today. Bringing rotates through everybody present, the player's character too
    // (src/core/cast.js, whoBrings): never the one who brought last, and over time everybody the same amount.
    brings(item) {
      const r = whoBrings(roles, item, ctx.brought, { random });
      ctx.brought = r.brought;
      return r.who;
    },
    // A friend who does something in the story (fetches, puts out, carries), by chance. Never the player's
    // character: it only asks, or says the child's answer (docs/concept.md). Who shows how it is after an
    // answer is ctx.shower(), by role.
    friend(except = null) {
      // Not the one who spoke last, if somebody else could: whoever acts next usually says so too.
      const may = ctx.rested(roles.filter((r) => r !== except && r !== 'player' && !quiet.has(r)), 1);
      return may.length ? ctx.pick(may) : TEACHER;
    },
    // The other friend, to split what two can say between them: not `who`, not the player's character and
    // not somebody passing by or visiting. `who` again if there is nobody else.
    other(who) {
      return roles.find((r) => r !== who && r !== 'player' && !r.startsWith('visitor')) ?? who;
    },
    // Of those who could speak or act next, not the one who has just said `after` sentences in a row, if
    // somebody else could: story talk goes back and forth like among friends. Nothing forces it: whoever the
    // role calls for (ctx.shower(), the one who asks) speaks however much they have said.
    rested(candidates, after = 2) {
      const others = candidates.filter((r) => !(ctx.turn?.who === r && ctx.turn.n >= after));
      return others.length ? others : candidates;
    },
    // Who shows how it is after an answer, counts along and says the result: Piko, by role (docs/concept.md).
    // except: who must not (whoever claimed something does not check it themselves); then another friend.
    shower(except = ctx.claimant ?? null) {
      if (ctx.checker && ctx.checker !== except) return ctx.checker;
      if (roles.includes(TEACHER) && except !== TEACHER) return TEACHER;
      return roles.some((r) => r !== 'player' && r !== except && !quiet.has(r)) ? ctx.friend(except) : ctx.friend();
    },
    // When the world shows that something does not fit (a toy in the wrong box, a slat too short), Piko invites
    // the child to look again together, and whatever is counted next the child counts by hand while Piko counts
    // along. Never a verdict and never "Let's check." (docs/concept.md). Said once per scene.
    async lookTogether() {
      if (ctx.checking) return;
      const piko = roles.includes(TEACHER) ? TEACHER : ctx.friend();
      ctx.checker = ctx.claimant === piko ? ctx.friend(piko) : piko;
      ctx.checkSaidBy = piko;
      await ctx.say(piko, ctx.pick(talkNow().lookTogether));
      ctx.invited = true;
      ctx.checking = true;
      ctx.byHand = true;
    },
    // Somebody passing by joins the scene for a while (role: a seat of the backdrop, such as 'visitor';
    // c: the drawing). While there, they talk, show and count like the other friends, and are counted.
    // maths: false for a further character the task needs (somebody passing by at the crossroads): they are
    // counted and talk in the story, but never claim, count, show how it is or answer a group question
    // (docs/concept.md, "exactly one guest").
    join(role, c, { maths = true } = {}) {
      if (roles.includes(role)) throw new Error(`${role} is already in the scene`);
      character[role] = c;
      roles.push(role);
      if (!maths) quiet.add(role);
    },
    // Who may answer, show and count: everybody present but those who joined without maths.
    mathsRoles: () => roles.filter((r) => !quiet.has(r)),
    leave(role) {
      const i = roles.indexOf(role);
      if (i >= 0) roles.splice(i, 1);
      quiet.delete(role);
      if (ctx.checker === role) ctx.checker = null;
    },
    // Counts things aloud, pointing at each.
    // Counting is one turn of talk, however long it is.
    // After the child's answer (ctx.byHand), the child counts: every tap anywhere lights up the next thing while
    // Piko counts along (decided 8 and 9 December 2026, a rule for every counting task, docs/concept.md
    // "Counting by hand"). If the child taps nothing for a while, Piko counts alone. The script says the total
    // straight after ("Five ducks.").
    async count(role, ids, { from = 1 } = {}) {
      if (ctx.byHand) role = byHandVoice(ctx) ?? role;
      ctx.talk = said(ctx.talk, role);
      if (ctx.byHand && ids.length) {
        if (!ctx.countAlongSaid) {
          ctx.countAlongSaid = true;
          // "Shall we count together?" unless Piko has just said to look together.
          const t = talkNow();
          await stage.say(character[role], ctx.invited ? t.countAlong : `${t.countTogether} ${t.countAlong}`);
        }
        const got = await stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (i) => stage.say(character[role], `{@it}${Word(from + i - 1)}.`, { at: { it: ids[i - 1] } }) });
        if (got !== null) return;
      }
      // Whoever counts points at each thing with the number word: the pointer hops from thing to thing.
      for (const [i, id] of ids.entries()) await stage.say(character[role], `{@it}${Word(from + i)}.`, { at: { it: id } });
    },
  };
  return ctx;
}

// Words with which a speaker speaks of themselves: such a sentence stays with them.
const OWN = /\b(I|I'm|I'll|me|my|mine|myself|ich|mich|mir|mein\w*|\{hello\}|\{bye\})\b/i;

// A yes/no claim of the guest was said: remember whether it was right, for the balance (claimFits).
function heard(ctx, spec, who, right) {
  if (who === PARTNER && spec.answer.kind === 'yesno') ctx.claims = heardClaim(ctx.claims, right);
}

// Answers that are said aloud. Doing something (tapping each, putting out, splitting) speaks for itself.
const SPOKEN = ['number', 'picture', 'yesno', 'side', 'pick'];

// After the child's answer (docs/concept.md, "Every answer counts"): the player's character says it, pointing
// where it points, and Piko takes it up and goes on with it, without a verdict: the same lines whether it fits
// or not, so nothing tells the child which it was. Nobody agrees, and nobody says "Let's check.". Then the scene
// plays the answer out and shows its ending the same way for every answer (ctx.checking): if something is
// counted, the child counts by hand and Piko counts along (ctx.byHand), and somebody says the result.
async function react(ctx, spec, got) {
  if (!SPOKEN.includes(spec.answer.kind) || !spec.say) return;
  const { stage } = ctx;
  // The player's character points at what the child chose while it says the answer (docs/stage.md#the-pointer).
  await ctx.say('player', spec.say(got), { at: spec.pointAt?.(got) ?? null });
  // Piko shows how it is, unless she made the claim (a script may still pin one on her): then the other friend.
  const friends = ctx.mathsRoles().filter((r) => r !== 'player');
  const piko = friends.includes(TEACHER) ? TEACHER : friends[0] ?? TEACHER;
  ctx.checker = ctx.claimant === piko ? friends.find((r) => r !== piko) ?? piko : piko;
  ctx.checkSaidBy = null;
  ctx.checking = true;
  ctx.byHand = true;
  const doubt = Boolean(spec.claim) && got === false;
  await ctx.say(ctx.checker, takeUp(ctx, got, { doubt }));
  ctx.invited = doubt;
}

// How Piko takes up an answer: a number is repeated ("Good, then four."), a doubt about a claim is gone on with
// ("Then let's look together."), anything else is simply taken up ("Okay, let's see."). Never the same line
// twice in a row.
// Who counts along while the child counts by hand: whoever shows how it is (ctx.checker), that is Piko unless
// she made the claim herself; Piko without a checker. null when neither is there.
export function byHandVoice(ctx) {
  return ctx.checker && ctx.roles.includes(ctx.checker) ? ctx.checker : ctx.roles.includes(TEACHER) ? TEACHER : null;
}

// Scripts that ask a question of their own (the beads game) use it too.
export function takeUp(ctx, got, { doubt = false } = {}) {
  const lines = talkNow().takeUp;
  const kind = typeof got === 'number' ? 'number' : doubt ? 'doubt' : 'other';
  const fresh = lines[kind].filter((l) => l !== ctx.lastTakeUp);
  ctx.lastTakeUp = ctx.pick(fresh.length ? fresh : lines[kind]);
  return ctx.lastTakeUp.replace('{n}', word(got));
}

// Asks one question in the current scene. q: the model question id for the child, or null for the group.
async function ask(ctx, scene, { q, types, day, state, level = null }) {
  const { model, plan, stage, random } = ctx;
  const w = ctx.words();
  const vars = { things: w.things, figure: w.figure, ...ctx.facts.vars };
  if (q) {
    ctx.childTurn = true;
    const type = model.question[q].type;
    const spec = scene.questions[type](ctx);
    const p = phrase(model, q, { group: plan.group, present: ctx.roles, talk: ctx.talk, last: ctx.lastSentence?.[type], random, language: language(), own: ctx.own(type), notAsking: spec.who });
    ctx.lastSentence = { ...ctx.lastSentence, [type]: p.sentence };
    const who = spec.who ?? p.claims ?? ctx.friend(p.asks);
    // The guest asks the child for help with the guest's own claim ("I think that's enough. Right, Mia?").
    if (spec.claim && who === PARTNER) p.asks = PARTNER;
    let text = fill(p.sentence, { ...vars, ...spec.vars, who: ctx.name(who) }, w.singular);
    await stage.look?.(ctx.character(p.asks), 'player');
    // Piko and the guest call the child by name, so that it is clear who is asked. With Piko alone (the
    // treehouse) nobody else could be meant, and "you" is enough (docs/concept.md, "Everyone asks").
    const named = (t) => (plan.callName && ctx.roles.length > 2 ? (PACKS[language()]?.grammar?.address ?? ((n, x) => `${n}, ${x}`))(plan.callName, t) : t);
    if (spec.claim) {
      // A claim is said before anybody asks about it: what happens first (ducks land), then the claimant says
      // it in their own words and asks the child for help ("Is that right?"). A claim a script pins on somebody
      // else is asked about by another friend, in the question's own words.
      await spec.before?.();
      ctx.claimant = who;
      await ctx.say(who, spec.claim, { at: spec.claimAt ?? null });
      heard(ctx, spec, who, spec.correct);
      if (who === p.asks) text = ctx.pick(talkNow().askHelp);
      await ctx.say(p.asks, named(text), { at: spec.askAt ?? spec.claimAt ?? null });
    } else {
      await ctx.say(p.asks, named(text), { at: spec.askAt ?? spec.claimAt ?? null });
      await spec.before?.();
    }
    const answer = { ...spec.answer };
    // While the child taps, Piko counts along (or, without her, the one who asked).
    if (answer.countAloud) {
      const along = ctx.roles.includes(TEACHER) ? TEACHER : p.asks;
      ctx.talk = said(ctx.talk, along);
      answer.onCount = (i) => stage.say(ctx.character(along), `${Word(i)}.`);
    }
    const started = stage.now?.() ?? Date.now();
    // question, correct and check go along for a simulated child (src/play/sim-child.js); the stage itself only
    // uses the kind of answer and what can be chosen.
    const got = await stage.answer({ ...answer, asker: ctx.character(p.asks), wait: WAIT_MS, question: q, correct: spec.correct, check: spec.check });
    const ms = (stage.now?.() ?? Date.now()) - started;
    ctx.asked.push(q);
    // What was asked and answered, for the report of a thorough run (src/core/thorough.js). Only plain values
    // (numbers, yes or no) are kept; a tapped thing or a sharing speaks only through whether it fitted.
    const plain = (v) => (typeof v === 'number' || typeof v === 'boolean' ? v : null);
    const entry = { question: q, event: ctx.event, text, day, value: plain(got), expected: plain(spec.correct), none: got == null };
    if (got == null) {
      ctx.answers.push({ ...entry, correct: false, slow: false });
      return { state, result: { mine: true, value: null, correct: false, none: true, question: q, type, spec } };
    }
    const correct = spec.check ? spec.check(got) : got === spec.correct;
    ctx.answers.push({ ...entry, correct, slow: ms > SLOW_MS });
    const next = recordAnswer(model, state, { question: q, correct, day, slow: ms > SLOW_MS, level });
    await react(ctx, spec, got);
    return { state: next, result: { mine: true, value: got, correct, question: q, type, spec } };
  }
  // A question for the group: Piko does it aloud (below). Only the guest claims.
  const friends = ctx.mathsRoles().filter((r) => r !== 'player');
  // A claim needs the guest to say it; the player's character never claims. So without a guest a claim is left out.
  const fitting = types.map((t) => [t, scene.questions[t]?.(ctx)]).filter(([, s]) => s && s.say && !s.childOnly && !['countAlong', 'tapEach', 'putOut', 'split'].includes(s.answer.kind)
    && !(s.claim && !(s.who ?? (friends.includes(PARTNER) ? PARTNER : null))));
  if (!fitting.length) return { state, result: null };
  const [type, spec] = fitting[Math.floor(random() * fitting.length)];
  const question = Object.values(model.question).find((x) => x.type === type);
  const sentence = ctx.pick(phrasingsFor(question, plan.group, language(), ctx.own(type)));
  // Nobody asks the group (decided 10 December 2026): what does not go to the child, Piko does aloud and short.
  // A claim of the guest is not asked about either: the guest says it and tries it out, as if the child had gone
  // along with it, so the world shows whether it fits and nobody agrees or judges. The player's character only
  // asks questions that come from the story.
  if (spec.claim) {
    const claimant = spec.who ?? PARTNER;
    await spec.before?.();
    ctx.claimant = claimant;
    // The claimant points at what the claim is about (claimAt), as anybody does with "this one".
    await ctx.say(claimant, spec.claim, { at: spec.claimAt ?? null });
    heard(ctx, spec, claimant, spec.correct);
    const shows = friends.filter((r) => r !== claimant);
    ctx.checker = shows.includes(TEACHER) ? TEACHER : shows.length ? ctx.pick(shows) : null;
    return { state, result: { mine: false, value: true, correct: true, type, spec, tried: true } };
  }
  // Piko thinks aloud: the question in her own words, then the answer. If the question is about something Piko
  // did herself (spec.who), another friend does it, so that nobody names themselves.
  const thinks = spec.who === TEACHER ? friends.find((r) => r !== TEACHER) ?? TEACHER : friends.includes(TEACHER) ? TEACHER : friends[0] ?? ctx.roles[0];
  await ctx.say(thinks, fill(sentence, { ...vars, ...spec.vars, who: ctx.name(spec.who ?? ctx.friend(thinks)) }, w.singular), { at: spec.askAt ?? null });
  await spec.before?.();
  const shows = friends.filter((r) => r !== thinks);
  ctx.checker = shows.length ? ctx.pick(shows) : null;
  await stage.think?.(ctx.character(thinks));
  await ctx.say(thinks, spec.say(spec.correct), { at: spec.pointAt?.(spec.correct) ?? null });
  return { state, result: { mine: false, value: spec.correct, correct: true, type, spec } };
}

// The ladder of the visit (content/model/main-tasks.js): the controller's plan (p.task), or, for a plan made by
// hand (tests, a thorough run), the same ladder starting on the highest level whose question is still wanted.
// The controller's ladder plan, if this plan still follows it: the controller lists the ladder's questions first,
// and a plan whose questions were changed by hand starts where they say.
export const plannedTask = (plan, activity) => (plan.task?.activity === activity && (plan.questions ?? [])[0] === plan.task.levels[0]?.question ? plan.task : null);

export function ladderOf(model, sm, plan, state) {
  const mt = model.mainTask?.[sm.activity];
  if (!mt) return null;
  const planned = plannedTask(plan, sm.activity);
  if (planned) return planned;
  const age = state?.profile?.age ?? null;
  const range = mt.ranges.includes(plan.range) ? plan.range : rangeOf(model, mt, state?.tasks?.[mt.type], { age, knowledge: state?.knowledge ?? {} });
  const wanted = [...(plan.anchorQuestions ?? []), ...(plan.questions ?? [])];
  const at = (q) => { const i = wanted.indexOf(q); return i < 0 ? Infinity : i; };
  const apply = levelQuestion(model, mt, 0, range, 'apply'), check = levelQuestion(model, mt, 0, range, 'check');
  const view = mt.main.check && at(check) < at(apply) ? 'check' : 'apply';
  const all = [];
  for (let l = 0; l <= mt.down.length; l++) all.push({ level: l, question: levelQuestion(model, mt, l, range, view), always: always(mt, l) });
  const hits = wanted.map((q) => all.findIndex((x) => x.question === q)).filter((i) => i >= 0);
  const start = hits.length ? Math.min(...hits) : startLevel(mt, {}, age);
  return { type: mt.type, activity: mt.activity, range, ranges: mt.ranges, start, view: start === 0 ? view : 'apply', levels: all.slice(start), up: [] };
}

// Plays a ladder in one scene: starts on the plan's level and goes down, as help, while the solution does not fit.
// The scene stages each level (scene.level: the guest's hint when going down, the problem, the setup), asks its
// question, and plays the answer out (scene.reveal: true when the problem is solved, false for the next level
// down, or the number of the level to go on with). The lowest level always ends solved. Then scene.solved says
// the result, and the ladder is recorded for the task type.
async function playLadder(ctx, scene, task, { day, state }) {
  const { model } = ctx;
  let solvedAt = task.levels.at(-1).level, jump = null;
  ctx.task = task;
  for (let i = 0; i < task.levels.length; i++) {
    const lv = task.levels[i];
    if (jump != null && lv.level < jump) continue;
    jump = null;
    ctx.level = lv.level;
    ctx.childTurn = false;
    ctx.checking = false;
    ctx.checker = null;
    ctx.checkSaidBy = null;
    ctx.claimant = null;
    ctx.byHand = false;
    ctx.countAlongSaid = false;
    ctx.invited = false;
    ctx.claimFits = undefined;
    const type = lv.question ? model.question[lv.question].type : null;
    await scene.level(ctx, lv.level, { type, first: i === 0 });
    let result = null;
    if (lv.question && scene.questions[type]?.(ctx)) {
      ctx.keepSpeaker = true;
      try {
        ({ state, result } = await ask(ctx, scene, { q: lv.question, types: [type], day, state, level: lv.level }));
      } finally {
        ctx.keepSpeaker = false;
      }
    }
    const out = await scene.reveal(ctx, result);
    if (out === true || lv.always) { solvedAt = lv.level; break; }
    if (typeof out === 'number') jump = out;
  }
  // The scene may say on which level it really was solved (a rightly doubted claim of the guest is the main task
  // solved, even though the ducks were counted afterwards).
  solvedAt = scene.solvedOn?.(ctx, solvedAt) ?? solvedAt;
  await scene.solved?.(ctx, solvedAt);
  ctx.solvedAt = solvedAt;
  return recordTaskVisit(state, task, solvedAt);
}

// Plays the visit. Returns { state, asked, answers, events, talk, brought, claims }.
export async function playVisit({ model, sm, plan, script, stage, cast, state, day, random = Math.random, brought = [], claims = [] }) {
  const ctx = makeContext({ model, plan, stage, cast, random, script, brought, claims });
  let s = sm.start(plan.setup);
  ctx.world = s.world;
  await script.begin?.(ctx);
  const events = [];
  while (s.part !== 'end') {
    // The script may leave an event out for this child (ducks land only from five), if the visit can go on without it.
    const all = successors(sm, s);
    const kept = all.filter((o) => !script.leaveOut?.(ctx, o.event));
    const left = kept.length ? kept : all;
    // The script may prefer some ways the world goes (one duck lands for a child who practises one more).
    const preferred = script.prefer?.(ctx, left, s.world) ?? left;
    const options = preferred.length ? preferred : left;
    // Skipping is less likely than playing, so a visit has some events (at most the state model's limit).
    const play = options.filter((o) => !o.event.endsWith('.skip'));
    let pool = play.length && random() < 0.6 ? play : options;
    // A thorough run (src/core/thorough.js) plays every event that can still ask a question it wants.
    if (plan.thorough) {
      const open = new Set(plan.questions.filter((q) => !ctx.asked.includes(q)));
      const asks = (o) => model.activity[sm.activity].events.find((e) => e.id === o.event)?.questions.some((q) => open.has(q));
      const wanted = options.filter(asks);
      pool = wanted.length ? wanted : play.length ? play : options;
    }
    let chosen = pool[Math.floor(random() * pool.length)];
    const scene = script.events[chosen.event];
    if (scene) {
      const event = chosen.event;
      events.push(event);
      ctx.event = event;
      // Which way the world goes (ducks land or fly away) is decided before the scene, so it can show it.
      ctx.world = s.world;
      ctx.next = chosen.state.world;
      ctx.childTurn = false;
      ctx.checking = false;
      // Nobody agrees with an answer any more (decided 9 December 2026): always false. Station scripts still
      // ask for it; they lose it station by station.
      ctx.agreed = false;
      ctx.checker = null;
      ctx.checkSaidBy = null;
      ctx.claimant = null;
      ctx.byHand = false;
      ctx.countAlongSaid = false;
      ctx.invited = false;
      ctx.claimFits = undefined;
      ctx.facts = (await scene.show?.(ctx)) ?? {};
      // The questions of this event that the situation allows and the scene can stage right now.
      const eventQuestions = model.activity[sm.activity].events.find((e) => e.id === event).questions;
      const types = [...new Set(eventQuestions.map((id) => model.question[id].type))].filter((t) => scene.questions?.[t]?.(ctx));
      const allowed = situation(model, sm, s).questions.filter((id) => eventQuestions.includes(id) && types.includes(model.question[id].type));
      const q = chooseQuestion(plan, { questions: allowed }, { asked: ctx.asked });
      // A ladder (content/model/main-tasks.js): the scene plays its levels from the plan's start down.
      const task = scene.ladder ? ladderOf(model, sm, plan, state) : null;
      if (task) {
        state = await playLadder(ctx, scene, task, { day, state });
        if (scene.next) chosen = scene.next(ctx, options.filter((o) => o.event === event)) ?? chosen;
        s = chosen.state;
        continue;
      }
      let result = null;
      await scene.prepare?.(ctx, q ? model.question[q].type : null);
      // Who claims, asks, answers and takes up the answer is chosen by role, so those sentences stay with
      // their speakers.
      ctx.keepSpeaker = true;
      try {
        if (types.length) ({ state, result } = await ask(ctx, scene, { q, types, day, state }));
      } finally {
        ctx.keepSpeaker = false;
      }
      await scene.reveal?.(ctx, result);
      // The script may choose the way on (the follow-up comes only when bread is really short).
      if (scene.next) chosen = scene.next(ctx, options.filter((o) => o.event === event)) ?? chosen;
    }
    s = chosen.state;
  }
  ctx.world = s.world;
  await script.end?.(ctx);
  // A thorough run and a parent's simulation (plan.record) read the answers from the state the station returns,
  // so every station passes them on without knowing about it.
  if (plan.thorough || plan.record) state = { ...state, answers: [...(state.answers ?? []), ...ctx.answers], events: [...(state.events ?? []), ...events] };
  return { state, asked: ctx.asked, answers: ctx.answers, events, talk: ctx.talk, brought: ctx.brought, claims: ctx.claims, solvedAt: ctx.solvedAt ?? null };
}
