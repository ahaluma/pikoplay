// Snakes in the jumping room played through the visit runner with a fake stage: every event is staged, visits end
// with every snake as it should go and everybody jumping on the mat; every answer plays out, the player's character
// only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/soft-patterns.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/patterns-phrasings.js';
import { LINES } from '../src/stations/home/patterns-lines.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'soft-patterns');
const activity = model.activity['soft-patterns'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4], jumps = seed % 2 ? 5 : 3 } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'soft-patterns', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests, range: jumps },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null, snakes = [];
    const events = Object.fromEntries(Object.entries(script.events).map(([id, scene]) => [id, {
      ...scene,
      // The snake as it lies when the scene is over, before the next one clears it.
      reveal: async (ctx, result) => { await scene.reveal(ctx, result); if (ctx.v.snake && !id.endsWith('.jump')) snakes.push({ id, ...ctx.v.snake, cells: [...ctx.v.snake.cells] }); },
    }]));
    const watched = { ...script, events, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, roles: [...ctx.roles], world: ctx.world }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, snakes, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('snakes are a script of home in the jumping room, and every event stages its questions', () => {
  assert.equal(SCRIPTS['soft-patterns'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
  const b = homeBackdrop('jumping');
  for (const p of ['snake:0', 'snake:8', 'plan:0', 'plan:8']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['snake:9', 'plan:-1', 'snake']) assert.equal(b.place(p, b.layout), null, p);
  // The plan lies behind the snake, so it is higher on the screen.
  assert.ok(b.place('plan:0', b.layout).y < b.place('snake:0', b.layout).y);
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'soft-patterns', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('300 visits end with every snake as it goes, nothing left lying, and everybody jumping on the mat', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    for (const s of r.snakes) {
      assert.ok(s.cells.every((k, i) => k === s.unit[i % s.unit.length]), `seed ${seed}: ${s.id} ends as ${s.cells}`);
    }
    const v = r.after;
    assert.ok(v.snake.cells.every((k) => k === null), `seed ${seed}: the snake still lies there`);
    assert.equal(v.plan, null, `seed ${seed}: the plan still lies there`);
    assert.ok(v.jumped, `seed ${seed}: nobody jumped`);
    assert.equal(r.events[0], 'soft-patterns.snake');
    assert.equal(r.events.at(-1), 'soft-patterns.jump');
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['N5:do', 'P2:do', 'P3:check', 'P3:do', 'P3:predict', 'P3:recognize', 'P4:do', 'P4:recognize', 'P5:do', 'P5:predict']);
});

test('the youngest get sphere and cube only, the older ones a third kind to tell apart', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const young = await run(seed, { age: 3 });
    for (const s of young.snakes) for (const k of s.unit) assert.ok(young.after.unit.includes(k), `seed ${seed}: ${s.unit}`);
    const old = await run(seed, { age: 6 });
    assert.equal(new Set([...old.after.unit, old.after.extra]).size, 3);
  }
});

test('a wrong block stays in the snake until somebody says the snake aloud and swaps it', async () => {
  let mended = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, asked } = await run(seed, { first: 'P3:recognize', answer: WRONG, age: 6 });
    if (!asked.includes('P3:recognize')) continue;
    const text = said(stage);
    const i = text.findIndex((t) => / goes here\.$/.test(t));
    if (i < 0) continue;
    // Somebody says the snake as it goes, up to the wrong block.
    assert.match(text[i - 1], /^(Sphere|Cube|Cylinder)(, (sphere|cube|cylinder))* …$/, `seed ${seed}: "${text[i - 1]}"`);
    mended += 1;
  }
  assert.ok(mended > 0);
});

test('the copy is compared with the plan, and the jumps go on when there are too few', async () => {
  let fixed = 0, wentOn = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked } = await run(seed, { first: 'P2:do', age: 5 + (seed % 2), jumps: 5 });
    const text = said(stage);
    if (text.some((t) => /^At the top, there is/.test(t))) {
      fixed += 1;
      assert.ok(text.slice(0, text.findIndex((t) => /^At the top, there is/.test(t))).includes("Let's check."), `seed ${seed}`);
    }
    if (asked.some((q) => q.startsWith('N5-'))) {
      assert.ok(text.includes('That was three jumps.') && text.includes('Five!'), `seed ${seed}`);
      wentOn += 1;
    }
  }
  assert.ok(fixed > 0 && wentOn > 0, `${fixed} fixed, ${wentOn} jumped on`);
});

test('the player\'s character only asks, says "Let\'s check." or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang, answer: seed % 2 ? WRONG : undefined });
      stage.log.forEach((l, i) => {
        if (!l.text) return;
        assert.ok(l.character, `seed ${seed}: nobody said "${l.text}"`);
        if (l.character !== player) return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || ["Let's check.", 'Das prüfen wir.'].includes(l.text) || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 90; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|snake|blocks?|sphere|cube|cylinder|jump|times)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
