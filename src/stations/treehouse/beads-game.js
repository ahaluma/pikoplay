// Hiding beads in Piko's treehouse (Eulentour js/stationen/baumhaus/spiele.js, perlen; rules in js/baumhaus.js):
// a string with beads, and two rounds. Each round Piko covers the string with a cloth and hides one or two beads
// in her bag (one to four of ten): how many did she hide? Then she turns round, and the child hides beads in its
// own bag; Piko guesses, right about every second time. A right answer gets a star, the child's or Piko's; who has
// more stars gets a star on the chalkboard, and with as many, both do.
//
// Every answer plays out: whatever the child says, Piko puts the beads back onto the string, one after the other,
// and they are counted. After every answer Piko takes it up without a verdict, and the
// child counts along by hand.
//
// ctx.v.game holds the game. What the games share (stars, boxes, lines) is in games.js.
import { numberCards } from '../story.js';
import { takeUp } from '../../play/visit.js';
import { L, piko, guest, hasGuest, claimed, childSays, TURN_MS, fetchBox, putBack, star } from './games.js';
import { BOX, STRING, BEAD, BAG, STAR, PICTURES as P, SIZE } from './scene.js';

const beadId = (j) => `bead-${j}`;

// How long the string is: four or five beads on the way to five, ten on the way to ten (Eulentour ketteLaenge).
export const stringLength = (target, random) => (target >= 10 ? 10 : 4 + Math.floor(random() * 2));
// How many Piko hides at most: two of four or five, four of ten (Eulentour klauHoechstens).
export const hidesAtMost = (n) => (n >= 10 ? 4 : 2);
// Piko guesses how many the child hid: right about every second time, otherwise one off (Eulentour euleRaet).
export function piksGuess(n, max, random = Math.random) {
  if (random() < 0.5) return n;
  const off = [n - 1, n + 1].filter((x) => x >= 1 && x <= max);
  return off[Math.floor(random() * off.length)];
}

// Piko takes the box of beads from the shelf; the string and the two bags come out, and the beads go onto the
// string. target: 5 or 10.
export async function setUp(ctx, target) {
  const { stage } = ctx, n = stringLength(target, ctx.random);
  await fetchBox(ctx, 'beads');
  await stage.add('string', P.string(n), STRING, { size: SIZE.string(n), layer: 'front' });
  for (const side of ['me', 'piko']) await stage.add(`bag-${side}`, P.bag(side), BAG[side], { size: SIZE.bag, layer: 'front' });
  for (let j = 0; j < n; j++) {
    await stage.add(beadId(j), P.bead(j), BOX[2], { size: SIZE.bead, layer: 'front' });
    await stage.move(beadId(j), BEAD(j, n), 120);
  }
  // on: the beads on the string, in order; bag: the beads in each bag; stars: the stars of this game.
  ctx.v.game = { name: 'beads', n, on: Array.from({ length: n }, (_, j) => beadId(j)), bag: { me: [], piko: [] }, stars: { me: [], piko: [] }, round: 0, step: 'piko', hidden: 0, winner: null, out: true };
  stage.point?.('string');
  await piko(ctx, L().beadsOn(n));
}

// The beads on the string move together, so nobody counts gaps.
async function closeUp(ctx) {
  const g = ctx.v.game;
  for (const [j, id] of g.on.entries()) await ctx.stage.move(id, BEAD(j, g.n), 60);
}
// unseen: the bead is under the cloth, so nobody sees it go (Piko's hidden beads).
async function intoBag(ctx, side, id, { unseen = false } = {}) {
  const g = ctx.v.game;
  g.on.splice(g.on.indexOf(id), 1);
  if (unseen) ctx.stage.show(id, false);
  await ctx.stage.move(id, BAG[side], unseen ? 0 : 250);
  ctx.stage.show(id, false);
  g.bag[side].push(id);
}

// Piko covers the string and hides some beads in her bag. Afterwards the string shows the empty places.
export async function pikoHides(ctx) {
  const g = ctx.v.game, { stage } = ctx;
  await stage.look('piko', 'player');
  await piko(ctx, g.round === 0 ? L().cover : L().again);
  await stage.add('cloth', P.cloth(g.n), STRING, { size: SIZE.cloth(g.n), layer: 'front' });
  await stage.wait(500);
  g.hidden = 1 + Math.floor(ctx.random() * hidesAtMost(g.n));
  // The hidden beads leave under the cloth: how many go to the bag is Piko's secret.
  for (const id of g.on.slice(-g.hidden)) await intoBag(ctx, 'piko', id, { unseen: true });
  await stage.wait(400);
  await stage.move('cloth', BAG.piko, 400);
  stage.remove('cloth');
  g.step = 'ask';
  return g.hidden;
}

// The question about Piko's hidden beads, as the event asks it (N15 recognize) or, in the second round and after
// tidying, as Piko asks it in passing. The answer cards: one to one less than the string.
export const cardsFor = (ctx, shift) => numberCards(ctx.v.game.hidden, shift, { min: 1, max: ctx.v.game.n - 1 });
export async function askHidden(ctx) {
  const g = ctx.v.game;
  await ctx.stage.look('piko', 'player');
  await piko(ctx, L().howMany);
  const got = await ctx.stage.answer({ kind: 'number', options: cardsFor(ctx, Math.floor(ctx.random() * 3)), wait: TURN_MS * 2 });
  const v = typeof got === 'number' ? got : got?.value;
  if (typeof v !== 'number') return null;
  ctx.stage.point?.('bag-piko');
  await ctx.say('player', L().hiddenSay(v));
  // Piko takes the answer up the same way whatever it was; the bag is opened and shows it.
  await piko(ctx, takeUp(ctx, v));
  return v;
}

