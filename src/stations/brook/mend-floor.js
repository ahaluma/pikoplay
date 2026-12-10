// Mending the floor (content/model/activities.js): the bridge at the brook from Eulentour W1, the floor part,
// kept small (docs/station-plans.md, the brook). The flood took boards out of the floor. Which board reaches
// across both beams? One board is this wide: how many fit into the hole? As many come out of the box as the
// child says, and the child lays them in. Up to the hole there were some already: how many with the new ones?
// Then everybody walks onto the bridge: can you go to the fourth board?
//
// Nobody judges an answer. Every answer plays out: the board the child picks is tried, as many boards come as
// the child says, the child's character goes to the board the child taps. Afterwards somebody shows how it is
// (docs/concept.md, "Every answer counts").
//
// Piko as teacher (decided 9 December 2026, plans/brook-teacher-report.md, section B): every answer is tried out,
// and the result is said after every answer. The guest tries first (lays the board across, fetches the boards,
// hops onto the new boards) and notices what does not fit; Piko asks, invites the child to count together, counts
// along and says the result. The board the child picks is tried first; the guest fetches the child's number of
// boards and the places in the hole are counted when it does not fit; the guest hops the child's number of hops
// up to the last new board; the child's character tries the new board the child taps.
import { TEACHER, PARTNER } from '../../core/cast.js';
import { HAND_WAIT_MS } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { SLATS, BOARDS, STAND, OFF, SLOT, SHELF, BOX, BOARD, ON, PICTURES, SIZE } from './scene.js';

const L = () => linesFor(LINES);
const MOVE = 360;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend(piko(ctx)));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });
// The child counts, Piko counts along (every tap anywhere is the next one).
async function countTogether(ctx, ids, { from = 1 } = {}) {
  ctx.byHand = true;
  ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids, { from });
}
// The child counts places from the left, Piko says first, second, third.
async function countPlaces(ctx, ids) {
  const who = piko(ctx);
  const say = (i) => ctx.stage.say(ctx.character(who), L().countBoard(i));
  const got = await ctx.stage.answer({ kind: 'countAlong', ids, wait: HAND_WAIT_MS, onCount: (i) => say(i - 1) });
  if (got !== null) return;
  for (const [i, id] of ids.entries()) {
    ctx.stage.point?.(id);
    await say(i);
  }
}
// A new board gives a little when somebody steps on it, and holds.
async function creak(ctx, id) {
  const at = ctx.stage.where?.(id);
  if (!at) return;
  await ctx.stage.move(id, { x: at.x, y: at.y + 4 }, 120);
  await ctx.stage.move(id, at, 120);
}
const floorId = (i) => `floor:${i}`;
const holeId = (i) => `hole:${i}`;
const open = (ctx) => ctx.floor.hole.filter((i) => !ctx.floor.laid[i]);

// ---------- Boards

async function newBoard(ctx, at, kind = 'fresh') {
  const f = ctx.floor, id = `board-${(f.next += 1)}`;
  await ctx.stage.add(id, PICTURES[kind](), BOX, { size: SIZE[kind], layer: 'things' });
  await ctx.stage.move(id, at, MOVE);
  return id;
}

// A board into place i of the hole: it covers the water there.
async function layIn(ctx, id, i) {
  const f = ctx.floor;
  f.loose = f.loose.filter((b) => b !== id);
  f.laid[i] = id;
  ctx.stage.remove(holeId(i));
  await ctx.stage.move(id, BOARD[i], MOVE);
}

async function back(ctx, id) {
  await ctx.stage.move(id, BOX, MOVE);
  ctx.stage.remove(id);
  ctx.floor.loose = ctx.floor.loose.filter((b) => b !== id);
}

// The child lays the boards in by hand: drag a board onto the hole, or tap a board and then a place.
const laySpec = (ctx, wait) => ({
  kind: 'feed', wait,
  things: () => [...ctx.floor.loose],
  targets: () => open(ctx).map(holeId),
  onFeed: (id, hole) => layIn(ctx, id, Number(hole.slice(5))),
  until: () => !open(ctx).length || !ctx.floor.loose.length,
});

// ---------- The events

const events = {};

