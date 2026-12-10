// Two ducks share (station 2c of the flow of 10 December 2026, plans/grober-verlauf-stationen.md and
// plans/pond-share-two-report.md). The problem: the crumbs in the bag should go fairly to the two ducks at the
// bank. The child's sub-task: share them out by hand (N12:do), or say whether the guest shared them fairly
// (N12:check, the second perspective, right about half the time). Crumbs that are not the same on both heaps
// show it: the duck with fewer paddles over, the guest notices, both heaps are counted together and the child
// makes it fair. Piko brings it together: "Two ducks, two crumbs each. One is left over." When the child's
// sharing is not fair, the levels down help within the visit: the guest notices and the child shares once more,
// then one for you, one for you, taking turns, then Piko gives the first round and the child goes on.
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, SIZE, BAG, AT_BANK, atBank } from './scene.js';
import { L, text, newId, guestSays, pikoSays, countTogether, swimTo, arrive, leave } from './ducks.js';

const IDLE = 15000;

// Where crumb i of a duck's heap lies: in front of the duck, on the bank side, in small rows of three.
const heapPlace = (duckAt, i) => ({ x: duckAt.x - 26 + (i % 3) * 26, y: AT_BANK - 58 - Math.floor(i / 3) * 22 });

const heaps = (ctx) => ctx.pond.heaps;
const fair = (ctx) => { const [a, b] = ctx.pond.ducks.map((d) => heaps(ctx)[d].length); return a === b; };
// The duck with more and the one with fewer.
const bigger = (ctx) => { const [a, b] = ctx.pond.ducks; return heaps(ctx)[a].length >= heaps(ctx)[b].length ? a : b; };
const smaller = (ctx) => ctx.pond.ducks.find((d) => d !== bigger(ctx));

// Moves a crumb onto a duck's heap (from the board or from the other heap).
async function toHeap(ctx, id, duck) {
  const p = ctx.pond;
  p.board = p.board.filter((x) => x !== id);
  for (const d of p.ducks) heaps(ctx)[d] = heaps(ctx)[d].filter((x) => x !== id);
  const heap = heaps(ctx)[duck];
  heap.push(id);
  await ctx.stage.move(id, heapPlace(ctx.stage.where(duck), heap.length - 1), 320);
  await tidy(ctx);
}
// A heap that gave one away closes up again.
async function tidy(ctx) {
  for (const d of ctx.pond.ducks) {
    const at = ctx.stage.where(d);
    await Promise.all(heaps(ctx)[d].map((id, i) => ctx.stage.move(id, heapPlace(at, i), 150)));
  }
}
async function toBag(ctx, id) {
  const p = ctx.pond;
  p.board = p.board.filter((x) => x !== id);
  for (const d of p.ducks) heaps(ctx)[d] = heaps(ctx)[d].filter((x) => x !== id);
  await ctx.stage.move(id, BAG, 320);
  ctx.stage.remove(id);
  await tidy(ctx);
}

// The crumbs on the heaps go back onto the board, for sharing once more.
async function backToBoard(ctx) {
  const p = ctx.pond;
  for (const d of p.ducks) for (const id of [...heaps(ctx)[d]]) {
    heaps(ctx)[d] = heaps(ctx)[d].filter((x) => x !== id);
    p.board.push(id);
  }
  await Promise.all(p.board.map((id, i) => ctx.stage.move(id, boardPlace(i), 220)));
}
const boardPlace = (i) => ({ x: 720 - 96 + (i % 5) * 48, y: 360 - 24 + Math.floor(i / 5) * 48 });

