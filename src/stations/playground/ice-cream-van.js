// The ice-cream van on the playground (stations 9a and 9b of the flow of 10 December 2026,
// plans/grober-verlauf-stationen.md in the project files). It is hot, the van is there, and the children in front
// of us get their ice cream first.
//   9a "At the ice-cream van" (ice-cream-van): everybody gets a cone with ice cream, the ladder of "one for each":
//      the child gets a cone into the holder for each of us (or the guest orders and asks whether it is enough),
//      everybody takes one, and somebody without a cone or a cone left over shows how it fits; then the levels
//      below. "Three of us, three cones." Piko pays.
//   9b "More scoops" (ice-cream-scoops, from 6): the guest got more scoops than the child, and everybody should
//      have the same. How many more has the guest? The seller puts the child's number onto the child's cone; if
//      the cones still differ, the guest notices and the scoops are counted together.
// The chain of rings, who is last, how many are in front of us and sharing the scoops are struck.
//
// Nobody judges an answer. Every answer is tried out in the world; Piko says the result after every answer
// (docs/concept.md). The seller sells and gives, but says no maths.
import { PICKABLE } from '../../../content/characters.js';
import { characterName } from '../../play/visit.js';
import { oneEachScene } from '../one-each.js';
import { linesFor, fillLine, text as storyText, numberCards } from '../story.js';
import { LINES } from './van-lines.js';
import PHRASINGS from './van-phrasings.js';
import { STAND, OFF, KIDS, QUEUE_SPOT, SELLER, HOLDER, COUNTER, BENCH_SPOT, TREAT, SERVED, VAN_PICTURES as P, VAN_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const MOVE = 320;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const shuffle = (ctx, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const nameOf = (c) => characterName(c);
const me = (ctx) => ctx.character('player');
// Piko asks, counts along and says the result; the guest fetches, tries first and notices (docs/concept.md, Piko
// as teacher). Without a guest Piko does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
// After the child's answer the child counts and Piko counts along.
async function countTogether(ctx, ids) {
  ctx.byHand = true;
  ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids);
}
// The seller speaks from the van; the seller is not one of us, so the cast does not count them. No maths lines.
const sell = (ctx, text) => ctx.stage.say(ctx.v.seller, fillLine(ctx, one(ctx, text)));

// ---------- The queue: the children in front of us are served first, without a question

const isKid = (ctx, c) => ctx.v.kids.includes(c);
const kidsAhead = (ctx) => { const q = ctx.v.queue, i = q.findIndex((c) => !isKid(ctx, c)); return q.slice(0, i < 0 ? q.length : i); };
const moveUp = (ctx, ms = 800) => Promise.all(ctx.v.queue.map((c, i) => ctx.stage.walk(c, QUEUE_SPOT[i], ms)));
const ours = (ctx) => ['guest', 'player', 'piko'].filter((r) => ctx.roles.includes(r));
const queued = (ctx) => ctx.v.queue.includes(me(ctx));

async function newKid(ctx, at) {
  const v = ctx.v, c = v.pool.shift();
  v.kids.push(c);
  await ctx.stage.addCharacter(c, at, `kid${(v.kids.length - 1) % KIDS}`, { standing: true });
  return c;
}

// We go to the back of the queue, one after the other.
async function joinBack(ctx) {
  const v = ctx.v;
  if (queued(ctx)) return;
  for (const r of ours(ctx)) {
    v.queue.push(ctx.character(r));
    await ctx.stage.walk(ctx.character(r), QUEUE_SPOT[v.queue.length - 1], 1300);
  }
}

// The seller serves the one at the window: their ice cream comes over the counter, and they walk off with it past
// the front of the van, where they stay until everybody in front of us is served.
async function serveOne(ctx) {
  const v = ctx.v, c = v.queue.shift();
  await sell(ctx, L().next);
  const treat = `treat-${(v.next += 1)}`, lift = TREAT[0].y - BENCH_SPOT[0].y, at = SERVED[v.served.length % SERVED.length];
  await ctx.stage.add(treat, P.cone(v.kids.indexOf(c) % 3, 1), COUNTER[0], { size: SIZE.cone, layer: 'front' });
  await ctx.stage.move(treat, { x: QUEUE_SPOT[0].x, y: QUEUE_SPOT[0].y + lift }, MOVE);
  await ctx.stage.say(c, L().thanks);
  await Promise.all([ctx.stage.walk(c, at, 1200), ctx.stage.move(treat, { x: at.x, y: at.y + lift }, 1200), moveUp(ctx)]);
  v.served.push({ c, treat });
  return c;
}
async function serveAhead(ctx) {
  while (ctx.v.queue.length && isKid(ctx, ctx.v.queue[0])) await serveOne(ctx);
}
// Whoever was served goes off to eat.
async function servedGo(ctx) {
  const v = ctx.v, lift = TREAT[0].y - BENCH_SPOT[0].y;
  await Promise.all(v.served.map(({ c, treat }) => Promise.all([ctx.stage.walk(c, OFF.right, 1400), ctx.stage.move(treat, { x: OFF.right.x, y: OFF.right.y + lift }, 1400)])));
  for (const { treat } of v.served) ctx.stage.remove(treat);
  v.served = [];
}

// ---------- Flavours and cones

// Everybody picks a flavour (Eulentour e.gutenTag, e.ichNehme, e.sorte, e.gern). The child's choice is free:
// nothing is right or wrong, so nothing is recorded.
async function order_(ctx) {
  const v = ctx.v;
  if (v.ordered) return;
  v.ordered = true;
  await sell(ctx, L().whichFlavour);
  for (const r of friends(ctx)) {
    v.flavour[r] = Math.floor(ctx.random() * 3);
    await ctx.say(r, L().iTake(v.flavour[r]));
  }
  const got = await ctx.stage.answer({ kind: 'picture', options: [0, 1, 2].map((f) => ({ value: f, label: L().flavourLabel(f), picture: P.flavourCard(f) })), wait: 20000 });
  v.flavour.player = typeof got === 'number' ? got : Math.floor(ctx.random() * 3);
  if (typeof got === 'number') await ctx.say('player', L().iTake(got));
  await sell(ctx, L().gladly(v.flavour.player));
}

const eaters = (ctx) => ctx.roles;
const coneOf = (ctx, role) => ctx.v.cones.find((x) => x.role === role) ?? null;

async function setCone(ctx, cone, n) {
  cone.n = n;
  ctx.stage.change(cone.id, P.cone(cone.flavour, n));
}

async function addCone(ctx, j, role) {
  const v = ctx.v, id = `cone-${(v.next += 1)}`;
  const cone = { id, role, flavour: role ? v.flavour[role] ?? 0 : v.flavour.player ?? 0, n: 0 };
  await ctx.stage.add(id, P.cone(cone.flavour, 0), HOLDER[j], { size: SIZE.cone, layer: 'front' });
  v.cones.push(cone);
  return cone;
}

// Everybody takes their ice cream to the bench.
async function toBench(ctx) {
  const v = ctx.v;
  if (v.onBench) return;
  v.onBench = true;
  await Promise.all(eaters(ctx).map((r, j) => ctx.stage.walk(ctx.character(r), BENCH_SPOT[j], 1500)));
  for (const [j, r] of eaters(ctx).entries()) {
    const cone = coneOf(ctx, r);
    if (cone) await ctx.stage.move(cone.id, TREAT[j], 400);
  }
}

// The cones with one scoop each, handed out without a question (9b, and the end of 9a when nobody asked).
async function conesForAll(ctx, scoops = 1) {
  const v = ctx.v;
  while (v.cones.length < eaters(ctx).length) await addCone(ctx, v.cones.length, eaters(ctx)[v.cones.length]);
  for (const cone of v.cones) if (cone.n < scoops) await setCone(ctx, cone, scoops);
}

// At the front: the children in front of us were served, and it is our turn.
async function ourTurn(ctx) {
  const v = ctx.v;
  if (v.atFront) return;
  v.atFront = true;
  await joinBack(ctx);
  await serveAhead(ctx);
  await servedGo(ctx);
  await tell(ctx, 'ourTurn');
  await sell(ctx, L().hello);
}

// ---------- The events

const events = {};

// 9a: everybody gets a cone with ice cream, as a ladder of "one for each" (src/stations/one-each.js,
// plans/hauptaufgabe-stufen-konzept.md). The main task: the child gets cones into the holder on the counter, one
// for each of us (the seller puts one in for every tap), and then everybody takes one, the guest last (or the guest
// orders first and asks whether it is enough). When it does not fit: how many are we, then counting us together,
// then each of us gets a cone, one by one. Then everybody picks a flavour, and Piko pays.
const ready = (ctx) => ctx.v.cones.filter((x) => !x.role);
const withoutCone = (ctx) => {
  const order = [...eaters(ctx).filter((r) => r !== 'guest'), ...eaters(ctx).filter((r) => r === 'guest')];
  return order.filter((r) => !coneOf(ctx, r));
};
const holderFree = (ctx) => HOLDER.findIndex((_, j) => !ready(ctx).some((x) => x.slot === j));

// The seller puts cones into the holder, or takes them back, until k stand there.
async function conesReady(ctx, k) {
  const v = ctx.v;
  while (ready(ctx).length > k) {
    const x = ready(ctx).at(-1);
    ctx.stage.remove(x.id);
    v.cones.splice(v.cones.indexOf(x), 1);
  }
  while (ready(ctx).length < k) {
    const j = holderFree(ctx);
    if (j < 0) break;
    const cone = await addCone(ctx, j, null);
    cone.slot = j;
  }
}
// Somebody of us takes a cone from the holder (the given one, else the first).
async function takeCone(ctx, role, id = null) {
  if (!role || coneOf(ctx, role) || !ready(ctx).length) return false;
  const cone = ready(ctx).find((x) => x.id === id) ?? ready(ctx)[0];
  cone.role = role;
  cone.slot = null;
  const at = ctx.stage.where?.(ctx.character(role));
  if (at) await ctx.stage.move(cone.id, { x: at.x + 22, y: at.y - 48 }, 380);
  return true;
}
const roleOf = (ctx, c) => eaters(ctx).find((r) => ctx.character(r) === c) ?? null;
const callGuest = (ctx) => { const n = ctx.name(guest(ctx)); return n.name ?? String(n).replace(/^the /, '').replace(/^./, (x) => x.toUpperCase()); };

// The lines of the ladder, by the names src/stations/one-each.js uses.
function conesLine(ctx, key, ...args) {
  if (key === 'noticeWaiting') {
    const w = withoutCone(ctx);
    return w.length > 1 ? L().conesLadder.noticeSeveral(w.length) : w[0] === 'guest' ? L().noCone : L().conesLadder.noticeOther(nameOf(ctx.character(w[0])));
  }
  if (key === 'noticeLeft') return L().coneLeft(args[0]);
  if (key === 'result') return L().usCones(args[0]);
  if (key === 'total') return L().weAre(args[0]);
  const v = L().conesLadder[key];
  return typeof v === 'function' ? v(...args) : v;
}

events['ice-cream-van.cones'] = oneEachScene({
  async setUp(ctx) {
    await ourTurn(ctx);
    if (!ctx.stage.where?.('cone-holder')) {
      const first = HOLDER[0], last = HOLDER.at(-1);
      await ctx.stage.add('cone-holder', '', { x: (first.x + last.x) / 2, y: (first.y + last.y) / 2 }, { size: [Math.abs(last.x - first.x) / 2 + 40, 40], layer: 'front' });
    }
    return eaters(ctx).length;
  },
  ready: (ctx) => ready(ctx).length,
  received: (ctx) => eaters(ctx).length - withoutCone(ctx).length,
  waiting: (ctx) => withoutCone(ctx).map((r) => ctx.character(r)),
  recipients: (ctx) => eaters(ctx).map((r) => ctx.character(r)),
  setReady: conesReady,
  // A cone into the holder for every tap (or drag) on the van's window.
  putOut: (ctx) => ({ kind: 'putOut', from: 'van-window', to: 'cone-holder', picture: P.cone(0, 0), max: HOLDER.length, onPut: () => conesReady(ctx, ready(ctx).length + 1) }),
  // Everybody who has none takes one: the others first, the guest last.
  async handOut(ctx) {
    await sell(ctx, L().handOut);
    for (const r of withoutCone(ctx)) if (!(await takeCone(ctx, r))) break;
  },
  // Each of us without a cone gets one, one by one; the child hands them out, and the friends help.
  async oneEach(ctx, count) {
    await conesReady(ctx, withoutCone(ctx).length);
    await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => ready(ctx).map((x) => x.id), targets: () => withoutCone(ctx).map((r) => ctx.character(r)), onFeed: async (id, c) => { if (await takeCone(ctx, roleOf(ctx, c), id)) await count(); }, until: () => !ready(ctx).length || !withoutCone(ctx).length });
    for (const r of withoutCone(ctx)) { if (!ready(ctx).length) await conesReady(ctx, 1); if (await takeCone(ctx, r)) await count(); }
  },
  piko,
  guest,
  say: (ctx, who, v, o = {}) => ctx.say(who, fillLine(ctx, one(ctx, v)), { keep: true, ...o }),
  line: conesLine,
  callGuest,
  numberSay: (n) => L().weAre(n),
  cards: (ctx, f) => numberCards(f.n, f.shift, { min: 1, max: 5 }),
  vars: () => ({ things: L().things.cones }),
  // Everybody picks a flavour, the cones get their scoop, and Piko pays.
  async done(ctx) {
    await order_(ctx);
    for (const cone of ctx.v.cones) { cone.flavour = ctx.v.flavour[cone.role] ?? 0; await setCone(ctx, cone, 1); }
    await pikoSays(ctx, L().iPay);
  },
});

