// Memory in Piko's treehouse (Eulentour js/stationen/baumhaus/spiele.js, memory; rules in js/baumhaus.js), for
// three (docs/plans, piko-lehrerin-vorschlag 6b, 9 December 2026): cards with the dots of a die lie face down,
// always two the same, three pairs or six. The child, the guest and Piko take turns turning over two cards, the
// child first. The real rules: whoever finds a pair keeps it and goes again; otherwise it is the next one's turn;
// the game ends when every pair is found. The child taps a card, and without a tap Piko turns one over for the
// child. The guest has the poor memory, Piko a good one (remembers): neither is a claim, only luck.
// Without a guest (nobody came along) the child and Piko play alone.
//
// Afterwards (17b, "Who has won?"): the pairs of the child and the guest lie in two rows, not one to one (spread),
// and later one to one (sideBySide). Whoever has the most pairs of all three gets a star on the chalkboard
// (finish); the chalkboard holds the child's stars and Piko's.
//
// ctx.v.game holds the game. What the games share (stars, boxes, lines) is in games.js.
import { L, piko, TURN_MS, fetchBox, putBack, star } from './games.js';
import { BOX, CARD, PILE, PAIR, PICTURES as P, SIZE } from './scene.js';

const cardId = (i) => `card-${i}`;
const shuffle = (random, list) => list.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
// How well each remembers: the chance of taking a pair they have seen.
export const MEMORY = { piko: 0.75, guest: 0.3 };

// A turn of one who remembers (Eulentour eulenzug): of the cards seen, a pair they know is taken with the chance
// memory; otherwise one card by chance, and its partner, if seen, again with the chance memory.
// cards: the value of each card; closed: the indices still face down; seen: indices that were face up once.
export function piksTurn(cards, closed, seen, random = Math.random, memory = 0.5) {
  const known = closed.filter((i) => seen.has(i));
  const partner = (i) => known.find((k) => k !== i && cards[k] === cards[i]);
  const pair = known.find((i) => partner(i) !== undefined);
  if (pair !== undefined && random() < memory) return [pair, partner(pair)];
  const a = closed[Math.floor(random() * closed.length)];
  const rest = closed.filter((i) => i !== a);
  const b = partner(a) !== undefined && random() < memory ? partner(a) : rest[Math.floor(random() * rest.length)];
  return [a, b];
}

// Who plays, in turn: the child, the guest (if there is one), Piko.
export const players = (ctx) => (ctx.roles.includes('guest') ? ['me', 'guest', 'piko'] : ['me', 'piko']);
const speaker = (who) => (who === 'me' ? 'piko' : who);

// Piko takes the box of cards from the shelf, and the cards come out face down. pairs: 3 or 6.
export async function setUp(ctx, pairs) {
  await fetchBox(ctx, 'cards');
  const values = shuffle(ctx.random, [1, 2, 3, 4, 5, 6]).slice(0, pairs);
  const cards = shuffle(ctx.random, [...values, ...values]);
  for (const [i] of cards.entries()) {
    await ctx.stage.add(cardId(i), P.card(0), BOX[1], { size: SIZE.card, layer: 'front' });
    await ctx.stage.move(cardId(i), CARD(i, cards.length), 150);
  }
  ctx.v.game = { name: 'cards', cards, found: new Set(), seen: new Set(), gone: new Set(), me: [], piko: [], guest: [], turns: 0, at: 0, winner: null, out: true };
  await piko(ctx, L().cardsRule);
  await piko(ctx, L().goAgainRule);
}

async function turnOver(ctx, i) {
  ctx.stage.change(cardId(i), P.card(ctx.v.game.cards[i]));
  ctx.v.game.seen.add(i);
}
// The child's pick of a card face down; without a tap Piko turns one over for the child.
async function childPicks(ctx, closed) {
  const tap = await ctx.stage.answer({ kind: 'pick', ids: closed.map(cardId), wait: TURN_MS });
  const i = typeof tap === 'string' ? Number(tap.split('-')[1]) : NaN;
  return closed.includes(i) ? i : closed[Math.floor(ctx.random() * closed.length)];
}

