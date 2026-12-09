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
import { MACHINE_HOLDS } from '../src/stations/treehouse/ball-machine.js';
import { GAMES } from '../src/stations/treehouse/games.js';
import { treehouseBackdrop, TREEHOUSE_PICTURES, trayAt } from '../src/stage/backdrops/treehouse.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const activity = model.activity['play-treehouse'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', target = seed % 2 ? 5 : 10, first = null, which = script, boards = undefined, game = null, last = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const sm = stateModels.find((s) => s.activity === which.activity);
    const a = model.activity[which.activity];
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['treehouse'], random });
    const all = a.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((x, y) => x[0] - y[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: which.activity, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, target, track: target },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all, boards, ...(game ? { game } : {}), lastGame: last,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...which, end: async (ctx) => { await which.end(ctx); after = { game: { ...ctx.v.game }, choice: ctx.v.choice, boxes: ctx.v.boxes.map((b) => ({ ...b })) }; } };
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

const GAME = (seed) => [null, 'balls', 'cards'][seed % 3];
for (const [name, answer] of [['right', undefined], ['wrong', WRONG]]) {
  test(`200 visits answered ${name}: the game is played to the end, a star is drawn, and all is put away`, async () => {
    const asked = new Set();
    let mine = 0, machine = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const r = await run(seed, { answer, lang: seed % 5 === 0 ? 'de' : 'en', game: GAME(seed) });
      for (const a of r.answers) asked.add(a.question);
      const { game, choice } = r.after;
      assert.ok(['balls', 'cards'].includes(choice), `seed ${seed}: a game was chosen`);
      assert.ok(['me', 'piko', 'both'].includes(game.winner), `seed ${seed}: the game ended`);
      const stars = r.plan.boards[choice];
      assert.equal(stars.piko + stars.me, game.winner === 'both' ? 2 : 1, `seed ${seed}: the star`);
      if (game.winner !== 'both') assert.equal(stars[game.winner], 1);
      if (choice === 'balls') { machine += 1; if (game.winner === 'me') mine += 1; }
      assert.equal(r.plan.played, choice);
      assert.equal(game.out, false, `seed ${seed}: the game is put away`);
      for (const id of ['machine', 'tray-me', 'tray-piko', 'track', 'row-me', 'row-piko']) assert.ok(!r.stage.things.has(id), `seed ${seed}: ${id} is away`);
      assert.ok(![...r.stage.things.keys()].some((k) => k.startsWith('mball-') || k.startsWith('card-')), `seed ${seed}: nothing left out`);
      assert.ok(r.after.boxes.every((b, j) => b.where === `slot:${j}`), `seed ${seed}: every box on the shelf`);
      assert.ok(r.stage.things.get(`fig:${r.player}`).at.y > 540, `seed ${seed}: the player climbed down`);
      for (const l of said(r.stage).filter((x) => x.character === r.player)) {
        assert.match(l.text, /\?$|^(Let's check\.|Das prüfen wir\.)$|^(I will take|Ich nehme|My row|Your row|Meine Reihe|Deine Reihe)|^(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Noch|Ein|Eine|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun)\b/, `seed ${seed}: "${l.text}"`);
      }
      for (const l of said(r.stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|NaN/, `seed ${seed}: "${l.text}"`);
    }
    // More blue than red in the machine: the child wins a little more often.
    assert.ok(mine > machine / 2, `the child won ${mine} of ${machine} at the machine`);
    for (const q of ['N15-5:apply', 'N15-10:apply', 'N5-3:do', 'N8-more-5:recognize', 'N8-more-10:recognize', 'N19-5:recognize']) assert.ok(asked.has(q), `${q} was asked`);
  });
}

test('without a tap Piko takes the game whose turn it is, never the one played last; a tap chooses', async () => {
  for (let seed = 1; seed <= 20; seed++) {
    const none = await run(seed, { answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-0') ? null : first(spec)), last: 'balls' });
    assert.equal(none.after.choice, 'cards', `seed ${seed}`);
    const tap = await run(seed, { answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-1') ? 'box-1' : first(spec)), last: 'cards' });
    assert.equal(tap.after.choice, 'cards', `seed ${seed}: the child's choice holds`);
    assert.ok(said(tap.stage).some((l) => l.character === tap.player && l.text === 'I will take the cards.'));
  }
});

test('memory: Piko remembers half as well as she would need to, and the rows show who has more', async () => {
  const { piksTurn } = await import('../src/stations/treehouse/memory-game.js');
  // Piko has seen a pair: she takes it only about half the time.
  const cards = [1, 2, 1, 2], seen = new Set([0, 2]);
  let took = 0;
  for (let k = 0; k < 400; k++) { const [a, b] = piksTurn(cards, [0, 1, 2, 3], seen, Math.random); if (cards[a] === cards[b] && seen.has(a) && seen.has(b)) took += 1; }
  assert.ok(took > 120 && took < 320, `took the known pair ${took} of 400`);
  let rows = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { game: 'cards', first: seed % 2 ? 'N8-more-5:recognize' : 'N19-5:recognize', target: 5 });
    const lines = said(r.stage).map((l) => l.text);
    if (lines.some((t) => /My pairs are at the top/.test(t))) rows += 1;
    assert.ok(lines.some((t) => /^You have (no pair yet|one pair|two pairs|three pairs)\. I have/.test(t)), `seed ${seed}: the score`);
  }
  assert.equal(rows, 40);
});

test('the balls the child puts into the track are evened out, and Piko leaves at least one place empty', async () => {
  let evened = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const r = await run(seed, { answer: WRONG, first: seed % 2 ? 'N5-3:do' : 'N5-5:do', game: 'balls' });
    const lines = said(r.stage).map((l) => l.text);
    if (lines.some((t) => /^There (is|are) .* in the track\.$/.test(t))) evened += 1;
    for (const t of lines.filter((x) => /spaces? (is|are) still empty/.test(x))) assert.doesNotMatch(t, /^Zero/);
  }
  assert.ok(evened > 10, `evened ${evened}`);
});

test('the stars stay over the days, and tidying ends with the game of the day', async () => {
  const before = { balls: { piko: 2, me: 3 }, cards: { piko: 0, me: 0 }, beads: { piko: 0, me: 1 } };
  const r = await run(3, { boards: before, game: 'balls' });
  assert.equal(r.plan.boards.balls.piko + r.plan.boards.balls.me, 6);
  assert.equal(r.plan.boards.beads.me, 1);
  for (let seed = 1; seed <= 20; seed++) {
    const t = await run(seed, { which: tidy, target: 5 });
    const today = said(t.stage).find((l) => /Today we will use the (balls|cards)/.test(l.text));
    assert.ok(today, `seed ${seed}: the game follows`);
    const g = today.text.includes('balls') ? 'balls' : 'cards', b = t.plan.boards[g];
    assert.ok(b.piko + b.me >= 1);
    assert.equal(t.plan.played, g);
    for (const id of ['machine', 'tray-me', 'tray-piko']) assert.ok(!t.stage.things.has(id));
    assert.ok(![...t.stage.things.keys()].some((k) => k.startsWith('card-') || k.startsWith('mball-')));
  }
  assert.deepEqual(GAMES, ['balls', 'cards', 'beads']);
});
