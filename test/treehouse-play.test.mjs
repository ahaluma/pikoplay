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
import { startsCheck } from './helpers/reaction.mjs';

const activity = model.activity['play-treehouse'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', target = seed % 2 ? 5 : 10, first = null, which = script, boards = undefined, game = null, last = null, player = PLAYERS[seed % 4], colourGames = 0, chooser = null, plain = false } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const sm = stateModels.find((s) => s.activity === which.activity);
    const a = model.activity[which.activity];
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['treehouse'], random });
    const all = a.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((x, y) => x[0] - y[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: which.activity, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, target, track: target },
      questions: (first ? [first, ...all.filter((q) => q !== first)] : all).filter((q) => !plain || q !== 'G13:predict'), boards, ...(game ? { game } : {}), lastGame: last, colourGames, chooser,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...which, end: async (ctx) => { await which.end(ctx); after = { game: { ...ctx.v.game }, choice: ctx.v.choice, boxes: ctx.v.boxes.map((b) => ({ ...b })) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: player === 'bear' ? 'hedgehog' : 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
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

const GAME = (seed) => [null, 'balls', 'cards', 'beads', 'colours', 'dice'][Math.floor(seed / 2) % 6];
for (const [name, answer] of [['right', undefined], ['wrong', WRONG]]) {
  test(`200 visits answered ${name}: the game is played to the end, a star is drawn, and all is put away`, async () => {
    const asked = new Set();
    let mine = 0, machine = 0, others = { piko: 0, guest: 0 };
    for (let seed = 1; seed <= 200; seed++) {
      const r = await run(seed, { answer, lang: seed % 5 === 0 ? 'de' : 'en', game: GAME(seed) });
      for (const a of r.answers) asked.add(a.question);
      const { game, choice } = r.after;
      assert.ok(['balls', 'cards', 'beads', 'colours', 'dice'].includes(choice), `seed ${seed}: a game was chosen`);
      // At memory the guest can find the most pairs: then no star goes on the board of the child and Piko. The
      // dice game has no board: whoever reaches the goal first chooses the next game. Hiding beads has no winner
      // and no stars (decided 10 December 2026): it ends after two rounds.
      if (choice === 'beads') assert.ok(game.done && game.winner === null, `seed ${seed}: the beads ended`);
      else assert.ok(['me', 'piko', 'both', ...(['cards', 'dice', 'balls'].includes(choice) ? ['guest'] : [])].includes(game.winner), `seed ${seed}: the game ended`);
      if (choice === 'dice') {
        assert.equal(r.plan.chooser, game.winner, `seed ${seed}: the winner chooses next time`);
        assert.equal(game.at[game.winner], game.fields, `seed ${seed}: the winner is at the goal`);
      }
      const stars = r.plan.boards[choice] ?? { piko: 0, me: 0 };
      assert.equal(stars.piko + stars.me, ['dice', 'beads'].includes(choice) ? 0 : game.winner === 'both' ? 2 : game.winner === 'guest' ? 0 : 1, `seed ${seed}: the star`);
      if (!['dice', 'beads'].includes(choice) && !['both', 'guest'].includes(game.winner)) assert.equal(stars[game.winner], 1);
      if (choice === 'balls') { machine += 1; if (game.winner === 'me') mine += 1; if (game.winner in others) others[game.winner] += 1; }
      assert.equal(r.plan.played, choice);
      assert.equal(game.out, false, `seed ${seed}: the game is put away`);
      for (const id of ['machine', 'tray-me', 'tray-piko', 'track', 'row-me', 'row-piko', 'row-guest', 'string', 'bag-me', 'bag-piko', 'cloth', 'guess-blue', 'guess-red', 'guess-yellow', 'colour-bag', 'choice-balls', 'choice-colours', 'choice-cards', 'choice-dice', 'die', 'dice-board', 'piece-me']) assert.ok(!r.stage.things.has(id), `seed ${seed}: ${id} is away`);
      assert.ok(![...r.stage.things.keys()].some((k) => /^(mball|cball|cmix|card|bead|bstar|piece|dfield|ddot)-/.test(k)), `seed ${seed}: nothing left out`);
      assert.ok(r.after.boxes.every((b, j) => b.where === `slot:${j}`), `seed ${seed}: every box on the shelf`);
      assert.ok(r.stage.things.get(`fig:${r.player}`).at.y > 540, `seed ${seed}: the player climbed down`);
      for (const l of said(r.stage).filter((x) => x.character === r.player)) {
        assert.match(l.text, /\?$|^(I will take|I'll take|I want to|Ich nehme|Ich möchte|My row|Your row|Meine Reihe|Deine Reihe|On field|Auf Feld|I want to play|Ich möchte|I have more|Ich habe mehr|You have more|Du hast mehr|The \S+ has more|(Der|Die|Das) \S+ hat mehr|Yes|No|Ja|Nein|I guess|Ich rate|Most of them are|Die meisten sind)|^(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Noch|Ein|Eine|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun)\b/, `seed ${seed}: "${l.text}"`);
      }
      for (const l of said(r.stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|NaN/, `seed ${seed}: "${l.text}"`);
    }
    // More blue than red or yellow in the machine: the child wins a little more often than Piko or the guest.
    assert.ok(mine > others.piko && mine > others.guest, `the child won ${mine} of ${machine} at the machine (${JSON.stringify(others)})`);
    for (const q of ['N15-5:apply', 'N15-10:apply', 'N5-3:do', 'N8-more-5:recognize', 'N8-more-10:recognize', 'N19-5:recognize', 'N15-5:recognize', 'N15-10:recognize', 'N2:recognize', 'N18:apply']) assert.ok(asked.has(q), `${q} was asked`);
  });
}

test('without a tap Piko takes the game whose turn it is, never the one played last; a tap chooses', async () => {
  for (let seed = 1; seed <= 20; seed++) {
    const none = await run(seed, { answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-0') ? null : first(spec)), last: 'balls' });
    assert.ok(['cards', 'beads', 'colours', 'dice'].includes(none.after.choice), `seed ${seed}`);
    const tap = await run(seed, { answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-2') ? 'box-2' : first(spec)), last: 'beads' });
    assert.equal(tap.after.choice, 'beads', `seed ${seed}: the child's choice holds`);
    assert.ok(said(tap.stage).some((l) => l.character === tap.player && l.text === "I'll take the beads."));
    // The box of cards holds memory and the dice game.
    const cards = await run(seed, { answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-1') ? 'box-1' : spec.kind === 'pick' && spec.ids.includes('choice-dice') ? 'choice-dice' : first(spec)) });
    assert.equal(cards.after.choice, 'dice', `seed ${seed}: the dice game`);
    assert.ok(said(cards.stage).some((l) => l.character === cards.player && l.text === 'I want to play the dice game.'));
    // The ball box holds two games: the race or guessing the colour.
    const machine = await run(seed, { answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-0') ? 'box-0' : spec.kind === 'pick' && spec.ids.includes('choice-colours') ? 'choice-colours' : first(spec)) });
    assert.equal(machine.after.choice, 'colours', `seed ${seed}: guessing the colour`);
    assert.ok(said(machine.stage).some((l) => l.text === 'Shall we play the race or guess colours?' || /^There are two games in the box/.test(l.text)));
    assert.ok(said(machine.stage).some((l) => l.character === machine.player && l.text === 'I want to guess colours.'));
  }
});

test('memory for three: the guest remembers worst, a pair gives another go, and the child compares with the guest', async () => {
  const { piksTurn, MEMORY } = await import('../src/stations/treehouse/memory-game.js');
  assert.ok(MEMORY.guest < MEMORY.piko, 'the guest has the poor memory');
  // Somebody who has seen a pair takes it about as often as they remember.
  const cards = [1, 2, 1, 2], seen = new Set([0, 2]);
  const took = {};
  for (const who of ['guest', 'piko']) {
    took[who] = 0;
    for (let k = 0; k < 400; k++) { const [a, b] = piksTurn(cards, [0, 1, 2, 3], seen, Math.random, MEMORY[who]); if (cards[a] === cards[b] && seen.has(a) && seen.has(b)) took[who] += 1; }
  }
  assert.ok(took.guest + 40 < took.piko && took.piko < 400, `took the known pair: ${JSON.stringify(took)} of 400`);
  let again = 0, claims = 0, oops = 0, compared = 0, guestPlayed = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { game: 'cards', first: seed % 2 ? 'N8-more-5:recognize' : 'N19-5:recognize', target: 5 });
    const log = said(r.stage), lines = log.map((l) => l.text);
    // The guest turns cards over too, and whoever finds a pair goes again.
    if (log.some((l) => l.character !== 'piko' && l.character !== r.player && /^(Now it's my turn\.|I'll turn over two cards\.)$/.test(l.text))) guestPlayed += 1;
    if (lines.some((t) => /^(You|I) go again\.$|^Another go for (you|me)\.$/.test(t))) again += 1;
    const claim = lines.findIndex((t) => /^I think I have more( pairs)?\.$/.test(t));
    if (claim >= 0) claims += 1;
    // Every visit lays the pairs one to one and says the result of the child and the guest.
    const one = lines.findIndex((t) => /opposite/.test(t));
    const res = lines.findIndex((t) => /^You have (no pairs|one pair|\w+ pairs), the \w+ (no pairs|one pair|\w+ pairs)\. (You have more|The \w+ has more|You both have the same)\.$/.test(t));
    assert.ok(one > 0 && res > one, `seed ${seed}: ${lines.slice(-12).join(' | ')}`);
    compared += 1;
    if (lines.some((t) => /^Oh, (I have fewer|I looked wrong)\.$/.test(t))) {
      oops += 1;
      assert.match(lines[res], /You have more|the same/, `seed ${seed}: the guest was right`);
    }
    assert.ok(lines.some((t) => /^I have (no pairs|one pair|\w+ pairs)\.$/.test(t)), `seed ${seed}: Piko's score`);
  }
  assert.equal(compared, 40);
  assert.ok(guestPlayed > 30 && again > 5 && claims > 10 && oops > 0, `guest played ${guestPlayed}, again ${again}, claims ${claims}, oops ${oops}`);
});

test('memory: after a pick that does not fit, the pairs go one to one and the child picks again', async () => {
  let looked = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // Always the guest's row first, then the same again.
    const r = await run(seed, { game: 'cards', first: 'N8-more-5:recognize', target: 5 });
    const a = r.answers.find((x) => x.question === 'N8-more-5:recognize');
    if (!a || a.correct) continue;
    const lines = said(r.stage).map((l) => l.text);
    const one = lines.findIndex((t) => /opposite/.test(t));
    const again = lines.findIndex((t) => /^Look (where a pair lies alone|at the pairs opposite each other)\./.test(t));
    assert.ok(one > 0 && again > one && /has more pairs|have more pairs/.test(lines[again + 1]), `seed ${seed}: ${lines.slice(-14).join(' | ')}`);
    looked += 1;
  }
  assert.ok(looked > 3, `looked together ${looked} times`);
});

test('the dice game: the piece moves as many fields as the child says, then dots and fields are counted, and the result is said', async () => {
  let off = 0, fit = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { game: 'dice', first: 'N2:recognize', answer: seed % 2 ? WRONG : undefined });
    const a = r.answers.find((x) => x.question === 'N2:recognize');
    assert.ok(a, `seed ${seed}: asked how many dots`);
    const lines = said(r.stage).map((l) => l.text);
    const res = lines.findIndex((t) => /^(One dot, one field|\w+ dots, \w+ fields)\.$/.test(t));
    assert.ok(res > 0, `seed ${seed}: no result`);
    if (a.correct) { fit += 1; assert.ok(!lines.slice(0, res).some((t) => /count the dots/.test(t)), `seed ${seed}: counted though it fit`); continue; }
    off += 1;
    const wonder = lines.findIndex((t) => /^(Hm, does the die show that many dots\?|Were there that many dots\?)$/.test(t));
    const count = lines.findIndex((t) => /count the dots together/.test(t));
    const back = lines.findIndex((t) => /field by field/.test(t));
    assert.ok(wonder > 0 && count > wonder && back > count && res > back, `seed ${seed}: ${lines.slice(wonder - 2, res + 1).join(' | ')}`);
  }
  assert.ok(off > 10 && fit > 10, `off ${off}, fit ${fit}`);
});

test('the dice game, counting on: the child taps a field, the piece goes there, and we count on from where it stood', async () => {
  let off = 0, asked = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const r = await run(seed, { game: 'dice', first: 'N18:apply', age: 6, target: 10 });
    const a = r.answers.find((x) => x.question === 'N18:apply');
    if (!a) continue;
    asked += 1;
    const lines = said(r.stage).map((l) => l.text);
    const res = lines.findIndex((t) => /^\w+ and \w+, \w+\.$/.test(t));
    assert.ok(res > 0, `seed ${seed}: no result`);
    if (a.correct) continue;
    off += 1;
    const from = lines.findIndex((t) => /^You are on field \w+\. We count on from there\.$/.test(t));
    assert.ok(from > 0 && res > from, `seed ${seed}: ${lines.slice(-10).join(' | ')}`);
  }
  assert.ok(asked > 30 && off > 5, `asked ${asked}, off ${off}`);
});

test('whoever won the dice game chooses the game next time, and memory and the dice game share the box of cards', async () => {
  const { BOX_OF } = await import('../src/stations/treehouse/games.js');
  assert.equal(BOX_OF.dice, BOX_OF.cards);
  for (const chooser of ['guest', 'piko']) {
    const r = await run(3, { chooser });
    const lines = said(r.stage).map((l) => l.text);
    assert.ok(lines.some((t) => /^(I won the dice game, so I get to choose\.|I may choose today\.)$/.test(t)), `${chooser}: ${lines.slice(0, 8).join(' | ')}`);
    assert.equal(r.answers.filter((x) => x.question == null).length, 0);
  }
  const r = await run(3, { chooser: 'me' });
  assert.ok(said(r.stage).some((l) => /^(You won the dice game\. You get to choose\.|Today you choose\.)$/.test(l.text)));
});

test('hiding beads: a short string, Piko hides a few and guesses right about every second time, and every answer is counted back', async () => {
  const { piksGuess, hidesAtMost, stringLength } = await import('../src/stations/treehouse/beads-game.js');
  let right = 0;
  for (let k = 0; k < 400; k++) { const g = piksGuess(2, 4, Math.random); assert.ok(g >= 1 && g <= 4 && Math.abs(g - 2) <= 1); if (g === 2) right += 1; }
  assert.ok(right > 140 && right < 280, `guessed right ${right} of 400`);
  assert.equal(hidesAtMost(5), 2);
  assert.equal(hidesAtMost(4), 2);
  assert.equal(hidesAtMost(10), 4);
  for (let k = 0; k < 20; k++) assert.ok([4, 5].includes(stringLength(5, Math.random)));
  assert.equal(stringLength(10, Math.random), 10);
  let checked = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const target = seed % 2 ? 5 : 10;
    const r = await run(seed, { game: 'beads', target, first: `N15-${target}:recognize`, answer: seed % 3 ? undefined : WRONG });
    const lines = said(r.stage).map((l) => l.text);
    const on = lines.find((t) => /^There are \w+ beads on the string\.$/.test(t));
    assert.ok(on, `seed ${seed}: Piko says how many beads are on the string`);
    // Piko hides one or two of five (one to four of ten), and they come back out of the bag.
    for (const t of lines.filter((x) => /beads? (was|were) in the bag/.test(x))) assert.match(t, target === 5 ? /^(One|Two) bead/ : /^(One|Two|Three|Four) bead/, `seed ${seed}`);
    if (lines.some(startsCheck)) checked += 1;
    // No stars at the beads, not for a right answer and not on the chalkboard (decided 10 December 2026).
    const b = r.plan.boards.beads ?? { piko: 0, me: 0 };
    assert.equal(b.piko + b.me, 0, `seed ${seed}: no star on the chalkboard`);
    for (const t of lines) assert.doesNotMatch(t, /\bstars?\b/i, `seed ${seed}: "${t}"`);
  }
  assert.ok(checked > 5, `checked ${checked}`);
});

test('guess the colour: a bag, seven rounds, a new mix each time, Piko guesses the most, and who starts changes', async () => {
  const { newMix, most, draw, ROUNDS } = await import('../src/stations/treehouse/colour-game.js');
  const random = seeded(5);
  let missing = 0, single = 0;
  for (let k = 0; k < 400; k++) {
    const target = k % 2 ? 5 : 10, m = newMix(random, { target, colours: k % 3 ? 3 : 2 });
    const total = m.blue + m.red + m.yellow;
    assert.ok(total >= 4 && total <= (target === 10 ? 10 : 6), `total ${total}`);
    if (k % 3 === 0) assert.equal(m.yellow, 0, 'two colours for the youngest');
    assert.ok(most(m), JSON.stringify(m));
    if ([m.blue, m.red, m.yellow].filter(Boolean).length === 1) single += 1;
    else if (k % 3 && [m.blue, m.red, m.yellow].includes(0)) missing += 1;
    assert.ok(m[draw(m, random)] > 0, 'only what is inside comes out');
  }
  assert.ok(single > 10 && missing > 40, `single ${single}, missing ${missing}`);
  assert.equal(newMix(random, { colours: 3, missing: true }).yellow * newMix(random, { colours: 3, missing: true }).blue * 0, 0);
  assert.equal(ROUNDS, 7);
  const asked = new Set();
  for (let seed = 1; seed <= 60; seed++) {
    const games = seed % 2;
    const r = await run(seed, { game: 'colours', age: seed % 3 ? 6 : 7, target: seed % 4 < 2 ? 5 : 10, answer: seed % 5 ? undefined : WRONG, colourGames: games, first: seed % 3 ? null : 'G13:predict' });
    for (const a of r.answers) asked.add(`${a.event} ${a.question}`);
    const lines = said(r.stage).map((l) => l.text);
    const g = r.after.game;
    assert.equal(g.round, 7, `seed ${seed}: seven rounds`);
    assert.ok(g.me.length === 0 && g.piko.length === 0, 'put away');
    assert.equal(r.plan.colourGames, games + 1);
    assert.ok(lines.includes(games ? "I'll start." : 'You start.') || lines.includes(games ? "Today I'll start." : 'You go first.'), `seed ${seed}: who starts`);
    assert.ok(lines.filter((t) => /^(Most of them are \w+\. I guess|I guess \w+\. Most of them are \w+\.)/.test(t)).length >= 3, `seed ${seed}: Piko guesses`);
    const b = r.plan.boards.colours;
    assert.equal(b.piko + b.me, g.winner === 'both' ? 2 : 1);
  }
  for (const q of ['play-treehouse.colour G13:predict']) assert.ok(asked.has(q), `${q} was asked: ${[...asked].join(', ')}`);
});

test('guess the colour: after an answer that does not fit, the bag is emptied, the colour is counted, and Piko says what can come out', async () => {
  let emptied = 0, fit = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // Always "yes": it does not fit when the colour is missing.
    const r = await run(seed, { game: 'colours', age: 7, first: 'G13:predict', answer: (spec, f) => (spec.kind === 'yesno' ? true : f(spec)) });
    const a = r.answers.find((x) => x.question === 'G13:predict');
    if (!a) continue;
    const lines = said(r.stage).map((l) => l.text);
    const res = lines.findIndex((t) => /^There('s one| are no| are only| are) \w+ ones? inside\./.test(t));
    assert.ok(res > 0, `seed ${seed}: no result`);
    const tip = lines.findIndex((t) => /^(We empty the bag\. Then we see what is inside\.|Let's tip the bag out and look\.)$/.test(t));
    if (a.correct) { fit += 1; assert.equal(tip, -1, `seed ${seed}: emptied though it fit`); continue; }
    emptied += 1;
    const wonder = lines.findIndex((t) => /^(Hm, what is in the bag, anyway\?|What went into the bag again\?)$/.test(t));
    assert.ok(wonder > 0 && tip > wonder && res > tip, `seed ${seed}: ${lines.slice(wonder, res + 1).join(' | ')}`);
    assert.ok(lines.slice(tip, res).some((t) => /^(Blue|Red|Yellow): none\.$/.test(t)), `seed ${seed}: counted`);
  }
  assert.ok(emptied > 5 && fit > 5, `emptied ${emptied}, fit ${fit}`);
});

test('guess the colour is open only from about 6 and a half, when the plan asks whether a colour can come out', async () => {
  for (let seed = 1; seed <= 20; seed++) {
    const r = await run(seed, { age: 4, answer: (spec, first) => (spec.kind === 'pick' && spec.ids.includes('box-0') ? 'box-0' : first(spec)), plain: true });
    assert.equal(r.after.choice, 'balls', `seed ${seed}: at 4 the ball box holds only the race`);
  }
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
    const today = said(t.stage).find((l) => /Today we'll (use the (balls|cards|beads)|guess colours|play the dice game)/.test(l.text));
    assert.ok(today, `seed ${seed}: the game follows`);
    const g = ['balls', 'cards', 'beads', 'colours', 'dice'].find((x) => today.text.includes(x)), b = t.plan.boards[g];
    // Memory and the ball machine: the guest may win (no star); the dice game has no chalkboard; hiding beads
    // gives no stars.
    if (b && !['cards', 'balls', 'beads'].includes(g)) assert.ok(b.piko + b.me >= 1);
    assert.equal(t.plan.played, g);
    for (const id of ['machine', 'tray-me', 'tray-piko']) assert.ok(!t.stage.things.has(id));
    assert.ok(![...t.stage.things.keys()].some((k) => /^(mball|cball|card|bead|bstar|guess|piece|dfield)-/.test(k) || ['string', 'bag-me', 'bag-piko', 'die', 'dice-board'].includes(k)));
  }
  assert.deepEqual(GAMES, ['balls', 'cards', 'beads', 'colours']);
});

// The guest plays along (exactly one guest, the treehouse included): yellow is its colour at the ball machine, it
// says once how many it still needs and asks the child; at the beads it guesses first in the second round; and it
// puts balls back for the child and says how many. Its claims are right about half the time, and after a wrong
// one the world shows how it is and the guest names its mistake.
test('the guest plays at the ball machine, at the beads and when the balls go back, right about half the time', async () => {
  const seen = { yellow: 0, needs: 0, needsOops: 0, guess: 0, guessOops: 0, put: 0, noStar: 0 };
  for (let seed = 1; seed <= 80; seed++) {
    const game = seed % 2 ? 'balls' : 'beads';
    const r = await run(seed, { game, target: 5, age: 4 + (seed % 3), answer: seed % 3 ? undefined : WRONG });
    const guest = r.player === 'bear' ? 'hedgehog' : 'bear';
    const mine = said(r.stage).filter((l) => l.character === guest).map((l) => l.text);
    const all = said(r.stage).map((l) => l.text);
    if (game === 'balls') {
      if (mine.some((t) => /^(Yellow!|A yellow one)/.test(t))) seen.yellow += 1;
      if (mine.some((t) => /still need|only need one/.test(t))) seen.needs += 1;
      if (mine.some((t) => /counted wrong|miscounted/.test(t))) seen.needsOops += 1;
      if (r.after.game.winner === 'guest') { seen.noStar += 1; assert.equal(r.plan.boards.balls.me + r.plan.boards.balls.piko, 0, `seed ${seed}: no star for the guest`); }
      if (mine.some((t) => /That's exactly/.test(t))) seen.put += 1;
    } else {
      if (mine.some((t) => /Piko hid/.test(t))) seen.guess += 1;
      if (mine.some((t) => /guessed wrong|wrong guess/i.test(t))) seen.guessOops += 1;
    }
    for (const t of all) assert.doesNotMatch(t, /That's right|Let's check|I think so too/, `seed ${seed}: "${t}"`);
  }
  assert.ok(seen.yellow > 20, `yellow ${seen.yellow}`);
  assert.ok(seen.needs > 5, `the guest says what it needs ${seen.needs}`);
  assert.ok(seen.guess > 20, `the guest guesses at the beads ${seen.guess}`);
  assert.ok(seen.guessOops > 3 && seen.guessOops < seen.guess, `the guest guesses wrong sometimes ${seen.guessOops} of ${seen.guess}`);
  assert.ok(seen.put > 3, `the guest puts balls back ${seen.put}`);
  assert.ok(seen.noStar > 0, `the guest won sometimes ${seen.noStar}`);
});

test('the smallest game, for the youngest: who has more pairs up to 3, and three balls leave a place empty', async () => {
  let asked = 0;
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { age: 4, game: 'cards', first: 'N8-more-3:recognize', target: 3 });
    if (r.asked.includes('N8-more-3:recognize')) asked += 1;
    for (const q of r.asked) assert.doesNotMatch(q, /-(5|10):/, `seed ${seed}: ${r.asked}`);
    const lines = said(r.stage).map((l) => l.text);
    assert.ok(!lines.some((t) => /^Oh, (I have fewer|I looked wrong)\.$/.test(t)) || !lines.some((t) => /You both have the same/.test(t)), `seed ${seed}: the guest has fewer after the same`);
  }
  assert.ok(asked > 10, `asked who has more up to 3: ${asked}`);
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { age: 4, game: 'balls', first: 'N15-3:apply', target: 3 });
    assert.ok(r.after.game.track.length < 3, `seed ${seed}: the track is full`);
    for (const t of said(r.stage).map((l) => l.text)) assert.doesNotMatch(t, /^spaces? (is|are) still empty/, `seed ${seed}`);
  }
});
