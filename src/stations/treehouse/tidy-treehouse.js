// Putting the ball game away complete (17a; plans/hauptaufgaben-vielfalt-bericht.md, the treehouse): Piko's
// treehouse, from Eulentour B1 (docs/station-plans.md, the treehouse). Piko, the player's character and the guest
// climb up the ladder. Yesterday's ball game still lies on the rug, every ball in its hollow. The guest bumps the
// board and the balls roll far apart: are they still all the balls (the amount stays the same, N7)? Below it: how
// many balls are on the rug, counting them together, Piko counts. Above it, from about 5 and a half once that is
// secure: the tray of the game has five hollows but only three balls are left in the basket. How many are
// missing? They lie under the nest. Then the game goes onto the shelf, and the game of the day is played
// (games.js: the ball machine, memory, hiding beads or guessing the colour).
//
// Nobody judges an answer. Every answer plays out: as many balls as the child says go back into the board, and a
// ball left on the rug or a hollow left empty shows how it fits; as many balls as the child says are missing are
// fetched from under the nest (docs/concept.md, "Every answer counts"). Only the guest makes wrong claims; Piko
// never does.
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { thingPicture } from '../../stage/things.js';
import { plannedTask, Word } from '../../play/visit.js';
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

const events = {};

// Are they still all the balls (the amount stays the same, N7, since 10 December 2026,
// plans/hauptaufgaben-vielfalt-bericht.md)? The balls lie in the board; the guest bumps it, and they roll far
// apart over the rug. The guest's typical mistake: now there are lots more, some aren't ours. Every answer plays
// out: the guest puts that many back into the board; too few leave balls on the rug, too many make the guest put
// the "strange" ones into the basket, and hollows stay empty. Levels down: how many balls are on the rug (N6),
// counting them together (N4), at last Piko puts them back while she counts. "Still five balls. They were only
// further apart." (Eulentour)
//   ctx.v.loose   the balls lying on the rug; ctx.v.aside  the balls the guest put into the basket
const SPREAD = {
  3: [{ x: 224, y: 436 }, { x: 600, y: 342 }, { x: 520, y: 452 }],
  5: [{ x: 210, y: 434 }, { x: 604, y: 336 }, { x: 300, y: 456 }, { x: 618, y: 428 }, { x: 494, y: 458 }],
};
const xOf = (ctx, id) => (ctx.v.hollow.includes(id) ? HOLLOW(ctx.v.hollow.indexOf(id), ctx.v.n).x : ctx.v.at[id]?.x ?? 0);
// Every ball of the game, left to right as they lie now: in the board, on the rug.
const allBalls = (ctx) => [...ctx.v.hollow.filter(Boolean), ...ctx.v.loose].sort((a, b) => xOf(ctx, a) - xOf(ctx, b));

// The guest puts k loose balls back into the empty hollows, from left to right.
async function putBackIn(ctx, k) {
  const v = ctx.v;
  for (let i = 0; i < k && v.loose.length; i++) {
    const j = empty(ctx)[0];
    if (j === undefined) break;
    const id = v.loose.shift();
    v.hollow[j] = id;
    await ctx.stage.move(id, HOLLOW(j, v.n), 300);
  }
}
// What the child (or the guest) said, played out: true when it fits.
async function tryBalls(ctx, c) {
  const v = ctx.v, n = v.n, g = guestRole(ctx);
  if (c > n) {
    // "Some aren't ours": the guest puts the strange ones into the basket, and the rest go into the board.
    const k = Math.min(c - n, n - 1);
    await ctx.say(g, L().notOurs(k), { keep: true });
    for (const id of v.loose.splice(v.loose.length - k, k)) { v.aside.push(id); await ctx.stage.move(id, BASKET, 300); }
    await ctx.say(g, ctx.pick(L().putBack), { keep: true });
    await putBackIn(ctx, v.loose.length);
    for (const j of empty(ctx)) ctx.stage.point?.(hollowId(j));
    await ctx.say(g, L().hollowEmpty(empty(ctx).length), { keep: true });
    // They come back onto the rug, where they lay.
    await ctx.say(g, ctx.pick(L().outOfBasket(v.aside.length)), { keep: true });
    for (const id of v.aside.splice(0)) { v.loose.push(id); await ctx.stage.move(id, v.at[id], 300); }
    return false;
  }
  await ctx.say(g, ctx.pick(L().putBack), { keep: true });
  await putBackIn(ctx, c);
  if (!v.loose.length) return true;
  for (const id of v.loose) ctx.stage.point?.(id);
  await ctx.say(g, L().stillOnRug(v.loose.length), { keep: true });
  return false;
}

