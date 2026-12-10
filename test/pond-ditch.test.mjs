// The path past the pond, two small stations (the flow of 10 December 2026): flowers by the path (pick-flowers)
// and the board over the ditch (cross-ditch), played through the visit runner with a fake stage. Every event is
// staged, a visit to the ditch ends with the long board across and everybody over there, a short board slips into
// the water, the player's character only asks, and the German is German (test/ditch-teacher.test.mjs has the rest).
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import ditchScript from '../src/stations/pond/cross-ditch.js';
import flowersScript from '../src/stations/pond/pick-flowers.js';
import { SCRIPTS } from '../src/stations/pond/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pond/ditch-phrasings.js';
import { LINES } from '../src/stations/pond/ditch-lines.js';
import { ditchBackdrop } from '../src/stage/backdrops/ditch.js';
import { GAP } from '../src/stations/pond/ditch-scene.js';
import { thingPicture } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const SCRIPTS_HERE = { 'cross-ditch': ditchScript, 'pick-flowers': flowersScript };
// The meadow where there are fewer (3c) is the level up of the flowers from about 5½: 'cross-meadow' here is the
// flowers played by an older child who starts with it.
const IDS = ['cross-ditch', 'pick-flowers', 'cross-meadow'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = 1, first = null, player = PLAYERS[seed % 4], id = IDS[seed % 3] } = {}) {
  setLanguage(lang);
  if (id === 'cross-meadow') { id = 'pick-flowers'; age = Math.max(age, 6); first = first ?? 'N1-fewer:recognize'; }
  const script = SCRIPTS_HERE[id], sm = stateModels.find((s) => s.activity === id), activity = model.activity[id];
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pond'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: id, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, roles: [...ctx.roles], at: Object.fromEntries(ctx.roles.map((r) => [r, stage.things.get(`fig:${ctx.character(r)}`)?.at])) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('both are scripts of the pond, and every event stages its questions', () => {
  for (const [id, script] of Object.entries(SCRIPTS_HERE)) {
    assert.equal(SCRIPTS[id], script);
    for (const e of model.activity[id].events) {
      const scene = script.events[e.id];
      assert.ok(scene, `no scene for ${e.id}`);
      for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
    }
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'cross-ditch', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the ditch has a path on both sides and the stick, and only the long board reaches', () => {
  const b = ditchBackdrop();
  for (const p of ['here:piko', 'here:guest', 'there:player', 'edge:here', 'edge:there', 'jumble:0', 'jumble:1', 'row:0', 'row:1', 'stick', 'across', 'water', 'flowers:there']) assert.ok(b.place(p, b.layout), p);
  assert.ok(b.place('edge:here', b.layout).x < b.place('across', b.layout).x && b.place('across', b.layout).x < b.place('edge:there', b.layout).x);
  // The boards: 1 or 1.9 fields, and 3; the ditch is a little over two fields wide at the path.
  assert.ok(GAP > 1.9 && GAP < 3.0, `gap ${GAP}`);
  assert.notEqual(thingPicture('plank', 10), thingPicture('plank', 30));
});

test('300 visits end: at the ditch with the long board across, at the flowers with a big bunch, across the meadow where there are fewer', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const id = IDS[seed % 3];
    const r = await run(seed, { id, answer: seed % 4 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    if (id === 'cross-ditch') {
      assert.equal(v.across, 1, `seed ${seed}: board across`);
      assert.equal(v.boards[1].at, 'across');
      assert.equal(v.boards.length, 2);
      assert.deepEqual(r.events, ['cross-ditch.compare', 'cross-ditch.across']);
    } else if (id === 'cross-meadow' && r.events.includes('pick-flowers.cross')) {
      assert.ok(said(r.stage).some((t) => LINES.en.fewerResult.includes(t)), `seed ${seed}: no crossing where there are fewer`);
    } else if (id === 'pick-flowers') {
      // After the level up the meadows are new ones further on.
      if (!r.events.includes('pick-flowers.cross')) assert.equal(v.left[v.more].length, 0, `seed ${seed}: the big meadow was not picked`);
      assert.ok(said(r.stage).some((t) => LINES.en.bigBunch.includes(t)), `seed ${seed}: no big bunch`);
    }
  }
  assert.equal(events.size, 4, [...events].join(', '));
  for (const e of events) assert.ok(!e.startsWith('cross-meadow.'), e);
  assert.deepEqual([...asked].sort(), ['M1:check', 'M1:do', 'M1:recognize', 'N1-fewer:check', 'N1-fewer:recognize', 'N1-more:check', 'N1-more:recognize']);
});

test('a short board is tried whatever the child says, slips into the water and is fished out', async () => {
  let splashed = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, asked } = await run(seed, { id: 'cross-ditch', first: 'M1:check', answer: (spec, f) => (spec.kind === 'yesno' ? true : f(spec)) });
    if (!asked.includes('M1:check')) continue;
    const text = said(stage);
    const i = text.indexOf('Splash!');
    if (i < 0) continue;
    splashed += 1;
    assert.ok(text.slice(i).some((t) => ['It reaches both sides.', 'It lies on both sides of the ditch.'].includes(t)), `seed ${seed}: no board across after the splash`);
  }
  assert.ok(splashed > 0);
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|boards?|steps?|flowers?|one|two|three)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
