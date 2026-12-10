// The staircase to the platform in the jumping room played through the visit runner with a fake stage: every event is staged, visits
// end with the steps in order from small to big, the top step whole again and everybody down on the mat after the jump; every
// answer plays out, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/build-stairs.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/stairs-phrasings.js';
import { LINES } from '../src/stations/home/stairs-lines.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { stairsFor } from '../src/stations/home/scene.js';
import { thingPicture } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { startsCheck } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'build-stairs');
const activity = model.activity['build-stairs'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, steps = 3 + (seed % 3), first = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'build-stairs', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests, steps },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, row: [...ctx.v.row], steps: ctx.v.steps.map((t) => ({ ...t })) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('the staircase is a script of home, and every event stages its questions', () => {
  assert.equal(SCRIPTS['build-stairs'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'build-stairs', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('in the jumping room the staircase stands left of the platform, its top step reaches the top, the mat lies in front', () => {
  const b = homeBackdrop('jumping');
  for (const p of ['lie:0', 'lie:4', 'sit:piko', 'sit:player', 'sit:guest', 'under:platform', 'by:platform', 'play:piko', 'play:guest', 'mat:piko', 'mat:guest']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['lie:5', 'sit:visitor0', 'mat:visitor0', 'under:bed']) assert.equal(b.place(p, b.layout), null, p);
  // Smaller friends here, so they stay in the picture up on the platform.
  assert.ok(b.layout.scale < homeBackdrop('bedroom').layout.scale);
  const { world, front } = b.paint(b.layout);
  assert.ok(world.length > 1000 && !/undefined|NaN/.test(world));
  assert.equal(front, '', 'nothing stands in front of the friends: they climb, sit and land on everything');
  // The mat lies in front of the platform, below where the friends sit.
  for (const r of ['piko', 'player', 'guest']) assert.ok(b.place(`mat:${r}`, b.layout).y > b.place(`sit:${r}`, b.layout).y);
  for (const n of [3, 4, 5]) {
    const g = stairsFor(n);
    // The friends wait left of the lowest step, not on the steps.
    assert.ok(b.place('play:guest', b.layout).x < g.foot.x, `${n} steps: the friends stand clear of the steps`);
    // Each step is one block higher than the one before, the top one reaches the top of the platform.
    for (let i = 1; i < n; i++) assert.ok(g.on(i, i + 1).y < g.on(i - 1, i).y && g.tower(i, 1).x > g.tower(i - 1, 1).x);
    assert.equal(Math.round(g.on(n - 1, n).y), Math.round(g.top.y));
    assert.ok(g.tower(n - 1, n).x < g.top.x);
  }
  assert.notEqual(thingPicture('stair', 3), thingPicture('stair', 103));
  assert.notEqual(thingPicture('stair', 3), thingPicture('stair', 13));
});

test('300 visits end with the steps in order, the top step whole and everybody jumps onto the mat', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.deepEqual(v.row, [...Array(v.n).keys()].map((i) => i + 1), `seed ${seed}: order`);
    for (const t of v.steps) assert.equal(t.has, t.k, `seed ${seed}: step ${t.k} has ${t.has}`);
    assert.ok(v.up && v.jumped, `seed ${seed}: nobody jumped onto the mat`);
    assert.equal(r.events[0], 'build-stairs.order');
    // The level up only from 5.
    if (['little', 'middle'].includes(r.plan.group)) assert.ok(!r.events.includes('build-stairs.short'), `seed ${seed}: short`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['M2:check', 'M2:do', 'M2:recognize', 'N15:recognize', 'N9-more:predict']);
});

test('steps in the wrong order: the guest finds one crooked, the child says which goes there, then two are compared', async () => {
  let mended = 0, compared = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // The fake child stands the last lying step in the first free place: not in order. Asked which step goes
    // there, it picks the last one.
    const { stage, asked, after } = await run(seed, { first: 'M2:do', guests: 1, age: 4 + (seed % 3), answer: WRONG });
    if (!asked.includes('M2:do')) continue;
    const lines = stage.log.filter((l) => l.text), text = lines.map((l) => l.text);
    const crooked = lines.findIndex((l) => /^(This one's all crooked\.|It's all crooked here\.)$/.test(l.text));
    if (crooked < 0) continue;
    assert.ok(!['piko', PLAYERS[seed % 4]].includes(lines[crooked].character), `seed ${seed}: the guest finds it`);
    assert.ok(/^(Which step goes here\?|Which step belongs here\?)$/.test(text[crooked + 1]), `seed ${seed}`);
    const i = text.indexOf('This one is smaller. It goes in front.', crooked);
    if (i > 0) { assert.ok(text.slice(crooked, i).some(startsCheck), `seed ${seed}`); compared += 1; }
    assert.deepEqual(after.row, [...Array(after.n).keys()].map((k) => k + 1), `seed ${seed}`);
    mended += 1;
  }
  assert.ok(mended > 10 && compared > 0, `mended ${mended}, compared ${compared}`);
});

test('the guest stands the steps up and says every step is higher; two swapped are found, and the guest names it', async () => {
  let named = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked } = await run(seed, { first: 'M2:check', guests: 1, answer: seed % 2 ? WRONG : undefined });
    if (!asked.includes('M2:check')) continue;
    const text = said(stage);
    if (text.some((t) => /swapped those two|the wrong way round/.test(t))) { assert.ok(text.includes("This one is too high. My foot can't reach."), `seed ${seed}`); named += 1; }
  }
  assert.ok(named > 5, `named ${named}`);
});

test('as many blocks as the child says go on the top step, and somebody evens it out', async () => {
  let evened = 0;
  for (let seed = 1; seed <= 60; seed++) {
    for (const first of ['N9-more:predict', 'N15:recognize'].flatMap((t) => activity.events.flatMap((e) => e.questions).filter((q) => model.question[q].type === t))) {
      const { stage, asked } = await run(seed, { first, answer: WRONG });
      if (!asked.includes(first)) continue;
      const text = said(stage);
      if (text.some((t) => / too many\. | still missing\./.test(t))) evened += 1;
    }
  }
  assert.ok(evened > 0);
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang, answer: seed % 2 ? WRONG : undefined });
      stage.log.forEach((l, i) => {
        if (!l.text) return;
        assert.ok(l.character, `seed ${seed}: nobody said "${l.text}"`);
        if (l.character !== player) return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 90; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|steps?|blocks?|platform|mat|one|two|three)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
