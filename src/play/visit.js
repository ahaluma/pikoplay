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
//   plan        from controller.plan(): setup, questions to the child, limit, age group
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
// A question spec:
//   vars     values for the placeholders: { n, m, k, place, hideout, things, figure }
//   answer   what the child does: { kind: 'number' | 'words' | 'yesno' | 'side' | 'pick' | 'tapEach' | 'putOut' | 'split', ... }
//   correct  the right value, or check(value) => bool
//   claim    check questions: the claimed value, shown by the claimant
//   say      (value) => text: how somebody in the group says the answer
//   who      the role who did what the question is about (claims, puts out bread); default: chosen by the cast.
//            That role does not ask the question: nobody names themselves.
//   pointAt  (value) => id: what a friend points at while saying the answer of a group question (a duck in the
//            bay with more), so that "here" and "there" are clear
//   before   () => promise: what happens between the question and the answer (ducks dive, fly away)
import { situation, successors } from '../core/state-tree.js';
import { chooseQuestion, phrase, recordAnswer } from '../core/controller.js';
import { groupQuestion, said, pickSpeaker, whoBrings } from '../core/cast.js';
import { phrasingsFor } from '../../content/model/index.js';
import { CHARACTERS } from '../../content/characters.js';
import { PACKS, table } from '../../content/lang/index.js';
import { language, SOURCE } from '../core/languages.js';

// Without an answer for this long the scene goes on, and nothing is recorded.
export const WAIT_MS = 30000;
// An answer slower than this counts as slow (it still counts, but not toward secure).
export const SLOW_MS = 12000;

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
    own: (type) => script.phrasings?.[language()]?.[type] ?? null,
    talk: {},
    // Who brought what lately (the memory entry "brought"); ctx.brings() adds to it.
    brought,
    asked: [],
    facts: {},
    pick: (list) => list[Math.floor(random() * list.length)],
    // Somebody says a sentence. role: 'player' | 'piko' | 'guest'.
    async say(role, text) {
      ctx.talk = said(ctx.talk, role);
      await stage.say(character[role], text);
    },
    // Whoever has spoken least says it (of the given roles, default all present). Never the player's
    // character: it only asks, or says "Let's check." (docs/concept.md).
    async anyone(text, among = roles) {
      const who = pickSpeaker(among.filter((r) => roles.includes(r) && r !== 'player'), ctx.talk, random) ?? 'piko';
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
      return pickSpeaker(roles.filter((r) => r !== except && r !== 'player'), ctx.talk, random) ?? 'piko';
    },
    // Who shows how it is after an answer: the one whose turn it is to check (after "Let's check."), otherwise
    // the least talkative friend.
    shower(except = null) {
      return ctx.checker && ctx.checker !== except ? ctx.checker : ctx.friend(except);
    },
    // Counts things aloud, pointing at each.
    // Counting is one turn of talk, however long it is.
    async count(role, ids, { from = 1 } = {}) {
      ctx.talk = said(ctx.talk, role);
      for (const [i, id] of ids.entries()) {
        stage.point?.(id);
        await stage.say(character[role], `${Word(from + i)}.`);
      }
    },
  };
  return ctx;
}

// Answers that are said aloud. Doing something (tapping each, putting out, splitting) speaks for itself.
const SPOKEN = ['number', 'words', 'yesno', 'side', 'pick'];

