// Over the ditch with Piko as teacher (plans/pond-teacher-report.md, section B, decided 9 December 2026): every
// question is a problem tried out in the world and ends with the result said aloud; the guest makes every claim,
// right about half the time, notices what does not fit and names its own mistake only afterwards.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import ditchScript from '../src/stations/pond/cross-ditch.js';
import flowersScript from '../src/stations/pond/pick-flowers.js';
import { LINES } from '../src/stations/pond/ditch-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const SCRIPTS = { 'cross-ditch': ditchScript, 'pick-flowers': flowersScript };
const EN = LINES.en;
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const GUEST = 'penguin';
const lines = (v) => (Array.isArray(v) ? v : [v]);

// A child for whom every question is open, in an order of its own; answers by chance.
async function visit(seed, { claims = [], first = null, id = seed % 2 ? 'cross-ditch' : 'pick-flowers' } = {}) {
  const random = seeded(seed);
  const script = SCRIPTS[id], sm = stateModels.find((s) => s.activity === id);
  const ALL = model.activity[id].events.flatMap((e) => e.questions);
  const age = 3 + (seed % 4);
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pond'], random });
  const r0 = seeded(seed * 13 + 1);
  const all = [...ALL].sort(() => r0() - 0.5);
  Object.assign(p, {
    activity: id, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1 },
    questions: first ? [first, ...all.filter((q) => q !== first)] : all,
  });
  const stage = fakeStage({ answer: (spec, f) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : spec.kind === 'pick' ? spec.ids[Math.floor(r0() * spec.ids.length)] : f(spec)) });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random, claims });
  return { ...r, stage, said: stage.log.filter((l) => l.text || l.answer) };
}

// The claims a visit added to the memory (it keeps the last ten).
function newOnes(before, after) {
  for (let k = Math.min(before.length, after.length); k >= 0; k--) {
    const tail = before.slice(before.length - k);
    if (after.slice(0, k).every((x, i) => x === tail[i])) return after.slice(k);
  }
  return after;
}

test('at the ditch the guest\'s claims are right about half the time, never three alike in a row', async () => {
  let claims = [];
  const heard = [];
  for (let seed = 1; seed <= 300; seed++) {
    const r = await visit(seed, { claims });
    heard.push(...newOnes(claims, r.claims));
    claims = r.claims;
  }
  assert.ok(heard.length > 80, `only ${heard.length} claims`);
  const share = heard.filter(Boolean).length / heard.length;
  assert.ok(share > 0.4 && share < 0.6, `right ${share}`);
  for (let i = 2; i < heard.length; i++) assert.ok(!(heard[i] === heard[i - 1] && heard[i] === heard[i - 2]), `three alike at ${i}`);
});

test('only the guest claims, and asks the child for help; Piko never claims', async () => {
  let n = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said } = await visit(seed);
    said.forEach((l, i) => {
      if (l.answer !== 'yesno') return;
      n += 1;
      assert.equal(said[i - 1].character, GUEST, `seed ${seed}: "${said[i - 1].text}"`);
      assert.equal(said[i - 2].character, GUEST, `seed ${seed}: "${said[i - 2].text}"`);
    });
  }
  assert.ok(n > 40, `claims ${n}`);
});

// The result each question ends with, whatever was answered.
const RESULT = {
  'N1-more:recognize': lines(EN.bigBunch), 'N1-more:check': lines(EN.bigBunch),
  'M1:do': [EN.thisLonger], 'M1:recognize': lines(EN.reachResult), 'M1:check': lines(EN.reachResult),
};

test('every question ends with its result, the same sentence whatever was answered', async () => {
  const seen = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const { said, asked } = await visit(seed);
    const at = said.map((l, i) => [l, i]).filter(([l]) => ['yesno', 'pick', 'number', 'feed'].includes(l.answer)).map(([, i]) => i);
    asked.forEach((q, k) => {
      const type = model.question[q].type;
      const rest = said.slice(at[k] + 1, type === 'M1:recognize' ? undefined : at[k + 1]).map((l) => l.text);
      assert.ok(rest.some((t) => RESULT[type].includes(t)), `seed ${seed}: ${type} ended without its result`);
      seen.add(type);
    });
  }
  assert.equal(seen.size, 5, [...seen].join(', '));
});

test('flowers picked where there are fewer: the guest notices the tiny bunch, Piko shows both meadows, and we go over', async () => {
  let fewer = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { said } = await visit(seed, { id: 'pick-flowers' });
    const text = said.map((l) => l.text);
    const tiny = text.findIndex((t) => EN.tinyBunch.includes(t));
    if (tiny < 0) continue;
    fewer += 1;
    assert.equal(said[tiny].character, GUEST);
    const lots = text.findIndex((t) => EN.lotsThere.includes(t));
    const big = text.findIndex((t) => EN.bigBunch.includes(t));
    assert.ok(tiny < lots && lots < big, `seed ${seed}`);
    assert.equal(said[big].character, 'piko');
  }
  assert.ok(fewer > 20, `fewer ${fewer}`);
});

test('the footprints, the row and the side with fewer flowers are gone', () => {
  for (const l of Object.values(LINES)) for (const k of ['smallSteps', 'bigSteps', 'printsSteps', 'notYet', 'rowFits', 'mistakeRow', 'fewerHere', 'leaveHere']) assert.equal(l[k], undefined, k);
});
