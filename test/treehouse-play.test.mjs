// Playing in the treehouse played through the visit runner with a fake stage: the ball machine is played to the
// end, a star goes on its chalkboard, the balls go back into the track, the game goes back into its box on the
// shelf, and the player's character climbs down. Every answer plays out (the game goes on whatever the child says,
// the balls in the track are evened out), the player's character only asks or says the child's answer, and the
// machine holds five blue, four red and three yellow balls.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/treehouse/play-treehouse.js';
import tidy from '../src/stations/treehouse/tidy-treehouse.js';
import { SCRIPTS } from '../src/stations/treehouse/index.js';
import PHRASINGS, { TERMS, EVENT_PHRASINGS, EVENT_TERMS } from '../src/stations/treehouse/play-phrasings.js';
import { LINES } from '../src/stations/treehouse/game-lines.js';
import { MACHINE_HOLDS, GAMES } from '../src/stations/treehouse/ball-machine.js';
import { treehouseBackdrop, TREEHOUSE_PICTURES, trayAt } from '../src/stage/backdrops/treehouse.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const activity = model.activity['play-treehouse'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', target = seed % 2 ? 5 : 10, first = null, which = script, boards = undefined, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const sm = stateModels.find((s) => s.activity === which.activity);
    const a = model.activity[which.activity];
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['treehouse'], random });
    const all = a.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((x, y) => x[0] - y[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: which.activity, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, target, track: target },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all, boards,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...which, end: async (ctx) => { await which.end(ctx); after = { game: { ...ctx.v.game }, boxes: ctx.v.boxes.map((b) => ({ ...b })) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text);
const WRONG = (spec, first) => {
  if (spec.kind === 'number') return spec.options.at(-1);
  if (spec.kind === 'putOut') return (async () => { for (let i = 0; i < 5; i++) await spec.onPut?.(); return 5; })();
  return first(spec);
};

test('playing is a script of the treehouse, and every event stages its questions', () => {
  assert.equal(SCRIPTS['play-treehouse'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every game line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'play-treehouse', TERMS), []);
  for (const [event, p] of Object.entries(EVENT_PHRASINGS)) assert.deepEqual(checkOwnPhrasings(model, p, 'play-treehouse', EVENT_TERMS[event]), [], event);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the machine, the trays and the stars have places and pictures; the machine holds 5 blue, 4 red, 3 yellow', () => {
  const b = treehouseBackdrop();
  for (const p of ['machine', 'machine:out', 'tray:me', 'tray:piko', 'track:high']) assert.ok(b.place(p, b.layout), p);
  assert.equal(b.place('tray:guest', b.layout), null);
  assert.ok(b.place('tray:me', b.layout).x < b.place('tray:piko', b.layout).x);
  assert.notEqual(TREEHOUSE_PICTURES.machine(0), TREEHOUSE_PICTURES.machine(1));
  assert.notEqual(TREEHOUSE_PICTURES.stars(1, 2), TREEHOUSE_PICTURES.stars(2, 1));
  assert.match(TREEHOUSE_PICTURES.stars(9, 0), />9</);
  assert.ok(trayAt('me', 5, 10).y < trayAt('me', 0, 10).y, 'the second row of ten lies above the first');
  assert.deepEqual(MACHINE_HOLDS, { blue: 5, red: 4, yellow: 3 });
});

for (const [name, answer] of [['right', undefined], ['wrong', WRONG]]) {
  test(`200 visits answered ${name}: the game is played to the end, a star is drawn, and all is put away`, async () => {
    const asked = new Set();
    let mine = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const r = await run(seed, { answer, lang: seed % 5 === 0 ? 'de' : 'en' });
      for (const a of r.answers) asked.add(a.question);
      const { game } = r.after;
      assert.ok(['me', 'piko'].includes(game.winner), `seed ${seed}: somebody won`);
      if (game.winner === 'me') mine += 1;
      const stars = r.plan.boards.balls;
      assert.equal(stars.piko + stars.me, 1, `seed ${seed}: one star`);
      assert.equal(stars[game.winner], 1);
      assert.equal(game.out, false, `seed ${seed}: the game is put away`);
      for (const id of ['machine', 'tray-me', 'tray-piko', 'track']) assert.ok(!r.stage.things.has(id), `seed ${seed}: ${id} is away`);
      assert.ok(![...r.stage.things.keys()].some((k) => k.startsWith('mball-')), `seed ${seed}: no ball left out`);
      assert.equal(r.after.boxes[0].where, 'slot:0');
      assert.ok(r.stage.things.get(`fig:${r.player}`).at.y > 540, `seed ${seed}: the player climbed down`);
      for (const l of said(r.stage).filter((x) => x.character === r.player)) {
        assert.match(l.text, /\?$|^(Let's check\.|Das prüfen wir\.)$|^(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Noch|Eine|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun)\b/, `seed ${seed}: "${l.text}"`);
      }
      for (const l of said(r.stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|NaN/, `seed ${seed}: "${l.text}"`);
    }
    // More blue than red in the machine: the child wins a little more often.
    assert.ok(mine > 100, `the child won ${mine} of 200`);
    for (const q of ['N15-5:apply', 'N15-10:apply', 'N5-3:do']) assert.ok(asked.has(q), `${q} was asked`);
  });
}

test('the balls the child puts into the track are evened out, and Piko leaves at least one place empty', async () => {
  let evened = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const r = await run(seed, { answer: WRONG, first: seed % 2 ? 'N5-3:do' : 'N5-5:do' });
    const lines = said(r.stage).map((l) => l.text);
    if (lines.some((t) => /^There (is|are) .* in the track\.$/.test(t))) evened += 1;
    for (const t of lines.filter((x) => /spaces? (is|are) still empty/.test(x))) assert.doesNotMatch(t, /^Zero/);
  }
  assert.ok(evened > 10, `evened ${evened}`);
});

test('the stars stay over the days, and tidying ends with the game of the day', async () => {
  const before = { balls: { piko: 2, me: 3 }, cards: { piko: 0, me: 0 }, beads: { piko: 0, me: 1 } };
  const r = await run(3, { boards: before });
  assert.equal(r.plan.boards.balls.piko + r.plan.boards.balls.me, 6);
  assert.equal(r.plan.boards.beads.me, 1);
  for (let seed = 1; seed <= 20; seed++) {
    const t = await run(seed, { which: tidy, target: 5 });
    assert.ok(said(t.stage).some((l) => /Today we will use the balls/.test(l.text)), `seed ${seed}: the game follows`);
    assert.equal(t.plan.boards.balls.piko + t.plan.boards.balls.me, 1);
    for (const id of ['machine', 'tray-me', 'tray-piko']) assert.ok(!t.stage.things.has(id));
  }
  assert.deepEqual(GAMES, ['balls', 'cards', 'beads']);
});
