// What the three treehouse games share (Eulentour js/stationen/baumhaus/szene.js and js/baumhaus.js): the lines,
// the stars on the chalkboards, Piko fetching a game box from the shelf and putting it back, and the choice of the
// game. The games themselves: ball-machine.js (balls, the race), memory-game.js (cards), beads-game.js (beads) and
// colour-game.js (colours, guessing the colour at the machine).
//
// ctx.plan.boards: the stars on the three chalkboards ({ balls: { piko, me }, ... }), kept over the days;
// ctx.plan.lastGame: the game played last time; ctx.plan.played: the game played now (both for the rotation).
import { linesFor, fillLine } from '../story.js';
import { takeUp as takeUpLine } from '../../play/visit.js';
import { LINES } from './game-lines.js';
import { STAND, BOX, SLOT, BOARD, CHOICE, PICTURES as P, SIZE } from './scene.js';

export const L = () => linesFor(LINES);
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };
// How long Piko waits for the child's turn before she takes it for the child.
export const TURN_MS = 15000;
// The games with a chalkboard, in order; the chalkboard of a game has its number. The boxes on the shelf: 0 balls,
// 1 cards, 2 beads; both games at the machine (the race and guessing the colour) live in the ball box, memory and
// the dice game in the box of cards. The dice game has no chalkboard: whoever wins it chooses the next game.
export const GAMES = ['balls', 'cards', 'beads', 'colours'];
export const BOX_OF = { balls: 0, cards: 1, beads: 2, colours: 0, dice: 1 };
// The games that can be played.
export const BUILT = ['balls', 'cards', 'beads', 'colours', 'dice'];
// The picture of each game when a box holds two.
const CHOICE_PICTURE = { balls: 'race', colours: 'colours', cards: 'cards', dice: 'dice' };

