// Guessing the colour in Piko's treehouse (an idea of the user's, 9 December 2026; not in Eulentour), from about
// 6 and a half (17c): balls are drawn from a bag. Always seven rounds. The child and Piko take turns guessing which
// colour comes out next; before each guess Piko puts a new mix into the bag, and the balls can be seen going in.
// The right colour: the guesser keeps the ball. The wrong colour: nobody keeps it. A draw is allowed: then both get
// a star. Who starts changes from one game to the next (ctx.plan.colourGames counts them). The guest watches.
// A single draw cannot show what was possible, so to see it the bag is emptied (emptyBag): then everybody sees
// what was inside (plans/grober-verlauf-stationen.md, 17c).
//
// The guess is free and not scored: chance decides. Piko guesses the colour there is most of and says why, and
// sometimes loses anyway. The child taps a colour button; the player's character says the guess. A tap anywhere
// draws a ball, and without a tap Piko draws it for the child.
//
// ctx.v.game holds the game. What the games share (stars, boxes, lines) is in games.js.
import { L, piko, TURN_MS, fetchBox, putBack, star } from './games.js';
import { MACHINE, MACHINE_OUT, TRAY, IN_TRAY, BOX, GUESS, PICTURES as P, SIZE } from './scene.js';

export const ROUNDS = 7;
export const COLOURS = ['blue', 'red', 'yellow'];
const buttonId = (c) => `guess-${c}`;
const ballId = (k) => `cball-${k}`;
const mixId = (k) => `cmix-${k}`;
// Where ball k of n lies when the balls go into the bag or come out of it: a row in front of the bag.
const mixAt = (k, n) => ({ x: MACHINE.x + (k - (n - 1) / 2) * 26, y: MACHINE.y + 52 });
// The balls of a mix, colour by colour.
const listOf = (mix) => COLOURS.flatMap((c) => Array(mix[c] ?? 0).fill(c));

// The colour there is most of, or null when two share the most.
export function most(mix) {
  const top = Math.max(...COLOURS.map((c) => mix[c] ?? 0));
  const all = COLOURS.filter((c) => (mix[c] ?? 0) === top);
  return all.length === 1 ? all[0] : null;
}
// A new mix for the bag: four to six balls (up to ten on the way to ten); two colours for the youngest,
// otherwise three. Mostly one colour is clearly the most; sometimes a colour is missing, or there is only one
// colour. missing: a colour must be missing (three colours only).
export function newMix(random, { target = 5, colours = 3, missing = false } = {}) {
  const total = target >= 10 ? 6 + Math.floor(random() * 5) : 4 + Math.floor(random() * 3);
  const used = COLOURS.slice(0, colours);
  const r = random();
  if (!missing && r < 0.12) {
    const c = used[Math.floor(random() * used.length)];
    return Object.fromEntries(COLOURS.map((x) => [x, x === c ? Math.min(total, 5) : 0]));
  }
  const drop = colours === 3 && (missing || r < 0.4) ? used[Math.floor(random() * 3)] : null;
  const live = used.filter((c) => c !== drop);
  for (let k = 0; k < 50; k++) {
    const mix = Object.fromEntries(COLOURS.map((c) => [c, 0]));
    for (const c of live) mix[c] = 1;
    for (let j = live.length; j < total; j++) mix[live[Math.floor(random() * live.length)]] += 1;
    if (most(mix)) return mix;
  }
  return Object.fromEntries(COLOURS.map((c, j) => [c, live.includes(c) ? (c === live[0] ? total - live.length + 1 : 1) : 0]));
}
// The ball that comes out: weighted by how many of each colour are inside.
export function draw(mix, random) {
  const total = COLOURS.reduce((n, c) => n + (mix[c] ?? 0), 0);
  let k = Math.floor(random() * total);
  for (const c of COLOURS) { k -= mix[c] ?? 0; if (k < 0) return c; }
  return COLOURS[0];
}

// Piko takes the ball box; the bag comes out with the trays (to keep the balls) and the colour buttons.
export async function setUp(ctx, target) {
  const { stage } = ctx;
  await fetchBox(ctx, 'colours');
  const colours = ctx.plan.group === 'little' ? 2 : 3;
  await stage.add('colour-bag', P.bag('colours'), BOX[0], { size: SIZE.bag, layer: 'front' });
  await stage.move('colour-bag', MACHINE, 500);
  for (const side of ['me', 'piko']) await stage.add(`tray-${side}`, P.tray(5, side), TRAY[side], { size: SIZE.tray(5), layer: 'front' });
  for (const [i, c] of COLOURS.slice(0, colours).entries()) await stage.add(buttonId(c), P.button(i), GUESS[colours === 2 ? i * 2 : i], { size: SIZE.button, layer: 'front' });
  const games = ctx.plan.colourGames ?? 0;
  ctx.plan.colourGames = games + 1;
  ctx.v.game = {
    name: 'colours', target, colours, round: 0, first: games % 2 ? 'piko' : 'me', mix: null, me: [], piko: [], balls: 0, turns: 0, winner: null, out: true,
  };
  await piko(ctx, L().colourRule);
  await piko(ctx, g0(ctx).first === 'me' ? L().youStart : L().iStart);
}
const g0 = (ctx) => ctx.v.game;
export const whoseTurn = (g) => ((g.round % 2 === 0) === (g.first === 'me') ? 'me' : 'piko');

