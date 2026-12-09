// Baking at home played through the visit runner with a fake stage: every event is staged, visits end with the
// cake baked and as many eggs in it as the recipe needs, both ways through (a full carton, a nearly empty one)
// are played, every answer plays out, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/bake-cake.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import { STATION_IDS } from '../src/stations/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/bake-phrasings.js';
import { LINES } from '../src/stations/home/bake-lines.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { thingPicture } from '../src/stage/things.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'bake-cake');
const activity = model.activity['bake-cake'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];
const RANGE_EGGS = { 3: [2, 3], 5: [4, 5], 10: [6, 7, 8] };

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4], eggs = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const range = [3, 5, 10][seed % 3];
    const e = eggs ?? RANGE_EGGS[range][seed % RANGE_EGGS[range].length];
    Object.assign(p, {
      activity: 'bake-cake', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range, eggs: e },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('baking is a script of home, home is a station the game plays, and every event stages its questions', () => {
  assert.equal(SCRIPTS['bake-cake'], script);
  assert.ok(STATION_IDS.includes('home'));
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'bake-cake', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the kitchen has the friends\' places, the table with its things, the fridge and the oven', () => {
  const b = homeBackdrop('kitchen');
  for (const k of ['piko', 'player', 'guest']) assert.ok(seatOf(b.layout, k), k);
  for (const p of ['recipe', 'carton:0', 'carton:1', 'bowl', 'tin', 'oven', 'in:oven', 'fridge', 'by:fridge', 'by:oven', 'egg:0', 'egg:9', 'pile:0:0', 'pile:1:6', 'stand:guest', 'left', 'right']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['carton:2', 'egg:10', 'pile:2:0', 'pile:0:7', 'stand:visitor', 'sink']) assert.equal(b.place(p, b.layout), null, p);
  const { world, front } = b.paint(b.layout);
  assert.ok(world.length > 1000 && front.includes('path'));
  assert.throws(() => homeBackdrop('attic').paint(b.layout));
  // The carton shows its eggs row by row, or its lid; the recipe shows eggs or a numeral.
  assert.equal((thingPicture('carton', 604).match(/ellipse/g) ?? []).length, 4 * 2);
  assert.ok(thingPicture('recipe', 105).includes('>5<'));
  assert.ok(!thingPicture('recipe', 5).includes('>5<'));
});

test('300 visits end with the cake baked from as many eggs as the recipe needs, and both ways are played', async () => {
  const asked = new Set(), events = new Set();
  let short = 0, full = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.ok(v.baking && v.cracked && v.cleared, `seed ${seed}: the cake was not baked`);
    assert.equal(v.yolks, v.eggs, `seed ${seed}: ${v.yolks} eggs in the dough, the recipe needs ${v.eggs}`);
    assert.deepEqual(v.row, [], `seed ${seed}: eggs left on the table`);
    if (v.short) { short += 1; assert.ok(!r.events.includes('bake-cake.fetch')); } else { full += 1; assert.ok(r.events.includes('bake-cake.fetch')); }
  }
  assert.ok(short > 30 && full > 30, `${short} short, ${full} full`);
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['M3:recognize', 'M6:check', 'M6:predict', 'M6:recognize', 'N13:recognize', 'N14:do', 'N15:apply', 'N16:apply', 'N17:apply', 'N20:apply', 'N5:do', 'N6:recognize', 'N8-same:recognize', 'N9-fewer:recognize', 'N9-more:recognize']);
});

test('the eggs the child takes out stay on the table until somebody counts them against the recipe', async () => {
  let fixed = 0, right = 0;
  for (let seed = 1; seed <= 80; seed++) {
    // The fake child takes out three eggs.
    const { stage, asked, after } = await run(seed, { first: 'N5-3:do', age: 4, eggs: 2 + (seed % 2) });
    if (!asked.includes('N5-3:do')) continue;
    const text = said(stage);
    if (after.eggs === 2) { assert.ok(text.includes('That is too many. I will put some back.'), `seed ${seed}`); fixed += 1; }
    else { assert.ok(!text.includes('That is too many. I will put some back.'), `seed ${seed}`); right += 1; }
  }
  assert.ok(fixed > 0 && right > 0, `${fixed} put back, ${right} right`);
});

test('a wrong count of the missing eggs plays out: somebody counts on from the eggs we have', async () => {
  let counted = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { stage, asked } = await run(seed, { answer: WRONG, first: 'N15-3:apply', age: 6, eggs: 3 });
    if (!asked.includes('N15-3:apply')) continue;
    if (said(stage).includes('Two eggs. Then three. One is missing.')) counted += 1;
  }
  assert.ok(counted > 0, 'nobody counted on');
});

test('the player\'s character only asks, says "Let\'s check." or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== player) return;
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|Let us|eggs?|carton|recipe|bowl|heavier)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