// The guest shares one for you, one for you. fairly: right; otherwise the last crumb goes to the first duck
// too (a typical child's mistake: one more than the other).
async function guestShares(ctx, fairly) {
  const p = ctx.pond;
  await guestSays(ctx, L().guestShares, { a: p.ducks[0], b: p.ducks[1] });
  // Fairly: round by round, a crumb for each, as long as a whole round is left (the second of a round always comes).
  for (let i = 0; fairly ? (i % 2 ? p.board.length > 0 : p.board.length >= 2) : p.board.length > 0; i++) await toHeap(ctx, p.board[0], p.ducks[i % 2]);
  // Wrong with an even number: it came out the same, so one went across after all.
  if (!fairly && fair(ctx)) await toHeap(ctx, heaps(ctx)[p.ducks[1]][0], p.ducks[0]);
}

// The child shares by hand: drag a crumb to a duck, tap a crumb and then a duck, or just tap a duck. Over when
// the board is empty, or when both heaps are the same and fewer than two are left.
const shareSpec = (ctx) => ({
  kind: 'feed', wait: IDLE, things: () => [...ctx.pond.board], targets: () => [...ctx.pond.ducks],
  onFeed: (id, duck) => toHeap(ctx, id, duck),
  until: () => !ctx.pond.board.length || (fair(ctx) && ctx.pond.board.length < 2),
});

// Making it fair: a crumb from the bigger heap goes to the smaller one, or into the bag when they are only one
// apart (then the bag glows as the destination). Nothing happens for a while: Piko shows it.
async function evenOut(ctx) {
  for (let round = 0; round < 6 && !fair(ctx); round++) {
    const from = bigger(ctx), to = smaller(ctx), gap = heaps(ctx)[from].length - heaps(ctx)[to].length;
    const target = gap === 1 ? 'bag' : to;
    const got = await ctx.stage.answer({ kind: 'feed', wait: IDLE, things: () => [...heaps(ctx)[from]], targets: () => [target],
      onFeed: (id) => (target === 'bag' ? toBag(ctx, id) : toHeap(ctx, id, to)), until: () => fair(ctx) || heaps(ctx)[bigger(ctx)].length - heaps(ctx)[smaller(ctx)].length !== gap });
    if (got === null) {
      const id = heaps(ctx)[from].at(-1);
      if (target === 'bag') { await toBag(ctx, id); await pikoSays(ctx, L().showBag(heaps(ctx)[to].length), 'bag'); } else { await toHeap(ctx, id, to); if (fair(ctx)) await pikoSays(ctx, L().showGive(heaps(ctx)[to].length), { from, to }); }
    }
  }
}

const events = {};

