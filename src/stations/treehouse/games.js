// What the three treehouse games share (Eulentour js/stationen/baumhaus/szene.js and js/baumhaus.js): the lines,
// the stars on the chalkboards, Piko fetching a game box from the shelf and putting it back, and the choice of the
// game. The games themselves: ball-machine.js (balls), memory-game.js (cards) and beads-game.js (beads).
//
// ctx.plan.boards: the stars on the three chalkboards ({ balls: { piko, me }, ... }), kept over the days;
// ctx.plan.lastGame: the game played last time; ctx.plan.played: the game played now (both for the rotation).
import { linesFor, fillLine } from '../story.js';
import { LINES } from './game-lines.js';
import { STAND, BOX, SLOT, BOARD, PICTURES as P, SIZE } from './scene.js';

export const L = () => linesFor(LINES);
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };
// How long Piko waits for the child's turn before she takes it for the child.
export const TURN_MS = 15000;
// The game boxes on the shelf, in order: 0 balls, 1 cards, 2 beads. The chalkboard of a game has its number.
export const GAMES = ['balls', 'cards', 'beads'];
// The games that can be played (all three now).
export const BUILT = ['balls', 'cards', 'beads'];

// A line: a string, a list (one is picked) or a table by age group.
export function line(ctx, v, vars = {}) {
  if (v && !Array.isArray(v) && typeof v === 'object') {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  return fillLine(ctx, Array.isArray(v) ? ctx.pick(v) : v, vars);
}
export const piko = (ctx, v, vars) => ctx.say('piko', line(ctx, v, vars));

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
  const j = GAMES.indexOf(game);
  await ctx.stage.walk(ctx.character('piko'), { x: SLOT[j].x + 60, y: STAND.piko.y }, 700);
  await ctx.stage.move(boxId(j), BOX[j], 600);
  if (ctx.v.boxes) Object.assign(ctx.v.boxes[j], { where: 'floor', at: BOX[j] });
  await ctx.stage.walk(ctx.character('piko'), STAND.piko, 700);
  ctx.plan.played = game;
}
// Everything of a game goes into its box (things: ids on the stage), and the box goes back onto the shelf.
export async function putBack(ctx, game, things, { say = true } = {}) {
  const j = GAMES.indexOf(game);
  if (say) await piko(ctx, L().away);
  for (const id of things) { await ctx.stage.move(id, BOX[j], 120); ctx.stage.remove(id); }
  await ctx.stage.move(boxId(j), SLOT[j], 600);
  if (ctx.v.boxes) Object.assign(ctx.v.boxes[j], { where: `slot:${j}`, at: SLOT[j] });
  if (say) await piko(ctx, L().inPlace);
}

// ---------- Which game

// The game whose turn it is when nobody chooses: not the one played last time (Eulentour naechstesSpiel).
export function nextGame(ctx) {
  const open = BUILT.filter((g) => g !== ctx.plan.lastGame);
  return open[Math.floor(ctx.random() * open.length)] ?? BUILT[0];
}
// "Which game shall we play?" The child taps a box on the shelf; the choice is open and not scored. The player's
// character says it, and Piko agrees. Without a tap, Piko takes the game whose turn it is. (Eulentour w.*)
export async function chooseGame(ctx) {
  if (ctx.plan.game) return ctx.plan.game;
  await ctx.stage.look('piko', 'player');
  await piko(ctx, L().which);
  const tap = await ctx.stage.answer({ kind: 'pick', ids: BUILT.map((g) => boxId(GAMES.indexOf(g))), wait: TURN_MS * 2 });
  const chosen = typeof tap === 'string' ? GAMES[Number(tap.split('-')[1])] : null;
  if (chosen) {
    await ctx.say('player', L().take[chosen]);
    await piko(ctx, L().then);
    return chosen;
  }
  const game = nextGame(ctx);
  await piko(ctx, L().take[game]);
  return game;
}
