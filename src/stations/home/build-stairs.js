// The staircase to the platform (15; plans/hauptaufgabe-stufen-konzept.md, home), new in PikoPlay. In the
// jumping room a high soft platform stands by the wall, and the staircase up to it is made of towers of soft blocks: the first step one block high, the next one block more. The staircase has fallen apart. The
// main task: stand the steps up again from the smallest to the biggest (or the guest does, and says every step is
// higher than the one before). Above it, from 5: the top step wobbles and loses blocks that roll under the
// platform; it needs one more than the step before. In the end everybody climbs up and jumps down onto the mat.
//
// Nobody judges an answer. Every answer plays out: the steps stand where the child puts them until somebody
// climbs up and finds a step that is too high ("This one is smaller. It goes further forward."); as many blocks
// as the child says are put on the top step until somebody counts it against the step before and takes some off
// or fetches more (docs/concept.md, "Every answer counts").
import { takeUp } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { goOut, asks } from './go-out.js';
import { arriveHome } from './rooms.js';
import { LINES } from './stairs-lines.js';
import PHRASINGS from './stairs-phrasings.js';
import { OFF, PLAY_STAND as ROOM_STAND, ON_MAT, LIE, SIT, UNDER_PLATFORM, BY_PLATFORM, stairsFor, STAIR_PICTURES as P, STAIR_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);

// at: what the speaker points at (src/play/visit.js, ctx.say).
const tell = (ctx, key, who = null, vars = {}, at = null) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t, { at }) : ctx.anyone(t, undefined, { at });
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');

// ---------- The steps

// A step is known by how many blocks it should have (k, 1 to n); `has` is how many it has now.
const stepId = (k) => `step-${k}`;
const slotId = (i) => `slot-${i}`;
const kOf = (id) => Number(id.split('-')[1]);
const lying = (ctx) => ctx.v.steps.filter((t) => t.slot === null);
const freeSlots = (ctx) => ctx.v.row.map((k, i) => (k === null ? i : null)).filter((i) => i !== null);
const inOrder = (ctx) => ctx.v.row.every((k, i) => k === i + 1);
const stepAt = (ctx, i) => ctx.v.steps[ctx.v.row[i] - 1];
const height = (ctx, i) => stepAt(ctx, i).has;

// The step k stands up at place i.
async function standUp(ctx, k, i, ms = 450) {
  const v = ctx.v, t = v.steps[k - 1], g = v.g;
  await ctx.stage.move(stepId(k), g.tower(i, t.has), ms);
  ctx.stage.remove(stepId(k));
  await ctx.stage.add(stepId(k), P.stair(t.colour, t.has), g.tower(i, t.has), { size: SIZE.stair(t.has), layer: 'things', scale: g.s });
  t.slot = i;
  v.row[i] = k;
}
// Somebody carries a fallen step to place i (who carries rotates, the player's character too).
async function carry(ctx, k, i) {
  const v = ctx.v, who = ctx.brings('steps');
  await ctx.stage.walk(ctx.character(who), { x: LIE[v.steps[k - 1].lie].x, y: ROOM_STAND.player.y }, 600);
  await Promise.all([standUp(ctx, k, i, 600), ctx.stage.walk(ctx.character(who), v.g.foot, 600)]);
  await ctx.stage.walk(ctx.character(who), ROOM_STAND[who], 600);
}
// The steps still lying stand up in the free places, the smallest first.
async function standRest(ctx) {
  for (const i of freeSlots(ctx)) {
    const t = lying(ctx).sort((a, b) => a.k - b.k)[0];
    if (!t) return;
    await carry(ctx, t.k, i);
  }
}
// The step at place j moves forward to place i; the ones between move one place back.
async function forward(ctx, j, i) {
  const v = ctx.v, row = [...v.row], k = row[j];
  row.splice(j, 1);
  row.splice(i, 0, k);
  v.row = row;
  await Promise.all(row.map((kk, p) => { v.steps[kk - 1].slot = p; return ctx.stage.move(stepId(kk), v.g.tower(p, v.steps[kk - 1].has), 500); }));
}

// ---------- Climbing

