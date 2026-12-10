// Feeding the ducks as a ladder (plans/hauptaufgabe-stufen-konzept.md): the visit starts on the level of the
// child's ladder, goes down as help only while the bread does not fit, ends with every duck fed, and the next
// visit starts one level higher.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan, recordKnowledge } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import script from '../src/stations/pond/feed-ducks.js';
import { LINES } from '../src/stations/pond/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');
const EN = LINES.en;

// One visit as the frame plays it: the controller's plan for this child at the pond, feeding the ducks.
async function visit(seed, state, { answer } = {}) {
  const random = seeded(seed);
  const child = { age: state.profile.age, anchors: {}, knowledge: state.knowledge ?? {}, tasks: state.tasks ?? {} };
  const p = plan(model, child, { random, stations: ['pond'] });
  assert.equal(p.activity, 'feed-ducks', `seed ${seed}: ${p.activity}`);
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: 'penguin' }, state, day: '2027-01-01', random });
  return { ...r, plan: p, said: stage.log.filter((l) => l.text || l.answer), stage };
}

const levelOf = (q) => (/^N8-same/.test(q) ? 0 : /^N6-/.test(q) ? 1 : 2);

test('the first visit starts on the entry level of the age: counting at 3, the number at 4 and 5, the main task from 6', async () => {
  for (const [age, level] of [[3, 2], [4, 1], [5, 1], [6, 0]]) {
    const r = await visit(age, { profile: { age } });
    assert.equal(levelOf(r.asked[0]), level, `age ${age}: ${r.asked}`);
  }
});

test('a child who always fits climbs one level per visit until the main task', async () => {
  let state = { profile: { age: 3 } };
  const starts = [];
  for (let v = 0; v < 3; v++) {
    const r = await visit(10 + v, state);
    starts.push(r.plan.task.start);
    // Recorded with the level it was given on.
    for (const list of Object.values(r.state.knowledge)) assert.ok(list.every((x) => typeof x.lv === 'number'));
    // Whatever happened, the next visit starts one above the level it was solved on.
    state = { ...r.state, tasks: { 'one-each': { ...r.state.tasks['one-each'], last: r.plan.task.start } } };
  }
  assert.deepEqual(starts, [2, 1, 0]);
});

test('every visit ends with every duck fed and nothing on the board, whatever the child does', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const age = 3 + (seed % 4);
    // A child who puts out three pieces whatever, says the first number card, and doubts at random.
    const r0 = seeded(seed * 7 + 3);
    const r = await visit(seed, { profile: { age } }, { answer: (spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[0] : first(spec)) });
    assert.ok(![...r.stage.things.keys()].some((id) => /^bread-/.test(id)), `seed ${seed}: bread left over`);
    const result = r.said.filter((l) => /^\w+ ducks?, \w+ pieces?\. One for each\.$/.test(l.text ?? ''));
    assert.equal(result.length, 1, `seed ${seed}`);
    assert.ok(r.solvedAt >= levelOf(r.asked[0]) || r.solvedAt === 0, `seed ${seed}`);
  }
});

test('on the way down the guest says what it needs, out of its own need, never "you"', async () => {
  const hints = new Set([...EN.hintHowMany, ...EN.hintCount, ...EN.hintEach]);
  let heard = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await visit(seed, { profile: { age: 6 } }, { answer: (spec, first) => (spec.kind === 'number' ? spec.options[0] : first(spec)) });
    for (const l of r.said) {
      if (!hints.has(l.text)) continue;
      heard += 1;
      assert.equal(l.character, 'penguin');
      assert.doesNotMatch(l.text, /\byou\b/i);
    }
  }
  assert.ok(heard > 10, `heard ${heard}`);
});

test('a rightly doubted try of the guest counts as the main task solved; a wrongly doubted one as counting', async () => {
  let right = 0, wrong = 0;
  for (let seed = 1; right < 3 || wrong < 3; seed++) {
    assert.ok(seed < 200, 'not enough tries of the guest');
    // A child on the main task whose last visit there was the child's own try: now the guest goes first.
    const state = { profile: { age: 6 }, tasks: { 'one-each': { last: 0, mains: 1, range: 5 } } };
    const r = await visit(seed, state, { answer: (spec, first) => (spec.kind === 'yesno' ? false : first(spec)) });
    if (r.plan.task.view !== 'check') continue;
    const claimRight = r.answers[0].expected === true;
    if (claimRight) { wrong += 1; assert.equal(r.solvedAt, 2, `seed ${seed}`); } else { right += 1; assert.equal(r.solvedAt, 0, `seed ${seed}`); }
  }
});

test('the diving ducks come only from 5 and once the main task is secure up to 5', () => {
  let k = {};
  for (const r of [3, 5]) for (const [p, day] of [['apply', 'd1'], ['check', 'd1'], ['apply', 'd2']]) k = recordKnowledge(model, k, `N8-same-${r}:${p}`, true, day, { level: 0 });
  const picks = (age, knowledge) => new Set(Array.from({ length: 40 }, (_, i) => plan(model, { age, knowledge, tasks: {} }, { stations: ['pond'], random: seeded(i + 1), memory: { last: { pond: 'feed-ducks' } } }).activity));
  assert.ok(!picks(6, {}).has('dive-ducks'));
  assert.ok(!picks(4.5, k).has('dive-ducks'));
  assert.ok(picks(6, k).has('dive-ducks'));
});
