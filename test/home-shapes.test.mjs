// A tall tower in the jumping room (16) played through the visit runner with a fake stage: every event is staged,
// visits end with the tower built on a block that is flat on top and knocked over onto the mat; a block that cannot
// carry is tried at the bottom, then Piko says the bottom needs a flat top, then puts the cube there; the roll down
// the slope comes from 6; every answer plays out, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script, { STACKS } from '../src/stations/home/soft-shapes.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/shapes-phrasings.js';
import { LINES } from '../src/stations/home/shapes-lines.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { thingPicture, SOLIDS } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { startsCheck } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'soft-shapes');
const activity = model.activity['soft-shapes'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4], shapes = 2 + (seed % 3) } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'soft-shapes', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests, shapes },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, roles: [...ctx.roles], world: ctx.world }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('shapes are a script of home in the jumping room, and every event stages its questions', () => {
  assert.equal(SCRIPTS['soft-shapes'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
  const b = homeBackdrop('jumping');
  for (const p of ['basket:0', 'basket:3', 'solid:0', 'solid:7', 'row:0', 'row:4', 'slope', 'slope:top', 'slope:end', 'slope:away']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['basket:4', 'solid:8', 'row:5', 'slope:side']) assert.equal(b.place(p, b.layout), null, p);
  // The slope is high on the left: a block on top lies higher than at its foot.
  assert.ok(b.place('slope:top', b.layout).y < b.place('slope:end', b.layout).y);
  for (const k of SOLIDS.keys()) assert.ok(thingPicture('soft-solid', k * 10).length > 100 && thingPicture('soft-basket', k).length > 100);
  assert.notEqual(thingPicture('soft-solid', 20), thingPicture('soft-solid', 120));
  assert.deepEqual(SOLIDS.filter((_, k) => STACKS(k)), ['cube', 'cylinder', 'cuboid']);
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'soft-shapes', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('300 visits end with the tower built on a flat block and knocked over onto the mat', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.ok(v.built && v.knocked, `seed ${seed}: no tower`);
    assert.ok(STACKS(v.tower[0]), `seed ${seed}: a ${SOLIDS[v.tower[0]]} at the bottom`);
    assert.ok(v.tower.slice(0, -1).every(STACKS), `seed ${seed}: the tower`);
    assert.equal(v.out.size, 0, `seed ${seed}: a block is still out`);
    assert.equal(r.events[0], 'soft-shapes.tower');
    if (r.plan.group !== 'school') assert.ok(!r.events.includes('soft-shapes.roll'), `seed ${seed}: roll before 6`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['G8:check', 'G8:predict', 'G8:recognize']);
});

test('a block that cannot carry is tried at the bottom, then Piko says the bottom needs a flat top, then puts the cube', async () => {
  let fell = 0, hinted = 0, cube = 0;
  for (let seed = 1; seed <= 120; seed++) {
    // The fake child picks a sphere or a cone whenever there is one.
    const round = (spec, first) => (spec.kind === 'pick' ? spec.ids.find((id) => ['stand-0', 'stand-4'].includes(id)) ?? spec.ids[0] : first(spec));
    const { stage, asked, after } = await run(seed, { first: 'G8:recognize', guests: 1, shapes: 3, answer: round });
    if (!asked.includes('G8:recognize')) continue;
    const lines = stage.log.filter((l) => l.text), text = lines.map((l) => l.text);
    const falls = text.findIndex((t) => /It falls off/.test(t));
    assert.ok(falls > 0, `seed ${seed}: nothing fell`);
    fell += 1;
    const hint = text.findIndex((t) => /we need a block (that is flat on top|with a flat side on top)/.test(t));
    assert.ok(hint > falls && lines[hint].character === 'piko', `seed ${seed}: the hint`);
    hinted += 1;
    if (text.some((t) => /I'll take the cube|Look, the cube/.test(t))) cube += 1;
    assert.ok(STACKS(after.tower[0]), `seed ${seed}`);
  }
  assert.ok(fell > 20 && hinted > 20 && cube > 0, `${fell} fell, ${hinted} hinted, ${cube} cubes by Piko`);
});

test('from 6 the block on the slope is let go and rolls or stays', async () => {
  let rolled = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { stage, asked } = await run(seed, { age: 6, answer: WRONG });
    const text = said(stage);
    if (asked.includes('G8:predict')) {
      assert.ok(text.some((t) => /rolls down|stays put|round bottom/.test(t)), `seed ${seed}: nothing happened on the slope`);
      if (text.some((t) => /rolls down/.test(t))) rolled += 1;
    }
  }
  assert.ok(rolled > 0, `${rolled} rolled`);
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|basket|blocks?|sphere|cube|jump|times)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