const climbTo = (ctx, who, i, ms = 450) => ctx.stage.walk(ctx.character(who), ctx.v.g.on(i, height(ctx, i)), ms);
async function climbDown(ctx, who, from) {
  for (let i = from; i >= 0; i--) await climbTo(ctx, who, i, 300);
  await ctx.stage.walk(ctx.character(who), ROOM_STAND[who] ?? ctx.v.g.foot, 600);
}
// Somebody climbs up step by step. Where a step is too high (it is not one more than the one before), they
// find the step that belongs there further back and move it forward. Says it once, moves the rest quietly.
async function climbAndMend(ctx, who) {
  const v = ctx.v;
  await tell(ctx, 'tryIt', who);
  await ctx.stage.walk(ctx.character(who), v.g.foot, 600);
  let said = 0;
  for (let i = 0; i < v.n; i++) {
    if (v.row[i] !== i + 1) {
      const j = v.row.indexOf(i + 1);
      if (!said) {
        await ctx.say(who, L().tooHigh, { at: stepId(v.row[i]) });
        await ctx.say(who, L().smallerForward, { at: stepId(i + 1) });
      }
      said += 1;
      await forward(ctx, j, i);
    }
    await climbTo(ctx, who, i);
  }
  await tell(ctx, 'nowStairs', who);
  await climbDown(ctx, who, v.n - 1);
}

// Rings round the blocks of the step at place i, for counting them (one invisible mark per block).
async function marks(ctx, i) {
  const v = ctx.v, ids = [];
  for (let j = 0; j < height(ctx, i); j++) {
    const id = `mark-${i}-${j}`;
    await ctx.stage.add(id, '', v.g.block(i, j), { size: SIZE.mark(v.g.s), layer: 'front' });
    ids.push(id);
  }
  return ids;
}
async function countStep(ctx, who, i) {
  const ids = await marks(ctx, i);
  await ctx.count(who, ids);
  for (const id of ids) ctx.stage.remove(id);
  // Counting ends by saying the total.
  await ctx.say(who, L().blocksTotal(ids.length));
}

// ---------- Blocks on and off the top step

// The top step gets one block more (from under the platform) or one less (back under the platform).
async function blockOn(ctx) {
  const v = ctx.v, i = v.n - 1, t = stepAt(ctx, i), id = `loose-${v.loose++}`;
  await ctx.stage.add(id, P.stair(t.colour, 1), UNDER_PLATFORM, { size: SIZE.stair(1), layer: 'things', scale: v.g.s });
  await ctx.stage.move(id, v.g.block(i, t.has), 350);
  ctx.stage.remove(id);
  t.has += 1;
  ctx.stage.change(stepId(t.k), P.stair(t.colour, t.has));
  await ctx.stage.move(stepId(t.k), v.g.tower(i, t.has), 120);
}
async function blockOff(ctx, ms = 350) {
  const v = ctx.v, i = v.n - 1, t = stepAt(ctx, i), id = `loose-${v.loose++}`;
  if (t.has <= 1) return;
  t.has -= 1;
  ctx.stage.change(stepId(t.k), P.stair(t.colour, t.has));
  await ctx.stage.move(stepId(t.k), v.g.tower(i, t.has), 120);
  await ctx.stage.add(id, P.stair(t.colour, 1), v.g.block(i, t.has), { size: SIZE.stair(1), layer: 'things', scale: v.g.s });
  await ctx.stage.move(id, UNDER_PLATFORM, ms);
  ctx.stage.remove(id);
}
// Who gets the blocks from under the platform: it rotates, the player's character too.
async function whoFetches(ctx) {
  const who = ctx.brings('blocks');
  if (who === 'player') await talk(ctx, 'getBlocksMine');
  else await tell(ctx, 'getBlocks', who);
  return who;
}
async function fetchBlocks(ctx, who, count) {
  const v = ctx.v;
  await ctx.stage.walk(ctx.character(who), BY_PLATFORM, 700);
  await ctx.stage.walk(ctx.character(who), v.g.foot, 700);
  for (let j = 0; j < count; j++) await blockOn(ctx);
  await ctx.stage.walk(ctx.character(who), ROOM_STAND[who], 600);
}
// Before the climb the top step is whole again, whatever happened before.
async function mendTop(ctx) {
  const v = ctx.v, t = v.steps[v.n - 1];
  while (t.has < t.k) await blockOn(ctx);
  while (t.has > t.k) await blockOff(ctx, 200);
}

