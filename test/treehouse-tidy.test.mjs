// Putting the ball game away complete (17a) played through the visit runner with a fake stage: every event is
// staged; visits end with all the balls back in the game, the game on the shelf, and the guest and the player's
// character down the ladder. Every answer plays out (balls left on the rug or hollows left empty show how it fits,
// as many balls as the child says are fetched from under the nest), the player's character only asks, and the
// German is German.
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
const RANGES = [3, 5];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', range = RANGES[seed % 2], first = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['treehouse'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'tidy-treehouse', group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, range, guests: 1 },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, hollow: [...ctx.v.hollow] }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: player === 'bear' ? 'hedgehog' : 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text);
// A child who gets it wrong: the last card, a doubt, the last thing to tap.
const WRONG = (spec, first) => {
  if (spec.kind === 'number') return spec.options.at(-1);
  if (spec.kind === 'yesno') return false;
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
  for (const p of ['stand:guest', 'basket', 'ready']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['spot:9', 'box:3', 'slot:3', 'nest:in', 'stand:visitor', 'board:4']) assert.equal(b.place(p, b.layout), null, p);
  assert.ok(b.place('nest:under', b.layout).y > b.place('nest:on', b.layout).y);
  assert.ok(b.place('slot:0', b.layout).x < b.place('slot:1', b.layout).x && b.place('slot:1', b.layout).x < b.place('slot:2', b.layout).x);
  assert.ok(b.paint(b.layout).world.length > 1000);
  for (const k of ['ball', 'card', 'bead', 'box', 'track']) assert.ok(TREEHOUSE_PICTURES[k](3).length > 30, k);
});

for (const [name, answer] of [['right', undefined], ['wrong', WRONG]]) {
  test(`200 visits answered ${name} end with all the balls back, the game away, and everybody but Piko down the ladder`, async () => {
    const asked = new Set();
    for (let seed = 1; seed <= 200; seed++) {
      const r = await run(seed, { answer, lang: seed % 5 === 0 ? 'de' : 'en' });
      for (const q of r.asked) asked.add(model.question[q].type);
      const v = r.after;
      assert.equal(r.events[0], 'tidy-treehouse.balls', `seed ${seed}: ${r.events}`);
      assert.equal(v.gameOut, false, `seed ${seed}: the game is away`);
      assert.equal(v.trayOut, false, `seed ${seed}: the tray is away`);
      for (const id of ['track', 'tray', 'basket']) assert.ok(!r.stage.things.has(id), `seed ${seed}: ${id}`);
      assert.ok(r.stage.things.get(`fig:${r.player}`).at.y > 540, `seed ${seed}: the player climbed down`);
      // The player's character only asks or says the child's answer, never "Let's check."
      for (const l of said(r.stage).filter((x) => x.character === r.player)) {
        assert.match(l.text, /\?$|^(I guess|Ich rate|Yes|No|Ja|Nein|Then|Dann|I don't think|Ich glaube|Da (liegt|liegen)|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Eine|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun)\b/, `seed ${seed}: "${l.text}"`);
      }
      for (const l of said(r.stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|NaN/, `seed ${seed}: "${l.text}"`);
    }
    assert.ok(asked.has('N7:predict') && asked.has('N7:check') && asked.has('N4:do'), [...asked].join(', '));
  });
}

test('the main task ends with all the balls back in the board and one result said by Piko', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { first: `N7-${RANGES[seed % 2]}:predict`, answer: seed % 2 ? WRONG : undefined });
    assert.ok(r.after.hollow.length === 0 && r.after.loose.length === 0, `seed ${seed}: the game went onto the shelf`);
    const results = said(r.stage).filter((l) => /^Still \w+ balls?\. They were only further apart\.$/.test(l.text));
    assert.equal(results.length, 1, `seed ${seed}`);
    assert.equal(results[0].character, 'piko', `seed ${seed}`);
  }
});

test('a wrong number plays out: too few leave balls on the rug, too many leave hollows empty, and the guest notices', async () => {
  let few = 0, many = 0;
  for (let seed = 1; seed <= 40; seed++) {
    for (const pick of [(o) => o[0], (o) => o.at(-1)]) {
      const answer = (spec, first) => (spec.kind === 'number' ? pick(spec.options) : WRONG(spec, first));
      const r = await run(seed, { first: `N7-${RANGES[seed % 2]}:predict`, answer });
      const all = said(r.stage), end = all.findIndex((l) => /^Still \w+ balls?\./.test(l.text));
      const lines = end < 0 ? all : all.slice(0, end);
      for (const [re, add] of [[/still (one|some) on the rug/, () => { few += 1; }], [/hollows? (is|are) empty/, () => { many += 1; }]]) {
        const i = lines.findIndex((l) => re.test(l.text));
        if (i < 0) continue;
        assert.notEqual(lines[i].character, 'piko', `seed ${seed}: the guest notices, not Piko`);
        add();
      }
    }
  }
  assert.ok(few > 5 && many > 5, `few ${few}, many ${many}`);
});

test('the missing balls: as many as the child says are fetched from under the nest, and the tray ends full', async () => {
  let seen = 0, more = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { age: 6, range: 5, first: 'N15-5:apply', answer: seed % 2 ? WRONG : undefined });
    if (!r.asked.includes('N15-5:apply')) continue;
    seen += 1;
    const lines = said(r.stage).map((l) => l.text);
    const i = lines.findIndex((t) => /^There are only \w+ balls left in the basket\.$/.test(t));
    assert.ok(i >= 0, `seed ${seed}`);
    const after = lines.slice(i);
    assert.ok(after.some((t) => /under the nest/i.test(t)), `seed ${seed}`);
    assert.ok(after.some((t) => /^\w+ there, \w+ here\. Five\. The game is complete\.$/.test(t)), `seed ${seed}`);
    if (after.some((t) => /still empty|There's only one|There are only (one|two|three)\.$/.test(t))) more += 1;
  }
  assert.ok(seen > 20, `seen ${seen}`);
  assert.ok(more > 0, 'a wrong number never played out');
});
