// Feeding at the pasture as a ladder (plans/hauptaufgabe-stufen-konzept.md, src/stations/one-each.js): every animal
// gets one piece of apple. The visit starts on the level of the child's ladder for "one for each", which it shares
// with the pond, ends with every animal fed, and only then, once the main task is secure, several come or go.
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
const UPS = ['meadow.several-come', 'meadow.several-go'];
const KINDS = ['sheep', 'cows', 'blackbirds'];

// The main task secure up to `top`: three of four without going down, on two days, from both views.
function secure(top) {
  let k = {};
  for (const r of [3, 5, 10].filter((x) => x <= top)) {
    for (const [p, day] of [['apply', 'd1'], ['check', 'd1'], ['apply', 'd2']]) k = recordKnowledge(model, k, `N8-same-${r}:${p}`, true, day, { level: 0 });
  }
  return k;
}

// One visit as the frame plays it: the controller's plan for this child, made at the pasture's feeding.
async function visit(seed, state, { answer } = {}) {
  const random = seeded(seed);
  const child = { age: state.profile.age, anchors: {}, knowledge: state.knowledge ?? {}, tasks: state.tasks ?? {} };
  let p = null;
  for (let s = seed; !p || p.activity !== 'meadow'; s += 1000) p = plan(model, child, { random: seeded(s), stations: ['pasture'] });
  p.setup = { ...p.setup, guests: 1, kind: KINDS[seed % 3] };
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script: SCRIPTS.meadow, stage, cast: { player: 'fox', guest: 'bear' }, state, day: '2027-01-01', random });
  return { ...r, plan: p, said: stage.log.filter((l) => l.text || l.answer), stage };
}

const levelOf = (q) => (/^N8-same/.test(q) ? 0 : /^N6-/.test(q) ? 1 : 2);

test('the first visit starts on the entry level of the age, and the ladder is the one of the pond', async () => {
  for (const [age, level] of [[3, 2], [4, 1], [5, 1], [6, 0]]) {
    const r = await visit(age, { profile: { age } });
    assert.equal(r.events[0], 'meadow.feed');
    assert.equal(levelOf(r.asked[0]), level, `age ${age}: ${r.asked}`);
  }
  // Known at the pond is known here: the same type, the same state.
  assert.equal(meadow.type, model.mainTask['feed-ducks'].type);
});

test('every feeding ends with every animal fed, nothing left on the fence, and one result', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const age = 3 + (seed % 4);
    const r0 = seeded(seed * 7 + 3);
    const r = await visit(seed, { profile: { age } }, { answer: (spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[0] : first(spec)) });
    // The feeding is over when the first level up begins (or the visit ends).
    const end = r.said.findIndex((l) => /going to the shed|want to go back in|flapping|about to fly|still standing in the door|want to come out|coming|more blackbirds/i.test(l.text ?? ''));
    const feeding = end < 0 ? r.said : r.said.slice(0, end);
    const results = feeding.filter((l) => /^(One (sheep|cow|blackbird), one (piece|berry)\.|\w+ (sheep|cows|blackbirds), \w+ (pieces|berries)\. One for each\.)$/.test(l.text ?? ''));
    assert.equal(results.length, 1, `seed ${seed}: ${results.map((l) => l.text)}`);
    assert.equal(results[0].character, 'piko');
    assert.equal(typeof r.solvedAt, 'number');
  }
});

test('several come or go only once the main task is secure, from 4; the farmer from 5½ and up to 5', async () => {
  assert.deepEqual(upOf(model, meadow, { age: 4, knowledge: {} }), []);
  assert.deepEqual(upOf(model, meadow, { age: 3, knowledge: secure(3) }), []);
  assert.deepEqual(upOf(model, meadow, { age: 4, knowledge: secure(3) }), UPS);
  assert.deepEqual(upOf(model, meadow, { age: 5.5, knowledge: secure(5) }), [...UPS, 'all-there']);
  // A child who does not know the main task yet only feeds.
  for (let seed = 1; seed <= 30; seed++) {
    const r = await visit(seed, { profile: { age: 4 + (seed % 3) } });
    assert.deepEqual(r.events, ['meadow.feed'], `seed ${seed}`);
  }
  // Once it is secure, they come.
  let ups = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const r = await visit(seed, { profile: { age: 5 }, knowledge: secure(5), tasks: { 'one-each': { range: 5, last: 0, visits: 4, mains: 3, low: 0 } } });
    assert.equal(r.events[0], 'meadow.feed');
    ups += r.events.filter((e) => UPS.includes(e)).length;
  }
  assert.ok(ups > 10, `levels up ${ups}`);
});
