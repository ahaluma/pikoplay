// A tall tower in the jumping room (16; plans/hauptaufgabe-stufen-konzept.md, home), new in PikoPlay. Soft blocks:
// spheres and cubes, later cylinders, cones and cuboids. We build a tall tower: which block goes at the bottom? The
// block the child picks is tried at the bottom, and a block put on a round or pointed one tumbles down (a sphere
// rolls away); Piko says what the bottom needs, then puts the cube there. The tower grows, and at the end everybody
// knocks it over onto the mat. Above it, from 6: does this block roll down the soft slope? Sorting into baskets is
// tidying up (14a), and jumping on the mat ends the snakes of soft blocks (soft-patterns.js), whose jump is here.
//
// Nobody judges an answer. Every answer plays out: the block the child picks stands at the bottom until the next
// one tumbles off it; the block on the slope is let go and rolls or stays (docs/concept.md, "Every answer counts").
import { takeUp } from '../../play/visit.js';
import { SOLIDS } from '../../stage/things.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { goOut, asks } from './go-out.js';
import { LINES } from './shapes-lines.js';
import PHRASINGS from './shapes-phrasings.js';
import { OFF, PLAY_STAND, ON_MAT, BASKET, SOLID_AT, ROW, SLOPE, SOFT_PICTURES as P, SOFT_SIZE as SIZE } from './scene.js';

// Where the tower is built: at the end of the row of blocks, before the mat.
const TOWER = ROW[4];

const L = () => linesFor(LINES);

// at: what the speaker points at (src/play/visit.js, ctx.say).
const tell = (ctx, key, who = null, vars = {}, at = null) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t, { at }) : ctx.anyone(t, undefined, { at });
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const name = (kind) => SOLIDS[kind];
// A block we can put another block on: flat on top.
export const STACKS = (kind) => ['cube', 'cylinder', 'cuboid'].includes(name(kind));

// ---------- The blocks and their baskets

const blockId = (i) => `blk-${i}`;
const basketId = (j) => `basket-${j}`;
const onFloor = (ctx) => ctx.v.blocks.filter((b) => b.basket === null);
const basketOf = (ctx, b) => ctx.v.kinds.indexOf(b.kind);
// A block goes into basket j: it moves there and disappears inside.
async function intoBasket(ctx, b, j, ms = 350) {
  b.basket = j;
  await ctx.stage.move(blockId(b.i), BASKET[j], ms);
  ctx.stage.show(blockId(b.i), false);
}
// Somebody looks into the baskets: a block in the wrong basket is taken out and put with its shape. A sphere
// rolls out by itself. The first two are said; any more are moved over quietly.
async function checkBaskets(ctx, who) {
  const wrong = ctx.v.blocks.filter((b) => b.basket !== null && b.basket !== basketOf(ctx, b));
  for (const [k, b] of wrong.entries()) {
    ctx.stage.show(blockId(b.i), true);
    if (k < 2) {
      if (name(b.kind) === 'sphere') await ctx.anyone(L().rollsOut, undefined, { at: blockId(b.i) });
      await ctx.say(who, ctx.pick(L().belongs[name(b.kind)]), { at: blockId(b.i) });
    }
    await intoBasket(ctx, b, basketOf(ctx, b), k < 2 ? 350 : 200);
  }
  return wrong.length;
}
async function putAway(ctx) {
  for (const b of onFloor(ctx)) await intoBasket(ctx, b, basketOf(ctx, b), 200);
}

// Takes a block of this kind out of its basket for a while: a new thing, which goes back in with backIn.
async function takeOut(ctx, id, kind, to, { lying = false, ms = 400 } = {}) {
  // A shape that has no basket today (the cone) is brought in from the side, and goes back there.
  const j = ctx.v.kinds.indexOf(kind);
  await ctx.stage.add(id, P.solid(kind, ctx.v.colour[kind] ?? 0, lying), j >= 0 ? BASKET[j] : SOLID_AT[7], { size: SIZE.solid, layer: 'things' });
  await ctx.stage.move(id, to, ms);
  ctx.v.out.set(id, kind);
}
async function backIn(ctx) {
  for (const [id, kind] of ctx.v.out) {
    const j = ctx.v.kinds.indexOf(kind);
    await ctx.stage.move(id, j >= 0 ? BASKET[j] : SOLID_AT[7], 200);
    ctx.stage.remove(id);
  }
  ctx.v.out.clear();
}

const events = {};

const SPHERE = SOLIDS.indexOf('sphere'), CUBE = SOLIDS.indexOf('cube'), CYLINDER = SOLIDS.indexOf('cylinder'), CUBOID = SOLIDS.indexOf('cuboid'), CONE = SOLIDS.indexOf('cone');