// ---------- The events

const events = {};

// Stand the steps up from small to big (M2 do, the main task), which step goes here (M2 recognize), or the guest
// stands them up and says every step is higher than the one before (M2 check). The levels down are help within the
// visit: the guest climbs up and finds a step that is crooked, and the child says which step goes there; still not
// in order, two steps are compared side by side; for the youngest Piko stands the smallest step first.
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : ctx.friend());
const pikoRole = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const firstWrong = (ctx) => ctx.v.row.findIndex((k, i) => k !== i + 1);
events['build-stairs.order'] = {
  async show(ctx) {
    await tell(ctx, 'eachStep');
    return { builder: ctx.roles.includes('guest') ? 'guest' : null, vars: { things: L().things.steps } };
  },
  async prepare(ctx, type) {
    const v = ctx.v;
    if (type === 'M2:check') {
      // The guest stands them up, from small to big, but maybe two neighbours swapped (right about half the time).
      const g = guestRole(ctx);
      ctx.facts.ordered = ctx.guestRight();
      await tell(ctx, 'guestBuilds', g);
      const order = [...Array(v.n).keys()].map((i) => i + 1);
      if (!ctx.facts.ordered) { const i = Math.floor(ctx.random() * (v.n - 1)); [order[i], order[i + 1]] = [order[i + 1], order[i]]; }
      for (const [i, k] of order.entries()) await standUp(ctx, k, i, 300);
      return;
    }
    if (type === 'M2:do') {
      // Level 3 as the start for the youngest: Piko stands the smallest step first.
      if (ctx.plan.group === 'little') { await tell(ctx, 'smallestFirst', pikoRole(ctx)); await carry(ctx, 1, 0); }
      return;
    }
    // From four steps on, the smallest one stands already, so three are left to choose from.
    if (v.n >= 4) {
      await tell(ctx, 'smallestFirst');
      await carry(ctx, 1, 0);
    }
    ctx.facts.at = freeSlots(ctx)[0];
    ctx.stage.point?.(slotId(ctx.facts.at));
  },
  questions: {
    'M2:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => lying(ctx).map((t) => stepId(t.k)), targets: () => freeSlots(ctx).map(slotId),
        until: () => !lying(ctx).length,
        onFeed: async (id, target) => { await standUp(ctx, kOf(id), kOf(target), 300); },
      },
      check: () => inOrder(ctx),
    }),
    // Asked after prepare: the place it is about is the first free one.
    'M2:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: lying(ctx).map((t) => stepId(t.k)) },
      correct: stepId((ctx.facts.at ?? freeSlots(ctx)[0]) + 1),
      say: (id) => L().colourSay[ctx.v.steps[kOf(id) - 1].colour], pointAt: (id) => id,
    }),
    'M2:check': (ctx) => (ctx.facts.builder === 'guest' ? {
      who: 'guest', claim: ctx.pick(L().stairsClaim), answer: { kind: 'yesno' }, correct: ctx.facts.ordered, say: (yes) => L().stairsSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    const byHand = result?.mine && result.type === 'M2:do' && !result.none;
    if (result?.type === 'M2:recognize' && result.value) {
      // The step the child picked (or the one a friend said) stands here; the others stand up after it.
      await carry(ctx, kOf(result.value), ctx.facts.at);
      await tell(ctx, 'restSteps');
    } else if (!byHand && result?.type !== 'M2:check') await tell(ctx, 'together');
    await standRest(ctx);
    if (inOrder(ctx)) {
      if (!(result && ctx.agreed)) await tell(ctx, 'looksLikeStairs');
      return;
    }
    const piko = pikoRole(ctx);
    if (byHand) {
      // Level 1: the guest climbs up to the first crooked step and says so; the child says which step goes there.
      const g = guestRole(ctx), i = firstWrong(ctx);
      await ctx.stage.walk(ctx.character(g), v.g.foot, 600);
      for (let j = 0; j < i; j++) await climbTo(ctx, g, j, 350);
      await tell(ctx, 'crooked', g, {}, stepId(v.row[i]));
      if (i > 0) await climbDown(ctx, g, i - 1); else await ctx.stage.walk(ctx.character(g), ROOM_STAND[g], 600);
      await tell(ctx, 'whichHere', piko, {}, slotId(i));
      const picked = await ctx.stage.answer({ kind: 'pick', ids: v.row.slice(i).map(stepId), wait: 15000 });
      if (picked) {
        await ctx.say('player', L().colourSay[v.steps[kOf(picked) - 1].colour]);
        await ctx.say(piko, takeUp(ctx, picked));
        await forward(ctx, v.row.indexOf(kOf(picked)), i);
      }
      // Level 2: still not in order: two steps side by side, counted; the smaller one goes forward.
      if (!inOrder(ctx)) {
        await ctx.lookTogether();
        const w = firstWrong(ctx), j = v.row.indexOf(w + 1);
        await countStep(ctx, piko, w);
        await countStep(ctx, piko, j);
        await ctx.say(piko, L().smallerForward, { at: stepId(w + 1) });
        await forward(ctx, j, w);
      }
    }
    // Then somebody climbs up step by step, and any step still too high is moved.
    await climbAndMend(ctx, byHand ? piko : ctx.shower());
    if (result?.type === 'M2:check' && !ctx.facts.ordered) await tell(ctx, 'stairsMistake', 'guest');
  },
};

