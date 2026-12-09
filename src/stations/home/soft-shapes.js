// Shapes in the jumping room (content/model/activities.js): home, new in PikoPlay (plans/kinderzimmer-huepfzimmer-
// plan.md, part 2 B). The soft blocks lie all over the jumping room: spheres and cubes, later cylinders and
// cuboids too. They go into their baskets by shape. Then the friends take one of each out again: which block is
// which, does it roll down the soft slope, can we put another block on it. When everything is tidy, everybody
// jumps wildly on the big mat.
//
// Nobody judges an answer. Every answer plays out: a block in the wrong basket stays there until somebody looks
// (a sphere rolls out by itself); the block the child points at is lifted and named; the block on the slope is let
// go and rolls or stays; the little cube is put on the block the child picked and stays or falls off; the player's
// character jumps as often as the child taps, and a friend counts along (docs/concept.md, "Every answer counts").
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { SOLIDS } from '../../stage/things.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { goOut, asks } from './go-out.js';
import { LINES } from './shapes-lines.js';
import PHRASINGS from './shapes-phrasings.js';
import { OFF, PLAY_STAND, ON_MAT, BASKET, SOLID_AT, ROW, SLOPE, SOFT_PICTURES as P, SOFT_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];

const tell = (ctx, key, who = null, vars = {}) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const name = (kind) => SOLIDS[kind];
// A block we can put another block on: flat on top.
export const STACKS = (kind) => ['cube', 'cylinder', 'cuboid'].includes(name(kind));

// After an answer by doing (putting blocks away, jumping) nobody says the answer aloud, so the script says "Let's
// check." itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  if (ctx.checking) return;
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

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
      ctx.stage.point?.(blockId(b.i));
      if (name(b.kind) === 'sphere') await ctx.anyone(L().rollsOut);
      await ctx.say(who, ctx.pick(L().belongs[name(b.kind)]));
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
  await ctx.stage.add(id, P.solid(kind, ctx.v.colour[kind] ?? 0, lying), j >= 0 ? BASKET[j] : OFF.left, { size: SIZE.solid, layer: 'things' });
  await ctx.stage.move(id, to, ms);
  ctx.v.out.set(id, kind);
}
async function backIn(ctx) {
  for (const [id, kind] of ctx.v.out) {
    const j = ctx.v.kinds.indexOf(kind);
    await ctx.stage.move(id, j >= 0 ? BASKET[j] : OFF.left, 200);
    ctx.stage.remove(id);
  }
  ctx.v.out.clear();
}

const events = {};

// Every shape has its basket: put the blocks away (P1 do), or which basket does this one go in (P1 recognize)?
events['soft-shapes.sort'] = {
  async show(ctx) {
    await tell(ctx, 'eachBasket');
    const block = ctx.pick(onFloor(ctx));
    return { block, holder: ctx.friend(), vars: { things: L().things.blocks } };
  },
  async prepare(ctx, type) {
    if (type !== 'P1:recognize') return;
    const { block, holder } = ctx.facts;
    await ctx.stage.move(blockId(block.i), { x: PLAY_STAND[holder].x + 30, y: PLAY_STAND[holder].y - 40 }, 400);
    ctx.stage.point?.(blockId(block.i));
    await tell(ctx, 'whereTo', holder);
  },
  questions: {
    'P1:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => onFloor(ctx).map((b) => blockId(b.i)), targets: () => ctx.v.kinds.map((_, j) => basketId(j)),
        until: () => !onFloor(ctx).length,
        onFeed: async (id, target) => { await intoBasket(ctx, ctx.v.blocks[Number(id.split('-')[1])], Number(target.split('-')[1]), 250); },
      },
      check: () => ctx.v.blocks.every((b) => b.basket === basketOf(ctx, b)),
    }),
    'P1:recognize': (ctx) => ({
      who: ctx.facts.holder,
      answer: { kind: 'pick', ids: ctx.v.kinds.map((_, j) => basketId(j)) },
      correct: basketId(basketOf(ctx, ctx.facts.block)),
      say: (id) => L().toBasket[name(ctx.v.kinds[Number(id.split('-')[1])])], pointAt: (id) => id,
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { block } = ctx.facts;
    if (result?.type === 'P1:recognize') {
      // The block goes into the basket the child picked; a friend looks at it.
      const j = result.mine && result.value ? Number(result.value.split('-')[1]) : basketOf(ctx, block);
      await intoBasket(ctx, block, j);
      if (j !== basketOf(ctx, block)) await checkBaskets(ctx, ctx.shower());
      await tell(ctx, 'rest');
      await putAway(ctx);
      return;
    }
    const byHand = result?.mine && result.type === 'P1:do' && !result.none;
    if (!byHand) {
      // Nobody asked, or nothing done: everybody puts the blocks away, shape by shape.
      for (const [j, kind] of v.kinds.entries()) {
        await ctx.anyone(L().kindTogether[name(kind)]);
        for (const b of onFloor(ctx).filter((x) => basketOf(ctx, x) === j)) await intoBasket(ctx, b, j, 200);
      }
      return;
    }
    await putAway(ctx);
    if (v.blocks.every((b) => b.basket === basketOf(ctx, b))) { await tell(ctx, 'allIn'); return; }
    await letsCheck(ctx);
    await checkBaskets(ctx, ctx.shower());
    await tell(ctx, 'allIn');
  },
};