// The level up (from 6): a block is put on top of the soft slope. Will it roll down (G8 predict)?
events['soft-shapes.roll'] = {
  async show(ctx) {
    const v = ctx.v;
    const choices = [{ kind: SPHERE, rolls: true }, { kind: CUBE, rolls: false }];
    if (v.kinds.includes(CYLINDER)) choices.push({ kind: CYLINDER, lying: true, rolls: true }, { kind: CYLINDER, lying: false, rolls: false });
    if (v.kinds.includes(CUBOID)) choices.push({ kind: CUBOID, rolls: false });
    const c = ctx.pick(choices), who = ctx.friend();
    await tell(ctx, 'onSlope', who, {}, { it: SLOPE.top });
    await takeOut(ctx, 'roller', c.kind, SLOPE.top, { lying: c.lying });
    return { c, who };
  },
  questions: {
    'G8:predict': (ctx) => ({ answer: { kind: 'yesno' }, correct: ctx.facts.c.rolls, say: (yes) => L().rollSay(yes) }),
  },
  async reveal(ctx) {
    const { c, who } = ctx.facts;
    await tell(ctx, 'letGo', who);
    const roll = async () => {
      await ctx.stage.move('roller', SLOPE.end, 450);
      await ctx.stage.move('roller', SLOPE.away, 400);
    };
    if (c.rolls) {
      await roll();
      await ctx.say(ctx.shower(who), L().rollsAway(name(c.kind)));
      await tell(ctx, 'fetch', who);
      // Whoever let it go runs after it.
      await ctx.stage.walk(ctx.character(who), { x: SLOPE.away.x, y: PLAY_STAND[who].y }, 700);
      await backIn(ctx);
      await ctx.stage.walk(ctx.character(who), PLAY_STAND[who], 700);
    } else if (c.kind === CYLINDER) {
      // Standing on its round bottom it stays; laid down, it rolls.
      await ctx.say(ctx.shower(who), L().standing);
      await ctx.say(who, L().layDown);
      ctx.stage.change('roller', P.solid(c.kind, ctx.v.colour[c.kind] ?? 0, true));
      await roll();
      await ctx.anyone(L().nowRolls);
    } else {
      await ctx.say(ctx.shower(who), L().stays(name(c.kind)));
    }
    await backIn(ctx);
  },
};

