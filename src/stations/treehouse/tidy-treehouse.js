// Putting the ball game away complete (17a; plans/hauptaufgabe-stufen-konzept.md, the treehouse): Piko's treehouse,
// from Eulentour B1 (docs/station-plans.md, the treehouse). Piko, the player's character and the guest climb up the
// ladder. Yesterday's ball game still lies on the rug, its balls in the basket. The main task: in every hollow of
// the game goes one ball. The child takes as many balls out of the basket as there are hollows, and the guest puts
// them in (the ladder of "one for each", src/stations/one-each.js). Below it: the guest needs to know how many
// hollows there are, then the hollows are counted together, then one ball into each hollow, one by one. Above it,
// from about 5 and a half once that is secure: the tray of the game has five hollows but only three balls are left
// in the basket. How many are missing? They lie under the nest. Then the game goes onto the shelf, and the game of
// the day is played (games.js: the ball machine, memory, hiding beads or guessing the colour).
//
// Nobody judges an answer. Every answer plays out: as many balls as the child took go in, and a hollow left empty or
// a ball left over shows how it fits; as many balls as the child says are missing are fetched from under the nest
// (docs/concept.md, "Every answer counts"). Only the guest makes wrong claims; Piko never does.
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { thingPicture } from '../../stage/things.js';
import { oneEachScene } from '../one-each.js';
import { plannedTask } from '../../play/visit.js';
import { LINES } from './tidy-lines.js';
import PHRASINGS from './tidy-phrasings.js';
import { L as GAME, piko, guest, hasGuest, addBoards, nextGame } from './games.js';
import * as balls from './ball-machine.js';
import * as cards from './memory-game.js';
import * as beads from './beads-game.js';
import * as colours from './colour-game.js';
import * as dice from './dice-game.js';
import { STAND, BELOW, HATCH, SLOT, NEST, TRACK, HOLLOW, TRAY, IN_TRAY, BASKET, READY, READY_AT, PICTURES as P, SIZE } from './scene.js';

const L = () => linesFor(LINES);
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };

const tell = (ctx, key, who = 'piko', vars = {}) => ctx.say(who, storyText(ctx, LINES, key, vars));
const talk = (ctx, key, vars = {}) => storyTalk(ctx, LINES, key, { a: 'piko', vars });
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : 'piko');
const callGuest = (ctx) => { const n = ctx.name('guest'); return String(n?.name ?? n).replace(/^(the|der|die|das) /i, '').replace(/^./, (x) => x.toUpperCase()); };
// A line of a table by age group (a list is picked), or as it is.
function byGroup(ctx, v) {
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  return Array.isArray(v) ? ctx.pick(v) : v;
}

// ---------- The game: its hollows, the basket, and the balls lying ready

const hollowId = (j) => `hollow-${j}`;
const empty = (ctx) => ctx.v.hollow.map((b, j) => (b ? null : j)).filter((j) => j !== null);
let ballCount = 0;
async function newBall(ctx, at) {
  const id = `ball-${ballCount++}`;
  await ctx.stage.add(id, P.ball(ballCount % 3), at, { size: SIZE.ball, layer: 'front' });
  return id;
}
// Balls come out of the basket, or go back into it, until k lie ready in front of the game.
async function setReady(ctx, k) {
  const v = ctx.v;
  while (v.ready.length < k) {
    const id = await newBall(ctx, BASKET);
    v.ready.push(id);
    await ctx.stage.move(id, READY_AT(v.ready.length - 1), 250);
  }
  while (v.ready.length > k) {
    const id = v.ready.pop();
    await ctx.stage.move(id, BASKET, 250);
    ctx.stage.remove(id);
  }
}
// A ball lying ready goes into hollow j (the first one ready unless given). false when there is none.
async function fill(ctx, j, id = null) {
  const v = ctx.v;
  if (v.hollow[j]) return false;
  const k = id ? v.ready.indexOf(id) : 0;
  if (k < 0 || !v.ready.length) return false;
  const [ball] = v.ready.splice(k, 1);
  v.hollow[j] = ball;
  await ctx.stage.move(ball, HOLLOW(j, v.n), 250);
  return true;
}
// The game goes into its box on the shelf: the balls, the hollows and the track.
async function shelveGame(ctx) {
  const v = ctx.v;
  if (!v.gameOut) return;
  for (const j of empty(ctx)) { if (!v.ready.length) await setReady(ctx, 1); await fill(ctx, j); }
  await setReady(ctx, 0);
  for (const id of v.hollow) { await ctx.stage.move(id, SLOT[0], 120); ctx.stage.remove(id); }
  for (let j = 0; j < v.n; j++) ctx.stage.remove(hollowId(j));
  await ctx.stage.move('track', SLOT[0], 400);
  ctx.stage.remove('track');
  ctx.stage.remove('ready');
  Object.assign(v, { hollow: [], gameOut: false });
}

