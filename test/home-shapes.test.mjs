// Shapes in the jumping room played through the visit runner with a fake stage: every event is staged, visits end
// with every soft block in the basket of its shape and everybody jumping on the mat; every answer plays out, the
// player's character only asks, and the German is German.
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

const sm = stateModels.find((s) => s.activity === 'soft-shapes');
const activity = model.activity['soft-shapes'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4], shapes = 2 + (seed % 3), jumps = seed % 2 ? 5 : 3 } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'soft-shapes', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests, shapes, range: jumps },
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

test('300 visits end with every block in the basket of its shape and everybody jumping on the mat', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.equal(v.blocks.length, 2 * v.kinds.length, `seed ${seed}: blocks`);
    for (const b of v.blocks) assert.equal(v.kinds[b.basket], b.kind, `seed ${seed}: a ${SOLIDS[b.kind]} in the wrong basket`);
    assert.equal(v.out.size, 0, `seed ${seed}: a block is still out`);
    assert.ok(v.jumped, `seed ${seed}: nobody jumped`);
    assert.ok(v.jumps === 0 || v.jumps >= r.after.world.jumps, `seed ${seed}: ${v.jumps} jumps`);
    assert.equal(r.events[0], 'soft-shapes.sort');
    assert.equal(r.events.at(-1), 'soft-shapes.jump');
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['G8:check', 'G8:predict', 'G8:recognize', 'N5:do', 'P1:do', 'P1:recognize', 'S4:check', 'S4:recognize']);
});

test('a block in the wrong basket stays there until somebody looks into the baskets', async () => {
  let moved = 0;
  for (let seed = 1; seed <= 40; seed++) {
    // The fake child puts every block into the first basket.
    const { stage, asked } = await run(seed, { first: 'P1:do' });
    if (!asked.includes('P1:do')) continue;
    const text = said(stage);
    const i = text.findIndex((t) => / goes with the /.test(t));
    assert.ok(i > 0 && text.slice(0, i).includes("Let's check."), `seed ${seed}`);
    moved += 1;
  }
  assert.ok(moved > 0);
});

test('the block on the slope is let go, the little cube is tried on top, and too few jumps go on', async () => {
  let rolled = 0, fell = 0, wentOn = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { stage, asked } = await run(seed, { age: 6, answer: WRONG, jumps: 5 });
    const text = said(stage);
    if (asked.includes('G8:predict')) {
      assert.ok(text.some((t) => /rolls down|stays put|round bottom/.test(t)), `seed ${seed}: nothing happened on the slope`);
      if (text.some((t) => /rolls down/.test(t))) rolled += 1;
    }
    if (text.some((t) => /It falls off/.test(t))) {
      fell += 1;
      assert.ok(text.some((t) => /It stays on top/.test(t)), `seed ${seed}: no tower after the fall`);
    }
    // The fake child jumps three times of five: a friend says so, and the player's character jumps on to five.
    if (asked.some((q) => q.startsWith('N5-'))) {
      assert.ok(text.includes('That was three jumps.') && text.includes('Two more to go. Keep jumping!') && text.includes('Five!'), `seed ${seed}`);
      wentOn += 1;
    }
  }
  assert.ok(rolled > 0 && fell > 0 && wentOn > 0, `${rolled} rolled, ${fell} fell, ${wentOn} jumped on`);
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|basket|blocks?|sphere|cube|jump|times)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