// 9b, from 6: the guest got more scoops than the child, and everybody should have the same. How many more has the
// guest? The seller puts the child's number onto the child's cone; if the cones still differ, the guest notices,
// both are counted together, and the seller puts it right. "The bear has three, you had two. One more."
events['ice-cream-scoops.more'] = {
  async show(ctx) {
    await ourTurn(ctx);
    await order_(ctx);
    await conesForAll(ctx, 1);
    const g = guest(ctx), mine = coneOf(ctx, 'player'), theirs = coneOf(ctx, g);
    const b = 2 + Math.floor(ctx.random() * 2), d = 1 + Math.floor(ctx.random() * Math.min(2, b - 1)), a = b - d;
    for (const cone of ctx.v.cones) await setCone(ctx, cone, cone === mine ? a : b);
    await guestSays(ctx, L().iHaveMore);
    await pikoSays(ctx, L().allSame);
    return { friend: g, a, b, d, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.scoops } };
  },
  questions: {
    'N19:recognize': (ctx) => ({
      childOnly: true, who: ctx.facts.friend,
      answer: { kind: 'number', options: numberCards(ctx.facts.d, ctx.facts.shift, { min: 0, max: 4 }) },
      correct: ctx.facts.d, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { friend, a, b, d } = ctx.facts;
    const mine = coneOf(ctx, 'player'), theirs = coneOf(ctx, friend);
    const n = typeof result?.value === 'number' ? result.value : d;
    if (n > 0) { await sell(ctx, L().moreScoops(n)); await setCone(ctx, mine, Math.min(5, a + n)); }
    if (mine.n !== theirs.n) {
      await guestSays(ctx, mine.n > theirs.n ? L().nowYouMore : L().stillLess);
      await pikoSays(ctx, L().countScoops);
      // The guest's scoops, one by one beside its cone, then the child's as they were.
      const lay = async (cone, k) => {
        const at = ctx.stage.where?.(cone.id) ?? TREAT[0], ids = [];
        for (let i = 0; i < k; i++) {
          const id = `scoop-${(ctx.v.next += 1)}`;
          await ctx.stage.add(id, P.scoop(cone.flavour), { x: at.x + 30, y: at.y - 14 - i * 22 }, { size: SIZE.scoop, layer: 'front' });
          ids.push(id);
        }
        return ids;
      };
      const t = await lay(theirs, b);
      await countTogether(ctx, t);
      await pikoSays(ctx, L().hasScoops(nameOf(ctx.character(friend)), b));
      for (const id of t) ctx.stage.remove(id);
      ctx.countAlongSaid = true;
      ctx.invited = true;
      const m = await lay(mine, a);
      await countTogether(ctx, m);
      await pikoSays(ctx, L().hadScoops(a));
      for (const id of m) ctx.stage.remove(id);
      await sell(ctx, mine.n > theirs.n ? L().takeScoop : L().addScoop);
      await setCone(ctx, mine, theirs.n);
    }
    await pikoSays(ctx, L().moreResult(nameOf(ctx.character(friend)), b, a, d));
  },
};

// ---------- Arriving and going on

// The seller: the polar bear, who is never a guest (src/frame/day.js, mayBeGuest); if the child plays the polar
// bear, the bear, who is then never a guest either. The rest of the list only holds for a cast set by hand.
export const SELLERS = ['polarbear', 'bear', 'kangaroo'];
export function sellerFor(ctx, ours) {
  return SELLERS.find((c) => !ours.includes(c))
    ?? shuffle(ctx, PICKABLE.filter((c) => c !== 'smiley' && !ours.includes(c)))[0];
}

function vanScript(activity) {
  return {
    activity,
    words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
    phrasings: PHRASINGS,
    unstaged: {},
    async begin(ctx) {
      const { stage } = ctx, w = ctx.world;
      const ours = ctx.roles.map((r) => ctx.character(r));
      const seller = sellerFor(ctx, ours);
      ctx.v = {
        queue: [], kids: [], pool: shuffle(ctx, PICKABLE.filter((c) => !ours.includes(c) && c !== seller)), seller,
        flavour: {}, ordered: false, cones: [], onBench: false, next: 0, served: [], atFront: false,
      };
      stage.backdrop();
      await stage.addCharacter(seller, SELLER, 'seller', { standing: true });
      // Children of the playground are in the queue already.
      for (let i = 0; i < (w.ahead ?? 1); i++) ctx.v.queue.push(await newKid(ctx, QUEUE_SPOT[i]));
      for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
      await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
      // The short frame: one line, and we join the queue. Cones come out of the van's window.
      await stage.add('van-window', '', COUNTER[4], { size: [80, 40], layer: 'front' });
      await tell(ctx, 'arriveVan', ctx.friend());
    },
    async end(ctx) {
      const { stage, v } = ctx;
      await ourTurn(ctx);
      await order_(ctx);
      await conesForAll(ctx, 1);
      await sell(ctx, L().enjoy);
      await toBench(ctx);
      await tell(ctx, 'yummy', ctx.friend());
      for (const [j, cone] of v.cones.entries()) stage.remove(cone.id);
      await sell(ctx, L().bye);
      await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
    },
    events: Object.fromEntries(Object.entries(events).filter(([id]) => id.startsWith(`${activity}.`))),
  };
}

export const VAN_SCRIPTS = { 'ice-cream-van': vanScript('ice-cream-van'), 'ice-cream-scoops': vanScript('ice-cream-scoops') };
export default VAN_SCRIPTS['ice-cream-van'];