// A line: a string, a list (one is picked) or a table by age group.
export function line(ctx, v, vars = {}) {
  if (v && !Array.isArray(v) && typeof v === 'object') {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  return fillLine(ctx, Array.isArray(v) ? ctx.pick(v) : v, vars);
}
// at: what Piko points at (src/play/visit.js, ctx.say).
export const piko = (ctx, v, vars, at = null) => ctx.say('piko', line(ctx, v, vars), { at });
// The guest speaks of itself (its balls, its guess): the sentence stays with the guest.
export const guest = (ctx, v, vars) => ctx.say('guest', line(ctx, v, vars), { keep: true });
export const hasGuest = (ctx) => ctx.roles.includes('guest');
// The guest's claim fits about half the time (ctx.guestRight in src/play/visit.js); otherwise one off, never below 1.
export function claimed(ctx, n, max = Infinity) {
  if (ctx.guestRight?.() ?? ctx.random() < 0.5) return n;
  const off = [n - 1, n + 1].filter((x) => x >= 1 && x <= max);
  return off.length ? off[Math.floor(ctx.random() * off.length)] : n;
}
// The child answers the guest yes or no; the player's character says it, and Piko takes it up without a verdict.
export async function childSays(ctx, wait) {
  const yes = await ctx.stage.answer({ kind: 'yesno', wait });
  if (typeof yes !== 'boolean') return null;
  await ctx.say('player', yes ? L().yes : L().no);
  await ctx.say('piko', takeUpLine(ctx, yes, { doubt: !yes }));
  return yes;
}

// ---------- The stars on the chalkboards

export const boards = (ctx) => {
  ctx.plan.boards ??= {};
  for (const g of GAMES) ctx.plan.boards[g] ??= { piko: 0, me: 0 };
  return ctx.plan.boards;
};
export async function addBoards(ctx) {
  for (const [j, g] of GAMES.entries()) await ctx.stage.add(`stars-${j}`, P.stars(boards(ctx)[g].piko, boards(ctx)[g].me), BOARD[j], { size: SIZE.stars, layer: 'back' });
}
// A star on the game's chalkboard for whoever won ('me', 'piko', or 'both' for a draw). Piko goes and draws it.
export async function star(ctx, game, winner) {
  const j = GAMES.indexOf(game), b = boards(ctx)[game];
  for (const w of winner === 'both' ? ['piko', 'me'] : [winner]) b[w] += 1;
  await ctx.stage.walk(ctx.character('piko'), { x: BOARD[j].x, y: STAND.piko.y }, 700);
  ctx.stage.change(`stars-${j}`, P.stars(b.piko, b.me));
  ctx.stage.point?.(`stars-${j}`);
  await piko(ctx, winner === 'both' ? L().starBoth : winner === 'me' ? L().starYou : L().starMe);
  await ctx.stage.walk(ctx.character('piko'), STAND.piko, 700);
}

// ---------- The game boxes

const boxId = (j) => `box-${j}`;
// Piko takes the box of a game from the shelf down onto the floor.
export async function fetchBox(ctx, game) {
  const j = BOX_OF[game];
  await ctx.stage.walk(ctx.character('piko'), { x: SLOT[j].x + 60, y: STAND.piko.y }, 700);
  await ctx.stage.move(boxId(j), BOX[j], 600);
  if (ctx.v.boxes) Object.assign(ctx.v.boxes[j], { where: 'floor', at: BOX[j] });
  await ctx.stage.walk(ctx.character('piko'), STAND.piko, 700);
  ctx.plan.played = game;
}
// Everything of a game goes into its box (things: ids on the stage), and the box goes back onto the shelf.
export async function putBack(ctx, game, things, { say = true } = {}) {
  const j = BOX_OF[game];
  if (say) await piko(ctx, L().away);
  for (const id of things) { await ctx.stage.move(id, BOX[j], 120); ctx.stage.remove(id); }
  await ctx.stage.move(boxId(j), SLOT[j], 600);
  if (ctx.v.boxes) Object.assign(ctx.v.boxes[j], { where: `slot:${j}`, at: SLOT[j] });
  if (say) await piko(ctx, L().inPlace);
}

// ---------- Which game

// The games open today: guessing the colour only from about 6 and a half (17c), that is when the plan asks
// "can it come out" (G13), or when the game is set.
export const openGames = (ctx) => BUILT.filter((g) => g !== 'colours' || ctx.plan.game === 'colours' || (ctx.plan.questions ?? []).includes('G13:predict'));
// The game whose turn it is when nobody chooses: not the one played last time (Eulentour naechstesSpiel).
export function nextGame(ctx) {
  const open = openGames(ctx).filter((g) => g !== ctx.plan.lastGame);
  return open[Math.floor(ctx.random() * open.length)] ?? BUILT[0];
}
// "Which game shall we play?" The child taps a box on the shelf; the choice is open and not scored. The player's
// character says it, and Piko agrees. A box with two games: then Piko asks "The race or guessing the colour?" (or
// "Memory or the dice game?"), and the child taps one of two pictures. Without a tap, Piko takes the game whose
// turn it is. (Eulentour w.*) Whoever won the dice game last time chooses: the guest or Piko say which game.
export async function chooseGame(ctx) {
  if (ctx.plan.game) return ctx.plan.game;
  const chooser = ctx.plan.chooser;
  ctx.plan.chooser = null;
  if (chooser && chooser !== 'me' && ctx.roles.includes(chooser)) {
    const game = nextGame(ctx);
    await ctx.say(chooser, line(ctx, L().iChoose));
    await ctx.say(chooser, line(ctx, L().take[game]));
    if (chooser !== 'piko') await piko(ctx, L().then);
    return game;
  }
  await ctx.stage.look('piko', 'player');
  if (chooser === 'me') await piko(ctx, L().youChoose);
  await piko(ctx, L().which);
  const games = openGames(ctx);
  const boxes = [...new Set(games.map((g) => BOX_OF[g]))];
  const tap = await ctx.stage.answer({ kind: 'pick', ids: boxes.map(boxId), wait: TURN_MS * 2 });
  const j = typeof tap === 'string' ? Number(tap.split('-')[1]) : null;
  const inBox = games.filter((g) => BOX_OF[g] === j);
  if (inBox.length === 1) {
    await ctx.say('player', L().take[inBox[0]]);
    await piko(ctx, L().then);
    return inBox[0];
  }
  if (inBox.length > 1) {
    await ctx.say('player', line(ctx, L().takeBox[j]));
    return boxGame(ctx, inBox);
  }
  const game = nextGame(ctx);
  await piko(ctx, L().take[game]);
  return game;
}
// The race or guessing the colour, memory or the dice game? Two pictures on the rug; without a tap, the one whose
// turn it is.
async function boxGame(ctx, kinds) {
  for (const [i, k] of kinds.entries()) await ctx.stage.add(`choice-${k}`, P.choice(CHOICE_PICTURE[k]), CHOICE[i], { size: SIZE.choice, layer: 'front' });
  await piko(ctx, kinds.includes('dice') ? L().cardsOrDice : L().raceOrColours);
  const tap = await ctx.stage.answer({ kind: 'pick', ids: kinds.map((k) => `choice-${k}`), wait: TURN_MS * 2 });
  const chosen = typeof tap === 'string' ? tap.split('-')[1] : null;
  for (const k of kinds) ctx.stage.remove(`choice-${k}`);
  if (chosen) {
    await ctx.say('player', L().takeMachine[chosen]);
    await piko(ctx, L().then);
    return chosen;
  }
  const open = kinds.filter((g) => g !== ctx.plan.lastGame);
  const game = open[Math.floor(ctx.random() * open.length)];
  await piko(ctx, L().take[game]);
  return game;
}
