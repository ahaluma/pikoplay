// Tidying the treehouse played through the visit runner with a fake stage: every event is staged; visits end with
// everything in its box, the boxes in their places, the ball track full and put away, and the player's character
// down the ladder. Every answer plays out (a thing in the wrong box is moved by Piko, a box put elsewhere is moved,
// the missing balls are found under the nest), the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/treehouse/tidy-treehouse.js';
import { SCRIPTS } from '../src/stations/treehouse/index.js';
import PHRASINGS, { TERMS } from '../src/stations/treehouse/tidy-phrasings.js';
import { LINES } from '../src/stations/treehouse/tidy-lines.js';
import { treehouseBackdrop, TREEHOUSE_PICTURES } from '../src/stage/backdrops/treehouse.js';
import { stationEntry, PLACE_IDS } from '../src/stations/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'tidy-treehouse');
const activity = model.activity['tidy-treehouse'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];
const TRACKS = [3, 5, 10];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', track = TRACKS[seed % 3], first = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['treehouse'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'tidy-treehouse', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, track },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, things: ctx.v.things.map((t) => ({ ...t })), boxes: ctx.v.boxes.map((b) => ({ ...b })) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text);
// A child who gets it wrong: the last card, the last thing to tap, and everything into the first box or place.
const WRONG = (spec, first) => {
  if (spec.kind === 'number') return spec.options.at(-1);
  if (spec.kind === 'pick') return spec.ids.at(-1);
  if (spec.kind === 'feed') return (async () => { while (!spec.until?.() && spec.things().length) await spec.onFeed(spec.things()[0], spec.targets().at(-1)); return true; })();
  return first(spec);
};

test('the treehouse is a secret station with its script, and every event stages its questions', () => {
  assert.equal(SCRIPTS['tidy-treehouse'], script);
  assert.ok(stationEntry('treehouse')?.secret);
  assert.ok(!PLACE_IDS.includes('treehouse'));
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'tidy-treehouse', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the treehouse has the hatch, the rug, the shelf, the nest and the boards, and pictures for every thing', () => {
  const b = treehouseBackdrop();
  for (const p of ['stand:piko', 'stand:player', 'hatch', 'below', 'spot:0', 'spot:8', 'box:2', 'slot:0', 'slot:2', 'shelf:front', 'shelf:beside', 'nest:under', 'nest:on', 'nest:next', 'track', 'board:2', 'board:3', 'left', 'right']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['spot:9', 'box:3', 'slot:3', 'nest:in', 'stand:guest', 'board:4']) assert.equal(b.place(p, b.layout), null, p);
  assert.ok(b.place('nest:under', b.layout).y > b.place('nest:on', b.layout).y);
  assert.ok(b.place('slot:0', b.layout).x < b.place('slot:1', b.layout).x && b.place('slot:1', b.layout).x < b.place('slot:2', b.layout).x);
  assert.ok(b.paint(b.layout).world.length > 1000);
  for (const k of ['ball', 'card', 'bead', 'box', 'track']) assert.ok(TREEHOUSE_PICTURES[k](3).length > 30, k);
});

for (const [name, answer] of [['right', undefined], ['wrong', WRONG]]) {
  test(`200 visits answered ${name} end tidy, the track put away, and the player's character down the ladder`, async () => {
    const asked = new Set();
    for (let seed = 1; seed <= 200; seed++) {
      const r = await run(seed, { answer, lang: seed % 5 === 0 ? 'de' : 'en' });
      for (const a of r.state.history ?? []) asked.add(a.question);
      const v = r.after;
      assert.ok(v.things.every((t) => t.box === t.kind), `seed ${seed}: everything in its box`);
      assert.ok(v.boxes.every((b) => b.where !== 'floor'), `seed ${seed}: no box on the floor`);
      assert.equal(v.trackOn, false, `seed ${seed}: the track is away`);
      assert.ok(!r.stage.things.has('track'));
      assert.ok(r.stage.things.get(`fig:${r.player}`).at.y > 540, `seed ${seed}: the player climbed down`);
      // The player's character only asks, says "Let's check." or says the child's answer.
      for (const l of said(r.stage).filter((x) => x.character === r.player)) {
        assert.match(l.text, /\?$|^(Let's check\.|Das prüfen wir\.)|^(I guess|Ich rate|The|With|Die|Zu|Yes|No|Ja|Nein|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Eine|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun)\b/, `seed ${seed}: "${l.text}"`);
      }
      for (const l of said(r.stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|NaN/, `seed ${seed}: "${l.text}"`);
    }
  });
}

test('a box put in the wrong place is moved, and somebody says so', async () => {
  let moved = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { answer: WRONG, first: seed % 2 ? 'S1:do' : 'S2:do' });
    const lines = said(r.stage).map((l) => l.text);
    if (lines.some((t) => /It belongs (under the nest|between the two)/.test(t))) moved += 1;
  }
  assert.ok(moved > 10, `moved ${moved}`);
});

test('the missing balls: the number the child says is looked at, and they are found under the nest', async () => {
  for (const track of TRACKS) {
    let seen = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const r = await run(seed, { track, first: `N15-${track}:recognize`, answer: seed % 2 ? WRONG : undefined });
      const lines = said(r.stage).map((l) => l.text);
      const i = lines.findIndex((t) => /The track is not full|There is still room in the track/.test(t));
      if (i < 0) continue;
      seen += 1;
      const after = lines.slice(i);
      assert.ok(after.some((t) => /under the nest/i.test(t)), `track ${track} seed ${seed}`);
      assert.ok(after.some((t) => /track is full/.test(t)), `track ${track} seed ${seed}`);
    }
    assert.ok(seen > 5, `track ${track}: ${seen}`);
  }
});
