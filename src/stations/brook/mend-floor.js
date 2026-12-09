// Mending the floor (content/model/activities.js): the bridge at the brook from Eulentour W1, the floor part,
// kept small (docs/station-plans.md, the brook). The flood took boards out of the floor. Which board reaches
// across both beams? One board is this wide: how many fit into the hole? As many come out of the box as the
// child says, and the child lays them in. Up to the hole there were some already: how many with the new ones?
// Then everybody walks onto the bridge: can you go to the fourth board?
//
// Nobody judges an answer. Every answer plays out: the board the child picks is tried, as many boards come as
// the child says, the child's character goes to the board the child taps. Afterwards somebody shows how it is
// (docs/concept.md, "Every answer counts").
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { SLATS, BOARDS, STAND, OFF, SLOT, SHELF, BOX, BOARD, ON, PICTURES, SIZE } from './scene.js';

const L = () => linesFor(LINES);
const MOVE = 360;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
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

// A long and a short board. Which one reaches across both beams? The chosen one is tried over the hole.
events['mend-floor.board'] = {
  async show(ctx) {
    const longFirst = ctx.random() < 0.5;
    const long = await newBoard(ctx, SHELF[longFirst ? 0 : 1]);
    const short = await newBoard(ctx, SHELF[longFirst ? 1 : 0], 'short');
    await tell(ctx, 'twoBoards');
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
    const who = ctx.shower();
    // The board the child chose is tried first.
    const first = result?.value ?? f.long;
    if (!ctx.checking) await ctx.say(who, L().tryIt);
    if (first === f.short) {
      await ctx.stage.move(f.short, probe, MOVE);
      await ctx.say(who, L().tooShort);
      await ctx.stage.move(f.short, { x: probe.x, y: probe.y + 140 }, 500);
      await ctx.say(who, L().takeLong);
    }
    ctx.stage.remove(f.short);
    await ctx.stage.move(f.long, probe, MOVE);
    await ctx.say(who, L().reaches);
    await ctx.stage.move(f.long, SHELF[0], MOVE);
    ctx.floor.model = f.long;
  },
};

// One board is this wide. How many fit into the hole? As many come out of the box as the answer says, and the
// child lays them in. Then it shows: a hole left, or boards left over.
events['mend-floor.measure'] = {
  async show(ctx) {
    const f = ctx.floor;
    const model = f.model ?? floorId(f.hole[0] - 1);
    ctx.stage.point?.(model);
    await tell(ctx, 'oneWide');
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
    const fetcher = ctx.checking ? ctx.shower() : ctx.friend();
    await ctx.say(fetcher, L().getN(k));
    for (let i = 0; i < k; i++) f.loose.push(await newBoard(ctx, { x: SHELF[i % 6].x + Math.floor(i / 6) * 20, y: SHELF[i % 6].y - Math.floor(i / 6) * 20 }));
    // The child lays them in; when nothing happens for a while, a friend does.
    await ctx.say(ctx.friend(), ctx.pick(L().layIn));
    await ctx.stage.answer(laySpec(ctx, 15000));
    if (open(ctx).length && f.loose.length) {
      await ctx.say(ctx.friend(), L().iLay);
      while (open(ctx).length && f.loose.length) await layIn(ctx, f.loose[0], open(ctx)[0]);
    }
    const who = ctx.shower();
    if (open(ctx).length) {
      // Too few: there is still a hole. Somebody counts the places left and fetches them.
      const left = open(ctx);
      await ctx.say(who, L().stillHole);
      await ctx.say(who, L().fetchMore(left.length));
      for (const i of left) await layIn(ctx, await newBoard(ctx, SHELF[0]), i);
      await ctx.say(who, L().holeFits(n));
    } else if (f.loose.length) {
      // Too many: the boards left over go back into the box.
      await ctx.say(who, L().leftOverBoards(f.loose.length));
      for (const id of [...f.loose]) await back(ctx, id);
      await ctx.say(who, L().holeFits(n));
    }
    await ctx.anyone(L().floorWhole);
  },
};

// Up to the hole there were some boards already. With the new ones, how many are there up to the end of it?
// Somebody counts on from the last old board (Eulentour boden.zaehleWeiter).
events['mend-floor.count-on'] = {
  async show(ctx) {
    const f = ctx.floor, n = f.hole[0], k = f.hole.length;
    for (let i = 0; i < n; i++) ctx.stage.point?.(floorId(i));
    await ctx.anyone(L().upToHole(n));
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
    const { n, total } = ctx.facts, f = ctx.floor;
    if (result && !ctx.agreed) {
      const who = ctx.shower();
      ctx.stage.point?.(floorId(n - 1));
      await ctx.say(who, L().numberSay(n));
      await ctx.count(who, f.hole.map((i) => f.laid[i]), { from: n + 1 });
      await ctx.say(who, L().togetherIs(total));
    } else await ctx.anyone(L().togetherIs(total));
  },
};

// On the mended bridge: a friend stands on one board and asks the child to go to another, counted from the
// start (Eulentour hin.ich, hin.geh).
events['mend-floor.cross'] = {
  async show(ctx) {
    const a = 1, b = 2 + Math.floor(ctx.random() * 3);
    const friend = ctx.friend();
    await ctx.stage.walk(ctx.character(friend), ON[a], 1200);
    await ctx.say(friend, L().standOn(a));
    return { a, b, friend };
  },
  questions: {
    // Only the child is asked: the child's character goes there.
    'N11:apply': (ctx) => ({
      childOnly: true, who: ctx.facts.friend, vars: { place: L().placeBoard(ctx.facts.b) },
      answer: { kind: 'pick', ids: Array.from({ length: BOARDS }, (_, i) => boardAt(ctx, i)) },
      correct: boardAt(ctx, ctx.facts.b), say: () => L().thisBoard, pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { b } = ctx.facts;
    const ids = Array.from({ length: BOARDS }, (_, i) => boardAt(ctx, i));
    const chosen = result?.mine && result.value ? ids.indexOf(result.value) : b;
    // The child's character goes where the child tapped.
    await ctx.stage.walk(ctx.character('player'), ON[chosen], 1200);
    if (result && !ctx.agreed && chosen !== b) {
      const who = ctx.shower();
      for (let i = 0; i <= b; i++) {
        ctx.stage.point?.(ids[i]);
        await ctx.say(who, L().countBoard(i));
      }
      await ctx.say(who, L().isBoard(b));
      await ctx.stage.walk(ctx.character('player'), ON[b], 1200);
    } else if (!result) await ctx.say(ctx.facts.friend, L().isBoard(b));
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
