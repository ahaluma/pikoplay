// Pretzels for the way (station 1a), as a ladder of "one for each" (src/stations/one-each.js,
// plans/hauptaufgabe-stufen-konzept.md): the morning at the signpost, and everybody should get one pretzel. The main
// task: the child puts pretzels on the bench, one for each of us, and then everybody takes one (or the guest puts
// some out first and asks whether it is enough). When it does not fit: how many are we, then counting us together,
// then each of us gets theirs. We are always three; somebody walking along (who-comes-along.js) comes above it.
import { PARTNER } from '../../core/cast.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { BENCH_PLACES, MORNING, MORNING_SIZE } from './scene.js';
import { L, cards, weAre, row, rowRoles, piko, guest, one, callName, without, handed, handOf, pretzelBag, arrive, setOff } from './morning.js';
import { oneEachScene } from '../one-each.js';

// Where the k-th pretzel lies on the bench: four places, a fifth on top of the first.
const onBench = (k) => { const p = BENCH_PLACES[k % BENCH_PLACES.length]; return { x: p.x, y: p.y - 6 - 14 * Math.floor(k / BENCH_PLACES.length) }; };
const bagSpot = (ctx) => ctx.stage.where?.('pretzel-bag') ?? handOf(ctx, guest(ctx));

// Puts pretzels on the bench from the bag, or back into the bag, until k lie there.
async function setReady(ctx, k, from = null) {
  const x = ctx.cross;
  while (x.ready.length > k) { const id = x.ready.pop(); await ctx.stage.move(id, bagSpot(ctx), 300); ctx.stage.remove(id); x.bag += 1; }
  while (x.ready.length < k) {
    const id = `pretzel-${(x.made += 1)}`;
    x.bag = Math.max(0, x.bag - 1);
    await ctx.stage.add(id, MORNING.pretzel, from ?? bagSpot(ctx), { size: MORNING_SIZE.pretzel, layer: 'front' });
    await ctx.stage.move(id, onBench(x.ready.length), 320);
    x.ready.push(id);
  }
}

// One from the bench into the hand of somebody who has none.
async function give(ctx, role, id = null) {
  const x = ctx.cross;
  if (x.has[role] || !x.ready.length) return false;
  const take = x.ready.includes(id) ? id : x.ready[0];
  x.ready.splice(x.ready.indexOf(take), 1);
  await ctx.stage.move(take, handOf(ctx, role), 380);
  x.has[role] = take;
  return true;
}
const roleOf = (ctx, c) => rowRoles(ctx).find((r) => ctx.character(r) === c);

// The lines of the ladder, by the names src/stations/one-each.js uses.
const KEYS = { guestUnsure: 'howManyOut', getMore: 'oneMore', total: 'weAre' };
function line(ctx, key, ...args) {
  if (key === 'result') return L().result(args[0], ctx.cross.bag);
  if (key === 'noticeWaiting') {
    const lacking = without(ctx);
    return lacking.length > 1 ? L().noticeSeveral(lacking.length) : lacking[0] === PARTNER ? L().noticeMine : L().noticeOther(callName(ctx, lacking[0]) || ctx.name(lacking[0]));
  }
  const v = L()[KEYS[key] ?? key];
  return typeof v === 'function' ? v(...args) : v;
}

const scene = oneEachScene({
  async setUp(ctx) {
    await pretzelBag(ctx);
    const mid = BENCH_PLACES[1], last = BENCH_PLACES.at(-1), first = BENCH_PLACES[0];
    if (!ctx.stage.where?.('bench-spot')) await ctx.stage.add('bench-spot', '', { x: (first.x + last.x) / 2, y: mid.y }, { size: [(last.x - first.x) / 2 + 40, 30], layer: 'front' });
    return ctx.roles.length;
  },
  ready: (ctx) => ctx.cross.ready.length,
  received: (ctx) => handed(ctx),
  waiting: (ctx) => without(ctx).map((r) => ctx.character(r)),
  recipients: (ctx) => row(ctx),
  setReady,
  putOut: (ctx) => ({ kind: 'putOut', from: 'pretzel-bag', to: 'bench-spot', picture: MORNING.pretzel, max: ctx.cross.bag, onPut: (at) => setReady(ctx, ctx.cross.ready.length + 1, at) }),
  // Everybody who has none takes one from the bench: the others first, the guest last.
  async handOut(ctx) {
    for (const role of without(ctx)) if (!(await give(ctx, role))) break;
  },
  // Each who has none gets theirs from the bench, one by one; the child hands them out, and the friends help.
  async oneEach(ctx, count) {
    await setReady(ctx, without(ctx).length);
    await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...ctx.cross.ready], targets: () => without(ctx).map((r) => ctx.character(r)), onFeed: async (id, c) => { if (await give(ctx, roleOf(ctx, c), id)) await count(); }, until: () => !ctx.cross.ready.length || !without(ctx).length });
    for (const r of without(ctx)) { if (!ctx.cross.ready.length) await setReady(ctx, 1); if (await give(ctx, r)) await count(); }
  },
  piko,
  guest,
  say: (ctx, who, v, o = {}) => ctx.say(who, one(ctx, v), { keep: true, ...o }),
  line,
  callGuest: (ctx) => callName(ctx, 'guest'),
  numberSay: weAre,
  cards: (ctx, f) => cards(ctx, f.n),
});

export default {
  activity: 'pretzels',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  begin: arrive,
  end: setOff,
  events: { 'pretzels.share': scene },
};