// The main task (16): we build a tall tower. Which block goes at the bottom (G8 recognize), or the guest says which
// one (G8 check)? The block is tried at the bottom: on a round one or a pointed one the next block tumbles down,
// and a sphere rolls away. The levels down are help within the visit: Piko says what the bottom needs (flat on
// top) and the child picks again; still not, it is tried once more, and Piko puts the cube at the bottom. Then the
// tower grows block by block, and at the end everybody knocks it over onto the mat.
const standId = (k) => `stand-${k}`;
const HEIGHT = { [SPHERE]: 40, [CUBE]: 40, [CYLINDER]: 40, [CUBOID]: 28, [CONE]: 36 };
const pikoRole = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : ctx.friend());
// Where the k-th block of the tower stands (0 at the bottom), given the kinds below it.
const towerAt = (ctx, kind) => {
  const below = ctx.v.tower.reduce((h, k) => h + HEIGHT[k], 0);
  return { x: TOWER.x, y: TOWER.y + 20 - below - HEIGHT[kind] / 2 };
};
events['soft-shapes.tower'] = {
  async show(ctx) {
    const v = ctx.v;
    await tell(ctx, 'towerHigh');
    ctx.stage.point?.('tower-spot');
    const claimed = ctx.pick(v.order);
    return { claimed, builder: ctx.roles.includes('guest') ? 'guest' : null };
  },
  async prepare(ctx, type) {
    if (type === 'G8:check') ctx.stage.point?.(standId(ctx.facts.claimed));
  },
  questions: {
    'G8:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ctx.v.order.map(standId) },
      correct: standId(CUBE), check: (id) => id !== null && id !== undefined && STACKS(Number(String(id).split('-')[1])),
      say: (id) => L().bottomSay(name(Number(String(id).split('-')[1]))), pointAt: (id) => id,
    }),
    'G8:check': (ctx) => (ctx.facts.builder ? {
      who: 'guest', claim: L().bottomClaim(name(ctx.facts.claimed)),
      answer: { kind: 'yesno' }, correct: STACKS(ctx.facts.claimed), say: (yes) => L().rightSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v, f = ctx.facts, piko = pikoRole(ctx);
    // Which block is tried at the bottom first: the one the child picked, the one the guest said, or the cube.
    let first = CUBE;
    if (result?.type === 'G8:recognize' && result.mine && result.value) first = Number(String(result.value).split('-')[1]);
    if (result?.type === 'G8:check') first = f.claimed;
    const byHand = result?.mine && result.type === 'G8:recognize';
    let bottom = await tryBottom(ctx, first);
    if (bottom === null && byHand) {
      // Level 1: Piko says what the bottom needs, and the child picks again (not scored).
      await tell(ctx, 'flatBottom', piko);
      const again = await ctx.stage.answer({ kind: 'pick', ids: v.order.filter((k) => k !== first && !v.gone.has(k)).map(standId), wait: 15000 });
      if (again) {
        const k = Number(String(again).split('-')[1]);
        await ctx.say('player', L().bottomSay(name(k)));
        await ctx.say(piko, takeUp(ctx, again));
        bottom = await tryBottom(ctx, k);
      }
    }
    if (bottom === null) {
      // Level 2 tried; now Piko puts the cube at the bottom.
      if (byHand) await ctx.lookTogether();
      await tell(ctx, 'pikoCube', piko);
      bottom = await tryBottom(ctx, CUBE, { quiet: true });
    }
    if (result?.type === 'G8:check' && !STACKS(f.claimed)) await tell(ctx, 'stackMistake', 'guest');
    // The tower grows: the blocks from the floor go on top, one after the other.
    await tell(ctx, 'higher');
    for (const id of [...v.floor]) {
      const kind = v.pile[id];
      await ctx.stage.move(id, towerAt(ctx, kind), 350);
      v.tower.push(kind);
      v.floor = v.floor.filter((x) => x !== id);
      v.towerIds.push(id);
    }
    await tell(ctx, 'towerStands');
    v.built = true;
  },
};
// The block of this kind stands at the bottom, and a cube is put on it: it stays (the block stays at the bottom and
// is returned), or it tumbles down (null; a sphere rolls away a little, and the block goes back in the row).
async function tryBottom(ctx, kind, { quiet = false } = {}) {
  const v = ctx.v, id = standId(kind), i = v.order.indexOf(kind);
  await ctx.stage.move(id, towerAt(ctx, kind), 400);
  if (STACKS(kind)) {
    v.tower.push(kind);
    v.towerIds.push(id);
    if (!quiet) {
      await ctx.stage.add('topper', P.solid(CUBE, (v.colour[CUBE] + 1) % 5, false), { x: TOWER.x, y: TOWER.y + 20 - HEIGHT[kind] - 16 }, { size: SIZE.solid, layer: 'things', scale: 0.7 });
      await ctx.say(ctx.shower(), L().holds(name(kind)));
      ctx.stage.remove('topper');
    }
    return kind;
  }
  await ctx.stage.add('topper', P.solid(CUBE, (v.colour[CUBE] + 1) % 5, false), { x: TOWER.x, y: TOWER.y + 20 - HEIGHT[kind] - 16 }, { size: SIZE.solid, layer: 'things', scale: 0.7 });
  await ctx.stage.move('topper', { x: TOWER.x + 40, y: TOWER.y + 26 }, 300);
  ctx.stage.remove('topper');
  await ctx.say(ctx.shower(), L().falls(name(kind)));
  if (kind === SPHERE) {
    await ctx.stage.move(id, { x: TOWER.x + 90, y: TOWER.y + 20 }, 450);
    await tell(ctx, 'rollsOff');
  }
  await ctx.stage.move(id, ROW[i], 400);
  return null;
}

