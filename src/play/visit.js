// Plays one visit of an activity: walks its state model (content/model/states/), lets the station script
// stage each event, and asks the questions the controller chooses. No DOM here: the stage comes in from
// outside (src/stage/stage.js in the browser, a fake in the tests).
//
// Who asks, who claims, who answers group questions: the rotating cast (src/core/cast.js), so that everybody
// present speaks about the same share. The player's character asks group questions too, and says "Let's check."
// to an answer somebody else gave; it says nothing else on its own (docs/concept.md).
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
//   vars     values for the placeholders: { n, m, k, place, hideout, things, figure }
//   answer   what the child does: { kind: 'number' | 'picture' | 'yesno' | 'side' | 'pick' | 'countAlong' | 'tapEach' | 'putOut' | 'split', ... }
//   correct  the right value, or check(value) => bool
//   claim    check questions: the claimed value, shown by the claimant
//   say      (value) => text: how somebody in the group says the answer
//   who      the role who did what the question is about (claims, puts out bread); default: chosen by the cast.
//            That role does not ask the question: nobody names themselves.
//   pointAt  (value) => id: what a friend points at while saying the answer of a group question (a duck in the
//            bay with more), so that "here" and "there" are clear
//   before   () => promise: what happens between the question and the answer (ducks dive, fly away)
//   childOnly  only the child is asked, never the group: "you" in the question is the child (the picnic's
//            "How many are on your plate?")
import { situation, successors } from '../core/state-tree.js';
import { chooseQuestion, phrase, recordAnswer } from '../core/controller.js';
import { groupQuestion, said, pickSpeaker, whoBrings } from '../core/cast.js';
import { phrasingsFor } from '../../content/model/index.js';
import { CHARACTERS } from '../../content/characters.js';
import { PACKS, table } from '../../content/lang/index.js';
import { language, SOURCE } from '../core/languages.js';
import { greetingsNow, speak } from '../core/greeting-pattern.js';

// Without an answer for this long the scene goes on, and nothing is recorded.
export const WAIT_MS = 30000;
// An answer slower than this counts as slow (it still counts, but not toward secure).
export const SLOW_MS = 12000;
// Counting by hand after an answer that did not fit: without a tap for this long, the friend counts alone.
export const HAND_WAIT_MS = 20000;

// The number word in the language that holds ("three", "drei"); above twenty the digits.
export const word = (n, code = language()) => PACKS[code]?.numbers?.[n] ?? String(n);
export const Word = (n, code = language()) => capital(word(n, code));
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);