// One block of each shape stands in a row: which one is the sphere (S4 recognize)? Somebody holds one up and says
// what it is: is that right (S4 check)?
const rowId = (k) => `row-${k}`;
events['soft-shapes.which'] = {
  async show(ctx) {
    const v = ctx.v;
    await tell(ctx, 'takeOut');
    const order = v.kinds.map((k) => [ctx.random(), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k);
    for (const [i, kind] of order.entries()) await takeOut(ctx, rowId(kind), kind, ROW[i]);
    const target = ctx.pick(v.kinds), held = ctx.pick(v.kinds);
    // Half the time the claim is right; otherwise another shape of the room.
    const others = v.kinds.filter((k) => k !== held);
    const claimed = ctx.random() < 0.5 || !others.length ? held : ctx.pick(others);
    return { order, target, held, claimed, holder: ctx.friend(), vars: { place: L().shape[name(target)] } };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    if (type !== 'S4:check') return;
    const i = f.order.indexOf(f.held);
    await ctx.stage.move(rowId(f.held), { x: ROW[i].x, y: ROW[i].y - 40 }, 350);
    ctx.claimant = f.holder;
  },
  questions: {
    'S4:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ctx.facts.order.map(rowId) },
      correct: rowId(ctx.facts.target), say: () => L().thisOne, pointAt: (id) => id,
    }),
    'S4:check': (ctx) => ({
      who: ctx.facts.holder, claim: L().claim(name(ctx.facts.claimed)),
      answer: { kind: 'yesno' }, correct: ctx.facts.claimed === ctx.facts.held, say: (yes) => L().rightSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (result?.type === 'S4:check') {
      // The one who checks names the block that is held up, and says what makes it that shape.
      const who = ctx.shower();
      if (!(result.mine && ctx.agreed && f.claimed === f.held)) await ctx.say(who, L().thatIs(name(f.held)));
      await ctx.say(who, L().about[name(f.held)]);
    } else {
      // The block the child pointed at is lifted and named; the sphere (or the one asked for) is shown.
      const picked = result?.mine && result.value ? Number(result.value.split('-')[1]) : f.target;
      const who = ctx.shower();
      if (picked !== f.target) {
        const i = f.order.indexOf(picked);
        await ctx.stage.move(rowId(picked), { x: ROW[i].x, y: ROW[i].y - 40 }, 350);
        await ctx.say(who, L().thatIs(name(picked)));
        ctx.stage.point?.(rowId(f.target));
        await ctx.say(who, L().isHere(name(f.target)));
      } else if (!(result && ctx.agreed)) {
        ctx.stage.point?.(rowId(f.target));
        await ctx.say(who, L().isHere(name(f.target)));
      }
      await ctx.say(who, L().about[name(f.target)]);
    }
    ctx.claimant = null;
    await tell(ctx, 'backIn');
    await backIn(ctx);
  },
};

// A block is put on top of the soft slope: will it roll down (G8 predict)? It is let go and rolls, or stays.
const SPHERE = SOLIDS.indexOf('sphere'), CUBE = SOLIDS.indexOf('cube'), CYLINDER = SOLIDS.indexOf('cylinder'), CUBOID = SOLIDS.indexOf('cuboid'), CONE = SOLIDS.indexOf('cone');
events['soft-shapes.roll'] = {
  async show(ctx) {
    const v = ctx.v;
    const choices = [{ kind: SPHERE, rolls: true }, { kind: CUBE, rolls: false }];
    if (v.kinds.includes(CYLINDER)) choices.push({ kind: CYLINDER, lying: true, rolls: true }, { kind: CYLINDER, lying: false, rolls: false });
    if (v.kinds.includes(CUBOID)) choices.push({ kind: CUBOID, rolls: false });
    const c = ctx.pick(choices), who = ctx.friend();
    await tell(ctx, 'onSlope', who);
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

// We build a tower: which block can we put another block on (G8 recognize)? Somebody says: on this one. Is that
// right (G8 check)? The little cube is put on top, and stays or falls off.
const standId = (k) => `stand-${k}`;
events['soft-shapes.stack'] = {
  async show(ctx) {
    const v = ctx.v;
    await tell(ctx, 'tower');
    const kinds = [SPHERE, CUBE, ...(v.kinds.includes(CYLINDER) ? [CYLINDER, CONE] : [])];
    const order = kinds.map((k) => [ctx.random(), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k);
    for (const [i, kind] of order.entries()) await takeOut(ctx, standId(kind), kind, ROW[i]);
    const holder = ctx.friend();
    await ctx.stage.add('topper', P.solid(CUBE, (v.colour[CUBE] + 1) % 5, false), { x: PLAY_STAND[holder].x + 30, y: PLAY_STAND[holder].y - 40 }, { size: SIZE.solid, layer: 'things', scale: 0.7 });
    await tell(ctx, 'holdUp', holder);
    return { order, holder, claimed: ctx.pick(order) };
  },
  async prepare(ctx, type) {
    if (type === 'G8:check') {
      ctx.claimant = ctx.facts.holder;
      ctx.stage.point?.(standId(ctx.facts.claimed));
    }
  },
  questions: {
    'G8:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ctx.facts.order.map(standId) },
      correct: standId(CUBE), check: (id) => id !== null && id !== undefined && STACKS(Number(String(id).split('-')[1])),
      say: () => L().onThis, pointAt: (id) => id,
    }),
    'G8:check': (ctx) => ({
      who: ctx.facts.holder, claim: L().stackClaim(name(ctx.facts.claimed)),
      answer: { kind: 'yesno' }, correct: STACKS(ctx.facts.claimed), say: (yes) => L().rightSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    // Where the little cube is tried first: on the block the child picked, or the one claimed, or the cube.
    let first = CUBE;
    if (result?.type === 'G8:recognize' && result.mine && result.value) first = Number(result.value.split('-')[1]);
    if (result?.type === 'G8:check') first = f.claimed;
    const on = async (kind) => {
      const i = f.order.indexOf(kind);
      await ctx.stage.move('topper', { x: ROW[i].x, y: ROW[i].y - 36 }, 450);
      return i;
    };
    const who = ctx.shower();
    if (!STACKS(first)) {
      const i = await on(first);
      // It tumbles down onto the soft floor.
      await ctx.stage.move('topper', { x: ROW[i].x + 34, y: ROW[i].y + 18 }, 300);
      await ctx.say(who, L().falls(name(first)));
      first = f.order.find(STACKS) ?? CUBE;
    }
    await on(first);
    await ctx.say(who, L().holds(name(first)));
    await tell(ctx, 'towerStands');
    ctx.claimant = null;
    ctx.stage.remove('topper');
    await tell(ctx, 'backIn');
    await backIn(ctx);
  },
};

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
      if (c !== n) await letsCheck(ctx);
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

events['soft-shapes.jump'] = jumpScene;

// ---------- Arriving and going on

export default {
  activity: 'soft-shapes',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // Sphere and cube for the youngest, then the cylinder, then the cuboid: two blocks of each shape.
    const shapes = Math.max(2, Math.min(4, ctx.world?.shapes ?? 2));
    const kinds = [SPHERE, CUBE, CYLINDER, CUBOID].slice(0, shapes);
    const colours = [0, 1, 2, 3, 4].map((c) => [ctx.random(), c]).sort((a, b) => a[0] - b[0]).map(([, c]) => c);
    const colour = Object.fromEntries(SOLIDS.map((_, k) => [k, colours[k % 5]]));
    const spots = [...SOLID_AT.keys()].map((i) => [ctx.random(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
    const blocks = kinds.flatMap((kind) => [0, 1].map(() => kind)).map((kind, i) => ({ i, kind, colour: (colour[kind] + i % 2) % 5, basket: null, at: spots[i] }));
    ctx.v = { kinds, colour, blocks, out: new Map(), jumps: 0, onMat: false, jumped: false };
    stage.backdrop();
    await stage.add('slope', P.slope(), SLOPE.base, { size: SIZE.slope, layer: 'things' });
    for (const [j, kind] of kinds.entries()) await stage.add(basketId(j), P.basket(kind), BASKET[j], { size: SIZE.basket, layer: 'front', scale: 1.3 });
    for (const b of blocks) await stage.add(blockId(b.i), P.solid(b.kind, b.colour), SOLID_AT[b.at], { size: SIZE.solid, layer: 'things' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), PLAY_STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    // Whatever is still out goes back quietly; the jumping always comes, but the end does not rely on it.
    await backIn(ctx);
    await putAway(ctx);
    if (!v.onMat) await Promise.all(ctx.roles.map((r) => stage.walk(ctx.character(r), ON_MAT[r] ?? ON_MAT.guest, 700)));
    await goOut(ctx, () => talk(ctx, 'moveOn'), asks(ctx));
  },
  events,
};
