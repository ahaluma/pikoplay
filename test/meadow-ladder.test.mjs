// The farmer lets more out, as a ladder (plans/hauptaufgaben-vielfalt-bericht.md, N16): how many will there be
// then? The visit starts on the level of the child's ladder for adding to, ends with one result by Piko, and only
// then, once the main task is secure, some go back in.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan, recordKnowledge } from '../src/core/controller.js';
import { upOf } from '../src/core/main-task.js';
import { playVisit } from '../src/play/visit.js';
import { SCRIPTS } from '../src/stations/pasture/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const meadow = model.mainTask.meadow;
const sm = stateModels.find((s) => s.activity === 'meadow');
const UPS = ['meadow.several-go'];
const KINDS = ['sheep', 'cows', 'blackbirds'];

// The main task secure up to `top`: three of four without going down, on two days, from both views.
function secure(top) {
  let k = {};
  for (const r of [3, 5].filter((x) => x <= top)) {
    for (const [p, day] of [['apply', 'd1'], ['check', 'd1'], ['apply', 'd2']]) k = recordKnowledge(model, k, `N16-${r}:${p === 'apply' ? 'predict' : p}`, true, day, { level: 0 });
  }
  return k;
}

// One visit as the frame plays it: the controller's plan for this child, made at the pasture's feeding.
async function visit(seed, state, { answer } = {}) {
  const random = seeded(seed);
  // The number word sequence is probed already, so the pasture's plan is not the race (which comes first while the
  // anchor ladder of the number words is still open).
  const child = { age: state.profile.age, anchors: { 'number-words': { low: 2, high: 3 } }, knowledge: state.knowledge ?? {}, tasks: state.tasks ?? {} };
  let p = null;
  // The eggs were played last at the pasture, so the plan is not the hen house (which a child of 5 needs too).
  for (let s = seed; !p || p.activity !== 'meadow'; s += 1000) p = plan(model, child, { random: seeded(s), stations: ['pasture'], memory: { last: { pasture: 'eggs' } } });
  p.setup = { ...p.setup, guests: 1, kind: KINDS[seed % 3] };
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script: SCRIPTS.meadow, stage, cast: { player: 'fox', guest: 'bear' }, state, day: '2027-01-01', random });
  return { ...r, plan: p, said: stage.log.filter((l) => l.text || l.answer), stage };
}

const levelOf = (q) => (/^N16/.test(q) ? 0 : /^N6-/.test(q) ? 1 : 2);

test('the first visit starts on the entry level of the age, and the ladder is its own', async () => {
  for (const [age, level] of [[3, 2], [4, 1], [5, 0], [6, 0]]) {
    const r = await visit(age, { profile: { age } });
    assert.equal(r.events[0], 'meadow.let-out');
    assert.equal(levelOf(r.asked[0]), level, `age ${age}: ${r.asked}`);
  }
  // Adding to is not "one for each": its own type, its own state.
  assert.notEqual(meadow.type, model.mainTask['feed-ducks'].type);
});

test('every time the farmer lets more out ends with his lines matching the animals, and one result', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const age = 3 + (seed % 4);
    const r0 = seeded(seed * 7 + 3);
    const r = await visit(seed, { profile: { age } }, { answer: (spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[0] : first(spec)) });
    // Letting out is over when the level up begins (or the visit ends).
    const end = r.said.findIndex((l) => /going to the shed|want to go back in|flapping|want to fly off/i.test(l.text ?? ''));
    const part = end < 0 ? r.said : r.said.slice(0, end);
    const results = part.filter((l) => /^(One was|\w+ were) out, \w+ (came out|flew over)\. \w+ (sheep|cows|blackbirds)\.$/.test(l.text ?? ''));
    assert.equal(results.length, 1, `seed ${seed}: ${results.map((l) => l.text)}`);
    assert.equal(results[0].character, 'piko');
    assert.equal(typeof r.solvedAt, 'number');
  }
});

test('some go back in only once the main task is secure, from 5; are all there from 5½ and up to 5', async () => {
  assert.deepEqual(upOf(model, meadow, { age: 5, knowledge: {} }), []);
  assert.deepEqual(upOf(model, meadow, { age: 4, knowledge: secure(3) }), []);
  assert.deepEqual(upOf(model, meadow, { age: 5, knowledge: secure(3) }), UPS);
  assert.deepEqual(upOf(model, meadow, { age: 5.5, knowledge: secure(5) }), [...UPS, 'all-there']);
  // A child who does not know the main task yet only sees the farmer let more out.
  for (let seed = 1; seed <= 30; seed++) {
    const r = await visit(seed, { profile: { age: 4 + (seed % 3) } });
    assert.deepEqual(r.events, ['meadow.let-out'], `seed ${seed}`);
  }
  // Once it is secure, they come.
  let ups = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const r = await visit(seed, { profile: { age: 5 }, knowledge: secure(5), tasks: { 'add-to': { range: 5, last: 0, visits: 4, mains: 3, low: 0 } } });
    assert.equal(r.events[0], 'meadow.let-out');
    ups += r.events.filter((e) => UPS.includes(e)).length;
  }
  assert.ok(ups > 10, `levels up ${ups}`);
});

test('from 6, once up to 5 is secure, the farmer lets sheep out up to 10', async () => {
  let ten = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const r = await visit(seed, { profile: { age: 6 }, knowledge: secure(5), tasks: { 'add-to': { range: 10, last: 0, visits: 6, mains: 4, low: 0 } } });
    if (r.plan.task?.range !== 10) continue;
    ten += 1;
    const q = r.asked.find((x) => /^N(16|6|4)-/.test(x));
    assert.match(q ?? '', /-10:/, `seed ${seed}: ${r.asked}`);
    const result = r.said.find((l) => /^\w+ were out, \w+ came out\. \w+ sheep\.$/.test(l.text ?? ''));
    assert.ok(result, `seed ${seed}: no result with sheep`);
    const n = result.text.match(/(\w+) sheep\.$/)[1];
    assert.ok(['six', 'seven', 'eight', 'nine', 'ten'].includes(n.toLowerCase()), `seed ${seed}: ${result.text}`);
  }
  assert.ok(ten >= 20, `visits up to 10: ${ten}`);
});