const TALK = table('talk');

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
export function makeContext({ model, plan, stage, cast, random, script, brought = [] }) {
  const roles = ['player', 'piko', ...(cast.guest ? ['guest'] : [])];
  const character = { player: cast.player, piko: 'piko', guest: cast.guest };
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
    asked: [],
    // Every answer of the child in this visit: { question, event, text, day, value, expected, none, correct, slow }.
    answers: [],
    facts: {},
    pick: (list) => list[Math.floor(random() * list.length)],
    // Somebody says a sentence. role: 'player' | 'piko' | 'guest'.
    // keep: the sentence stays with this speaker whatever was said before (a script pins what only they can say).
    async say(role, text, { keep = false } = {}) {
      // A dialogue, never a monologue (docs/concept.md): nobody says more than two sentences in a row. A third
      // one goes to another friend, unless it speaks of the speaker themselves ("I will get the spoons.") or
      // belongs to what they are doing (counting).
      const counting = /^[\p{L}-]+[.!]$/u.test(text);
      // Only Piko and the guest hand over to each other: somebody passing by or selling speaks for themselves.
      const FRIENDS = ['piko', 'guest'];
      if (ctx.turn?.who === role && ctx.turn.n >= 2 && FRIENDS.includes(role) && !keep && !counting && !ctx.keepSpeaker && !OWN.test(text)) {
        const other = FRIENDS.find((r) => r !== role && roles.includes(r));
        if (other) role = other;
      }
      if (!counting) ctx.turn = ctx.turn?.who === role ? { who: role, n: ctx.turn.n + 1 } : { who: role, n: 1 };
      ctx.talk = said(ctx.talk, role);
      await stage.say(character[role], withGreeting(text, character[role]));
    },
    // Whoever has spoken least says it (of the given roles, default all present). Never the player's
    // character: it only asks, or says "Let's check." (docs/concept.md).
    async anyone(text, among = roles) {
      // What anybody may say is said by somebody other than the one who spoke last, if there is somebody.
      const may = among.filter((r) => roles.includes(r) && r !== 'player');
      const others = may.filter((r) => r !== ctx.turn?.who);
      const who = pickSpeaker(others.length ? others : may, ctx.talk, random) ?? 'piko';
      await ctx.say(who, text);
      return who;
    },
    // Who brings an item today. Bringing rotates through everybody present, the player's character too
    // (src/core/cast.js, whoBrings): never the one who brought last, and over time everybody the same amount.
    brings(item) {
      const r = whoBrings(roles, item, ctx.brought, { random });
      ctx.brought = r.brought;
      return r.who;
    },
    // Somebody who shows or counts: the least talkative one. Never the player's character: it only
    // asks, or says "Let's check." (docs/concept.md).
    friend(except = null) {
      // Not the one who spoke last, if somebody else could: whoever acts next usually says so too.
      return pickSpeaker(ctx.rested(roles.filter((r) => r !== except && r !== 'player'), 1), ctx.talk, random) ?? 'piko';
    },
    // The other friend, to split what two can say between them: not `who`, not the player's character and
    // not somebody passing by or visiting. `who` again if there is nobody else.
    other(who) {
      return roles.find((r) => r !== who && r !== 'player' && !r.startsWith('visitor')) ?? who;
    },
    // A dialogue, never a monologue: of those who could speak or act next, not the one who has just said two
    // sentences in a row (or `after` sentences), if somebody else could.
    rested(candidates, after = 2) {
      const others = candidates.filter((r) => !(ctx.turn?.who === r && ctx.turn.n >= after));
      return others.length ? others : candidates;
    },
    // Who shows how it is after an answer: the one whose turn it is to check (after "Let's check."), otherwise
    // the least talkative friend.
    shower(except = ctx.claimant ?? null) {
      if (ctx.checker && ctx.checker !== except) return ctx.checker;
      // Whoever said "Let's check." does not check themselves, if somebody else is there.
      const others = roles.filter((r) => r !== 'player' && r !== except && r !== ctx.checkSaidBy);
      if (ctx.checkSaidBy && others.length) return pickSpeaker(ctx.rested(others), ctx.talk, random);
      // Whoever claimed something does not check it themselves, if somebody else is there.
      return roles.some((r) => r !== 'player' && r !== except) ? ctx.friend(except) : ctx.friend();
    },
    // Somebody passing by joins the scene for a while (role: a seat of the backdrop, such as 'visitor';
    // c: the drawing). While there, they talk, show and count like the other friends, and are counted.
    join(role, c) {
      if (roles.includes(role)) throw new Error(`${role} is already in the scene`);
      character[role] = c;
      roles.push(role);
    },
    leave(role) {
      const i = roles.indexOf(role);
      if (i >= 0) roles.splice(i, 1);
      if (ctx.checker === role) ctx.checker = null;
    },
    // Counts things aloud, pointing at each.
    // Counting is one turn of talk, however long it is.
    // After the child's own answer did not fit (ctx.byHand), the child counts along: every tap anywhere lights
    // up the next thing while `role` says the number (decided 8 December 2026, a rule for every counting task,
    // docs/concept.md "Counting by hand"). If the child taps nothing for a while, `role` counts alone.
    async count(role, ids, { from = 1 } = {}) {
      ctx.talk = said(ctx.talk, role);
      if (ctx.byHand && ids.length) {
        if (!ctx.countAlongSaid) {
          ctx.countAlongSaid = true;
          await stage.say(character[role], (TALK[language()] ?? TALK[SOURCE]).countAlong);
        }
        const got = await stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (i) => stage.say(character[role], `${Word(from + i - 1)}.`) });
        if (got !== null) return;
      }
      for (const [i, id] of ids.entries()) {
        stage.point?.(id);
        await stage.say(character[role], `${Word(from + i)}.`);
      }
    },
  };
  return ctx;
}

// Words with which a speaker speaks of themselves: such a sentence stays with them.
const OWN = /\b(I|I'm|I'll|me|my|mine|myself|ich|mich|mir|mein\w*|\{hello\}|\{bye\})\b/i;

// Answers that are said aloud. Doing something (tapping each, putting out, splitting) speaks for itself.
const SPOKEN = ['number', 'picture', 'yesno', 'side', 'pick'];

