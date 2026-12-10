// The way to the mill (station 1c, plans/grober-verlauf-stationen.md): the morning at the signpost. A hiker
// stops and asks the way to the mill. The signpost shows it: past the pond, to the left. Which way is left (the
// child's part, S3)? Everybody turns round and looks the way the child looks, so left is the same for all. The
// hiker walks the way the child showed; on the other way the signs show other places, and the hiker comes back.
// Piko brings it together: "The way to the mill goes left. You can see the mill back there." The mill stands
// small on the horizon, far to the left. When the hiker came back, the levels down help within the visit: the
// guest looks at the sign ("Das Schild zeigt doch irgendwohin."), then Piko shows the arrow (which way goes the
// same way?), then the hiker walks a little the way of the sign and sees the mill.
import { takeUp } from '../../play/visit.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, MARKS, WAYS, MILL, MILL_AT, MILL_SIZE } from './scene.js';
import { SIGNS } from '../../stage/backdrops/crossroads.js';
import { L, row, guestSays, pikoSays, said, showHeld, walkWith, comesAlong, leave, arrive, setOff } from './morning.js';

// The mill lies to the left, past the pond: the pond's sign shows the way.
const SIDE = 'left', SIGN = 'sign:pond';

const events = {};

events['way-to-mill.way'] = {
  async show(ctx) {
    await comesAlong(ctx, 'mill');
    const to = L().to.mill;
    await ctx.say('visitor', L().lookingFor(to));
    const reader = ctx.friend('visitor');
    // Everybody turns round and looks the way the child looks: now their left is the child's left.
    for (const c of row(ctx)) await ctx.stage.turn(c, true);
    showHeld(ctx, false);
    ctx.stage.point(SIGN);
    await ctx.say(reader, L().wayGoes(to, L().side[SIDE]));
    return { side: SIDE };
  },
  questions: {
    'S3:apply': (ctx) => ({
      vars: { place: L().side[ctx.facts.side] },
      answer: { kind: 'side', areas: WAYS }, correct: ctx.facts.side,
      say: (v) => L().toSide(L().side[v]), pointAt: (v) => `way:${v}`,
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, to = L().to.mill;
    const went = ['left', 'right'].includes(said(result)) ? said(result) : f.side;
    await ctx.say('visitor', ctx.pick(L().goThatWay));
    let ok = await tryWay(ctx, went, f.side);
    if (!ok && result?.mine) {
      // The levels down, help within the visit. Level 1: the guest looks at the sign, and the child shows again.
      ctx.stage.point(SIGN);
      await guestSays(ctx, L().signPoints);
      ok = await showAgain(ctx, f.side);
      if (!ok) {
        // Level 2: Piko shows the arrow: which way goes the same way?
        await ctx.lookTogether();
        ctx.stage.point(SIGN);
        await pikoSays(ctx, L().sameWay);
        ok = await showAgain(ctx, f.side);
      }
      if (!ok) {
        // Level 3: the hiker walks a little the way of the sign, and the mill comes into sight.
        await tryWay(ctx, f.side, f.side);
        ctx.stage.point('mill');
        await ctx.say('visitor', ctx.pick(L().millThere));
      }
    } else if (!ok) {
      ctx.stage.point(SIGN);
      await pikoSays(ctx, L().lookAtSign);
      await tryWay(ctx, f.side, f.side);
    }
    // The result, after every answer: the way and the side, and the mill back there.
    ctx.stage.point(`way:${f.side}`);
    await pikoSays(ctx, L().wayGoes(to, L().side[f.side]));
    ctx.stage.point('mill');
    await pikoSays(ctx, L().seeMill);
    await ctx.say('visitor', ctx.pick(L().thanks));
    await leave(ctx);
    for (const c of row(ctx)) await ctx.stage.turn(c, false);
    showHeld(ctx, true);
  },
};

// The hiker walks a few steps the way that was shown. On the wrong side the signs show other places: the guest
// notices, and the hiker comes back. Returns whether it was the way to the mill.
async function tryWay(ctx, way, side) {
  const end = MARKS[`way:${way}`].at, there = { x: (STAND.visitor.x + end.x) / 2, y: STAND.visitor.y };
  await walkWith(ctx, 'visitor', there);
  if (way === side) return true;
  const other = ctx.pick(Object.keys(SIGNS).filter((id) => SIGNS[id].points === way));
  ctx.stage.point(`sign:${other}`);
  await guestSays(ctx, L().otherWay(L().signTo[other]));
  await walkWith(ctx, 'visitor', STAND.visitor);
  return false;
}
// The child shows the way once more (not scored), and the hiker tries it.
async function showAgain(ctx, side) {
  const v = await ctx.stage.answer({ kind: 'side', areas: WAYS, wait: 15000 });
  if (!['left', 'right'].includes(v)) return false;
  await ctx.say('player', L().toSide(L().side[v]));
  await pikoSays(ctx, takeUp(ctx, v));
  return tryWay(ctx, v, side);
}

export default {
  activity: 'way-to-mill',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    await arrive(ctx);
    await ctx.stage.add('mill', MILL, MILL_AT, { size: MILL_SIZE, layer: 'back' });
  },
  async end(ctx) {
    ctx.stage.remove('mill');
    await setOff(ctx);
  },
  events,
};
