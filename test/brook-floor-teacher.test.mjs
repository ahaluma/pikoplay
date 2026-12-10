// Mending the floor with Piko as teacher (plans/brook-teacher-report.md, section B, decided 10 December 2026):
// every answer is tried out and ends with its result said by Piko; the guest tries first and notices what does not
// fit, and the child counts with Piko.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import script from '../src/stations/brook/mend-floor.js';
import { LINES } from '../src/stations/brook/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'mend-floor');
const ALL = model.activity['mend-floor'].events.flatMap((e) => e.questions);
const EN = LINES.en;
const GUEST = 'bear';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const typeOf = (q) => model.question[q].type;
const withType = (t) => ALL.find((q) => typeOf(q) === t);

async function visit(seed, { first = null, hole = 2 + (seed % 4) } = {}) {
  const random = seeded(seed);
  const age = 3 + (seed % 4);
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['brook'], random });
  const r0 = seeded(seed * 11 + 5);
  const all = [...ALL].sort(() => r0() - 0.5);
  Object.assign(p, {
    activity: 'mend-floor', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range: 3, hole },
    questions: first ? [first, ...all.filter((q) => q !== first)] : all,
  });
  const stage = fakeStage({ answer: (spec, f) => (spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : spec.kind === 'pick' ? spec.ids[Math.floor(r0() * spec.ids.length)] : f(spec)) });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
  return { ...r, stage, said: stage.log.filter((l) => l.text || l.answer) };
}

const RESULT = {
  'M1:predict': (t) => t === EN.reachesLong,
  'M5:predict': (t) => /^(Two|Three|Four|Five) boards fit in\.$/.test(t),
};

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log, { seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every floor question ends with its result, said by Piko, whatever was answered', async () => {
  for (const t of Object.keys(RESULT)) {
    let seen = 0;
    for (let seed = 1; seed <= 40; seed++) {
      const first = withType(t);
      const { said, asked } = await visit(seed, { first });
      if (!asked.includes(first)) continue;
      seen += 1;
      const at = said.findIndex((l) => ['pick', 'number'].includes(l.answer));
      const r = said.find((l, k) => k > at && l.text && RESULT[t](l.text));
      assert.ok(r, `${t} seed ${seed}`);
      assert.equal(r.character, 'piko', `${t} seed ${seed}`);
    }
    assert.ok(seen > 10, t);
  }
});

test('the guest notices a hole or a board left over, and the places are counted together before the result', async () => {
  let n = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { said, asked } = await visit(seed, { first: withType('M5:predict') });
    if (!asked.includes(withType('M5:predict'))) continue;
    const text = said.map((l) => l.text);
    const notice = text.findIndex((t) => EN.noticeHole.includes(t) || /left over\.$/.test(t ?? ''));
    if (notice < 0) continue;
    n += 1;
    assert.equal(said[notice].character, GUEST);
    assert.ok(said.slice(notice).some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    assert.ok(text.slice(notice).some((t) => /places\.$/.test(t ?? '')), `seed ${seed}`);
  }
  assert.ok(n > 15, `noticed ${n}`);
});

test('the visit ends with both sub-tasks brought together: "Long enough, and three boards. The hole is closed."', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const { said, events } = await visit(seed);
    const text = said.map((l) => l.text).filter(Boolean);
    const long = events.includes('mend-floor.board');
    assert.ok(text.some((t) => (long ? /^Long enough, and \w+ boards\. The hole is closed\.$/ : /^\w+ boards\. The hole is closed\.$/).test(t)), `seed ${seed}: ${text.join(' | ')}`);
    assert.ok(text.some((t) => EN.holdsNow.includes(t)), `seed ${seed}: no closing line`);
  }
});

test('the short board: it falls in, the guest says it must lie on both beams, then side by side, then we try the other one', async () => {
  let levels = 0, sides = 0, other = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const random = seeded(seed);
    const age = 3 + (seed % 4);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['brook'], random });
    Object.assign(p, { activity: 'mend-floor', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range: 3, hole: 3 }, questions: [withType('M1:predict'), withType('M5:predict')] });
    // The short board (it comes out of the box second, so its id sorts second) again and again, for a
    // seed-given number of picks; then the long one.
    let picks = 0;
    const stage = fakeStage({ answer: (spec, f) => {
      if (spec.kind !== 'pick') return f(spec);
      picks += 1;
      return spec.ids[picks <= 1 + (seed % 4) ? 1 : 0];
    } });
    await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
    const text = stage.log.filter((l) => l.text).map((l) => l.text);
    const fell = text.findIndex((t) => EN.fellIn.includes(t));
    if (fell < 0) continue;
    const beams = text.findIndex((t, j) => j > fell && EN.bothBeams.includes(t));
    assert.ok(beams > fell, `seed ${seed}: ${text.slice(fell).join(' | ')}`);
    levels += 1;
    if (text.some((t) => EN.sideBySide.includes(t))) sides += 1;
    if (text.some((t) => EN.tryOther.includes(t))) other += 1;
    const end = text.findIndex((t, j) => j > beams && t === EN.reachesLong);
    assert.ok(end > beams, `seed ${seed}: no result`);
  }
  assert.ok(levels > 10 && sides > 0 && other > 0, `levels ${levels}, sides ${sides}, other ${other}`);
});