// The lines of the ladder, by the names src/stations/one-each.js uses.
function ladderLine(ctx, key, ...args) {
  const v = L().ballsLadder[key];
  return typeof v === 'function' ? v(...args) : v;
}

const events = {};

events['tidy-treehouse.balls'] = oneEachScene({
  async setUp(ctx) {
    const v = ctx.v;
    ctx.stage.point?.('track');
    await tell(ctx, 'gameOut');
    if (!ctx.stage.where?.('ready')) await ctx.stage.add('ready', '', READY, { size: [90, 14], layer: 'front' });
    return v.n;
  },
  ready: (ctx) => ctx.v.ready.length,
  received: (ctx) => ctx.v.hollow.filter(Boolean).length,
  waiting: (ctx) => empty(ctx).map(hollowId),
  recipients: (ctx) => ctx.v.hollow.map((_, j) => hollowId(j)),
  setReady,
  // A ball from the basket onto the rug in front of the game, one per tap (or drag).
  putOut: (ctx) => ({ kind: 'putOut', from: 'basket', to: 'ready', picture: P.ball(0), max: 8, onPut: () => setReady(ctx, ctx.v.ready.length + 1) }),
  // The guest puts the balls lying ready into the empty hollows, from left to right.
  async handOut(ctx) {
    for (const j of empty(ctx)) if (!(await fill(ctx, j))) break;
  },
  // Each empty hollow gets its ball, one by one; the child puts them in, and the guest helps.
  async oneEach(ctx, count) {
    const v = ctx.v, idx = (id) => Number(String(id).split('-')[1]);
    await setReady(ctx, empty(ctx).length);
    await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...v.ready], targets: () => empty(ctx).map(hollowId), onFeed: async (id, target) => { if (await fill(ctx, idx(target), id)) await count(); }, until: () => !v.ready.length || !empty(ctx).length });
    for (const j of empty(ctx)) { if (!v.ready.length) await setReady(ctx, 1); if (await fill(ctx, j)) await count(); }
  },
  piko: () => 'piko',
  guest: guestRole,
  say: (ctx, who, v, o = {}) => ctx.say(who, byGroup(ctx, v), { keep: true, ...o }),
  line: ladderLine,
  callGuest,
  numberSay: (n) => L().ballsLadder.total(n),
  cards: (ctx, f) => numberCards(f.n, f.shift, { min: 1, max: 6 }),
  vars: () => ({ things: L().things.hollows }),
  // The game is complete: it goes into its box on the shelf.
  async done(ctx) {
    await tell(ctx, 'toShelf', guestRole(ctx));
    await shelveGame(ctx);
  },
});

