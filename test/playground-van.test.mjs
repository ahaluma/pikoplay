// The ice-cream van at the playground played through the visit runner with a fake stage: every event is staged,
// visits end with everybody eating on the bench, the ring the child picks is hung in and put right afterwards,
// the scoops end up shared fairly, the numbers stay small, the player's character only asks, and the German is
// German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/playground/ice-cream-van.js';
import { SCRIPTS } from '../src/stations/playground/index.js';
import PHRASINGS, { TERMS } from '../src/stations/playground/van-phrasings.js';
import { LINES } from '../src/stations/playground/van-lines.js';
import { playgroundBackdrop, KIDS } from '../src/stage/backdrops/playground.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'ice-cream-van');
const activity = model.activity['ice-cream-van'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, ahead = 1 + (seed % 3), first = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'ice-cream-van', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range: 3, ahead },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null, chain = null;
    const watched = {
      ...script,
      events: Object.fromEntries(Object.entries(script.events).map(([id, e]) => [id, id === 'ice-cream-van.chain'
        ? { ...e, reveal: async (ctx, result) => { await e.reveal(ctx, result); chain = { whole: ctx.v.chain.want.every((w, j) => ctx.v.colour[ctx.v.chain.have[j]] === w), mode: ctx.v.chain.mode }; } }
        : e])),
      end: async (ctx) => {
        await script.end(ctx);
        const cones = ctx.v.cones.map((c) => c.n);
        after = { cones, onBench: ctx.v.onBench, people: ctx.roles.length, seller: ctx.v.seller, ours: ctx.roles.map((r) => ctx.character(r)), kids: ctx.v.kids.length };
      },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, chain };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('the ice-cream van is a script of the playground, and every event stages its questions', () => {
  assert.equal(SCRIPTS['ice-cream-van'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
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
  for (const p of ['queue:0', 'queue:7', 'holder:3', 'counter:8', 'chain:6', 'hook:1', 'loose:2', 'bench:2', 'treat:2', 'bin']) assert.ok(b.place(p, b.layout), p);
  assert.match(b.paint(b.layout).world, /<path|<rect/);
});

test('200 visits end, ask every question somewhere, mend the chain and end on the bench with fair shares', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    assert.ok(r.chain?.whole, `seed ${seed}: the chain is still broken (${r.chain?.mode})`);
    assert.equal(r.after.cones.length, r.after.people, `seed ${seed}: ${r.after.cones.length} cones for ${r.after.people}`);
    assert.ok(r.after.onBench, `seed ${seed}: nobody went to the bench`);
    assert.ok(r.after.seller && !r.after.ours.includes(r.after.seller), `seed ${seed}: the seller is one of us`);
    assert.ok(r.after.kids <= KIDS, `seed ${seed}: ${r.after.kids} children`);
    if (!r.events.includes('ice-cream-van.bench')) assert.ok(r.after.cones.every((n) => n === r.after.cones[0]), `seed ${seed}: unfair ${r.after.cones}`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['N11:recognize', 'N12:apply', 'N12:do', 'N19:recognize', 'N6:recognize', 'N8-same:recognize', 'P3:predict', 'P4:do', 'P4:recognize', 'P5:predict']);
});

test('the numbers stay small: at most three in front of us, at most three scoops more', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const { answers } = await run(seed);
    for (const a of answers) if (typeof a.expected === 'number') assert.ok(a.expected <= 3, `seed ${seed}: ${a.question} ${a.expected}`);
  }
});

test('a wrong ring is hung in first; then somebody says "Let\'s check." and the pattern', async () => {
  let checked = 0, asked = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked: q, chain } = await run(seed, { answer: WRONG, first: 'P4:do', age: 6 });
    if (!q.some((x) => model.question[x].type === 'P4:do')) continue;
    asked += 1;
    assert.ok(chain.whole, `seed ${seed}: chain not mended`);
    const text = said(stage);
    if (text.includes("Let's check.") && text.some((t) => /goes into the gap\.$/.test(t))) checked += 1;
  }
  assert.ok(asked > 0, 'P4:do never asked');
  assert.ok(checked > 0, 'nobody checked the gap');
});

test('scoops the child puts on one cone are passed over until all have the same', async () => {
  let evened = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked: q } = await run(seed, { first: 'N12:do', age: 5 });
    if (!q.includes('N12:do')) continue;
    if (said(stage).includes('This one has more. I will pass one over.')) evened += 1;
  }
  assert.ok(evened > 0, 'nobody passed a scoop over');
});

test('the player\'s character only asks, says "Let\'s check." or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || ["Let's check.", 'Das prüfen wir.'].includes(l.text) || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|Let us|queue|ring|scoops?|cones?|red|blue|yellow)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('the seller: the polar bear, else the bear, else the kangaroo, else any free animal', async () => {
  const { sellerFor } = await import('../src/stations/playground/ice-cream-van.js');
  const ctx = { random: () => 0.5 };
  assert.equal(sellerFor(ctx, ['fox', 'piko']), 'polarbear');
  assert.equal(sellerFor(ctx, ['polarbear', 'piko']), 'bear');
  assert.equal(sellerFor(ctx, ['polarbear', 'piko', 'bear']), 'kangaroo');
  const any = sellerFor(ctx, ['polarbear', 'piko', 'bear', 'kangaroo']);
  assert.ok(any && !['polarbear', 'piko', 'bear', 'kangaroo', 'smiley'].includes(any), any);
});
