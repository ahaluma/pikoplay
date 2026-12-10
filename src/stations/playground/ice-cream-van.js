// The ice-cream van on the playground (station 9a of the flow of 10 December 2026,
// plans/grober-verlauf-stationen.md in the project files). It is hot, the van is there, and the children in front
// of us get their ice cream first.
//   9a "At the ice-cream van" (ice-cream-van): the music is too loud, so we order with our fingers (N13, since
//      10 December 2026): the child picks the hand that shows how many cones we want (or the guest holds one up
//      and asks), the seller puts that many in, everybody takes one, and somebody without a cone or a cone left
//      over shows how it fits; then the levels below. "Three fingers, three cones." Piko pays.
// 9b "More scoops" was struck on 10 December 2026 (each main question comes once; the difference is the table's).
// The chain of rings, who is last, how many are in front of us and sharing the scoops are struck.
//
// Nobody judges an answer. Every answer is tried out in the world; Piko says the result after every answer
// (docs/concept.md). The seller sells and gives, but says no maths.
import { PICKABLE } from '../../../content/characters.js';
import { characterName, Word } from '../../play/visit.js';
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

// 9a: ordering with the fingers (N13, the main task since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md).
// The van's music is so loud that nobody hears us at the window, so we show with our fingers how many cones we
// want: the child picks a hand, the player's character holds it up, and the seller puts that many cones into the
// holder (or the guest holds up a hand first and asks). Everybody takes one: somebody without a cone or a cone
// left over shows how it fits. From 5 the children behind us ask us to order for them too (four or five).
// Levels down: how many are we (N6), counting us together (N4), at last Piko holds up her hand and counts us.
// "Three fingers, three cones." Then everybody picks a flavour, and Piko pays.
const ready = (ctx) => ctx.v.cones.filter((x) => !x.who);
const holderFree = (ctx) => HOLDER.findIndex((_, j) => !ready(ctx).some((x) => x.slot === j));
// Who gets a cone, as characters: we (the guest last), and the children behind us we order for.
const recipients = (ctx) => {
  const r = eaters(ctx).map((x) => ctx.character(x)), g = ctx.roles.includes('guest') ? ctx.character('guest') : null;
  return [...r.filter((c) => c !== g), ...ctx.v.extra, ...(g ? [g] : [])];
};
const hasCone = (ctx, c) => ctx.v.cones.some((x) => x.who === c);
const withoutCone = (ctx) => recipients(ctx).filter((c) => !hasCone(ctx, c));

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
const roleOf = (ctx, c) => eaters(ctx).find((r) => ctx.character(r) === c) ?? null;
// Somebody takes a cone from the holder.
async function takeCone(ctx, c) {
  if (!c || hasCone(ctx, c) || !ready(ctx).length) return false;
  const cone = ready(ctx)[0];
  Object.assign(cone, { who: c, role: roleOf(ctx, c), slot: null });
  const at = ctx.stage.where?.(c);
  if (at) await ctx.stage.move(cone.id, { x: at.x + 22, y: at.y - 48 }, 380);
  return true;
}
// A hand held up above somebody's head; one hand at a time.
async function showHand(ctx, c, k) {
  for (const id of ctx.v.hands.splice(0)) ctx.stage.remove(id);
  const at = ctx.stage.where?.(c) ?? STAND.piko, id = `hand-${(ctx.v.next += 1)}`;
  await ctx.stage.add(id, P.hand(k), { x: at.x + 30, y: at.y - 120 }, { size: SIZE.hand, layer: 'front' });
  ctx.v.hands.push(id);
}
const hideHands = (ctx) => { for (const id of ctx.v.hands.splice(0)) ctx.stage.remove(id); };
// What the hand showed, played out: the seller puts that many cones in, and everybody takes one. true when it fits.
async function tryCones(ctx, k) {
  await sell(ctx, L().understood);
  await conesReady(ctx, k);
  await sell(ctx, L().handOut);
  for (const c of withoutCone(ctx)) if (!(await takeCone(ctx, c))) break;
  const w = withoutCone(ctx);
  if (w.length) {
    for (const c of w) ctx.stage.point?.(c);
    const g = ctx.roles.includes('guest') ? ctx.character('guest') : null;
    await guestSays(ctx, w.length > 1 ? L().noticeSeveral(w.length) : w[0] === g ? L().noCone : L().noticeOther(nameOf(w[0])));
    return false;
  }
  if (ready(ctx).length) {
    for (const x of ready(ctx)) ctx.stage.point?.(x.id);
    await guestSays(ctx, L().coneLeft(ready(ctx).length));
    return false;
  }
  return true;
}
// After the count: the extra cones go back, or the missing ones come, and everybody has one.
async function putRight(ctx) {
  if (ready(ctx).length) { await pikoSays(ctx, L().giveBack); await conesReady(ctx, 0); }
  const missing = withoutCone(ctx).length;
  if (missing) {
    await pikoSays(ctx, L().moreCones(missing));
    await conesReady(ctx, missing);
    for (const c of withoutCone(ctx)) await takeCone(ctx, c);
  }
}
// The cards: hands with one finger fewer, as many, and one more (between one and five).
const handCards = (ctx, n) => {
  const ks = n >= 5 ? [3, 4, 5] : [n - 1, n, n + 1].map((k) => Math.max(1, k));
  return [...new Set(ks)].map((k) => ({ value: k, label: L().fingers(k), picture: P.handCard(k) }));
};

