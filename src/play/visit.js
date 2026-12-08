// Plays one visit of an activity: walks its state model (content/model/states/), lets the station script
// stage each event, and asks the questions the controller chooses. No DOM here: the stage comes in from
// outside (src/stage/stage.js in the browser, a fake in the tests).
//
// Who asks, who claims, who answers group questions: the rotating cast (src/core/cast.js), so that everybody
// present speaks about the same share. The player's character asks group questions too.
//
//   model       the data model (content/model/index.js)
//   sm          the activity's state model
//   plan        from controller.plan(): setup, questions to the child, limit, age group
//   script      the station script: { things, words, begin, end, events: { eventId: scene } }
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
//   who      the role who did what the question is about (claims, puts out bread); default: chosen by the cast
//   before   () => promise: what happens between the question and the answer (ducks dive, fly away)
import { situation, successors } from '../core/state-tree.js';
import { chooseQuestion, phrase, recordAnswer } from '../core/controller.js';
import { groupQuestion, said, pickSpeaker } from '../core/cast.js';
import { phrasingsFor } from '../../content/model/index.js';
import { CHARACTERS } from '../../content/characters.js';

// Without an answer for this long the scene goes on, and nothing is recorded.
export const WAIT_MS = 30000;
// An answer slower than this counts as slow (it still counts, but not toward secure).
export const SLOW_MS = 12000;

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const word = (n) => WORDS[n] ?? String(n);
export const Word = (n) => word(n).charAt(0).toUpperCase() + word(n).slice(1);

// Fills the placeholders of a sentence. Numbers are written as digits. After the number 1 a plural becomes
// singular ("1 duck", "1 is hidden"); singular: { plural: singular } of the station's things.
export function fill(sentence, vars = {}, singular = {}) {
  let out = sentence.replace(/\{(\w+)\}/g, (_, k) => (vars[k] === undefined ? `{${k}}` : String(vars[k])));
  if (/\{\w+\}/.test(out)) throw new Error(`Missing placeholder in: ${out}`);
  out = out.replace(/\b1 are\b/g, '1 is');
  for (const [plural, one] of Object.entries(singular)) out = out.replaceAll(`1 ${plural}`, `1 ${one}`);
  return out.charAt(0).toUpperCase() + out.slice(1);
}

// The scene context the scripts work with.
export function makeContext({ model, plan, stage, cast, random, script }) {
  const roles = ['player', 'piko', ...(cast.guest ? ['guest'] : [])];
  const character = { player: cast.player, piko: 'piko', guest: cast.guest };
  const ctx = {
    model, plan, stage, random, script, roles,
    character: (role) => character[role] ?? role,
    name: (role) => CHARACTERS[character[role] ?? role]?.name ?? role,
    talk: {},
    asked: [],
    facts: {},
    pick: (list) => list[Math.floor(random() * list.length)],
    // Somebody says a sentence. role: 'player' | 'piko' | 'guest'.
    async say(role, text) {
      ctx.talk = said(ctx.talk, role);
      await stage.say(character[role], text);
    },
    // Whoever has spoken least says it (of the given roles, default all present).
    async anyone(text, among = roles) {
      const who = pickSpeaker(among.filter((r) => roles.includes(r)), ctx.talk, random);
      await ctx.say(who, text);
      return who;
    },
    // Somebody who shows or counts: the least talkative one. After a question to the child, never the player's
    // character (it would show the child's own answer); otherwise the player's character takes turns too.
    friend(except = null) {
      return pickSpeaker(roles.filter((r) => r !== except && !(r === 'player' && ctx.childTurn)), ctx.talk, random) ?? 'piko';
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

// Asks one question in the current scene. q: the model question id for the child, or null for the group.
async function ask(ctx, scene, { q, types, day, state }) {
  const { model, plan, stage, random } = ctx;
  const vars = { things: ctx.script.things, ...ctx.facts.vars };
  if (q) {
    ctx.childTurn = true;
    const type = model.question[q].type;
    const spec = scene.questions[type](ctx);
    const p = phrase(model, q, { group: plan.group, present: ctx.roles, talk: ctx.talk, last: ctx.lastSentence?.[type], random });
    ctx.lastSentence = { ...ctx.lastSentence, [type]: p.sentence };
    const who = spec.who ?? p.claims ?? ctx.friend(p.asks);
    const text = fill(p.sentence, { ...vars, ...spec.vars, who: ctx.name(who), figure: spec.vars?.figure ?? 'the ducks' }, ctx.script.singular);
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
    return { state: next, result: { mine: true, value: got, correct, question: q, type, spec } };
  }
  // Group question: anybody may ask it, the player's character too; somebody else answers.
  const fitting = types.map((t) => [t, scene.questions[t]?.(ctx)]).filter(([, s]) => s && s.say && !['tapEach', 'putOut', 'split'].includes(s.answer.kind));
  if (!fitting.length) return { state, result: null };
  const [type, spec] = fitting[Math.floor(random() * fitting.length)];
  const question = Object.values(model.question).find((x) => x.type === type);
  const sentence = ctx.pick(phrasingsFor(question, plan.group));
  const { asks, answers } = groupQuestion(ctx.roles, ctx.talk, random);
  // Who claims something in a check question: neither the one who asks nor the one who answers, if possible.
  const claimant = spec.who ?? pickSpeaker(ctx.roles.filter((r) => r !== asks && r !== answers && r !== 'player'), ctx.talk, random) ?? ctx.friend(asks);
  await ctx.say(asks, fill(sentence, { ...vars, ...spec.vars, who: ctx.name(claimant), figure: spec.vars?.figure ?? 'the ducks' }, ctx.script.singular));
  await spec.before?.();
  await stage.think?.(ctx.character(answers));
  await ctx.say(answers, spec.say(spec.correct));
  return { state, result: { mine: false, value: spec.correct, correct: true, type, spec } };
}

// Plays the visit. Returns { state, asked, events }.
export async function playVisit({ model, sm, plan, script, stage, cast, state, day, random = Math.random }) {
  const ctx = makeContext({ model, plan, stage, cast, random, script });
  let s = sm.start(plan.setup);
  ctx.world = s.world;
  await script.begin?.(ctx);
  const events = [];
  while (s.part !== 'end') {
    const options = successors(sm, s);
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
  return { state, asked: ctx.asked, events, talk: ctx.talk };
}
