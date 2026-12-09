// Over the ditch with Piko as teacher (plans/pond-teacher-report.md, section B, decided 9 December 2026): every
// question is a problem tried out in the world and ends with the result said aloud; the guest makes every claim,
// right about half the time, notices what does not fit and names its own mistake only afterwards.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import script from '../src/stations/pond/cross-ditch.js';
import { LINES } from '../src/stations/pond/ditch-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'cross-ditch');
const ALL = model.activity['cross-ditch'].events.flatMap((e) => e.questions);
const EN = LINES.en;
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const GUEST = 'penguin';
const lines = (v) => (Array.isArray(v) ? v : [v]);

// A child for whom every question is open, in an order of its own; answers by chance.
async function visit(seed, { claims = [], first = null, width = 3 + (seed % 3) } = {}) {
  const random = seeded(seed);
  const age = 3 + (seed % 4);
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pond'], random });
  const r0 = seeded(seed * 13 + 1);
  const all = [...ALL].sort(() => r0() - 0.5);
  Object.assign(p, {
    activity: 'cross-ditch', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, width },
    questions: first ? [first, ...all.filter((q) => q !== first)] : all,
  });
  const stage = fakeStage({ answer: (spec, f) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : spec.kind === 'pick' ? spec.ids[Math.floor(r0() * spec.ids.length)] : f(spec)) });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random, claims });
  return { ...r, stage, width, said: stage.log.filter((l) => l.text || l.answer) };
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
  assert.ok(heard.length > 100, `only ${heard.length} claims`);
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
  assert.ok(n > 60, `claims ${n}`);
});

// The result each question ends with, whatever was answered.
const RESULT = {
  'N1-more:recognize': lines(EN.moreThere), 'N1-more:check': lines(EN.moreThere), 'N1-fewer:recognize': lines(EN.fewerHere),
  'M1:do': [EN.thisLonger], 'M1:recognize': lines(EN.reachResult), 'M2:check': lines(EN.rowFits), 'M1:check': lines(EN.reachResult),
};

test('every question ends with its result, the same sentence whatever was answered', async () => {
  const seen = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const { said, asked, width } = await visit(seed);
    const at = said.map((l, i) => [l, i]).filter(([l]) => ['yesno', 'pick', 'number', 'feed'].includes(l.answer)).map(([, i]) => i);
    asked.forEach((q, k) => {
      const type = model.question[q].type;
      const want = RESULT[type] ?? [EN.printsSteps(width)];
      const rest = said.slice(at[k] + 1, type === 'M1:recognize' ? undefined : at[k + 1]).map((l) => l.text);
      assert.ok(rest.some((t) => want.includes(t)), `seed ${seed}: ${type} ended without its result`);
      seen.add(type);
    });
  }
  assert.equal(seen.size, 9, [...seen].join(', '));
});

test('the guest steps in the footprints with the answered number; if it does not fit, they are counted together', async () => {
  let short = 0, long = 0, slips = 0;
  for (let seed = 1; seed <= 200; seed++) {
    for (const first of ALL.filter((q) => ['M5:apply', 'N6:check'].includes(model.question[q].type))) {
      const { said, asked, width } = await visit(seed, { first, width: 3 + (seed % 3) });
      if (!asked.includes(first)) continue;
      const text = said.map((l) => l.text);
      const notYet = text.findIndex((t) => EN.notYet.includes(t)), already = text.findIndex((t) => EN.already.includes(t));
      const counted = said.findIndex((l) => l.answer === 'countAlong');
      const result = text.indexOf(EN.printsSteps(width));
      assert.ok(result > 0, `seed ${seed}: no result`);
      if (notYet < 0 && already < 0) { assert.equal(counted, -1, `seed ${seed}: counted although it fitted`); continue; }
      if (notYet >= 0) short += 1; else long += 1;
      assert.ok(counted > Math.max(notYet, already), `seed ${seed}: not counted together after the guest noticed`);
      assert.equal(text[counted + width + 1], EN.counted(width), `seed ${seed}: the count does not end with the total`);
      const mistake = text.findIndex((t) => [...EN.mistakeCount.skipped, ...EN.mistakeCount.twice].includes(t));
      if (mistake >= 0) { slips += 1; assert.ok(mistake > counted && mistake < result, `seed ${seed}: the guest named its slip too early`); }
    }
  }
  assert.ok(short > 10 && long > 10 && slips > 10, `short ${short}, long ${long}, slips ${slips}`);
});

test('a swapped row is noticed by the guest, swapped back, and the guest names its mix-up afterwards', async () => {
  let swapped = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said, asked } = await visit(seed, { first: 'M2-check' in model.question ? 'M2-check' : ALL.find((q) => model.question[q].type === 'M2:check') });
    const text = said.map((l) => l.text);
    const noticed = text.findIndex((t) => EN.shorterThanBefore.includes(t));
    if (noticed < 0) continue;
    swapped += 1;
    assert.equal(said[noticed].character, GUEST);
    const named = text.findIndex((t) => EN.mistakeRow.includes(t));
    assert.ok(named > noticed && text.slice(named).some((t) => EN.rowFits.includes(t)), `seed ${seed}: ${asked}`);
  }
  assert.ok(swapped > 10, `swapped ${swapped}`);
});

test('the remark about smaller or bigger steps is gone', () => {
  for (const l of Object.values(LINES)) for (const k of ['smallSteps', 'bigSteps', 'mySteps', 'were', 'skipped', 'iCount']) assert.equal(l[k], undefined, k);
});