// A level up (from about 5 and a half): the tray of the game has five hollows, but only three balls are left in
// the basket. How many are missing (N15 apply)? As many as the child says are fetched from under the nest, where
// the missing ones rolled. (Eulentour k.bahn, k.nichtVoll, k.fehlen, k.unterNest, k.alle)
const TRAY_N = 5;
const trayBall = (j) => `tball-${j}`;
events['tidy-treehouse.missing'] = {
  async show(ctx) {
    const v = ctx.v, n = TRAY_N;
    await shelveGame(ctx);
    const missing = 1 + Math.floor(ctx.random() * 2), m = n - missing;
    await tell(ctx, 'trayToo');
    await ctx.stage.add('tray', P.tray(n, 'me'), TRAY.me, { size: SIZE.tray(n), layer: 'front' });
    for (let j = 0; j < n; j++) await ctx.stage.add(`cup-${j}`, '', IN_TRAY('me', j, n), { size: [14, 14], layer: 'front' });
    // The balls left in the basket lie in front of the tray.
    v.trayBalls = [];
    for (let k = 0; k < m; k++) {
      const id = trayBall(k);
      await ctx.stage.add(id, P.ball(k), BASKET, { size: SIZE.ball, layer: 'front' });
      await ctx.stage.move(id, READY_AT(k), 220);
      v.trayBalls.push(id);
    }
    v.trayOut = true;
    ctx.stage.point?.('basket');
    await ctx.say(guestRole(ctx), L().fewLeft(m));
    return { missing, m, shift: Math.floor(ctx.random() * 3), vars: { n, m, things: L().things.balls } };
  },
  questions: {
    'N15:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: 4 }) },
      correct: ctx.facts.missing, say: (k) => L().missingSay(k),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, n = TRAY_N, { missing, m } = ctx.facts, g = guestRole(ctx);
    // The balls there go into the tray.
    for (const [j, id] of v.trayBalls.entries()) await ctx.stage.move(id, IN_TRAY('me', j, n), 250);
    // The missing ones lie under the nest; the guest fetches as many as the child said.
    const said = typeof result?.value === 'number' && !result.none ? result.value : null;
    for (let k = 0; k < missing; k++) await ctx.stage.add(trayBall(m + k), P.ball(m + k), { x: NEST.under.x + (k - 0.5) * 18, y: NEST.under.y + 20 }, { size: SIZE.ball, layer: 'front' });
    ctx.stage.point?.(trayBall(m));
    await tell(ctx, 'underNest');
    let got = 0;
    const fetch = async (k) => {
      await ctx.stage.walk(ctx.character(g), NEST.next, 800);
      await ctx.stage.walk(ctx.character(g), STAND[g] ?? STAND.piko, 800);
      for (let i = 0; i < k; i++, got++) { const id = trayBall(m + got); v.trayBalls.push(id); await ctx.stage.move(id, IN_TRAY('me', m + got, n), 300); }
    };
    if (said === null) {
      await fetch(missing);
    } else {
      if (said > missing) await ctx.say(g, L().onlyThese(missing));
      await ctx.say(g, L().fetchN(Math.min(said, missing)));
      await fetch(Math.min(said, missing));
      if (got < missing) {
        // Still a hollow empty: the guest notices, and Piko counts the empty ones with the child.
        for (let j = m + got; j < n; j++) ctx.stage.point?.(`cup-${j}`);
        await ctx.say(g, L().stillEmpty(missing - got));
        await ctx.lookTogether();
        const cups = Array.from({ length: missing - got }, (_, k) => `cup-${m + got + k}`);
        await ctx.count('piko', cups);
        await ctx.say('piko', L().emptyNow(missing - got));
        await fetch(missing - got);
      }
    }
    await ctx.say('piko', L().missingResult(m, missing, n));
    await clearTray(ctx);
  },
};

async function clearTray(ctx) {
  const v = ctx.v;
  if (!v.trayOut) return;
  for (const id of v.trayBalls) { await ctx.stage.move(id, SLOT[0], 120); ctx.stage.remove(id); }
  for (let j = 0; j < TRAY_N; j++) ctx.stage.remove(`cup-${j}`);
  await ctx.stage.move('tray', SLOT[0], 400);
  ctx.stage.remove('tray');
  Object.assign(v, { trayBalls: [], trayOut: false });
}