// A long and a short board. A board has to lie on both beams, or it falls into the water: which one reaches
// across? The guest tries the board the child chose first; a short one falls into the brook and is fished out.
events['mend-floor.board'] = {
  async show(ctx) {
    const longFirst = ctx.random() < 0.5;
    const long = await newBoard(ctx, SHELF[longFirst ? 0 : 1]);
    const short = await newBoard(ctx, SHELF[longFirst ? 1 : 0], 'short');
    await tell(ctx, 'twoBoards');
    await pikoSays(ctx, L().mustLie);
    return { long, short };
  },
  questions: {
    'M1:predict': (ctx) => ({
      answer: { kind: 'pick', ids: [ctx.facts.long, ctx.facts.short].sort() },
      correct: ctx.facts.long, say: (v) => L().boardSay(v === ctx.facts.long), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, probe = { x: BOARD[ctx.floor.hole[0]].x, y: BOARD[ctx.floor.hole[0]].y };
    // The board the child chose is tried first.
    const first = result?.value ?? f.long;
    await guestSays(ctx, L().tryIt);
    if (first === f.short) {
      await ctx.stage.move(f.short, probe, MOVE);
      await ctx.stage.move(f.short, { x: probe.x, y: probe.y + 140 }, 500);
      await guestSays(ctx, L().fellIn);
      await ctx.stage.move(f.short, SHELF[1], MOVE);
      await guestSays(ctx, L().takeLong);
    }
    ctx.stage.remove(f.short);
    await ctx.stage.move(f.long, probe, MOVE);
    await pikoSays(ctx, L().reachesLong);
    await ctx.stage.move(f.long, SHELF[0], MOVE);
    ctx.floor.model = f.long;
  },
};

// One board is this wide. The guest fetches the boards: how many fit into the hole? As many come as the child
// says, and the child lays them in. A hole left or a board left over is noticed by the guest, and the places in
// the hole are counted together.
events['mend-floor.measure'] = {
  async show(ctx) {
    const f = ctx.floor;
    await guestSays(ctx, L().needBoards);
    const model = f.model ?? floorId(f.hole[0] - 1);
    ctx.stage.point?.(model);
    await tell(ctx, 'oneWide', piko(ctx));
    return { n: f.hole.length, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'M5:predict': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.n, ctx.facts.shift, { min: 1, max: 20 }) },
      correct: ctx.facts.n, say: (v) => L().holeSay(v),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.floor, n = ctx.facts.n;
    const k = result?.value ?? n;
    if (f.model) await back(ctx, f.model);
    f.model = null;
    // As many boards as the answer says come out of the box.
    await guestSays(ctx, L().getN(k));
    for (let i = 0; i < k; i++) f.loose.push(await newBoard(ctx, { x: SHELF[i % 6].x + Math.floor(i / 6) * 20, y: SHELF[i % 6].y - Math.floor(i / 6) * 20 }));
    // The child lays them in; when nothing happens for a while, the guest does.
    await pikoSays(ctx, L().layIn);
    await ctx.stage.answer(laySpec(ctx, HAND_WAIT_MS));
    if (open(ctx).length && f.loose.length) {
      await guestSays(ctx, L().iLay);
      while (open(ctx).length && f.loose.length) await layIn(ctx, f.loose[0], open(ctx)[0]);
    }
    if (open(ctx).length || f.loose.length) {
      // Too few: water still shows. Too many: a board lies on the grass. The places are counted together.
      const left = open(ctx);
      if (left.length) { ctx.stage.point?.(holeId(left[0])); await guestSays(ctx, L().noticeHole); } else await guestSays(ctx, L().noticeLeft(f.loose.length));
      await pikoSays(ctx, L().countHole);
      ctx.invited = true;
      await countTogether(ctx, f.hole.map((i) => f.laid[i] ?? holeId(i)));
      await pikoSays(ctx, L().placesSay(n));
      if (left.length) {
        await guestSays(ctx, L().fetchMore(left.length));
        for (const i of left) await layIn(ctx, await newBoard(ctx, SHELF[0]), i);
      } else {
        await guestSays(ctx, L().leftOverBoards(f.loose.length));
        for (const id of [...f.loose]) await back(ctx, id);
      }
    }
    await pikoSays(ctx, L().holeFits(n));
    await ctx.anyone(L().floorWhole);
  },
};

// The guest wants to try the new boards: it hops onto the bridge, one hop on every board, up to the last new one.
// Some old boards were there already and some new ones came: how many is that altogether (counting on)? The
// guest hops that many; if it is not at the end, or too far, Piko and the child count on from the old boards.
events['mend-floor.count-on'] = {
  async show(ctx) {
    const f = ctx.floor, n = f.hole[0], k = f.hole.length;
    await guestSays(ctx, L().hopIntro);
    return { n, k, total: n + k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N18:predict': (ctx) => ({
      vars: { n: ctx.facts.n, k: ctx.facts.k },
      answer: { kind: 'number', options: numberCards(ctx.facts.total, ctx.facts.shift, { min: 1, max: 20 }) },
      correct: ctx.facts.total, say: (v) => L().holeSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { n, k, total } = ctx.facts, f = ctx.floor;
    const hops = result?.value ?? total;
    const g = ctx.character(guest(ctx));
    await guestSays(ctx, L().hopN(hops));
    for (let i = 0; i < Math.min(hops, BOARDS); i++) await ctx.stage.walk(g, ON[i], 260);
    if (hops !== total) {
      await guestSays(ctx, hops < total ? L().notEnd : L().tooFar);
      // Counted on from the last old board: "Four." Then the child taps the new ones on.
      await pikoSays(ctx, L().countOn);
      ctx.invited = true;
      ctx.countAlongSaid = true;
      ctx.stage.point?.(floorId(n - 1));
      await pikoSays(ctx, L().numberSay(n));
      await countTogether(ctx, f.hole.map((i) => f.laid[i]), { from: n + 1 });
      await ctx.stage.walk(g, ON[total - 1], 600);
    }
    await pikoSays(ctx, L().hopsResult(n, k, total));
    await ctx.stage.walk(g, STAND[guest(ctx)] ?? STAND.guest, 800);
  },
};

// Every new board has to hold before we all go across. The guest stands on one; the child's character tries the
// new board the child taps (Eulentour hin.ich, hin.geh). A new board gives a little and holds. If the child went
// elsewhere, the guest notices that nobody tried the asked one yet, and the boards are counted from the left.
events['mend-floor.cross'] = {
  async show(ctx) {
    const hole = ctx.floor.hole;
    // The asked board is a new one, the third to the fifth.
    const can = hole.filter((i) => i >= 2 && i <= 4);
    const b = can.length ? ctx.pick(can) : hole[0];
    const others = hole.filter((i) => i !== b);
    const a = others.length ? ctx.pick(others) : 1;
    const g = guest(ctx);
    await ctx.stage.walk(ctx.character(g), ON[a], 1200);
    await creak(ctx, boardAt(ctx, a));
    await ctx.say(g, L().standOn(a), { keep: true });
    await pikoSays(ctx, L().mustHold);
    return { a, b, guest: g };
  },
  questions: {
    // Only the child is asked: the child's character goes there.
    'N11:apply': (ctx) => ({
      childOnly: true, vars: { place: L().placeBoard(ctx.facts.b) },
      answer: { kind: 'pick', ids: Array.from({ length: BOARDS }, (_, i) => boardAt(ctx, i)) },
      correct: boardAt(ctx, ctx.facts.b), say: () => L().thisBoard, pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { b } = ctx.facts;
    const ids = Array.from({ length: BOARDS }, (_, i) => boardAt(ctx, i));
    const chosen = result?.mine && result.value ? ids.indexOf(result.value) : b;
    // The child's character goes where the child tapped; a new board gives a little.
    await ctx.stage.walk(ctx.character('player'), ON[chosen], 1200);
    if (ctx.floor.hole.includes(chosen)) await creak(ctx, ids[chosen]);
    if (chosen !== b) {
      await guestSays(ctx, L().notTried(b));
      ctx.byHand = true;
      await pikoSays(ctx, L().countBoardsLeft);
      await countPlaces(ctx, ids.slice(0, b + 1));
      await ctx.stage.walk(ctx.character('player'), ON[b], 1200);
      await creak(ctx, ids[b]);
    }
    await pikoSays(ctx, L().boardHolds(b));
  },
};

// The board lying at place i of the floor: an old one, or one laid into the hole.
const boardAt = (ctx, i) => ctx.floor.laid[i] ?? floorId(i);

// ---------- Arriving and going across

export default {
  activity: 'mend-floor',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.floorWords])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx, w = ctx.world;
    // The hole starts after the boards that are still there (the state model's `before`).
    const hole = Array.from({ length: w.hole }, (_, k) => w.before + k).filter((i) => i < BOARDS);
    ctx.floor = { hole, laid: {}, loose: [], next: 0, model: null };
    stage.backdrop();
    await stage.add('box', PICTURES.box(), BOX, { size: SIZE.box, layer: 'things' });
    // The railing is whole today: red and another colour taking turns.
    const other = 1 + Math.floor(ctx.random() * 3);
    for (let i = 0; i < SLATS; i++) await stage.add(`railing:${i}`, PICTURES.slat(i % 2 ? other : 0), SLOT[i], { size: SIZE.slat, layer: 'back' });
    for (let i = 0; i < BOARDS; i++) {
      if (hole.includes(i)) await stage.add(holeId(i), PICTURES.hole(), BOARD[i], { size: SIZE.hole, layer: 'back' });
      else await stage.add(floorId(i), PICTURES.board(), BOARD[i], { size: SIZE.board, layer: 'back' });
    }
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // The flood broke the bridge (Eulentour ankommen.*, schaden.boden).
    await talk(ctx, 'arrive');
    await tell(ctx, 'damageFloor');
    // Who gets the boards out: it rotates through everybody, the player's character too (it only asks).
    const getter = ctx.brings('boards');
    if (getter === 'player') await talk(ctx, 'getBoardsMine');
    else await tell(ctx, 'getBoards', getter);
    stage.change('box', PICTURES.boxOpen());
  },
  async end(ctx) {
    const { stage } = ctx, f = ctx.floor;
    // Whatever is still open is mended before anybody walks across.
    for (const id of [...f.loose]) await back(ctx, id);
    for (const i of open(ctx)) await layIn(ctx, await newBoard(ctx, SHELF[0]), i);
    if (f.model) await back(ctx, f.model);
    stage.change('box', PICTURES.box());
    await talk(ctx, 'moveOn');
    // Everybody tries the bridge: it holds. The playground behind it is for another outing, so they walk
    // back the way they came, to the signpost.
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), ON[3 + i], 1600 + i * 250)));
    await tell(ctx, 'holds');
    await talk(ctx, 'goBack');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y })));
  },
  events,
};