// The top step wobbles, and blocks roll under the platform. It needs one more than the step before: how many is that
// (N9 predict)? It needs n and has m: how many are missing (N15 recognize)?
events['build-stairs.short'] = {
  async show(ctx) {
    const v = ctx.v, top = v.n - 1, t = stepAt(ctx, top);
    const d = 1 + Math.floor(ctx.random() * Math.min(v.n - 1, 3));
    const who = ctx.friend();
    await tell(ctx, 'tryTop', who);
    await ctx.stage.walk(ctx.character(who), v.g.foot, 600);
    for (let i = 0; i < top; i++) await climbTo(ctx, who, i, 350);
    await ctx.say(who, ctx.pick(L().wobbles));
    for (let j = 0; j < d; j++) await blockOff(ctx, 500);
    await climbDown(ctx, who, top - 1);
    await ctx.anyone(L().rolled(d));
    return { k: t.k, m: t.has, d, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.blocks } };
  },
  questions: {
    'N9-more:predict': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.k, ctx.facts.shift ?? 1, { min: ctx.facts.m + 1, max: 7 }) },
      correct: ctx.facts.k, say: (x) => L().needSay(x), pointAt: () => stepId(ctx.facts.k), vars: { n: ctx.facts.k - 1 },
      // "This step has 3 blocks": the one who asks points at the step that is there.
      askAt: stepId(ctx.v.row[ctx.v.n - 2]),
    }),
    'N15:recognize': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.d, ctx.facts.shift ?? 1, { min: 1, max: 5 }) },
      correct: ctx.facts.d, say: (x) => L().missingSay(x), pointAt: () => stepId(ctx.facts.k), vars: { n: ctx.facts.k, m: ctx.facts.m },
      askAt: stepId(ctx.v.row[ctx.v.n - 1]),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { k, m } = ctx.facts, top = v.n - 1;
    // As many blocks as the child said go on: up to the number said (N9), or the number said more (N15).
    let total = k;
    if (result?.mine && typeof result.value === 'number') total = result.type === 'N9-more:predict' ? result.value : m + result.value;
    total = Math.max(m, Math.min(total, 9));
    const fetcher = await whoFetches(ctx);
    await fetchBlocks(ctx, fetcher, total - m);
    if (total === k) {
      if (!(result && ctx.agreed)) await tell(ctx, 'fitsNow');
      return;
    }
    // Somebody counts the step before and this one, and takes some off or fetches the rest.
    const who = ctx.shower();
    await countStep(ctx, who, top - 1);
    await countStep(ctx, who, top);
    await ctx.say(who, L().oneMore(k), { at: { before: stepId(v.row[top - 1]), it: stepId(v.row[top]) } });
    if (total > k) {
      await ctx.say(who, L().tooManyBlocks(total - k));
      while (stepAt(ctx, top).has > k) await blockOff(ctx);
    } else {
      await ctx.say(who, L().tooFewBlocks(k - total));
      await fetchBlocks(ctx, who, k - total);
    }
    await tell(ctx, 'fitsNow', who);
  },
};