// After the child's answer (docs/concept.md, "Every answer counts"): the player's character says it, pointing
// where it points. Right: a friend agrees, and the scene goes on with it. Wrong: somebody says "Let's check."
// and somebody else checks (ctx.checker): with two friends, one says it and the other checks; with Piko
// alone, Piko says it and the child counts along. The player's character never says it to its own answer.
// Nobody says wrong.
async function react(ctx, spec, got, correct) {
  if (!SPOKEN.includes(spec.answer.kind) || !spec.say) return;
  const { stage, random } = ctx;
  const at = spec.pointAt?.(got);
  if (at) stage.point?.(at);
  await ctx.say('player', spec.say(got));
  const talk = TALK[language()] ?? TALK[SOURCE];
  const friends = ctx.roles.filter((r) => r !== 'player');
  if (correct) {
    // Whoever made the claim does not agree with themselves, if somebody else is there.
    const others = friends.filter((r) => r !== ctx.claimant);
    // Alone with their own claim, nobody agrees with themselves: the scene simply shows how it is.
    if (!others.length) return;
    // One of several ways to agree: not the one said last, and not the words the player's character just said
    // ("Yes, that is right." is not answered with "That is right.").
    const said = spec.say(got).toLowerCase();
    const fresh = talk.agree.filter((a) => a !== ctx.lastAgree && !said.includes(a.toLowerCase().replace(/\.$/, '')));
    ctx.lastAgree = ctx.pick(fresh.length ? fresh : talk.agree);
    await ctx.say(pickSpeaker(others, ctx.talk, random), ctx.lastAgree);
    ctx.agreed = true;
    return;
  }
  // The one who checks is not the one the question is about (who put the bread out), if possible.
  if (friends.length >= 2) {
    const free = friends.filter((r) => r !== (ctx.claimant ?? spec.who));
    ctx.checker = pickSpeaker(free.length ? free : friends, ctx.talk, random);
  } else ctx.checker = friends[0] ?? 'piko';
  // Never the player's character: it has just said the answer, and "Let's check." straight after would be a
  // monologue (docs/concept.md). With two friends, the one who does not check says it; with Piko alone (the
  // treehouse), Piko says it and the child counts along.
  const says = friends.find((r) => r !== ctx.checker) ?? ctx.checker;
  ctx.checkSaidBy = says;
  await ctx.say(says, talk.letsCheck);
  ctx.checking = true;
  // Whatever is counted now, the child counts by hand (ctx.count).
  ctx.byHand = true;
}

// Asks one question in the current scene. q: the model question id for the child, or null for the group.
async function ask(ctx, scene, { q, types, day, state }) {
  const { model, plan, stage, random } = ctx;
  const w = ctx.words();
  const vars = { things: w.things, figure: w.figure, ...ctx.facts.vars };
  if (q) {
    ctx.childTurn = true;
    const type = model.question[q].type;
    const spec = scene.questions[type](ctx);
    const p = phrase(model, q, { group: plan.group, present: ctx.roles, talk: ctx.talk, last: ctx.lastSentence?.[type], random, language: language(), own: ctx.own(type), notAsking: spec.who });
    ctx.lastSentence = { ...ctx.lastSentence, [type]: p.sentence };
    // A dialogue, never a monologue: whoever has just said two sentences does not ask as well, if another
    // friend may ask this question (a question about a claim keeps its asker: the claimant is somebody else).
    if (!p.claims && !spec.claim) {
      const may = model.question[q].asks.filter((c) => ctx.roles.includes(c) && c !== 'player' && c !== spec.who);
      if (may.includes(p.asks)) p.asks = pickSpeaker(ctx.rested(may).includes(p.asks) ? [p.asks] : ctx.rested(may), ctx.talk, random);
    }
    const who = spec.who ?? p.claims ?? ctx.friend(p.asks);
    const text = fill(p.sentence, { ...vars, ...spec.vars, who: ctx.name(who) }, w.singular);
    await stage.look?.(ctx.character(p.asks), 'player');
    // Piko and the guest call the child by name, so that it is clear who is asked. With Piko alone (the
    // treehouse) nobody else could be meant, and "you" is enough (docs/concept.md, "Everyone asks").
    const named = (t) => (plan.callName && ctx.roles.length > 2 ? (PACKS[language()]?.grammar?.address ?? ((n, x) => `${n}, ${x}`))(plan.callName, t) : t);
    if (spec.claim) {
      // A claim is said before anybody asks about it: what happens first (ducks land), then the claimant says
      // it in their own words, then somebody else asks whether it is right. If only the claimant is there to
      // ask, they ask about their own words: "Is that right?"
      await spec.before?.();
      ctx.claimant = who;
      await ctx.say(who, spec.claim);
      await ctx.say(p.asks, named(who === p.asks ? (TALK[language()] ?? TALK[SOURCE]).isThatRight : text));
    } else {
      await ctx.say(p.asks, named(text));
      await spec.before?.();
    }
    const answer = { ...spec.answer };
    // While the child taps, the one who asked counts along.
    if (answer.countAloud) {
      ctx.talk = said(ctx.talk, p.asks);
      answer.onCount = (i) => stage.say(ctx.character(p.asks), `${Word(i)}.`);
    }
    const started = stage.now?.() ?? Date.now();
    const got = await stage.answer({ ...answer, asker: ctx.character(p.asks), wait: WAIT_MS });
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
    const next = recordAnswer(model, state, { question: q, correct, day, slow: ms > SLOW_MS });
    await react(ctx, spec, got, correct);
    return { state: next, result: { mine: true, value: got, correct, question: q, type, spec } };
  }
  // Group question: anybody may ask it, the player's character too; somebody else answers.
  const friends = ctx.roles.filter((r) => r !== 'player');
  // A claim needs three: one who says it, one who asks about it and one who answers. Nobody judges their own
  // claim, and the player's character neither claims nor answers; so with Piko alone a claim is left out.
  const fitting = types.map((t) => [t, scene.questions[t]?.(ctx)]).filter(([, s]) => s && s.say && !s.childOnly && !['countAlong', 'tapEach', 'putOut', 'split'].includes(s.answer.kind)
    && !(s.claim && friends.length < 2));
  if (!fitting.length) return { state, result: null };
  const [type, spec] = fitting[Math.floor(random() * fitting.length)];
  const question = Object.values(model.question).find((x) => x.type === type);
  const sentence = ctx.pick(phrasingsFor(question, plan.group, language(), ctx.own(type)));
  let asks, answers, claimant = null, check;
  if (spec.claim) {
    claimant = spec.who ?? pickSpeaker(friends, ctx.talk, random);
    answers = pickSpeaker(friends.filter((r) => r !== claimant), ctx.talk, random);
    // With a third friend, they may ask and the player's character says "Let's check." to the answer;
    // otherwise the player's character asks.
    const third = friends.filter((r) => r !== claimant && r !== answers);
    check = third.length > 0 && random() < 0.5;
    asks = check ? pickSpeaker(third, ctx.talk, random) : 'player';
    await spec.before?.();
    ctx.claimant = claimant;
    await ctx.say(claimant, spec.claim);
    await ctx.say(asks, fill(sentence, { ...vars, ...spec.vars, who: ctx.name(claimant) }, w.singular));
  } else {
    // The player's character either asks, or (when two friends are there to ask and answer) says "Let's
    // check." to the answer afterwards. Those are the only two things it says on its own (docs/concept.md).
    check = friends.length >= 2 && random() < 0.5;
    ({ asks, answers } = check ? groupQuestion(friends, ctx.talk, random) : groupQuestion(ctx.roles, ctx.talk, random));
    // Nobody names themselves: the one the question is about answers instead of asking.
    if (spec.who && asks === spec.who && answers !== 'player') [asks, answers] = [answers, asks];
    await ctx.say(asks, fill(sentence, { ...vars, ...spec.vars, who: ctx.name(spec.who ?? ctx.friend(asks)) }, w.singular));
    await spec.before?.();
  }
  // Whoever shows afterwards how it is: somebody other than the one who answers and the one who claimed,
  // if such a friend is there.
  ctx.checker = pickSpeaker(friends.filter((r) => r !== answers && r !== claimant), ctx.talk, random)
    ?? pickSpeaker(friends.filter((r) => r !== claimant && friends.length > 1), ctx.talk, random);
  await stage.think?.(ctx.character(answers));
  const at = spec.pointAt?.(spec.correct);
  if (at) stage.point?.(at);
  await ctx.say(answers, spec.say(spec.correct));
  // The player's character may answer somebody else's answer with "Let's check."; then the scene shows it.
  if (check) {
    await ctx.say('player', (TALK[language()] ?? TALK[SOURCE]).letsCheck);
    ctx.checking = true;
  }
  return { state, result: { mine: false, value: spec.correct, correct: true, type, spec } };
}