events['tidy-treehouse.balls'] = {
  ladder: true,
  async show(ctx) {
    const v = ctx.v, n = v.n;
    ctx.stage.point?.('track');
    await tell(ctx, 'gameOut');
    // The balls lie in the board; Piko says how many, then the guest bumps it and they roll far apart.
    await ctx.say('piko', L().inBoard(n), { keep: true });
    await ctx.say(guestRole(ctx), ctx.pick(L().bump), { keep: true });
    v.at = {};
    const spots = SPREAD[n >= 5 ? 5 : 3];
    for (const [j, id] of v.hollow.entries()) {
      v.at[id] = spots[j % spots.length];
      await ctx.stage.move(id, v.at[id], 420);
    }
    v.loose = v.hollow.filter(Boolean);
    v.hollow = Array(n).fill(null);
    await ctx.say('piko', ctx.pick(L().rolledAll), { keep: true });
    await ctx.say('piko', ctx.pick(L().backIn), { keep: true });
    // The guest's claim: right about half the time; wrong, it mostly sees more (the balls lie further apart).
    const right = hasGuest(ctx) && ctx.guestRight();
    const claim = !hasGuest(ctx) ? null : right ? n : ctx.random() < 0.75 ? n + 1 + (n >= 5 && ctx.random() < 0.5 ? 1 : 0) : n - 1;
    return { n, claim, doubted: false, shown: false, shift: Math.floor(ctx.random() * 3), vars: { n, things: L().things.balls } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (first || f.shown || f.doubted) return;
    if (level === 1) await ctx.say(guestRole(ctx), ctx.pick(L().hintHowMany), { keep: true });
    if (level === 2) await ctx.say(guestRole(ctx), ctx.pick(L().hintCount), { keep: true });
  },

  questions: {
    'N7:predict': (ctx, f = ctx.facts) => ({ vars: { n: f.n }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1, max: 7 }) }, correct: f.n, say: (k) => L().thenN(k) }),
    'N7:check': (ctx, f = ctx.facts) => (f.claim == null ? null : {
      who: 'guest', vars: { n: f.claim }, claim: L().claimBalls(f.claim, f.n), answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (yes) => L().rightSay(yes),
    }),
    'N6:recognize': (ctx, f = ctx.facts) => ({ answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1, max: 7 }) }, correct: f.n, say: (k) => L().onRugN(k) }),
    // Counting together: every tap anywhere is the next ball, Piko counts along.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: allBalls(ctx), countAloud: true }, check: (v) => v?.counted === ctx.facts.n }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N7:check') {
      if (v === false) { f.doubted = true; return 2; }
      if (await tryBalls(ctx, f.claim)) return true;
      await ctx.say(guestRole(ctx), ctx.pick(L().mistake), { keep: true });
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level <= 1) {
      if (await tryBalls(ctx, typeof v === 'number' ? v : f.n)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 2) {
      if (result?.value?.counted !== f.n) return false;
      await ctx.say('piko', L().ballsN(f.n), { keep: true });
      await putBackIn(ctx, ctx.v.loose.length);
      return true;
    }
    // The lowest level: Piko counts every ball, and puts the loose ones back.
    for (const [i, id] of allBalls(ctx).entries()) await ctx.say('piko', `${Word(i + 1)}.`, { keep: true, at: id });
    await ctx.say('piko', L().ballsN(f.n), { keep: true });
    await putBackIn(ctx, ctx.v.loose.length);
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though the balls were counted afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.claim !== ctx.facts.n ? 0 : level),

  // Piko brings it together, whatever happened; the game is complete and goes into its box on the shelf.
  async solved(ctx) {
    await putBackIn(ctx, ctx.v.loose.length);
    await ctx.say('piko', L().stillN(ctx.facts.n), { keep: true });
    await tell(ctx, 'toShelf', guestRole(ctx));
    await shelveGame(ctx);
  },
};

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
    ctx.v = { n, hollow: Array(n).fill(null), ready: [], loose: [], aside: [], at: {}, gameOut: true, trayBalls: [], trayOut: false, boxes: [0, 1, 2].map((j) => ({ where: `slot:${j}`, at: SLOT[j] })) };
    stage.backdrop();
    for (const j of [0, 1, 2]) await stage.add(`box-${j}`, P.box(j), SLOT[j], { size: SIZE.box, layer: 'front' });
    await addBoards(ctx);
    // Yesterday's game on the rug: the board with a ball in every hollow, and the basket beside it.
    await stage.add('track', P.track(n), TRACK, { size: SIZE.track(n), layer: 'front' });
    for (let j = 0; j < n; j++) await stage.add(hollowId(j), '', HOLLOW(j, n), { size: [14, 14], layer: 'front' });
    for (let j = 0; j < n; j++) ctx.v.hollow[j] = await newBall(ctx, HOLLOW(j, n));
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
