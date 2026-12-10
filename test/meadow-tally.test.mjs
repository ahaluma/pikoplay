// Reading the farmer's lines on the meadow (G12 tally chart, a level up from 6; plans/fehlende-faehigkeiten-
// bericht.md): in the evening the animals go into the shed. How many does the farmer's tally say? The farmer closes
// the door after that many; one still outside, or the door open and nobody coming, shows how it fits.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SCRIPTS } from '../src/stations/pasture/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pasture/meadow-phrasings.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

async function run(seed, { q = 'G12:recognize', age = 7, answer, lang = 'en' } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed * 7919);
    const p = plan(model, { age, anchors: { 'number-words': { low: 2, high: 3 } }, knowledge: {} }, { random, stations: ['pasture'] });
    Object.assign(p, { activity: 'meadow', group: age < 6 ? 'big' : 'school', most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range: 10, animals: 7 + (seed % 4), kind: 'sheep' }, range: 10, questions: ['N16-10:predict', q] });
    delete p.task;
    const stage = fakeStage({ answer });
    let shed = null;
    const script = SCRIPTS.meadow;
    const scene = script.events['meadow.tally'];
    const watched = { ...script, events: { ...script.events, 'meadow.tally': { ...scene, reveal: async (ctx, r) => { await scene.reveal(ctx, r); shed = { out: ctx.v.on.length, tally: ctx.v.tally, n: ctx.facts.n }; } } } };
    const r = await playVisit({ model, sm: stateModels.find((s) => s.activity === 'meadow'), plan: p, script: watched, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, shed, lines: stage.log.filter((l) => l.text).map((l) => l.text) };
  } finally {
    setLanguage('en');
  }
}

test('the meadow\'s own wording of the tally follows the rules', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'meadow', TERMS), []);
});

test('the lines are read: every answer is played out at the shed door, then all are in and Piko says it once', async () => {
  let played = 0, outside = 0, open = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    if (!r.events.includes('meadow.tally')) continue;
    played += 1;
    assert.equal(r.shed.out, 0, `seed ${seed}: some are still out`);
    assert.equal(r.shed.tally, 0, `seed ${seed}: the lines are still there`);
    const result = r.lines.filter((t) => /^\w+ lines, \w+ sheep\. All are in\.$/.test(t));
    assert.equal(result.length, 1, `seed ${seed}`);
    if (r.lines.some((t) => /still outside/.test(t))) outside += 1;
    if (r.lines.some((t) => /nobody (else is coming|is left)/.test(t))) open += 1;
  }
  assert.ok(played > 10 && outside > 1 && open > 1, `played ${played}, outside ${outside}, open ${open}`);
});

test('the guest\'s reading is right about half the time; its mistake is forgetting the lines across', async () => {
  let all = 0, right = 0, named = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const r = await run(seed, { q: 'G12:check', answer: (spec, first) => (spec.kind === 'yesno' ? true : first(spec)) });
    const a = r.answers.find((x) => x.question === 'G12:check');
    if (!a) continue;
    all += 1;
    if (a.correct) { right += 1; continue; }
    if (r.lines.some((t) => /lines that go across|forgot the lines across/.test(t))) named += 1;
  }
  assert.ok(all > 15, `asked ${all}`);
  assert.ok(right > all * 0.2 && right < all * 0.8, `right ${right} of ${all}`);
  assert.equal(named, all - right);
});

test('not for the younger ones without a plan that asks for it', async () => {
  for (let seed = 1; seed <= 15; seed++) assert.ok(!(await run(seed, { age: 5.5 })).events.includes('meadow.tally'));
});
