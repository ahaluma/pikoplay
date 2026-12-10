// The race to the tree at the pasture (new, plans/fehlende-faehigkeiten-bericht.md, N3) played through the visit
// runner with a fake stage: one stone for each number, every number word lights one; the guest gets stuck or counts
// the whole row and asks; every answer is played out by the stones (go too early, or the stones run out); at last
// everybody runs and Piko says the whole row once. Up, with ten stones: like a rocket, from ten down (G4).
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import race from '../src/stations/pasture/race.js';
import { SCRIPTS } from '../src/stations/pasture/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pasture/race-phrasings.js';
import { LINES } from '../src/stations/pasture/race-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const ID = 'race';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const RANGE = (age) => (age < 4 ? 3 : age < 5 ? 5 : 10);
// The child takes the first number card and believes every claim.
const WRONG = (spec, first) => (spec.kind === 'yesno' ? true : first(spec));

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
    let after = null;
    const watched = { ...race, end: async (ctx) => { after = { lit: ctx.v.lit, stones: ctx.v.stones.length, runs: ctx.v.runs }; await race.end(ctx); } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}
const lines = (r) => r.said.filter((l) => l.text).map((l) => l.text);

test('the race is a script of the pasture, and every event stages its questions', () => {
  assert.equal(SCRIPTS[ID], race);
  assert.ok(model.stations.find((s) => s.id === 'pasture').setup.activities.includes(ID));
  for (const e of model.activity[ID].events) {
    const scene = race.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the race\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, ID, TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, l] of Object.entries(LINES)) assert.deepEqual(Object.keys(l).sort(), keys, code);
});

test('200 races end with every stone lit, everybody ran, and Piko says the whole row once', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    assert.equal(r.events[0], 'race.count', `seed ${seed}`);
    assert.equal(r.after.lit, r.after.stones, `seed ${seed}: ${r.after.lit} of ${r.after.stones} stones lit`);
    assert.ok(r.after.runs >= 1, `seed ${seed}: nobody ran`);
    const n = r.after.stones;
    assert.ok([3, 5, 10].includes(n), `seed ${seed}: ${n} stones`);
    const results = lines(r).filter((t) => /^One, .*, go\. Every stone was lit\.$/.test(t));
    assert.equal(results.length, 1, `seed ${seed}: ${results}`);
    assert.equal(results[0].split(',').length - 1, n, `seed ${seed}: ${results[0]}`);
    // The player's character only asks or says the child's answer.
    for (const l of r.said.filter((x) => x.character === 'fox' && x.text)) assert.match(l.text, /\?$|^\w+!$|right\.$/, `seed ${seed}: ${l.text}`);
  }
  assert.deepEqual([...asked].sort(), ['G4:do', 'N3:check', 'N3:do']);
});

test('the stones play out every answer: go too early, or the stones run out; then Piko counts slowly', async () => {
  let early = 0, out = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const r = await run(seed, { only: [`N3-${RANGE(3 + (seed % 4))}:do`], answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    const a = r.answers.find((x) => /^N3-/.test(x.question));
    if (!a || a.correct) continue;
    const t = lines(r);
    const shown = t.findIndex((x) => /not every stone is lit|still dark stones|not at \w+ yet|isn't \w+ yet/i.test(x));
    const slow = t.findIndex((x) => /count slowly/.test(x));
    assert.ok(shown > 0 && slow > shown, `seed ${seed}: ${t.slice(6, 24).join(' | ')}`);
    if (/not at|isn't/.test(t[shown])) out += 1; else early += 1;
  }
  assert.ok(early > 3 && out > 3, `go too early ${early}, stones ran out ${out}`);
});

test('the guest counts the whole row right about half the time; a number left out or said twice shows', async () => {
  let right = 0, skip = 0, twice = 0, all = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const age = 4 + (seed % 3);
    const r = await run(seed, { age, only: [`N3-${RANGE(age)}:check`], answer: WRONG });
    const a = r.answers.find((x) => /^N3-.*:check/.test(x.question));
    if (!a) continue;
    all += 1;
    const t = lines(r);
    if (a.expected === true || a.correct) { right += 1; continue; }
    if (t.some((x) => /^Oh, I forgot|^Oops, I left out/.test(x))) { skip += 1; assert.ok(t.some((x) => /dark stones|Not every stone is lit/.test(x)), `seed ${seed}`); }
    if (t.some((x) => /twice\.$/.test(x))) { twice += 1; assert.ok(t.some((x) => /has no stone|no stone left/.test(x)), `seed ${seed}`); }
  }
  assert.ok(all > 60, `asked ${all}`);
  assert.ok(right > all * 0.25 && right < all * 0.75, `right ${right} of ${all}`);
  assert.ok(skip > 3 && twice > 3, `skip ${skip}, twice ${twice}`);
});

test('like a rocket: with ten stones the race back counts down, and every answer is played out', async () => {
  let asked = 0, slow = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { age: 6, range: 10, only: ['N3-10:do', 'G4:do'], answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    if (!r.asked.includes('G4:do')) continue;
    asked += 1;
    const t = lines(r);
    assert.ok(t.some((x) => /^Ten, nine, eight, seven, six, five, four, three, two, one, go\. Every stone was lit\.$/.test(x)), `seed ${seed}`);
    if (!r.answers.find((x) => x.question === 'G4:do')?.correct) slow += 1;
  }
  assert.ok(asked > 20 && slow > 3, `asked ${asked}, counted slowly ${slow}`);
  // No rocket with three or five stones.
  for (let seed = 1; seed <= 20; seed++) assert.ok(!(await run(seed, { age: 4, range: 5, only: ['N3-5:do', 'G4:do'] })).events.includes('race.rocket'));
});

test('the German is German: every line of a German race is in the German lines or the shared German', async () => {
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const t of lines(r)) assert.doesNotMatch(t, /\b(the|and|stone|count|go|is|we)\b/i, `seed ${seed}: ${t}`);
  }
});