// Plays the visit. Returns { state, asked, answers, events, talk, brought }.
export async function playVisit({ model, sm, plan, script, stage, cast, state, day, random = Math.random, brought = [] }) {
  const ctx = makeContext({ model, plan, stage, cast, random, script, brought });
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
      ctx.agreed = false;
      ctx.checker = null;
      ctx.checkSaidBy = null;
      ctx.claimant = null;
      ctx.byHand = false;
      ctx.countAlongSaid = false;
      ctx.facts = (await scene.show?.(ctx)) ?? {};
      // The questions of this event that the situation allows and the scene can stage right now.
      const eventQuestions = model.activity[sm.activity].events.find((e) => e.id === event).questions;
      const types = [...new Set(eventQuestions.map((id) => model.question[id].type))].filter((t) => scene.questions?.[t]?.(ctx));
      const allowed = situation(model, sm, s).questions.filter((id) => eventQuestions.includes(id) && types.includes(model.question[id].type));
      const q = chooseQuestion(plan, { questions: allowed }, { asked: ctx.asked });
      let result = null;
      await scene.prepare?.(ctx, q ? model.question[q].type : null);
      // Who claims, asks, answers and says "Let's check." is chosen with care, so those sentences stay with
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
  // A thorough run reads the answers from the state the station returns, so every station passes them on
  // without knowing about it.
  if (plan.thorough) state = { ...state, answers: [...(state.answers ?? []), ...ctx.answers], events: [...(state.events ?? []), ...events] };
  return { state, asked: ctx.asked, answers: ctx.answers, events, talk: ctx.talk, brought: ctx.brought };
}