// The staircase stands: everybody climbs up onto the platform and jumps down onto the mat, one after the other.
// (Counting the steps on the way up is gone: 15 of the flow of 10 December 2026.)
async function climbAndJump(ctx) {
  const v = ctx.v;
  await standRest(ctx);
  if (!inOrder(ctx)) await climbAndMend(ctx, pikoRole(ctx));
  await mendTop(ctx);
  await tell(ctx, 'standsNow');
  const first = ctx.friend();
  await tell(ctx, 'upWeGo', first);
  for (const r of [first, ...ctx.roles.filter((x) => x !== first)]) {
    await ctx.stage.walk(ctx.character(r), v.g.foot, 500);
    for (let i = 0; i < v.n; i++) await climbTo(ctx, r, i, 260);
    await ctx.stage.walk(ctx.character(r), v.g.top, 300);
    await ctx.stage.walk(ctx.character(r), SIT[r] ?? SIT.guest, 500);
  }
  v.up = true;
  await tell(ctx, 'upTop');
  // And down onto the mat: everybody jumps, one after the other.
  await tell(ctx, 'jumpNow');
  for (const r of [first, ...ctx.roles.filter((x) => x !== first)]) {
    await ctx.stage.walk(ctx.character(r), ON_MAT[r] ?? ON_MAT.guest, 450);
    ctx.stage.gesture?.(ctx.character(r), 'hop');
  }
  v.jumped = true;
  await tell(ctx, 'landed');
}

// ---------- Arriving and going on

export default {
  activity: 'build-stairs',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const n = ctx.world?.steps ?? 3, g = stairsFor(n);
    // Every step has its own colour; they lie on the floor in a mixed order.
    const colours = [0, 1, 2, 3, 4].map((c) => [ctx.random(), c]).sort((a, b) => a[0] - b[0]).map(([, c]) => c);
    const lie = [...Array(n).keys()].map((i) => [ctx.random(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
    ctx.v = {
      n, g, row: Array(n).fill(null), loose: 0, up: false, jumped: false,
      steps: Array.from({ length: n }, (_, j) => ({ k: j + 1, has: j + 1, colour: colours[j], slot: null, lie: lie[j] })),
    };
    await arriveHome(ctx);
    stage.backdrop();
    for (let i = 0; i < n; i++) await stage.add(slotId(i), '', g.slot(i), { size: g.slotSize, layer: 'things' });
    for (const t of ctx.v.steps) await stage.add(stepId(t.k), P.stair(t.colour, t.k, true), LIE[t.lie], { size: SIZE.stair(t.k, true), layer: 'things', scale: g.s });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), ROOM_STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
  },
  // The level up (one block more, N9 and N15): from 5, once the order is known.
  leaveOut: (ctx, event) => event === 'build-stairs.short' && ['little', 'middle'].includes(ctx.plan.group),
  async end(ctx) {
    const { stage, v } = ctx;
    await climbAndJump(ctx);
    // Going on: everybody is down on the mat after the jump, and out we go (the climb always comes, but the end
    // does not rely on it: whoever is still up climbs down). When Piko asks whether we go out again, she asks once
    // everybody is down.
    const asking = asks(ctx);
    if (v.up && !asking) await talk(ctx, 'moveOn');
    for (const r of ctx.roles) {
      if (!v.up || v.jumped) break;
      await stage.walk(ctx.character(r), v.g.top, 400);
      await climbDown(ctx, r, v.n - 1);
    }
    await goOut(ctx, v.up ? null : () => talk(ctx, 'moveOn'), asking);
  },
  events,
};
