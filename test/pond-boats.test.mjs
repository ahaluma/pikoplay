// The boat hire at the pond (new, plans/fehlende-faehigkeiten-bericht.md, G15 dividing into groups) played through
// the visit runner with a fake stage: so many children, two in each boat, how many boats? Every answer is played
// out (children left on the bank, a boat rocking empty, a boat that wobbles); at the end everybody goes out for a
// round and Piko says it once. Up: more children come, a partner for each, how many are left over.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import boats from '../src/stations/pond/boats.js';
import { SCRIPTS } from '../src/stations/pond/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pond/boat-phrasings.js';
import { LINES } from '../src/stations/pond/boat-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const ID = 'boats', EVENT = 'boats.hire';
const WRONG = (spec, first) => (spec.kind === 'yesno' ? true : first(spec));
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

async function run(seed, { age = 6 + (seed % 2), answer, lang = 'en', only = null } = {}) {
  setLanguage(lang);
  const sm = stateModels.find((s) => s.activity === ID), activity = model.activity[ID];
  try {
    const random = seeded(seed * 7919);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pond'], random });
    const all = only ?? activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, { activity: ID, group: age < 6 ? 'big' : 'school', most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range: 10 }, range: 10, questions: all });
    delete p.task;
    const stage = fakeStage({ answer });
    let done = null, after = null;
    const scene = boats.events[EVENT];
    const watched = {
      ...boats,
      events: { ...boats.events, [EVENT]: { ...scene, solved: async (ctx, l) => { await scene.solved(ctx, l); done = { n: ctx.facts.n, boats: ctx.v.boats.length, inBoats: ctx.v.in.map((x) => x.length) }; } } },
      end: async (ctx) => { after = { kids: ctx.v.kids.length }; await boats.end(ctx); },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, done, after, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}
const lines = (r) => r.said.filter((l) => l.text).map((l) => l.text);

test('the boat hire is a script of the pond, and every event stages its questions', () => {
  assert.equal(SCRIPTS[ID], boats);
  assert.ok(model.stations.find((s) => s.id === 'pond').setup.activities.includes(ID));
  for (const e of model.activity[ID].events) {
    const scene = boats.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the boat hire\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, ID, TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, l] of Object.entries(LINES)) assert.deepEqual(Object.keys(l).sort(), keys, code);
});

test('200 visits end with two children in each boat, a round on the pond, and Piko says it once', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    assert.equal(r.events[0], EVENT, `seed ${seed}`);
    const d = r.done;
    assert.ok(d, `seed ${seed}: not solved`);
    assert.ok([4, 6].includes(d.n), `seed ${seed}: ${d.n} children`);
    assert.equal(d.boats, d.n / 2, `seed ${seed}: ${d.boats} boats`);
    assert.deepEqual(d.inBoats, Array(d.n / 2).fill(2), `seed ${seed}: ${d.inBoats}`);
    const result = `${cap(NUMBER[d.n])} children, always two, that is ${NUMBER[d.n / 2]} boats.`;
    assert.equal(lines(r).filter((t) => t === result).length, 1, `seed ${seed}: ${result}`);
    // The player's character only asks, or says the child's answer.
    for (const l of r.said.filter((x) => x.character === 'fox' && x.text)) assert.match(l.text, /\?$|boats?\.$|pairs?\.$|right\.$|each\.$|^No\.$|partner\.$|^(None|One|Two)\.$/, `seed ${seed}: ${l.text}`);
  }
  assert.deepEqual([...asked].sort(), ['G14:recognize', 'G15:check', 'G15:predict', 'G16:predict', 'G5:recognize', 'G6:predict']);
});

test('the boats show every answer: children left on the bank, or a boat rocking empty', async () => {
  let standing = 0, empty = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { only: ['G15:predict', 'G14:recognize', 'G5:recognize'], answer: (spec, first) => (spec.kind === 'number' ? spec.options[seed % 3] : first(spec)) });
    const a = r.answers.find((x) => /^G15:/.test(x.question));
    if (!a || a.correct) continue;
    const t = lines(r);
    if (t.some((x) => /still standing on the bank/.test(x))) standing += 1;
    else if (t.some((x) => /rocking about empty/.test(x))) empty += 1;
    else assert.fail(`seed ${seed}: ${t.join(' | ')}`);
    assert.ok(r.asked.length >= 2, `seed ${seed}: no level lower`);
  }
  assert.ok(standing > 3 && empty > 3, `standing ${standing}, empty ${empty}`);
});

test('as many in each boat: a boat with three wobbles, and a child changes boats', async () => {
  let uneven = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { only: ['G14:recognize', 'G5:recognize'] });
    const t = lines(r);
    if (t.some((x) => /wobbles|low in the water/.test(x))) { uneven += 1; assert.ok(t.some((x) => /changes boats|come over here/.test(x)), `seed ${seed}`); }
  }
  assert.ok(uneven > 8 && uneven < 32, `uneven ${uneven} of 40`);
});

test('the guest\'s claim is right about half the time; its mistake is one boat for each child', async () => {
  let right = 0, all = 0, named = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const r = await run(seed, { only: ['G15:check', 'G14:recognize'], answer: WRONG });
    const a = r.answers.find((x) => /^G15:check/.test(x.question));
    if (!a) continue;
    all += 1;
    if (a.correct) { right += 1; continue; }
    if (lines(r).some((x) => /^(Oh, I gave each child a boat|Oops, I thought one boat for each child)/.test(x))) named += 1;
  }
  assert.ok(all > 60, `asked ${all}`);
  assert.ok(right > all * 0.25 && right < all * 0.75, `right ${right} of ${all}`);
  assert.equal(named, all - right);
});

test('more children come: a child without a partner goes with Piko, and the rest is said', async () => {
  let odd = 0, late = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { age: 7, only: ['G15:predict', 'G6:predict', 'G16:predict'] });
    if (!r.events.includes('boats.late')) continue;
    late += 1;
    const t = lines(r);
    if (t.some((x) => /and one is left over\.$/.test(x))) { odd += 1; assert.ok(t.some((x) => /^(You come with me|Then you go with me)/.test(x)), `seed ${seed}`); }
    else assert.ok(t.some((x) => /^(Everyone has a partner|Every child has someone)/.test(x)), `seed ${seed}`);
  }
  assert.ok(late > 10 && odd > 4 && odd < late, `late ${late}, odd ${odd}`);
  // Not for the younger ones without a plan that asks for it.
  for (let seed = 1; seed <= 10; seed++) assert.ok(!(await run(seed, { age: 5.5 })).events.includes('boats.late'));
});

test('the German is German', async () => {
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const t of lines(r)) assert.doesNotMatch(t, /\b(the|and|boat|boats|child|children|is|we|are|one|each)\b/i, `seed ${seed}: ${t}`);
  }
});