events['share-crumbs.share'] = {
  async show(ctx) {
    const p = ctx.pond;
    // By age group (plans/pond-share-two-report.md): 2 or 4 crumbs that share out exactly; from about 5½ 4 to 7,
    // even and odd about half and half, so sometimes one is left over.
    // The level up (from about 5½): an odd number, and one is left over; before that it shares out exactly.
    const big = ['big', 'school'].includes(ctx.plan.group);
    const c = big ? [5, 7, 4, 6][Math.floor(ctx.random() * 4)] : [2, 4][Math.floor(ctx.random() * 2)];
    p.food = 'crumbs';
    p.heaps = Object.fromEntries(p.ducks.map((d) => [d, []]));
    await guestSays(ctx, text(ctx, 'crumbsLeft'));
    for (let i = 0; i < c; i++) {
      const id = newId(ctx, 'crumb');
      await ctx.stage.add(id, `<g transform="scale(.7)">${PICTURES.bread(p.shape++)}</g>`, BAG, { size: SIZE.bread, layer: 'front' });
      await ctx.stage.move(id, boardPlace(i), 220);
      p.board.push(id);
    }
    return { c, right: ctx.guestRight() };
  },
  questions: {
    'N12:do': (ctx) => ({ answer: shareSpec(ctx), check: () => fair(ctx) }),
    // The guest shares first and says both have the same; right about half the time.
    'N12:check': (ctx) => ({ claim: text(ctx, 'claimShared'), answer: { kind: 'yesno' }, correct: ctx.facts.right, say: (v) => L().right(v), before: () => guestShares(ctx, ctx.facts.right) }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts, type = result?.type;
    // Nothing shared yet (no question here, or the child did nothing): the guest shares out fairly.
    if (p.ducks.every((d) => !heaps(ctx)[d].length)) await guestShares(ctx, true);
    // The child stopped with crumbs left for another round: the guest goes on, one for you, one for you.
    if (p.board.length >= 2) await guestShares(ctx, true);
    // A doubted claim is tried out like a believed one: the heaps are counted only when the ducks show they are
    // not the same (the user's feedback of 10 December 2026: count only when it is needed).
    if (type === 'N12:check') ctx.invited = false;
    if (!fair(ctx) && result?.mine && type === 'N12:do') {
      // The levels down, help within the visit. Level 1: the ducks show it, the guest notices, and the crumbs
      // come back onto the board: the child shares once more (not scored).
      ctx.stage.nod?.(smaller(ctx));
      await guestSays(ctx, L().noticeMore, { more: bigger(ctx), fewer: smaller(ctx) });
      await backToBoard(ctx);
      await pikoSays(ctx, L().shareAgain);
      await ctx.stage.answer(shareSpec(ctx));
      if (!fair(ctx)) {
        // Level 2: one for you, one for you, taking turns.
        await backToBoard(ctx);
        await pikoSays(ctx, L().takeTurns, { a: p.ducks[0], b: p.ducks[1] });
        await ctx.stage.answer(shareSpec(ctx));
      }
      if (!fair(ctx)) {
        // Level 3: Piko gives the first round, and the child goes on.
        await backToBoard(ctx);
        await pikoSays(ctx, L().firstRound, { a: p.ducks[0], b: p.ducks[1] });
        for (const d of p.ducks) if (p.board.length) await toHeap(ctx, p.board[0], d);
        await ctx.stage.answer(shareSpec(ctx));
      }
      if (p.board.length >= 2) await guestShares(ctx, true);
    }
    if (!fair(ctx)) {
      // The ducks look at their heaps; the one with fewer paddles over to the other heap.
      ctx.stage.nod?.(smaller(ctx));
      await guestSays(ctx, L().noticeMore, { more: bigger(ctx), fewer: smaller(ctx) });
      // Both heaps are counted together, the child counts by hand and Piko counts along.
      for (const d of p.ducks) {
        if (!heaps(ctx)[d].length) { await pikoSays(ctx, L().noCrumbs, d); continue; }
        await countTogether(ctx, [...heaps(ctx)[d]]);
        await pikoSays(ctx, L().crumbsN(heaps(ctx)[d].length));
      }
      if (type === 'N12:check' && !f.right) await guestSays(ctx, L().mistake.shared, { it: bigger(ctx) });
      await pikoSays(ctx, L().makeFair);
      await evenOut(ctx);
    }
    // Both eat at the same time, peck by peck, and finish together.
    const each = heaps(ctx)[p.ducks[0]].length;
    for (let i = 0; i < each; i++) {
      for (const d of p.ducks) { const id = heaps(ctx)[d].pop(); ctx.stage.nod?.(d); ctx.stage.remove(id); }
      await ctx.stage.wait(300);
    }
    await guestSays(ctx, L().sameTime);
    const left = p.board.length;
    if (left) {
      await guestSays(ctx, L().noticeLeft(left));
      await pikoSays(ctx, L().keepIt);
      for (const id of [...p.board]) await toBag(ctx, id);
    }
    await pikoSays(ctx, L().shareResult(each, f.c - 2 * each));
  },
};

export default {
  activity: 'share-crumbs',
  // The words the questions fill in: the crumbs ({things} in "Share out the {things}").
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.crumbWords])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    await arrive(ctx, 2, { line: 'arriveTwo' });
    // The two swim to the bank, side by side, each in front of its own place.
    await swimTo(ctx, ctx.pond.ducks, atBank(2));
  },
  end: leave,
  events,
};
