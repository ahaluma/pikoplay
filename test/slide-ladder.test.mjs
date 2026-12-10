// A mat for everybody in the line (8c) as a ladder of "one for each" (plans/hauptaufgabe-stufen-konzept.md,
// src/stations/one-each.js): the visit starts on the level of the child's ladder, ends with every child holding a
// mat and nothing left by the box, and one coming or going only follows once the main task is secure.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan, recordKnowledge } from '../src/core/controller.js';
import { upOf } from '../src/core/main-task.js';
import { playVisit } from '../src/play/visit.js';
import { SLIDE_SCRIPTS } from '../src/stations/playground/queue-slide.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const mats = model.mainTask['slide-mats'];
const sm = stateModels.find((s) => s.activity === 'slide-mats');
const UPS = ['slide-mats.go', 'slide-mats.come'];

function secure(top) {
  let k = {};
  for (const r of [3, 5].filter((x) => x <= top)) {
    for (const [p, day] of [['apply', 'd1'], ['check', 'd1'], ['apply', 'd2']]) k = recordKnowledge(model, k, `N8-same-${r}:${p}`, true, day, { level: 0 });
  }
  return k;
}

// The controller's plan for this child, made at the mats (the playground's other stations are left aside).
async function visit(seed, state, { answer } = {}) {
  const random = seeded(seed);
  const child = { age: state.profile.age, anchors: {}, knowledge: state.knowledge ?? {}, tasks: state.tasks ?? {} };
  let p = null;
  for (let s = seed, i = 0; (!p || p.activity !== 'slide-mats') && i < 200; s += 1000, i++) p = plan(model, child, { random: seeded(s), stations: ['playground'] });
  assert.equal(p.activity, 'slide-mats');
  p.setup = { ...p.setup, guests: 1 };
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script: SLIDE_SCRIPTS['slide-mats'], stage, cast: { player: 'fox', guest: 'bear' }, state, day: '2027-01-01', random });
  return { ...r, plan: p, stage, said: stage.log.filter((l) => l.text || l.answer) };
}

test('the first visit starts counting at 3 and with the number at 4', async () => {
  const levelOf = (q) => (/^N8-same/.test(q) ? 0 : /^N6-/.test(q) ? 1 : 2);
  for (const [age, level] of [[3, 2], [4, 1]]) {
    const r = await visit(age, { profile: { age } });
    assert.equal(r.events[0], 'slide-mats.mats');
    assert.equal(levelOf(r.asked[0]), level, `age ${age}: ${r.asked}`);
  }
});

test('the first mats end with every child holding one, nothing left by the box, and one result', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const age = 3 + (seed % 2);
    const r0 = seeded(seed * 5 + 1);
    const r = await visit(seed, { profile: { age } }, { answer: (spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options.at(-1) : first(spec)) });
    assert.deepEqual(r.events, ['slide-mats.mats'], `seed ${seed}`);
    const results = r.said.filter((l) => /^(One child, one mat|\w+ children, \w+ mats)\.$/.test(l.text ?? ''));
    assert.equal(results.length, 1, `seed ${seed}`);
    assert.equal(results[0].character, 'piko');
    assert.equal(typeof r.solvedAt, 'number');
  }
});

test('one goes or comes only once the main task is secure up to 3, from 4', async () => {
  assert.deepEqual(upOf(model, mats, { age: 3, knowledge: secure(3) }), []);
  assert.deepEqual(upOf(model, mats, { age: 4, knowledge: {} }), []);
  assert.deepEqual(upOf(model, mats, { age: 4, knowledge: secure(3) }), UPS);
  let ups = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const r = await visit(seed, { profile: { age: 4 }, knowledge: secure(3), tasks: { 'one-each': { range: 3, last: 0, visits: 4, mains: 3, low: 0 } } });
    assert.equal(r.events[0], 'slide-mats.mats');
    ups += r.events.filter((e) => UPS.includes(e)).length;
  }
  assert.ok(ups > 10, `levels up ${ups}`);
});