// The situation, once the visit knows its range: we go to the back of the queue; from 5 the children behind us
// ask us to order for them too. At the front the music is too loud.
async function fingersSetUp(ctx) {
  const v = ctx.v, f = ctx.facts, range = ctx.task?.range ?? 3;
  await joinBack(ctx);
  if (range >= 5) {
    const e = Math.min(5 - eaters(ctx).length, 1 + (ctx.random() < 0.5 ? 1 : 0));
    for (let i = 0; i < e; i++) {
      const c = await newKid(ctx, OFF.left);
      v.queue.push(c);
      v.extra.push(c);
      await ctx.stage.walk(c, QUEUE_SPOT[v.queue.length - 1], 1300);
    }
    if (e) {
      await ctx.stage.say(v.extra[0], L().behindAsk(e));
      await ctx.say(piko(ctx), L().behindYes(e));
    }
  }
  await ourTurn(ctx);
  await tell(ctx, 'loudMusic');
  await sell(ctx, L().cantHear);
  await pikoSays(ctx, L().showFingers);
  const n = recipients(ctx).length, right = ctx.roles.includes('guest') && ctx.guestRight();
  Object.assign(f, { n, claim: !ctx.roles.includes('guest') ? null : right ? n : n >= 5 || ctx.random() < 0.65 ? n - 1 : n + 1 });
}

events['ice-cream-van.cones'] = {
  ladder: true,
  async show(ctx) {
    ctx.v.extra = ctx.v.extra ?? [];
    ctx.v.hands = ctx.v.hands ?? [];
    return { set: false, doubted: false, shown: false, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.cones } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) { f.set = true; await fingersSetUp(ctx); }
    if (level === 0 && f.claim != null && ctx.task.view === 'check') await showHand(ctx, ctx.character('guest'), f.claim);
    if (first || f.shown || f.doubted) return;
    if (level === 1) await guestSays(ctx, L().hintHowMany);
    if (level === 2) await guestSays(ctx, L().hintCount);
  },

  questions: {
    'N13:recognize': (ctx, f = ctx.facts) => ({ answer: { kind: 'picture', options: handCards(ctx, f.n) }, correct: f.n, say: (k) => ctx.pick(L().thisMany(k)) }),
    'N13:check': (ctx, f = ctx.facts) => (f.claim == null ? null : {
      who: 'guest', vars: { n: f.claim }, claim: ctx.pick(L().claimHand), answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (yes) => L().rightSay(yes),
    }),
    'N6:recognize': (ctx, f = ctx.facts) => ({ answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1, max: 6 }) }, correct: f.n, say: (k) => L().weAre(k) }),
    // Counting us together: every tap anywhere is the next of us, Piko counts along.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: recipients(ctx), countAloud: true }, check: (v) => v?.counted === ctx.facts.n }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N13:check') {
      if (v === false) { f.doubted = true; hideHands(ctx); return 2; }
      if (await tryCones(ctx, f.claim)) return true;
      await guestSays(ctx, L().mistake);
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level <= 1) {
      const k = typeof v === 'number' ? v : f.n;
      // The player's character holds up the hand the child picked; on the level below, Piko holds up the number.
      await showHand(ctx, level === 0 ? me(ctx) : ctx.character(piko(ctx)), k);
      if (await tryCones(ctx, k)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 2) {
      if (result?.value?.counted !== f.n) return false;
      await pikoSays(ctx, L().weAre(f.n));
      await showHand(ctx, ctx.character(piko(ctx)), f.n);
      await sell(ctx, L().understood);
      await putRight(ctx);
      return true;
    }
    // The lowest level: Piko holds up her hand, and counts us while everybody gets a cone.
    await showHand(ctx, ctx.character(piko(ctx)), f.n);
    for (const [i, c] of recipients(ctx).entries()) await ctx.say(piko(ctx), `${Word(i + 1)}.`, { keep: true, at: c });
    await sell(ctx, L().understood);
    await putRight(ctx);
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we were counted afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.claim !== ctx.facts.n ? 0 : level),

  // Piko brings it together; the children behind us go off with theirs; everybody picks a flavour, and Piko pays.
  async solved(ctx) {
    const v = ctx.v;
    await putRight(ctx);
    await pikoSays(ctx, L().fingersResult(ctx.facts.n));
    hideHands(ctx);
    for (const c of v.extra) {
      const cone = v.cones.find((x) => x.who === c);
      await ctx.stage.say(c, L().thanks);
      await Promise.all([ctx.stage.walk(c, OFF.right, 1400), cone ? ctx.stage.move(cone.id, { x: OFF.right.x, y: OFF.right.y - 48 }, 1400) : null]);
      if (cone) { ctx.stage.remove(cone.id); v.cones.splice(v.cones.indexOf(cone), 1); }
      v.queue = v.queue.filter((x) => x !== c);
    }
    await order_(ctx);
    for (const cone of v.cones) { cone.flavour = v.flavour[cone.role] ?? 0; await setCone(ctx, cone, 1); }
    await pikoSays(ctx, L().iPay);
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
        flavour: {}, ordered: false, cones: [], onBench: false, next: 0, served: [], atFront: false, extra: [], hands: [],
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

export const VAN_SCRIPTS = { 'ice-cream-van': vanScript('ice-cream-van') };
export default VAN_SCRIPTS['ice-cream-van'];
