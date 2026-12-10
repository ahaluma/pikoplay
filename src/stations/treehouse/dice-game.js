// The dice game in Piko's treehouse (17d, new; plans/grober-verlauf-stationen.md, A): a board with a start and a
// row of numbered fields, the last one the goal. The child, the guest and Piko take turns: roll the die and move
// your piece that many fields. Whoever reaches the goal first may choose the game next time. Little ones and the
// small game play with a die of one to three dots (each twice), the big game with one to six.
// The child rolls with a tap anywhere; without a tap Piko rolls for the child. Pieces move field by field.
//
// ctx.v.game holds the game. What the games share (boxes, lines) is in games.js.
import { L, piko, TURN_MS, fetchBox, putBack } from './games.js';
import { BOX, DICE_BOARD, DIE, FIELD, PIECE, PICTURES as P, SIZE } from './scene.js';
import { HAND_WAIT_MS } from '../../play/visit.js';

export const pieceId = (side) => `piece-${side}`;
export const fieldId = (i) => `dfield-${i}`;
// Who plays, in turn: the child, the guest (if there is one), Piko.
export const players = (ctx) => (ctx.roles.includes('guest') ? ['me', 'guest', 'piko'] : ['me', 'piko']);
// The board: fields after the start, and the highest number on the die.
export const sizeOf = (ctx, target) => (target === 10 && ctx.plan.group !== 'little' ? { fields: 12, faces: 6 } : { fields: 8, faces: 3 });

// Piko takes the box from the shelf; the board, the die and the pieces come out, every piece on the start.
export async function setUp(ctx, target) {
  await fetchBox(ctx, 'dice');
  const { fields, faces } = sizeOf(ctx, target);
  await ctx.stage.add('dice-board', P.diceBoard(fields), BOX[1], { size: SIZE.diceBoard(fields), layer: 'front' });
  await ctx.stage.move('dice-board', DICE_BOARD, 400);
  // The fields as places to tap and to count (they are drawn on the board).
  for (let i = 0; i <= fields; i++) await ctx.stage.add(fieldId(i), '', FIELD(i, fields), { size: [16, 16], layer: 'front' });
  await ctx.stage.add('die', P.die(1), BOX[1], { size: SIZE.die, layer: 'front' });
  await ctx.stage.move('die', DIE, 300);
  const order = players(ctx);
  for (const side of order) {
    await ctx.stage.add(pieceId(side), P.piece(side), BOX[1], { size: SIZE.piece, layer: 'front' });
    await ctx.stage.move(pieceId(side), PIECE(side, 0, fields), 250);
  }
  ctx.v.game = { name: 'dice', fields, faces, at: Object.fromEntries(order.map((s) => [s, 0])), turn: 0, rolls: 0, die: null, winner: null, out: true };
  await piko(ctx, L().diceRule);
  await piko(ctx, L().diceWin);
}

// One hop of a piece to the next field; it never goes past the goal.
export async function hop(ctx, side, to) {
  const g = ctx.v.game;
  g.at[side] = Math.max(0, Math.min(to, g.fields));
  await ctx.stage.move(pieceId(side), PIECE(side, g.at[side], g.fields), 180);
}
// A piece moves n fields, field by field.
export async function move(ctx, side, n) {
  const g = ctx.v.game;
  for (let k = 0; k < n && g.at[side] < g.fields; k++) await hop(ctx, side, g.at[side] + 1);
  if (g.at[side] >= g.fields && !g.winner) g.winner = side;
}
// A piece goes straight to a field (the child's answer), and back.
export async function jump(ctx, side, to) {
  const g = ctx.v.game;
  g.at[side] = Math.max(0, Math.min(to, g.fields));
  await ctx.stage.move(pieceId(side), PIECE(side, g.at[side], g.fields), 350);
}

// The die is rolled: by the child with a tap anywhere (without one Piko rolls for the child), or by the one whose
// turn it is. The die shows its dots.
export async function roll(ctx, side) {
  const g = ctx.v.game;
  if (side === 'me') {
    if (g.rolls < 2) await piko(ctx, L().youRoll);
    await ctx.stage.answer({ kind: 'pick', ids: ['die'], wait: TURN_MS });
  } else if (g.rolls < 5) {
    await ctx.say(side, ctx.pick(L().iRoll));
  }
  g.die = 1 + Math.floor(ctx.random() * g.faces);
  g.rolls += 1;
  ctx.stage.change('die', P.die(g.die));
  ctx.stage.point?.('die');
  await ctx.stage.wait(500);
  return g.die;
}

// The game goes on in turn until somebody reaches the goal. stop(): checked after the child has rolled, before the
// child's piece moves; when it says so, the game stops there (with g.rolled set) for a question.
export async function play(ctx, stop = () => false) {
  const g = ctx.v.game, order = players(ctx);
  for (let k = 0; k < 200 && !g.winner; k++) {
    const side = order[g.turn % order.length];
    if (g.rolled == null) {
      const n = await roll(ctx, side);
      if (side === 'me' && stop()) { g.rolled = n; return; }
      await move(ctx, side, n);
    } else {
      // The child's roll that a question was about: the piece has already moved.
      g.rolled = null;
    }
    g.turn += 1;
  }
}

// Counted together, one by one: every tap anywhere makes the next one blink and Piko says its word; after a while
// without a tap she goes on alone. onEach: what happens at each (a piece hops).
export async function countAlong(ctx, ids, word, onEach = null) {
  ctx.byHand = true;
  ctx.invited = true;
  let done = 0;
  const at = async (i) => { if (i < done) return; done = i + 1; await onEach?.(i); await ctx.stage.say(ctx.character('piko'), word(i)); };
  const got = await ctx.stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (n) => at(n - 1) });
  if (got !== null) return;
  for (let i = done; i < ids.length; i++) {
    ctx.stage.point?.(ids[i]);
    await at(i);
  }
}

// Whoever reached the goal first may choose the game next time (ctx.plan.chooser, kept over the days).
export async function finish(ctx) {
  const g = ctx.v.game;
  if (g.finished) return;
  if (!g.winner) await play(ctx);
  g.finished = true;
  ctx.stage.point?.(pieceId(g.winner));
  if (g.winner === 'me') await piko(ctx, L().diceWon.me);
  else if (g.winner === 'piko') await piko(ctx, L().diceWon.piko);
  else await ctx.say(g.winner, ctx.pick(L().diceWon.guest));
  ctx.plan.chooser = g.winner;
}

export async function putAway(ctx, { say = true } = {}) {
  const g = ctx.v.game;
  if (!g?.out) return;
  for (let i = 0; i <= g.fields; i++) ctx.stage.remove(fieldId(i));
  await putBack(ctx, 'dice', [...players(ctx).map(pieceId), 'die', 'dice-board'], { say });
  g.out = false;
}
