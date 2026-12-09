// Over the ditch played through the visit runner with a fake stage: every event is staged, visits end with the
// longest board across the ditch and everybody over there; every answer plays out (a short board slips into the
// water, the footprints are counted again), the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/pond/cross-ditch.js';
import { SCRIPTS } from '../src/stations/pond/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pond/ditch-phrasings.js';
import { LINES } from '../src/stations/pond/ditch-lines.js';
import { ditchBackdrop } from '../src/stage/backdrops/ditch.js';
import { GAP, printAt } from '../src/stations/pond/ditch-scene.js';
import { thingPicture } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'cross-ditch');
const activity = model.activity['cross-ditch'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, width = 3 + (seed % 3), first = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pond'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'cross-ditch', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests, width },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, boards: ctx.v.boards.map((b) => ({ ...b })), over: [...ctx.v.over], roles: [...ctx.roles] }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('the ditch is a script of the pond, and every event stages its questions', () => {
  assert.equal(SCRIPTS['cross-ditch'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'cross-ditch', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the ditch has a path on both sides, the pile, the meadow and the stick, and only the longest board reaches', () => {
  const b = ditchBackdrop();
  for (const p of ['here:piko', 'here:guest', 'there:player', 'edge:here', 'edge:there', 'pile:0', 'pile:3', 'jumble:0', 'jumble:3', 'row:0', 'row:3', 'stick', 'across', 'water', 'flowers:here', 'flowers:there']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['pile:4', 'row:4', 'here:visitor0', 'flowers:pond']) assert.equal(b.place(p, b.layout), null, p);
  assert.ok(b.place('edge:here', b.layout).x < b.place('across', b.layout).x && b.place('across', b.layout).x < b.place('edge:there', b.layout).x);
  const { world } = b.paint(b.layout);
  assert.ok(world.length > 1000);
  // The boards: 1, 1.5, 1.9 and 3 fields; the ditch is a little over two fields wide at the path.
  assert.ok(GAP > 1.9 && GAP < 3.0, `gap ${GAP}`);
  assert.ok(printAt(0, 3).x < printAt(2, 3).x);
  assert.notEqual(thingPicture('plank', 10), thingPicture('plank', 30));
});

test('300 visits end with the longest board across and everybody over there', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.equal(v.across, v.boards.length - 1, `seed ${seed}: board across`);
    assert.equal(v.boards.at(-1).at, 'across');
    assert.deepEqual([...v.over].sort(), [...v.roles].sort(), `seed ${seed}: not everybody over there`);
    assert.equal(v.boards.length, ['big', 'school'].includes(r.plan.group) ? 4 : 3);
    const at = (id) => r.events.indexOf(id);
    for (const e of ['cross-ditch.flowers', 'cross-ditch.compare', 'cross-ditch.row']) if (at(e) >= 0) assert.ok(at(e) < at('cross-ditch.across'), `seed ${seed}: ${e} after the board`);
    assert.equal(r.events.at(-1), 'cross-ditch.cross');
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['M1:check', 'M1:do', 'M1:recognize', 'M2:check', 'M5:apply', 'N1-fewer:recognize', 'N1-more:check', 'N1-more:recognize', 'N6:check']);
});

test('a short board is tried whatever the child says, slips into the water and is fished out', async () => {
  let splashed = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, asked } = await run(seed, { first: 'M1:check', answer: (spec, f) => (spec.kind === 'yesno' ? true : f(spec)) });
    if (!asked.includes('M1:check')) continue;
    const text = said(stage);
    const i = text.indexOf('Splash!');
    if (i < 0) continue;
    splashed += 1;
    assert.ok(text.slice(i).some((t) => ['It reaches both sides.', 'It lies on both sides of the ditch.'].includes(t)), `seed ${seed}: no board across after the splash`);
  }
  assert.ok(splashed > 0);
});

test('when the footprints were counted wrong, they are counted again', async () => {
  let recounted = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const q = activity.events.flatMap((e) => e.questions).find((x) => model.question[x].type === 'N6:check' && model.question[x].id.includes(seed % 2 ? '-3' : '-5'));
    const { stage, asked } = await run(seed, { first: q, width: seed % 2 ? 3 : 5, age: 5 });
    if (!asked.includes(q)) continue;
    const text = said(stage);
    if (text.includes('We left one out.')) { recounted += 1; assert.ok(text.some((t) => /^That was (three|five) steps\.$/.test(t))); }
  }
  assert.ok(recounted > 0);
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|boards?|steps?|footprints?|flowers?|one|two|three)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