// One turn: two cards. Returns true when they are a pair (then the same one goes again).
async function turn(ctx, who, again) {
  const g = ctx.v.game;
  const closed = g.cards.map((_, i) => i).filter((i) => !g.found.has(i));
  let a, b;
  if (who === 'me') {
    if (g.turns === 0) { await ctx.stage.look('piko', 'player'); await piko(ctx, L().youStart); } else if (!again && g.turns < 8) await piko(ctx, L().yourCards);
    a = await childPicks(ctx, closed);
    await turnOver(ctx, a);
    b = await childPicks(ctx, closed.filter((i) => i !== a));
    await turnOver(ctx, b);
  } else {
    [a, b] = piksTurn(g.cards, closed, g.seen, ctx.random, MEMORY[who]);
    if (!again && (g.turns < 6 || ctx.random() < 0.25)) await ctx.say(who, ctx.pick(L().myCards));
    await ctx.stage.think?.(ctx.character(who));
    await turnOver(ctx, a);
    await ctx.stage.wait(500);
    await turnOver(ctx, b);
  }
  g.turns += 1;
  await ctx.stage.wait(700);
  if (g.cards[a] === g.cards[b]) {
    g.found.add(a).add(b);
    await ctx.say(speaker(who), ctx.pick(who === 'me' ? L().pairYou : L().pairMe));
    // A pair lies as one card on its finder's pile.
    await ctx.stage.move(cardId(b), PILE[who], 350);
    ctx.stage.remove(cardId(b));
    g.gone.add(cardId(b));
    await ctx.stage.move(cardId(a), PILE[who], 350);
    g[who].push(cardId(a));
    if (g.found.size < g.cards.length) await ctx.say(speaker(who), ctx.pick(who === 'me' ? L().againYou : L().againMe));
    return true;
  }
  if (who === 'piko' && ctx.random() < 0.3) await piko(ctx, L().different);
  ctx.stage.change(cardId(a), P.card(0));
  ctx.stage.change(cardId(b), P.card(0));
  return false;
}

// Turns go on until every pair is found: the child first, then in turn; a pair found gives another turn.
export async function play(ctx) {
  const g = ctx.v.game, order = players(ctx);
  let again = false;
  for (let k = 0; k < 300 && g.found.size < g.cards.length; k++) {
    again = await turn(ctx, order[g.at % order.length], again);
    if (!again) g.at += 1;
  }
  g.done = true;
  // Whom the child compares with afterwards: the guest, or Piko when nobody came along.
  g.other = order.includes('guest') ? 'guest' : 'piko';
  g.more = g.me.length > g[g.other].length ? 'me' : g.me.length < g[g.other].length ? g.other : null;
}

// The pairs of the child and the other lie in two rows in front of them, not yet one to one: one row lies wide
// apart, the other close together, so that the longer row need not be the one with more.
export async function spread(ctx) {
  const g = ctx.v.game, wide = ctx.random() < 0.5 ? 'me' : g.other;
  await piko(ctx, L().allFound);
  g.gaps = { me: wide === 'me' ? 1.2 : 0.6, [g.other]: wide === 'me' ? 0.6 : 1.2 };
  for (const side of [g.other, 'me']) for (const [j, id] of g[side].entries()) await ctx.stage.move(id, PAIR(side, j, g.gaps[side]), 220);
  g.rows = true;
}

// One to one: Piko lays each pair of the child opposite one of the other's; the ones without a partner are the more.
export async function sideBySide(ctx) {
  const g = ctx.v.game;
  await piko(ctx, L().oneToOne);
  for (const side of [g.other, 'me']) for (const [j, id] of g[side].entries()) await ctx.stage.move(id, PAIR(side, j), 220);
  g.gaps = null;
  const short = Math.min(g.me.length, g[g.other].length);
  if (g.more) for (const id of g[g.more].slice(short)) ctx.stage.point?.(id);
}

// The result of the comparison: "You have three pairs, the bear two. You have more."
export async function result(ctx) {
  const g = ctx.v.game;
  await piko(ctx, L().pairsResult(g.me.length, g[g.other].length, g.other === 'piko' ? null : ctx.name(g.other), g.more === 'me' ? 'me' : g.more ? 'other' : 'same'));
}

// Piko says how many pairs she has, and whoever has the most of all gets a star.
export async function finish(ctx) {
  const g = ctx.v.game, order = players(ctx);
  if (!g.done) await play(ctx);
  if (order.includes('guest')) await piko(ctx, L().myPairs(g.piko.length));
  else await ctx.say('piko', L().score(g.me.length, g.piko.length));
  const top = Math.max(...order.map((w) => g[w].length));
  const tops = order.filter((w) => g[w].length === top);
  g.winner = tops.includes('me') && tops.includes('piko') ? 'both' : tops.includes('me') ? 'me' : tops.includes('piko') ? 'piko' : 'guest';
  if (g.winner === 'guest') {
    const who = String(ctx.name('guest'));
    await piko(ctx, L().guestMost, { who: who.charAt(0).toUpperCase() + who.slice(1) });
    return;
  }
  await piko(ctx, L().cardsWon[g.winner]);
  await star(ctx, 'cards', g.winner);
}

export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  const mine = [...g.me, ...g.piko, ...g.guest];
  const left = g.cards.map((_, i) => cardId(i)).filter((id) => !mine.includes(id) && !g.gone.has(id));
  await putBack(ctx, 'cards', [...mine, ...left], { say });
  Object.assign(g, { me: [], piko: [], guest: [], out: false });
}
