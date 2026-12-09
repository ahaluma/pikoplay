// Memory in Piko's treehouse (Eulentour js/stationen/baumhaus/spiele.js, memory; rules in js/baumhaus.js): cards
// with the dots of a die lie face down, always two the same, three pairs or six. The child and Piko take turns
// turning over two cards, the child first; the child taps a card, and without a tap Piko turns one over for the
// child. Two the same: the pair goes onto its finder's pile. Piko remembers cards only half as well as she would
// need to (piksTurn). Whoever has more pairs gets a star on the chalkboard; with as many, both do.
//
// ctx.v.game holds the game. What the games share (stars, boxes, lines) is in games.js.
import { L, piko, TURN_MS, fetchBox, putBack, star } from './games.js';
import { BOX, CARD, PILE, PAIR, PICTURES as P, SIZE } from './scene.js';

const cardId = (i) => `card-${i}`;
const shuffle = (random, list) => list.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

// Piko's turn (Eulentour eulenzug): of the cards she has seen, she takes a pair she knows only half the time;
// otherwise one card by chance, and its partner, if she has seen it, again only half the time.
// cards: the value of each card; closed: the indices still face down; seen: indices that were face up once.
export function piksTurn(cards, closed, seen, random = Math.random) {
  const known = closed.filter((i) => seen.has(i));
  const partner = (i) => known.find((k) => k !== i && cards[k] === cards[i]);
  const pair = known.find((i) => partner(i) !== undefined);
  if (pair !== undefined && random() < 0.5) return [pair, partner(pair)];
  const a = closed[Math.floor(random() * closed.length)];
  const rest = closed.filter((i) => i !== a);
  const b = partner(a) !== undefined && random() < 0.5 ? partner(a) : rest[Math.floor(random() * rest.length)];
  return [a, b];
}

// Piko takes the box of cards from the shelf, and the cards come out face down. pairs: 3 or 6.
export async function setUp(ctx, pairs) {
  await fetchBox(ctx, 'cards');
  const values = shuffle(ctx.random, [1, 2, 3, 4, 5, 6]).slice(0, pairs);
  const cards = shuffle(ctx.random, [...values, ...values]);
  for (const [i] of cards.entries()) {
    await ctx.stage.add(cardId(i), P.card(0), BOX[1], { size: SIZE.card, layer: 'front' });
    await ctx.stage.move(cardId(i), CARD(i, cards.length), 150);
  }
  ctx.v.game = { name: 'cards', cards, found: new Set(), seen: new Set(), gone: new Set(), me: [], piko: [], turns: 0, winner: null, out: true };
  await piko(ctx, L().cardsRule);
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

async function turn(ctx, who) {
  const g = ctx.v.game;
  const closed = g.cards.map((_, i) => i).filter((i) => !g.found.has(i));
  let a, b;
  if (who === 'me') {
    if (g.turns === 0) { await ctx.stage.look('piko', 'player'); await piko(ctx, L().youStart); } else if (g.turns < 6) await piko(ctx, L().yourCards);
    a = await childPicks(ctx, closed);
    await turnOver(ctx, a);
    b = await childPicks(ctx, closed.filter((i) => i !== a));
    await turnOver(ctx, b);
  } else {
    [a, b] = piksTurn(g.cards, closed, g.seen, ctx.random);
    if (g.turns < 4 || ctx.random() < 0.25) await piko(ctx, L().myCards);
    await ctx.stage.think?.('piko');
    await turnOver(ctx, a);
    await ctx.stage.wait(500);
    await turnOver(ctx, b);
  }
  g.turns += 1;
  await ctx.stage.wait(700);
  if (g.cards[a] === g.cards[b]) {
    g.found.add(a).add(b);
    await piko(ctx, who === 'me' ? L().pairYou : L().pairMe);
    // A pair lies as one card on its finder's pile.
    await ctx.stage.move(cardId(b), PILE[who], 350);
    ctx.stage.remove(cardId(b));
    g.gone.add(cardId(b));
    await ctx.stage.move(cardId(a), PILE[who], 350);
    g[who].push(cardId(a));
    return true;
  }
  if (who === 'piko' && ctx.random() < 0.3) await piko(ctx, L().different);
  ctx.stage.change(cardId(a), P.card(0));
  ctx.stage.change(cardId(b), P.card(0));
  return false;
}

// Turns go on until every pair is found: the child first, then in turn (a pair found does not give another turn,
// as in Eulentour).
export async function play(ctx) {
  const g = ctx.v.game;
  for (let k = 0; k < 200 && g.found.size < g.cards.length; k++) await turn(ctx, g.turns % 2 === 0 ? 'me' : 'piko');
  g.winner = g.me.length > g.piko.length ? 'me' : g.me.length < g.piko.length ? 'piko' : 'both';
}

// Piko says the score and who found more, and a star goes on the board.
export async function finish(ctx) {
  const g = ctx.v.game;
  await ctx.say('piko', L().score(g.me.length, g.piko.length));
  await piko(ctx, L().cardsWon[g.winner]);
  await star(ctx, 'cards', g.winner);
}

// Afterwards the pairs lie in two rows, Piko's above and the child's below (Eulentour d.neben).
export async function rows(ctx) {
  const g = ctx.v.game;
  await piko(ctx, L().rows);
  for (const side of ['piko', 'me']) for (const [j, id] of g[side].entries()) await ctx.stage.move(id, PAIR(side, j), 220);
  g.rows = true;
}

export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  const left = g.cards.map((_, i) => cardId(i)).filter((id) => !g.me.includes(id) && !g.piko.includes(id) && !g.gone.has(id));
  await putBack(ctx, 'cards', [...g.me, ...g.piko, ...left], { say });
  Object.assign(g, { me: [], piko: [], out: false });
}