// The balls of a mix lie in a row in front of the bag (to go in, or emptied out of it).
async function layOut(ctx, mix) {
  const list = listOf(mix);
  for (const [k, c] of list.entries()) await ctx.stage.add(mixId(k), P.ball(COLOURS.indexOf(c)), mixAt(k, list.length), { size: SIZE.ball, layer: 'front' });
  return list;
}
async function intoBag(ctx, n) {
  for (let k = 0; k < n; k++) { await ctx.stage.move(mixId(k), MACHINE, 120); ctx.stage.remove(mixId(k)); }
}
// Piko puts a new mix into the bag: the balls lie in front of it, and then go in one by one.
export async function fill(ctx, opts = {}) {
  const g = ctx.v.game;
  g.mix = newMix(ctx.random, { target: g.target, colours: g.colours, ...opts });
  const list = await layOut(ctx, g.mix);
  ctx.stage.point?.('colour-bag');
  if (g.round < 2 || ctx.random() < 0.3) await piko(ctx, g.round === 0 ? L().fillFirst : L().fillAgain);
  await ctx.stage.wait(600);
  await intoBag(ctx, list.length);
}
// The bag is emptied: what is inside lies in a row, colour by colour. Returns the ids of each colour's balls;
// back() puts them into the bag again.
export async function emptyBag(ctx) {
  const g = ctx.v.game, list = await layOut(ctx, g.mix);
  ctx.stage.point?.('colour-bag');
  const ids = Object.fromEntries(COLOURS.map((c) => [c, list.map((x, k) => (x === c ? mixId(k) : null)).filter(Boolean)]));
  return { ids, back: () => intoBag(ctx, list.length) };
}

// The guess of whose turn it is. The child taps a colour button (without a tap Piko guesses for the child); Piko
// takes the colour there is most of and says why.
async function guess(ctx, who) {
  const g = ctx.v.game, live = COLOURS.slice(0, g.colours);
  if (who === 'me') {
    await ctx.stage.look('piko', 'player');
    if (g.round < 2 || ctx.random() < 0.4) await piko(ctx, L().yourGuess);
    const tap = await ctx.stage.answer({ kind: 'pick', ids: live.map(buttonId), wait: TURN_MS });
    const c = typeof tap === 'string' ? tap.split('-')[1] : null;
    if (live.includes(c)) { ctx.stage.point?.(buttonId(c)); await ctx.say('player', L().iGuess[c]); return c; }
    const pick = most(g.mix) ?? live[0];
    await piko(ctx, L().guessForYou[pick]);
    return pick;
  }
  const c = most(g.mix) ?? live.find((x) => g.mix[x]) ?? live[0];
  await ctx.stage.think?.(ctx.character('piko'));
  await piko(ctx, L().pikoGuess[c]);
  return c;
}

// One round: a guess, the knob turns, a ball comes out. The right colour goes into the guesser's tray.
export async function round(ctx, chosen = null) {
  const g = ctx.v.game, { stage } = ctx, who = whoseTurn(g);
  if (!g.mix) await fill(ctx);
  const c = chosen ?? (await guess(ctx, who));
  if (who === 'me') await stage.answer({ kind: 'anywhere', wait: TURN_MS });
  else await stage.wait(400);
  g.turns += 1;
  const out = draw(g.mix, ctx.random);
  g.mix = { ...g.mix, [out]: g.mix[out] - 1 };
  const id = ballId(g.balls);
  g.balls += 1;
  await stage.add(id, P.ball(COLOURS.indexOf(out)), MACHINE_OUT, { size: SIZE.ball, layer: 'front' });
  if (out === c) {
    await piko(ctx, who === 'me' ? L().keepYou[out] : L().keepMe[out], undefined, { it: id });
    await stage.move(id, IN_TRAY(who, g[who].length, 5), 400);
    g[who].push(id);
  } else {
    await piko(ctx, L().nobody[out], undefined, { it: id });
    await stage.move(id, BOX[0], 400);
    stage.remove(id);
  }
  g.round += 1;
  g.mix = null;
}

// Rounds go on to the seventh, or until stop() says so (checked before the child's guess, with the mix filled).
export async function play(ctx, stop = () => false) {
  const g = ctx.v.game;
  while (g.round < ROUNDS) {
    if (whoseTurn(g) === 'me' && !g.mix) await fill(ctx);
    if (whoseTurn(g) === 'me' && stop()) return;
    await round(ctx);
  }
  g.winner = g.me.length > g.piko.length ? 'me' : g.me.length < g.piko.length ? 'piko' : 'both';
}

// Piko says how many balls each kept, and the star goes on the chalkboard (both on a draw).
export async function finish(ctx) {
  const g = ctx.v.game;
  await ctx.say('piko', L().kept(g.me.length, g.piko.length));
  await piko(ctx, L().colourWon[g.winner]);
  await star(ctx, 'colours', g.winner);
}

export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  for (const id of ['colour-bag', 'tray-me', 'tray-piko', ...COLOURS.map(buttonId)]) ctx.stage.remove(id);
  await putBack(ctx, 'colours', [...g.me, ...g.piko], { say });
  Object.assign(g, { me: [], piko: [], out: false });
}
