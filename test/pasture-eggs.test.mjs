// The eggs in the hen house at the pasture (new, plans/fehlende-faehigkeiten-bericht.md, N14) played through the
// visit runner with a fake stage: so many eggs together, some here, how many under the hen? Every answer is played
// out by the places kept in the carton; at last all eggs are in the carton and Piko says the split once. Up: seven
// eggs for a cake (N5 up to 10), and how many more to make ten (G2).
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import eggs from '../src/stations/pasture/eggs.js';
import { SCRIPTS } from '../src/stations/pasture/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pasture/egg-phrasings.js';
import { LINES } from '../src/stations/pasture/egg-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const ID = 'eggs';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const RANGE = (age) => (age < 4 ? 3 : age < 6 ? 5 : 10);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? true : first(spec));
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', range = RANGE(age), only = null } = {}) {
  setLanguage(lang);
  const sm = stateModels.find((s) => s.activity === ID), activity = model.activity[ID];
  try {
    const random = seeded(seed * 7919);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pasture'], random });
    const all = only ?? activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, { activity: ID, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range }, range, questions: all });
    delete p.task;
    const stage = fakeStage({ answer });
    let after = null, collected = null;
    const watched = {
      ...eggs,
      events: { ...eggs.events, 'eggs.collect': { ...eggs.events['eggs.collect'], solved: async (ctx, l) => { await eggs.events['eggs.collect'].solved(ctx, l); collected = { total: ctx.facts.total, a: ctx.facts.a, h: ctx.facts.h, inCarton: ctx.v.inCarton.length, left: ctx.v.nests.flat().length, rings: ctx.v.rings.length }; } } },
      end: async (ctx) => { after = { inCarton: ctx.v.inCarton.length, cap: ctx.v.cap }; await eggs.end(ctx); },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, collected, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}
const lines = (r) => r.said.filter((l) => l.text).map((l) => l.text);

test('the hen house is a script of the pasture, and every event stages its questions', () => {
  assert.equal(SCRIPTS[ID], eggs);
  assert.ok(model.stations.find((s) => s.id === 'pasture').setup.activities.includes(ID));
  for (const e of model.activity[ID].events) {
    const scene = eggs.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the hen house\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, ID, TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, l] of Object.entries(LINES)) assert.deepEqual(Object.keys(l).sort(), keys, code);
});

test('200 visits end with every egg in the carton, and Piko says the split once', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    assert.equal(r.events[0], 'eggs.collect', `seed ${seed}`);
    const c = r.collected;
    assert.ok(c, `seed ${seed}: not collected`);
    assert.equal(c.inCarton, c.total, `seed ${seed}: ${c.inCarton} of ${c.total} in the carton`);
    assert.equal(c.left, 0, `seed ${seed}: eggs left in a nest`);
    assert.equal(c.rings, 0, `seed ${seed}: rings left`);
    assert.ok(c.a >= 2 && c.h >= 1, `seed ${seed}: ${c.a} and ${c.h}`);
    const result = `${NUMBER[c.a].replace(/^./, (x) => x.toUpperCase())} and ${NUMBER[c.h]}, that is ${NUMBER[c.total]} eggs.`;
    assert.equal(lines(r).filter((t) => t === result).length, 1, `seed ${seed}: ${result}`);
    for (const l of r.said.filter((x) => x.character === 'fox' && x.text)) assert.match(l.text, /\?$|under the hen\.$|in the nest\.$|right\.$|more\.$/, `seed ${seed}: ${l.text}`);
  }
  assert.deepEqual([...asked].sort(), ['G2:recognize', 'N14:check', 'N14:predict', 'N4:do', 'N5:do', 'N6:recognize']);
});

test('the places kept in the carton play out every answer, and then we look one level lower', async () => {
  let more = 0, empty = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const age = 4 + (seed % 3);
    const r = await run(seed, { age, only: [`N14-${RANGE(age)}:predict`, `N6-${RANGE(age)}:recognize`, `N4-${RANGE(age)}:do`], answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    const a = r.answers.find((x) => /^N14-/.test(x.question));
    if (!a || a.correct) continue;
    const t = lines(r);
    const shown = t.findIndex((x) => /more eggs than places|an egg has no place|a place stays empty|not enough eggs/i.test(x));
    assert.ok(shown > 0, `seed ${seed}: ${t.slice(6, 16).join(' | ')}`);
    assert.ok(r.asked.length >= 2, `seed ${seed}: no level lower`);
    if (/more|no place/.test(t[shown])) more += 1; else empty += 1;
  }
  assert.ok(more > 3 && empty > 3, `more eggs ${more}, empty places ${empty}`);
});

test('the guest\'s claim is right about half the time; its mistakes are the eggs here again, or one off', async () => {
  let right = 0, all = 0, named = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const age = 5 + (seed % 2);
    const r = await run(seed, { age, only: [`N14-${RANGE(age)}:check`, `N6-${RANGE(age)}:recognize`], answer: WRONG });
    const a = r.answers.find((x) => /^N14-.*:check/.test(x.question));
    if (!a) continue;
    all += 1;
    if (a.correct) { right += 1; continue; }
    if (lines(r).some((x) => /^(Oh, I counted the ones here again|Oops, those were the eggs|Oh, I just guessed|Oops, I only guessed)/.test(x))) named += 1;
  }
  assert.ok(all > 60, `asked ${all}`);
  assert.ok(right > all * 0.25 && right < all * 0.75, `right ${right} of ${all}`);
  assert.equal(named, all - right);
});

test('seven for a cake and ten in the carton: the eggs show every answer, and the result is said', async () => {
  let cake = 0, ten = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { age: 6, range: 10, only: ['N5-10:do', 'G2:recognize'], answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    const t = lines(r);
    if (r.asked.includes('N5-10:do')) { cake += 1; assert.ok(t.some((x) => /^\w+ eggs for the cake\.$/.test(x)), `seed ${seed}`); }
    if (r.asked.includes('G2:recognize')) { ten += 1; assert.ok(t.some((x) => /^\w+ and \w+, that is ten\.$/.test(x)), `seed ${seed}`); assert.equal(r.after.inCarton, 10, `seed ${seed}`); }
  }
  assert.ok(cake > 10 && ten > 10, `cake ${cake}, ten ${ten}`);
  // No level up for the youngest.
  for (let seed = 1; seed <= 20; seed++) assert.ok(!(await run(seed, { age: 3, only: ['N5-10:do', 'G2:recognize', 'N4-3:do'] })).events.some((e) => e !== 'eggs.collect'));
});

test('the German is German', async () => {
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const t of lines(r)) assert.doesNotMatch(t, /\b(the|and|egg|eggs|hen|is|we|are)\b/i, `seed ${seed}: ${t}`);
  }
});
