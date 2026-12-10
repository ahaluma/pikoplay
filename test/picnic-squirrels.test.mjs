// Nuts for the squirrels at the picnic (new, plans/fehlende-faehigkeiten-bericht.md, N8 fewer) played through the
// visit runner with a fake stage: which squirrel has fewer nuts? It gets the next nut. Every answer is played out
// (a cross squirrel, a nut still lying by the row, nuts left over side by side); at the end both have the same and
// Piko says it once.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import squirrels, { PAIRS } from '../src/stations/picnic/squirrels.js';
import { SCRIPTS } from '../src/stations/picnic/index.js';
import PHRASINGS, { TERMS } from '../src/stations/picnic/squirrel-phrasings.js';
import { LINES } from '../src/stations/picnic/squirrel-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const ID = 'squirrels', EVENT = 'squirrels.fewer';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const RANGE = (age) => (age < 4 ? 3 : age < 6 ? 5 : 10);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? true : spec.kind === 'pick' ? spec.ids[1] : first(spec));
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', range = RANGE(age), only = null } = {}) {
  setLanguage(lang);
  const sm = stateModels.find((s) => s.activity === ID), activity = model.activity[ID];
  try {
    const random = seeded(seed * 7919);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['picnic'], random });
    const all = only ?? activity.events.flatMap((e) => e.questions).filter((q) => q.includes(`-${range}:`)).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, { activity: ID, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range }, range, questions: all });
    delete p.task;
    const stage = fakeStage({ answer });
    let done = null;
    const scene = squirrels.events[EVENT];
    const watched = {
      ...squirrels,
      events: { [EVENT]: { ...scene, solved: async (ctx, l) => { await scene.solved(ctx, l); done = { few: ctx.facts.few, many: ctx.facts.many, r: ctx.facts.r, piles: ctx.v.pile.map((x) => x.length), look: [...ctx.v.look], fj: ctx.facts.fj }; } } },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, done, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}
const lines = (r) => r.said.filter((l) => l.text).map((l) => l.text);

test('the squirrels are a script of the picnic, and every question is staged', () => {
  assert.equal(SCRIPTS[ID], squirrels);
  assert.ok(model.stations.find((s) => s.id === 'picnic').setup.activities.includes(ID));
  for (const e of model.activity[ID].events) {
    const scene = squirrels.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the squirrels\' own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, ID, TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, l] of Object.entries(LINES)) assert.deepEqual(Object.keys(l).sort(), keys, code);
});

test('200 visits end with both squirrels having the same, and Piko says it once', async () => {
  const asked = new Set();
  let wideFewer = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    assert.equal(r.events[0], EVENT, `seed ${seed}`);
    const d = r.done;
    assert.ok(d, `seed ${seed}: not solved`);
    assert.ok(PAIRS[d.r].some(([a, b]) => a === d.few && b === d.many), `seed ${seed}: ${d.few} and ${d.many} in range ${d.r}`);
    assert.deepEqual(d.piles, [d.many, d.many], `seed ${seed}: piles ${d.piles}`);
    if (d.look[d.fj] === 'wide') wideFewer += 1;
    const result = `Now both have ${NUMBER[d.many]} nuts.`;
    assert.equal(lines(r).filter((t) => t === result).length, 1, `seed ${seed}: ${result}`);
    // The player's character only asks, or says the child's answer.
    for (const l of r.said.filter((x) => x.character === 'fox' && x.text)) assert.match(l.text, /\?$|^(This|That) one\.$|nuts?\.$|right\.$/, `seed ${seed}: ${l.text}`);
  }
  assert.deepEqual([...asked].sort(), ['N4:do', 'N6:recognize', 'N8-fewer:check', 'N8-fewer:recognize']);
  // Neither look gives it away: the spread pile has fewer about half the time.
  assert.ok(wideFewer > 60 && wideFewer < 140, `spread pile fewer ${wideFewer} of 200`);
});

test('a nut for the squirrel with more makes the other one cross, and then we look one level lower', async () => {
  let shown = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const age = 5 + (seed % 2), R = RANGE(age);
    const r = await run(seed, { age, only: [`N8-fewer-${R}:recognize`, `N6-${R}:recognize`, `N4-${R}:do`], answer: (spec, first) => (spec.kind === 'pick' ? spec.ids[seed % 2] : first(spec)) });
    const a = r.answers.find((x) => /^N8-fewer-/.test(x.question));
    assert.ok(a, `seed ${seed}`);
    if (a.correct) continue;
    const t = lines(r);
    assert.ok(t.some((x) => /looks cross|is grumbling/.test(x)), `seed ${seed}: ${t.slice(6, 14).join(' | ')}`);
    assert.ok(r.asked.length >= 2, `seed ${seed}: no level lower`);
    shown += 1;
  }
  assert.ok(shown > 15, `shown ${shown}`);
});

test('how many in the spread pile: the row shows every answer', async () => {
  let more = 0, fewer = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { age: 5, only: ['N6-5:recognize', 'N4-5:do'], answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    const a = r.answers.find((x) => /^N6-/.test(x.question));
    if (!a || a.correct) continue;
    const t = lines(r);
    if (t.some((x) => /still a nut lying there|there are more/.test(x))) more += 1;
    else if (t.some((x) => /not that many|run out of nuts/.test(x))) fewer += 1;
    else assert.fail(`seed ${seed}: ${t.join(' | ')}`);
    assert.ok(r.asked.includes('N4-5:do'), `seed ${seed}: no count`);
  }
  assert.ok(more > 3 && fewer > 3, `more ${more}, fewer ${fewer}`);
});

test('the guest\'s claim is right about half the time, and it names its mistake', async () => {
  let right = 0, all = 0, named = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const age = 5 + (seed % 2), R = RANGE(age);
    const r = await run(seed, { age, only: [`N8-fewer-${R}:check`, `N6-${R}:recognize`], answer: WRONG });
    const a = r.answers.find((x) => /^N8-fewer-.*:check/.test(x.question));
    if (!a) continue;
    all += 1;
    if (a.correct) { right += 1; continue; }
    if (lines(r).some((x) => /^(Oh, I only looked at how small|Oops, the little pile fooled me)/.test(x))) named += 1;
  }
  assert.ok(all > 60, `asked ${all}`);
  assert.ok(right > all * 0.25 && right < all * 0.75, `right ${right} of ${all}`);
  assert.equal(named, all - right);
});

test('when counting does not fit, Piko lays the nuts side by side and the nuts left over show it', async () => {
  for (let seed = 1; seed <= 20; seed++) {
    const r = await run(seed, { age: 4, only: ['N4-5:do'], answer: (spec, first) => (spec.kind === 'countAlong' ? { counted: 0 } : first(spec)) });
    const t = lines(r);
    assert.ok(t.some((x) => /^(One nut is|\w+ nuts are) left over here\./.test(x)), `seed ${seed}: ${t.join(' | ')}`);
    assert.deepEqual(r.done.piles, [r.done.many, r.done.many]);
  }
});

test('the German is German', async () => {
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const t of lines(r)) assert.doesNotMatch(t, /\b(the|and|nut|nuts|squirrel|is|we|are|one)\b/i, `seed ${seed}: ${t}`);
  }
});