// Everything is tidy: everybody onto the mat. Jump three times (N5 do)! Every tap makes the player's character
// jump once, and a friend counts along. Then everybody jumps wildly. The snakes of soft blocks end the same way
// (soft-patterns.js). ctx.v needs jumps, onMat and jumped.
async function jumpOnce(ctx, role) {
  ctx.stage.gesture?.(ctx.character(role), 'hop');
}
// Before jumping, whatever lies about goes away: the blocks into their baskets (the snakes clear their own).
export const jumpScene = {
  async show(ctx) {
    if (ctx.v.blocks) await putAway(ctx);
    await ctx.v.tidy?.();
    await tell(ctx, 'allTidy');
    await Promise.all(ctx.roles.map((r, i) => ctx.stage.walk(ctx.character(r), ON_MAT[r] ?? ON_MAT.guest, 900 + i * 200)));
    ctx.v.onMat = true;
    const n = ctx.world?.jumps ?? 3;
    return { n, counter: ctx.friend(), vars: { n } };
  },
  questions: {
    'N5:do': (ctx) => ({
      childOnly: true,
      answer: {
        kind: 'putOut', from: ctx.character('player'), max: 10,
        onPut: async () => {
          ctx.v.jumps += 1;
          await jumpOnce(ctx, 'player');
          await ctx.say(ctx.facts.counter, L().count(ctx.v.jumps));
        },
      },
      check: (v) => v === ctx.facts.n,
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { n, counter } = ctx.facts;
    if (result?.mine && !result.none) {
      const c = v.jumps;
      if (c !== n) await ctx.lookTogether();
      await ctx.say(ctx.shower(), L().jumpsWere(c));
      if (c > n) await ctx.anyone(L().moreFun);
      if (c < n) {
        await ctx.say(counter, L().goOn(n - c));
        while (v.jumps < n) {
          v.jumps += 1;
          await jumpOnce(ctx, 'player');
          await ctx.say(counter, L().count(v.jumps));
        }
      }
    } else {
      // Nobody asked: we all jump n times, and a friend counts.
      await ctx.say(counter, L().weJump(n));
      for (let i = 1; i <= n; i++) {
        for (const r of ctx.roles) await jumpOnce(ctx, r);
        await ctx.say(counter, L().count(i));
      }
    }
    await tell(ctx, 'wild');
    for (let k = 0; k < 3; k++) for (const r of ctx.roles) await jumpOnce(ctx, r);
    await tell(ctx, 'whee');
    v.jumped = true;
  },
};


// ---------- Arriving and going on

export default {
  activity: 'soft-shapes',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // Sphere and cube for the youngest, then the cylinder and the cone, and cuboids for the tower.
    const shapes = Math.max(2, Math.min(4, ctx.world?.shapes ?? 2));
    const kinds = [SPHERE, CUBE, CYLINDER, CUBOID].slice(0, shapes);
    const colours = [0, 1, 2, 3, 4].map((c) => [ctx.random(), c]).sort((a, b) => a[0] - b[0]).map(([, c]) => c);
    const colour = Object.fromEntries(SOLIDS.map((_, k) => [k, colours[k % 5]]));
    // The blocks for the bottom stand ready in a row, in a mixed order; the blocks for further up lie on the floor.
    const choices = [SPHERE, CUBE, ...(shapes >= 3 ? [CYLINDER, CONE] : [])];
    const order = choices.map((k) => [ctx.random(), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k);
    const up = [CUBE, shapes >= 4 ? CUBOID : CUBE, ...(shapes >= 3 ? [CYLINDER] : [])];
    ctx.v = { kinds: [], colour, order, tower: [], towerIds: [], floor: [], pile: {}, gone: new Set(), out: new Map(), built: false, knocked: false, onMat: false };
    stage.backdrop();
    await stage.add('slope', P.slope(), SLOPE.base, { size: SIZE.slope, layer: 'things' });
    await stage.add('tower-spot', '', TOWER, { size: [24, 12], layer: 'things' });
    for (const [i, kind] of order.entries()) await stage.add(standId(kind), P.solid(kind, colour[kind]), ROW[i], { size: SIZE.solid, layer: 'things' });
    for (const [j, kind] of up.entries()) {
      const id = `up-${j}`;
      await stage.add(id, P.solid(kind, (colour[kind] + j + 1) % 5), SOLID_AT[j * 2], { size: SIZE.solid, layer: 'things' });
      ctx.v.floor.push(id);
      ctx.v.pile[id] = kind;
    }
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), PLAY_STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arriveTower');
  },
  // The level up (what rolls, G8 predict) from 6.
  leaveOut: (ctx, event) => event === 'soft-shapes.roll' && ctx.plan.group !== 'school',
  async end(ctx) {
    const { stage, v } = ctx;
    await backIn(ctx);
    // The tower stands (built quietly if it was not asked): everybody knocks it over onto the mat.
    if (!v.built) {
      if (!v.tower.length) await tryBottom(ctx, CUBE, { quiet: true });
      for (const id of [...v.floor]) { await stage.move(id, towerAt(ctx, v.pile[id]), 250); v.tower.push(v.pile[id]); v.towerIds.push(id); }
      v.floor = [];
      v.built = true;
    }
    await tell(ctx, 'knockDown');
    await Promise.all(v.towerIds.map((id, k) => stage.move(id, { x: ON_MAT.piko.x - 60 + k * 30, y: ON_MAT.piko.y + 10 }, 450)));
    v.knocked = true;
    await tell(ctx, 'whee');
    await goOut(ctx, () => talk(ctx, 'moveOn'), asks(ctx));
  },
  events,
};