// The level up only once the main task is secure (content/model/main-tasks.js, up by event). A plan made by hand
// (tests, a thorough run) gets it whenever it asks for it.
const UP_EVENTS = ['tidy-treehouse.missing'];
function leaveOut(ctx, event) {
  const t = plannedTask(ctx.plan, 'tidy-treehouse');
  return UP_EVENTS.includes(event) && Boolean(t) && !(t.up ?? []).includes(event);
}

// ---------- Arriving and going

export default {
  activity: 'tidy-treehouse',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  leaveOut,
  async begin(ctx) {
    const { stage } = ctx;
    // How many hollows the game has: three or five, by the number range.
    const n = ctx.world?.hollows ?? (ctx.plan.setup?.range >= 5 ? 5 : 3);
    ctx.v = { n, hollow: Array(n).fill(null), ready: [], gameOut: true, trayBalls: [], trayOut: false, boxes: [0, 1, 2].map((j) => ({ where: `slot:${j}`, at: SLOT[j] })) };
    stage.backdrop();
    for (const j of [0, 1, 2]) await stage.add(`box-${j}`, P.box(j), SLOT[j], { size: SIZE.box, layer: 'front' });
    await addBoards(ctx);
    // Yesterday's game on the rug: the track with its hollows, and the basket of balls beside it.
    await stage.add('track', P.track(n), TRACK, { size: SIZE.track(n), layer: 'front' });
    for (let j = 0; j < n; j++) await stage.add(hollowId(j), '', HOLLOW(j, n), { size: [14, 14], layer: 'front' });
    await stage.add('basket', thingPicture('basket'), BASKET, { size: [42, 28], layer: 'front' });
    // Up the ladder: everybody comes up through the hatch.
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), BELOW, r, { standing: true });
    for (const r of ctx.roles) {
      await stage.walk(ctx.character(r), HATCH, 700);
      await stage.walk(ctx.character(r), STAND[r] ?? STAND.player, 700);
    }
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage } = ctx;
    // Whatever is still out goes away quietly.
    await shelveGame(ctx);
    await clearTray(ctx);
    stage.remove('basket');
    await tell(ctx, 'room');
    // The game of the day follows, without questions (Eulentour B1, Teil 5): the one whose turn it is. The guest
    // watches.
    const game = nextGame(ctx), size = ctx.plan.setup?.target >= 10 ? 10 : 5;
    await piko(ctx, GAME().today[game]);
    if (game === 'cards') {
      await cards.setUp(ctx, size === 10 ? 6 : 3);
      await cards.play(ctx);
      await cards.finish(ctx);
      await cards.putAway(ctx);
    } else if (game === 'colours') {
      await colours.setUp(ctx, size);
      await colours.play(ctx);
      await colours.finish(ctx);
      await colours.putAway(ctx);
    } else if (game === 'dice') {
      await dice.setUp(ctx, size);
      await dice.play(ctx);
      await dice.finish(ctx);
      await dice.putAway(ctx);
    } else if (game === 'beads') {
      await beads.setUp(ctx, size);
      await beads.play(ctx);
      await beads.finish(ctx);
      await beads.putAway(ctx);
    } else {
      await balls.setUp(ctx, size);
      await piko(ctx, GAME().rules);
      if (hasGuest(ctx)) await guest(ctx, GAME().rulesGuest);
      await piko(ctx, GAME().first, { n: size });
      await balls.play(ctx);
      await balls.finish(ctx);
      await balls.putAway(ctx);
    }
    // Goodbye: the guest and the player's character climb down, Piko goes to the nest (Eulentour ab.*).
    await talk(ctx, 'bye');
    await stage.gesture(ctx.character('player'), 'wave');
    for (const r of ctx.roles.filter((x) => x !== 'piko')) {
      await stage.walk(ctx.character(r), HATCH, 700);
      await stage.walk(ctx.character(r), BELOW, 700);
    }
    await stage.walk(ctx.character('piko'), NEST.on, 900);
    await stage.gesture(ctx.character('piko'), 'yawn');
  },
  events,
};
