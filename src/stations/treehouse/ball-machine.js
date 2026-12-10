// The ball machine in Piko's treehouse (Eulentour js/stationen/baumhaus/spiele.js, kugeln; rules in
// js/baumhaus.js): blue balls are the child's, red ones Piko's, yellow ones nobody's. The machine holds five blue,
// four red and three yellow, so the child sees a little more blue and wins a little more often. The child and Piko
// take turns at the knob, the child first; a tap anywhere turns it, and without a tap Piko turns for the child.
// A ball comes out and rolls into the tray of its colour, whoever turned; a new one of any colour takes its place.
// Whoever's tray is full first is done first, and a star goes on the game's chalkboard.
//
// Used by both treehouse activities: the game of the day after tidying, and the game in "Playing in the treehouse".
// ctx.v.game holds the game. What the games share (stars, boxes, lines) is in games.js.
import { L, piko, TURN_MS, fetchBox, putBack, star } from './games.js';
import { MACHINE, MACHINE_OUT, TRAY, IN_TRAY, BOX, PICTURES as P, SIZE } from './scene.js';

export { L, piko, TURN_MS };
export const COLOURS = ['blue', 'red', 'yellow'];
export const MACHINE_HOLDS = { blue: 5, red: 4, yellow: 3 };
const OWNER = { blue: 'me', red: 'piko' };

const shuffle = (ctx, list) => list.map((x) => [ctx.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const ballId = (k) => `mball-${k}`;

// Piko takes the box of balls from the shelf down onto the floor, and the machine and the trays come out.
export async function setUp(ctx, target) {
  const { stage } = ctx;
  await fetchBox(ctx, 'balls');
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
  await piko(ctx, L().colour[colour], undefined, { it: id });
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

// Everything of the game goes into its box, and the box goes back onto the shelf.
export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  for (const id of ['machine', 'tray-me', 'tray-piko', 'track', ...(g.hollows ?? [])]) ctx.stage.remove(id);
  await putBack(ctx, 'balls', [...g.me, ...g.piko, ...(g.track ?? [])], { say });
  Object.assign(g, { me: [], piko: [], track: [], hollows: [], out: false });
}