// A star beside the bag of whoever was right.
async function starFor(ctx, side) {
  const g = ctx.v.game, k = g.stars[side].length, id = `bstar-${side}-${k}`;
  await ctx.stage.add(id, P.star(), BAG[side], { size: SIZE.star, layer: 'front' });
  await ctx.stage.move(id, STAR(side, k), 300);
  g.stars[side].push(id);
  await piko(ctx, side === 'me' ? L().starForYou : L().starForMe);
}

// The beads come out of a bag back onto the string, and they are counted: by hand when the answer did not fit.
async function backOut(ctx, side, { byHand = false } = {}) {
  const g = ctx.v.game, back = [...g.bag[side]];
  for (const id of back) {
    g.on.push(id);
    ctx.stage.show(id, true);
    await ctx.stage.move(id, BEAD(g.on.length - 1, g.n), 300);
  }
  g.bag[side] = [];
  const was = ctx.byHand;
  if (byHand) ctx.byHand = true;
  await ctx.count('piko', back);
  ctx.byHand = was;
  return back.length;
}

// After Piko hid some: the child said value (or nothing, null). Piko puts them back and counts; a right answer gets
// the child a star. byHand: the answer did not fit, and the child counts along.
export async function pikoShows(ctx, value) {
  const g = ctx.v.game;
  const n = await backOut(ctx, 'piko', { byHand: value != null && value !== g.hidden });
  await piko(ctx, L().wereIn(n));
  if (value === g.hidden) await starFor(ctx, 'me');
  g.step = 'child';
}

// The second round with the guest (exactly one guest, the treehouse included): the guest guesses first how many
// Piko hid, right about half the time, and asks the child. Piko puts the beads back and they are counted, by hand
// when the guess or the doubt says so; Piko says how many were in the bag, and the guest names its mistake. A guess
// of the guest gets no star; the child gets one when what it said fits.
export async function guestGuesses(ctx) {
  const g = ctx.v.game, guess = claimed(ctx, g.hidden, g.n - 1);
  ctx.stage.point?.('bag-piko');
  await guest(ctx, L().guestGuess(guess));
  await guest(ctx, L().guestAsks);
  const yes = await childSays(ctx, TURN_MS);
  const n = await backOut(ctx, 'piko', { byHand: guess !== g.hidden || yes === false });
  await piko(ctx, L().wereIn(n));
  if (guess !== g.hidden) await guest(ctx, L().guessOops);
  // The child said whether the guess fits, and the beads showed it: then the star is the child's.
  if (yes === (guess === g.hidden)) await starFor(ctx, 'me');
  g.step = 'child';
}

// Piko turns round, and the child hides beads in its bag: by dragging them, or by tapping the string. Then she
// turns back and guesses; the child says yes or no, and the bag is opened.
export async function childHides(ctx) {
  const g = ctx.v.game, { stage } = ctx;
  await piko(ctx, L().turnAround);
  await stage.turn(ctx.character('piko'), true);
  await piko(ctx, L().youHide);
  await stage.answer({
    kind: 'putOut', from: 'string', to: 'bag-me', picture: P.bead(0), max: g.n - 1, wait: TURN_MS,
    onPut: async () => { if (g.on.length > 1) await intoBag(ctx, 'me', g.on.at(-1)); },
  });
  await closeUp(ctx);
  await stage.turn(ctx.character('piko'), false);
  const m = g.bag.me.length;
  if (m === 0) {
    await piko(ctx, L().allThere);
  } else {
    const guess = piksGuess(m, g.n - 1, ctx.random);
    await stage.look('piko', 'player');
    await stage.think?.(ctx.character('piko'));
    await piko(ctx, L().guess(guess));
    const yes = await stage.answer({ kind: 'yesno', wait: TURN_MS });
    if (typeof yes === 'boolean') await ctx.say('player', yes ? L().yes : L().no);
    stage.point?.('bag-me');
    await backOut(ctx, 'me');
    await piko(ctx, L().itWas(m));
    if (guess === m) await starFor(ctx, 'piko');
  }
  g.round += 1;
  g.step = 'piko';
}

// The game goes on from where it is to the end of the second round.
export async function play(ctx) {
  const g = ctx.v.game;
  for (let k = 0; k < 8 && g.round < 2; k++) {
    if (g.step === 'piko') await pikoHides(ctx);
    if (g.step === 'ask') {
      if (g.round >= 1 && hasGuest(ctx)) await guestGuesses(ctx);
      else await pikoShows(ctx, await askHidden(ctx));
    }
    if (g.step === 'child') await childHides(ctx);
  }
  const me = g.stars.me.length, pk = g.stars.piko.length;
  g.winner = me > pk ? 'me' : me < pk ? 'piko' : 'both';
}

// Piko says how many stars each has and who collected more, and a star goes on the chalkboard.
export async function finish(ctx) {
  const g = ctx.v.game;
  await ctx.say('piko', L().beadScore(g.stars.me.length, g.stars.piko.length));
  await piko(ctx, L().beadsWon[g.winner]);
  await star(ctx, 'beads', g.winner);
}

export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  ctx.stage.remove('cloth');
  const beads = [...g.on, ...g.bag.me, ...g.bag.piko];
  for (const id of beads) ctx.stage.show(id, true);
  await putBack(ctx, 'beads', [...beads, ...g.stars.me, ...g.stars.piko, 'string', 'bag-me', 'bag-piko'], { say });
  Object.assign(g, { on: [], bag: { me: [], piko: [] }, stars: { me: [], piko: [] }, out: false });
}