// After the child's answer (docs/concept.md, "Every answer counts"): the player's character says it, pointing
// where it points. Right: a friend agrees, and the scene goes on with it. Wrong: somebody says "Let's check."
// and somebody else checks (ctx.checker): with two friends, one says it and the other checks; with Piko
// alone, the player's character says it and Piko checks. Nobody says right or wrong.
async function react(ctx, spec, got, correct) {
  if (!SPOKEN.includes(spec.answer.kind) || !spec.say) return;
  const { stage, random } = ctx;
  const at = spec.pointAt?.(got);
  if (at) stage.point?.(at);
  await ctx.say('player', spec.say(got));
  const talk = TALK[language()] ?? TALK[SOURCE];
  const friends = ctx.roles.filter((r) => r !== 'player');
  if (correct) {
    await ctx.say(pickSpeaker(friends, ctx.talk, random) ?? 'piko', talk.agree);
    ctx.agreed = true;
    return;
  }
  // The one who checks is not the one the question is about (who put the bread out), if possible.
  if (friends.length >= 2) {
    const free = friends.filter((r) => r !== spec.who);
    ctx.checker = pickSpeaker(free.length ? free : friends, ctx.talk, random);
  } else ctx.checker = friends[0] ?? 'piko';
  const says = friends.length >= 2 ? friends.find((r) => r !== ctx.checker) : 'player';
  await ctx.say(says, talk.letsCheck);
  ctx.checking = true;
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
    const who = spec.who ?? p.claims ?? ctx.friend(p.asks);
    const text = fill(p.sentence, { ...vars, ...spec.vars, who: ctx.name(who) }, w.singular);
    await stage.look?.(ctx.character(p.asks), 'player');
    await ctx.say(p.asks, text);
    await spec.before?.();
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
    if (got == null) return { state, result: { mine: true, value: null, correct: false, none: true, question: q, type, spec } };
    const correct = spec.check ? spec.check(got) : got === spec.correct;
    const next = recordAnswer(model, state, { question: q, correct, day, slow: ms > SLOW_MS });
    await react(ctx, spec, got, correct);
    return { state: next, result: { mine: true, value: got, correct, question: q, type, spec } };
  }
  // Group question: anybody may ask it, the player's character too; somebody else answers.
  // A claim needs somebody other than the claimant to answer it; with Piko alone it is left out.
  const fitting = types.map((t) => [t, scene.questions[t]?.(ctx)]).filter(([, s]) => s && s.say && !['tapEach', 'putOut', 'split'].includes(s.answer.kind)
    && !(s.who && !ctx.roles.some((r) => r !== 'player' && r !== s.who)));
  if (!fitting.length) return { state, result: null };
  const [type, spec] = fitting[Math.floor(random() * fitting.length)];
  const question = Object.values(model.question).find((x) => x.type === type);
  const sentence = ctx.pick(phrasingsFor(question, plan.group, language(), ctx.own(type)));
  // The player's character either asks, or (when two friends are there to ask and answer) says "Let's check."
  // to the answer afterwards. Those are the only two things it says on its own (docs/concept.md).
  const friends = ctx.roles.filter((r) => r !== 'player');
  // With a claim and only two friends, one of them would judge their own claim: the player's character asks.
  const check = ctx.roles.includes('player') && friends.length >= 2 && !(spec.who && friends.length < 3) && random() < 0.5;
  let { asks, answers } = check ? groupQuestion(friends, ctx.talk, random) : groupQuestion(ctx.roles, ctx.talk, random);
  // Nobody names themselves: the one the question is about answers instead of asking. And if somebody else
  // can answer, nobody judges their own claim either.
  if (spec.who && asks === spec.who && answers !== 'player') [asks, answers] = [answers, asks];
  if (spec.who && answers === spec.who) {
    const other = pickSpeaker(friends.filter((r) => r !== asks && r !== spec.who), ctx.talk, random);
    if (other) answers = other;
  }
  // Who claims something in a check question: neither the one who asks nor the one who answers, if possible.
  const claimant = spec.who ?? pickSpeaker(ctx.roles.filter((r) => r !== asks && r !== answers && r !== 'player'), ctx.talk, random) ?? ctx.friend(asks);
  await ctx.say(asks, fill(sentence, { ...vars, ...spec.vars, who: ctx.name(claimant) }, w.singular));
  await spec.before?.();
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

// Plays the visit. Returns { state, asked, events }.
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
    const options = kept.length ? kept : all;
    // Skipping is less likely than playing, so a visit has some events (at most the state model's limit).
    const play = options.filter((o) => !o.event.endsWith('.skip'));
    const pool = play.length && random() < 0.6 ? play : options;
    let chosen = pool[Math.floor(random() * pool.length)];
    const scene = script.events[chosen.event];
    if (scene) {
      const event = chosen.event;
      events.push(event);
      // Which way the world goes (ducks land or fly away) is decided before the scene, so it can show it.
      ctx.world = s.world;
      ctx.next = chosen.state.world;
      ctx.childTurn = false;
      ctx.checking = false;
      ctx.agreed = false;
      ctx.checker = null;
      ctx.facts = (await scene.show?.(ctx)) ?? {};
      // The questions of this event that the situation allows and the scene can stage right now.
      const eventQuestions = model.activity[sm.activity].events.find((e) => e.id === event).questions;
      const types = [...new Set(eventQuestions.map((id) => model.question[id].type))].filter((t) => scene.questions?.[t]?.(ctx));
      const allowed = situation(model, sm, s).questions.filter((id) => eventQuestions.includes(id) && types.includes(model.question[id].type));
      const q = chooseQuestion(plan, { questions: allowed }, { asked: ctx.asked });
      let result = null;
      await scene.prepare?.(ctx, q ? model.question[q].type : null);
      if (types.length) ({ state, result } = await ask(ctx, scene, { q, types, day, state }));
      await scene.reveal?.(ctx, result);
      // The script may choose the way on (the follow-up comes only when bread is really short).
      if (scene.next) chosen = scene.next(ctx, options.filter((o) => o.event === event)) ?? chosen;
    }
    s = chosen.state;
  }
  ctx.world = s.world;
  await script.end?.(ctx);
  return { state, asked: ctx.asked, events, talk: ctx.talk, brought: ctx.brought };
}
