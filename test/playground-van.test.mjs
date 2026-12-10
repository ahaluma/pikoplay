// The ice-cream van at the playground (stations 9a and 9b of the flow of 10 December 2026) played through the
// visit runner with a fake stage: every event is staged, visits end with a cone for each of us on the bench, the
// guest asks or claims and the world shows how it fits, we count only when it does not fit, the seller says no
// maths, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { VAN_SCRIPTS, sellerFor } from '../src/stations/playground/ice-cream-van.js';
import { SCRIPTS } from '../src/stations/playground/index.js';
import PHRASINGS, { TERMS } from '../src/stations/playground/van-phrasings.js';
import { LINES } from '../src/stations/playground/van-lines.js';
import { playgroundBackdrop, KIDS } from '../src/stage/backdrops/playground.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const VANS = ['ice-cream-van', 'ice-cream-scoops'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec));
const GUEST = 'bear';

async function run(seed, { id = VANS[seed % 2], age = id === 'ice-cream-scoops' ? 6 : 3 + (seed % 4), answer, lang = 'en', guests = 1, ahead = 1 + (seed % 3) } = {}) {
  setLanguage(lang);
  const sm = stateModels.find((s) => s.activity === id), activity = model.activity[id], script = VAN_SCRIPTS[id];
  try {
    const random = seeded(seed * 7919);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, { activity: id, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests, range: 3, ahead }, questions: all });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = {
      ...script,
      end: async (ctx) => {
        after = { cones: ctx.v.cones.map((c) => ({ role: c.role, n: c.n })), people: ctx.roles.length, seller: ctx.v.seller, ours: ctx.roles.map((r) => ctx.character(r)), kids: ctx.v.kids.length };
        await script.end(ctx);
        after.onBench = ctx.v.onBench;
        after.end = ctx.v.cones.map((c) => ({ role: c.role, n: c.n }));
      },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? GUEST : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

test('the van stations are scripts of the playground, and every event stages its questions', () => {
  for (const id of VANS) {
    assert.equal(SCRIPTS[id], VAN_SCRIPTS[id]);
    for (const e of model.activity[id].events) {
      const scene = VAN_SCRIPTS[id].events[e.id];
      assert.ok(scene, `no scene for ${e.id}`);
      for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
    }
  }
});

test('the van\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'ice-cream-van', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the van part of the backdrop has a seat for the seller and every place resolves', () => {
  const b = playgroundBackdrop('van');
  for (const k of ['piko', 'player', 'guest', 'seller', ...Array.from({ length: KIDS }, (_, i) => `kid${i}`)]) assert.ok(seatOf(b.layout, k), k);
  for (const p of ['queue:0', 'queue:7', 'holder:4', 'counter:8', 'bench:2', 'treat:2', 'served:2']) assert.ok(b.place(p, b.layout), p);
});

test('200 visits end with a cone for each of us, the same scoops for all, on the bench, and ask every question', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    assert.equal(r.after.end.length, r.after.people, `seed ${seed}: ${r.after.end.length} cones for ${r.after.people}`);
    assert.ok(r.after.end.every((c) => c.role), `seed ${seed}: a cone nobody has`);
    assert.ok(r.after.end.every((c) => c.n === r.after.end[0].n && c.n >= 1), `seed ${seed}: ${r.after.end.map((c) => c.n)}`);
    assert.ok(r.after.onBench, `seed ${seed}: nobody went to the bench`);
    assert.ok(r.after.seller && !r.after.ours.includes(r.after.seller), `seed ${seed}: the seller is one of us`);
    assert.ok(r.after.kids <= KIDS, `seed ${seed}`);
  }
  assert.deepEqual([...asked].sort(), ['N19:recognize', 'N4:do', 'N6:recognize', 'N8-same:apply', 'N8-same:check']);
});

// Choosing a flavour is no maths: the seller answers it, not Piko.
test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 80; seed++) n += takenUp((await run(seed, { answer: seed % 2 ? WRONG : undefined })).stage.log.filter((l) => l.answer !== 'picture'), { seed });
  assert.ok(n > 60, `taken up ${n}`);
});

test('9a: the cones are a ladder: when somebody has no cone or one is left over, the guest notices and the visit goes down', async () => {
  let down = 0, fits = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { said, answers } = await run(seed, { id: 'ice-cream-van', answer: seed % 2 ? WRONG : undefined });
    const mine = answers.filter((x) => x.event === 'ice-cream-van.cones');
    if (!mine.length) continue;
    const text = said.map((l) => l.text ?? '');
    const off = text.findIndex((t) => /got a cone!|left over/.test(t));
    // One result for the cones, by Piko, whatever happened (src/stations/one-each.js).
    const results = said.filter((l) => /^(One cone for one\.|\w+ of us, \w+ cones\.)$/.test(l.text ?? ''));
    assert.equal(results.length, 1, `seed ${seed}: ${text.join(' | ')}`);
    assert.equal(results[0].character, 'piko');
    // No notice: it fitted, or the child doubted the guest's order and we counted straight away.
    if (off < 0) { assert.ok(mine.length === 1 || mine[0].value === false, `seed ${seed}: went down although it fitted`); fits += 1; continue; }
    assert.equal(said[off].character, GUEST);
    // After the notice comes the next level down: the number, counting us, or each a cone.
    assert.ok(mine.length > 1 || text.slice(off).some((t) => /Who has|let's give/.test(t)), `seed ${seed}: ${text.join(' | ')}`);
    down += 1;
  }
  assert.ok(down > 10 && fits > 10, `went down ${down}, fitted ${fits}`);
});

test('9b: the seller puts the child\'s number on; if it still differs the guest notices and the scoops are counted', async () => {
  let noticed = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { said, answers } = await run(seed, { id: 'ice-cream-scoops', answer: seed % 2 ? WRONG : undefined });
    const a = answers.find((x) => x.event === 'ice-cream-scoops.more');
    if (!a) continue;
    const text = said.map((l) => l.text ?? '');
    const off = text.findIndex((t) => /^(Now you have more than me|You still have fewer than me)\.$/.test(t));
    if (a.correct) { assert.equal(off, -1, `seed ${seed}`); continue; }
    assert.ok(off > 0 && said.slice(off).some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    assert.ok(said.some((l) => l.character === 'piko' && /more\. Now you have the same\.$/.test(l.text ?? '')), `seed ${seed}`);
    noticed += 1;
  }
  assert.ok(noticed > 5, `noticed ${noticed}`);
});

test('the seller says no maths: no numbers beyond repeating an order', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, after } = await run(seed);
    for (const l of stage.log.filter((x) => x.text && x.character === after.seller)) assert.doesNotMatch(l.text, /\b(fewer|count|same|enough)\b/i, `seed ${seed}: "${l.text}"`);
  }
});

test('the player\'s character only asks, or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|queue|scoops?|cones?)\b/, `seed ${seed}: "${l.text}"`);
  }
});

test('the seller: the polar bear, else the bear, else the kangaroo, else any free animal', () => {
  const ctx = { random: () => 0.5 };
  assert.equal(sellerFor(ctx, ['fox', 'piko']), 'polarbear');
  assert.equal(sellerFor(ctx, ['polarbear', 'piko']), 'bear');
  assert.equal(sellerFor(ctx, ['polarbear', 'piko', 'bear']), 'kangaroo');
  const any = sellerFor(ctx, ['polarbear', 'piko', 'bear', 'kangaroo']);
  assert.ok(any && !['polarbear', 'piko', 'bear', 'kangaroo', 'smiley'].includes(any), any);
});
