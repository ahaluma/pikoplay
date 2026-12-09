// The ball machine in Piko's treehouse (Eulentour js/stationen/baumhaus/spiele.js, kugeln; rules in
// js/baumhaus.js): blue balls are the child's, red ones Piko's, yellow ones nobody's. The machine holds five blue,
// four red and three yellow, so the child sees a little more blue and wins a little more often. The child and Piko
// take turns at the knob, the child first; a tap anywhere turns it, and without a tap Piko turns for the child.
// A ball comes out and rolls into the tray of its colour, whoever turned; a new one of any colour takes its place.
// Whoever's tray is full first is done first, and a star goes on the game's chalkboard.
//
// Used by both treehouse activities: the game of the day after tidying, and the game in "Playing in the treehouse".
// ctx.v.game holds the game; ctx.plan.boards the stars on the three chalkboards ({ balls: { piko, me }, ... }).
import { linesFor, fillLine } from '../story.js';
import { LINES } from './game-lines.js';
import { STAND, BOX, SLOT, BOARD, MACHINE, MACHINE_OUT, TRAY, IN_TRAY, PICTURES as P, SIZE } from './scene.js';

export const L = () => linesFor(LINES);
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };
// How long Piko waits for the child's turn before she turns for the child.
export const TURN_MS = 15000;
export const COLOURS = ['blue', 'red', 'yellow'];
export const MACHINE_HOLDS = { blue: 5, red: 4, yellow: 3 };
const OWNER = { blue: 'me', red: 'piko' };
// The game boxes: 0 balls, 1 cards, 2 beads. The chalkboard of a game has its number.
export const GAMES = ['balls', 'cards', 'beads'];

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

// The stars on the chalkboards, kept over the days (src/stations/treehouse/index.js passes them in plan.boards).
export const boards = (ctx) => {
  ctx.plan.boards ??= {};
  for (const g of GAMES) ctx.plan.boards[g] ??= { piko: 0, me: 0 };
  return ctx.plan.boards;
};
export async function addBoards(ctx) {
  for (const [j, g] of GAMES.entries()) await ctx.stage.add(`stars-${j}`, P.stars(boards(ctx)[g].piko, boards(ctx)[g].me), BOARD[j], { size: SIZE.stars, layer: 'back' });
}

const shuffle = (ctx, list) => list.map((x) => [ctx.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const ballId = (k) => `mball-${k}`;

// Piko takes the box of balls from wherever it stands down onto the floor, and the machine and the trays come out.
export async function setUp(ctx, target) {
  const { stage } = ctx;
  await stage.walk(ctx.character('piko'), { x: SLOT[0].x + 60, y: STAND.piko.y }, 700);
  await stage.move('box-0', BOX[0], 600);
  if (ctx.v.boxes) Object.assign(ctx.v.boxes[0], { where: 'floor', at: BOX[0] });
  await stage.walk(ctx.character('piko'), STAND.piko, 700);
  await stage.add('machine', P.machine(0), BOX[0], { size: SIZE.machine, layer: 'front' });
  await stage.move('machine', MACHINE, 500);
  for (const side of ['me', 'piko']) await stage.add(`tray-${side}`, P.tray(target, side), TRAY[side], { size: SIZE.tray(target), layer: 'front' });
  const inside = shuffle(ctx, COLOURS.flatMap((c) => Array(MACHINE_HOLDS[c]).fill(c)));
  ctx.v.game = { target, inside, me: [], piko: [], turns: 0, balls: 0, winner: null, out: true };
}

// One turn of the knob. who: 'me' (the child's turn) or 'piko'.
async function turnOnce(ctx, who) {
  const g = ctx.v.game, { stage } = ctx;
  if (who === 'me') {
    if (g.turns === 0) { await stage.look('piko', 'player'); await piko(ctx, L().turn); } else if (g.turns < 6) await piko(ctx, L().yourTurn);
    await stage.answer({ kind: 'anywhere', wait: TURN_MS });
  } else {
    if (g.turns < 4 || ctx.random() < 0.25) await piko(ctx, L().myTurn);
    await stage.wait(400);
  }
  g.turns += 1;
  stage.change('machine', P.machine(g.turns));
  const i = Math.floor(ctx.random() * g.inside.length), colour = g.inside[i], owner = OWNER[colour];
  const id = ballId(g.balls);
  g.balls += 1;
  await stage.add(id, P.ball(COLOURS.indexOf(colour)), MACHINE_OUT, { size: SIZE.ball, layer: 'front' });
  await piko(ctx, L().colour[colour]);
  if (owner) {
    await stage.move(id, IN_TRAY(owner, g[owner].length, g.target), 400);
    g[owner].push(id);
  } else {
    await stage.move(id, BOX[0], 400);
    stage.remove(id);
  }
  g.inside[i] = COLOURS[Math.floor(ctx.random() * COLOURS.length)];
  if (owner && g[owner].length >= g.target) g.winner = owner;
}

// Turns go on, the child's turn first after Piko's, until somebody's tray is full or stop() says so (checked
// before the child's turn).
export async function play(ctx, stop = () => false) {
  const g = ctx.v.game;
  for (let k = 0; k < 400 && !g.winner; k++) {
    const who = g.turns % 2 === 0 ? 'me' : 'piko';
    if (who === 'me' && stop()) return;
    await turnOnce(ctx, who);
  }
  g.winner ??= g.me.length >= g.piko.length ? 'me' : 'piko';
}

// Who was first: Piko says what happened (and is quietly glad when it was her), and a star goes on the board.
export async function finish(ctx) {
  const g = ctx.v.game;
  ctx.stage.point?.(`tray-${g.winner}`);
  await piko(ctx, L().won[g.winner]);
  if (Math.abs(g.me.length - g.piko.length) === 1) await piko(ctx, L().close);
  await star(ctx, 'balls', g.winner);
}

// A star on the game's chalkboard for whoever won ('me' or 'piko'). Piko goes to the board and draws it.
export async function star(ctx, game, winner) {
  const j = GAMES.indexOf(game), b = boards(ctx)[game];
  b[winner] += 1;
  await ctx.stage.walk(ctx.character('piko'), { x: BOARD[j].x, y: STAND.piko.y }, 700);
  ctx.stage.change(`stars-${j}`, P.stars(b.piko, b.me));
  ctx.stage.point?.(`stars-${j}`);
  await piko(ctx, winner === 'me' ? L().starYou : L().starMe);
  await ctx.stage.walk(ctx.character('piko'), STAND.piko, 700);
}

// Everything of the game goes into its box, and the box goes back onto the shelf.
export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  if (say) await piko(ctx, L().away);
  const ids = [...g.me, ...g.piko, ...(g.track ?? [])];
  for (const id of ids) { await ctx.stage.move(id, BOX[0], 120); ctx.stage.remove(id); }
  for (const id of ['machine', 'tray-me', 'tray-piko', 'track']) ctx.stage.remove(id);
  for (const id of g.hollows ?? []) ctx.stage.remove(id);
  await ctx.stage.move('box-0', SLOT[0], 600);
  if (ctx.v.boxes) Object.assign(ctx.v.boxes[0], { where: 'slot:0', at: SLOT[0] });
  Object.assign(g, { me: [], piko: [], track: [], hollows: [], out: false });
  if (say) await piko(ctx, L().inPlace);
}
