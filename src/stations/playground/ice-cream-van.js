// The ice-cream van (content/model/activities.js): the van on the playground from Eulentour S2, kept small, with
// Piko as teacher (plans/playground-teacher-report.md, section B, agreed 10 December 2026). It is hot; the van is
// there, and children of the playground queue up. We join behind whoever the child names as last; the guest waits
// for the child's number of children to be served. At the front the seller's chain is broken: whoever mends it
// gets ice cream. The ring the child picks is hung in; the swapped ring the child names is swapped. Then the cones
// (are there enough? the seller acts on yes or no), the scoops the child shares or the guest deals the child's
// number of, and on the bench the child eats its extra scoops first before we eat together.
//
// Nobody judges an answer. Every answer is tried out in the world. If it does not fit, the guest notices, Piko
// invites the child to count or say the colours together, the child puts it right by hand where it can (the
// guest helps after a pause), and Piko says the result after every answer (docs/concept.md). The seller sells,
// mends and gives, but says no maths. The ice cream is a gift whatever was answered: we mended the chain together.
import { PICKABLE } from '../../../content/characters.js';
import { characterName, HAND_WAIT_MS } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './van-lines.js';
import PHRASINGS from './van-phrasings.js';
import { STAND, OFF, KIDS, QUEUE_SPOT, SELLER, HOLDER, COUNTER, CHAIN, HOOK, LOOSE, BENCH_SPOT, TREAT, BIN, SERVED, VAN_PICTURES as P, VAN_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const MOVE = 320;
// The scoops each of us gets as a present for mending the chain: two, so that on the bench one can melt and one
// is still there to eat together.
const GIFT = 2;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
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
// Said together, one by one (the brook's colours, plans/playground-teacher-report.md "Saying the colours
// together"): every tap anywhere makes the next one blink and Piko says its word. After a while without a tap
// Piko goes on alone.
async function sayAlong(ctx, ids, word, invite) {
  const who = piko(ctx);
  ctx.byHand = true;
  ctx.checker = who;
  await pikoSays(ctx, invite);
  ctx.invited = true;
  ctx.countAlongSaid = true;
  const sayAt = (i) => ctx.stage.say(ctx.character(who), word(ids[i]));
  const got = await ctx.stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (i) => sayAt(i - 1) });
  if (got !== null) return;
  for (const i of ids.keys()) {
    ctx.stage.point?.(ids[i]);
    await sayAt(i);
  }
}

// The seller speaks from the van; the seller is not one of us, so the cast does not count them. No maths lines.
const sell = (ctx, text) => ctx.stage.say(ctx.v.seller, fillLine(ctx, one(ctx, text)));

// ---------- The queue (plans/playground-teacher-report.md, B1)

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

// More children come and queue behind us (Eulentour e.nochWelche).
async function moreBehind(ctx) {
  const v = ctx.v;
  if (v.behind) return;
  v.behind = true;
  const n = 1 + Math.floor(ctx.random() * 2);
  for (let i = 0; i < n; i++) {
    const c = await newKid(ctx, OFF.left);
    v.queue.push(c);
    await ctx.stage.walk(c, QUEUE_SPOT[v.queue.length - 1], 1500);
  }
  await tell(ctx, 'moreBehind');
}
const inQueue = async (ctx) => { await joinBack(ctx); await moreBehind(ctx); };

// We stand behind the one the child named, beside the queue, where somebody else still stands behind them.
async function standBehind(ctx, c) {
  const q = ctx.v.queue, i = q.indexOf(c), a = QUEUE_SPOT[i], b = QUEUE_SPOT[i + 1] ?? a;
  await Promise.all(ours(ctx).map((r, k) => ctx.stage.walk(ctx.character(r), { x: (a.x + b.x) / 2 - k * 34, y: a.y + 46 + k * 8 }, 1100)));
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

// ---------- The chain (B2)

// Patterns: two colours taking turns (short), or three-part ones (long). Colours: 0 red, 1 yellow, 2 blue.
const CORES = [[0, 0, 1], [0, 1, 1], [0, 1, 2]];
const MODE = { 'P3:predict': 'next', 'P5:predict': 'next-long', 'P4:do': 'gap', 'P4:recognize': 'swapped' };
const BY_AGE = { little: 'next', middle: 'next', big: 'gap', school: 'swapped' };
const colourOf = (ctx, id) => ctx.v.colour[id];

async function addRing(ctx, id, colour, at) {
  ctx.v.colour[id] = colour;
  await ctx.stage.add(id, P.ring(colour), at, { size: SIZE.ring, layer: 'front' });
}
const newRing = async (ctx, colour, at) => { const id = `ring-${(ctx.v.next += 1)}`; await addRing(ctx, id, colour, at); return id; };

// The chain as it hangs when we get to the front: a ring is missing (at the end or in a gap) or swapped.
async function hangChain(ctx, mode) {
  const v = ctx.v, colours = shuffle(ctx, [0, 1, 2]);
  const short = mode === 'next';
  const core = short ? [colours[0], colours[1]] : ctx.pick(CORES).map((x) => colours[x]);
  const n = short ? 5 : 7;
  const want = Array.from({ length: n }, (_, j) => core[j % core.length]);
  const at = mode.startsWith('next') ? n - 1 : 3 + Math.floor(ctx.random() * 3);
  const others = [0, 1, 2].filter((c) => c !== want[at]);
  v.chain = { mode, core, want, at, have: [], loose: [] };
  await ctx.stage.add('hook:0', P.hook(), HOOK[0], { size: SIZE.hook, layer: 'front' });
  await ctx.stage.add('hook:1', P.hook(), { x: CHAIN[n - 1].x + 30, y: HOOK[0].y }, { size: SIZE.hook, layer: 'front' });
  for (let j = 0; j < n; j++) {
    if (j === at && mode !== 'swapped') { await markGap(ctx, j); continue; }
    v.chain.have[j] = await newRing(ctx, j === at ? ctx.pick(others) : want[j], CHAIN[j]);
  }
  v.chain.have.length = n;
}
const markGap = (ctx, j) => ctx.stage.add(`gap:${j}`, P.gap(), CHAIN[j], { size: SIZE.gap, layer: 'front' });
const open = (ctx) => ctx.v.chain.want.map((_, j) => j).filter((j) => !ctx.v.chain.have[j]);
const wrongOnes = (ctx) => { const c = ctx.v.chain; return c.want.map((_, j) => j).filter((j) => c.have[j] && colourOf(ctx, c.have[j]) !== c.want[j]); };
const chainWhole = (ctx) => !open(ctx).length && !wrongOnes(ctx).length;

// Spare rings on the counter.
async function laySpares(ctx, colours) {
  clearSpares(ctx);
  for (const [x, colour] of colours.entries()) ctx.v.chain.loose.push(await newRing(ctx, colour, LOOSE[x]));
}
function clearSpares(ctx) {
  for (const id of ctx.v.chain.loose) ctx.stage.remove(id);
  ctx.v.chain.loose = [];
}

// A ring into place j of the chain (instead of whatever hung there).
async function hangAt(ctx, id, j) {
  const c = ctx.v.chain;
  c.loose = c.loose.filter((x) => x !== id);
  if (c.have[j] && c.have[j] !== id) ctx.stage.remove(c.have[j]);
  c.have[j] = id;
  ctx.stage.remove(`gap:${j}`);
  await ctx.stage.move(id, CHAIN[j], MOVE);
}
// The ring that belongs at j: a spare one of that colour, or a new one from the box.
async function hangRight(ctx, j) {
  const c = ctx.v.chain;
  const id = c.loose.find((x) => colourOf(ctx, x) === c.want[j]) ?? await newRing(ctx, c.want[j], LOOSE[1]);
  await hangAt(ctx, id, j);
}
async function takeOff(ctx, j) {
  const c = ctx.v.chain;
  ctx.stage.remove(c.have[j]);
  c.have[j] = null;
  await markGap(ctx, j);
}

// The child hangs rings by hand: drags one onto a gap, or taps a ring and then a gap.
const fillSpec = (ctx, wait) => ({
  kind: 'feed', wait,
  things: () => [...ctx.v.chain.loose],
  targets: () => open(ctx).map((j) => `gap:${j}`),
  onFeed: (id, gap) => hangAt(ctx, id, Number(gap.slice(4))),
  until: () => !open(ctx).length || !ctx.v.chain.loose.length,
});

// After the answer is played out: what is still open the guest fills. If a ring breaks the chain, the guest
// notices, the colours are said together up to it, Piko takes it off, and the child hangs the right one; after a
// pause the guest helps.
async function mendTogether(ctx, { two = false } = {}) {
  const c = ctx.v.chain;
  if (open(ctx).length && !wrongOnes(ctx).length) {
    await guestSays(ctx, L().iPutIn);
    for (const j of open(ctx)) await hangRight(ctx, j);
  }
  const wrong = wrongOnes(ctx);
  clearSpares(ctx);
  if (!wrong.length) return;
  ctx.stage.point?.(c.have[wrong[0]]);
  await guestSays(ctx, two && wrong.length > 1 ? L().twoDontFit : L().looksDifferent);
  const upto = Math.max(...wrong, ...open(ctx)) + 1;
  await sayAlong(ctx, c.have.slice(0, upto).filter(Boolean), (id) => L().colourSay(colourOf(ctx, id)), L().sayTogether);
  await pikoSays(ctx, wrong.length === 1 ? L().outThis : L().outThese);
  for (const j of wrong) await takeOff(ctx, j);
  const gaps = open(ctx);
  const other = [0, 1, 2].find((col) => !gaps.some((j) => c.want[j] === col));
  await laySpares(ctx, shuffle(ctx, [...new Set([...gaps.map((j) => c.want[j]), other])]));
  await pikoSays(ctx, gaps.length === 1 ? L().hangAgain : L().hangAgainAll);
  await ctx.stage.answer(fillSpec(ctx, HAND_WAIT_MS));
  if (!chainWhole(ctx)) {
    await guestSays(ctx, L().iHelp);
    for (const j of c.want.keys()) if (!c.have[j] || colourOf(ctx, c.have[j]) !== c.want[j]) await hangRight(ctx, j);
  }
  clearSpares(ctx);
}

// The result, said after every answer.
function chainResult(ctx) {
  const c = ctx.v.chain;
  if (c.mode === 'swapped') return pikoSays(ctx, L().fitsNow(c.want));
  if (c.mode === 'gap') return pikoSays(ctx, L().gapResult(c.want.slice(0, c.at), c.want[c.at]));
  return pikoSays(ctx, L().nextResult(c.want.slice(0, c.at), c.want[c.at]));
}

// ---------- Cones and scoops

// Everybody picks a flavour (Eulentour e.gutenTag, e.ichNehme, e.sorte, e.gern). The child's choice is free:
// nothing is right or wrong, so nothing is recorded.
async function order(ctx) {
  const v = ctx.v;
  if (v.ordered) return;
  v.ordered = true;
  await sell(ctx, L().whatWouldYouLike);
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

// One scoop for each of us, round by round, up to n each (Eulentour reihum, e.fuerDich).
async function dealUpTo(ctx, n, { talkFirst = true } = {}) {
  for (let r = 0; r < n; r++) {
    for (const cone of ctx.v.cones) {
      if (cone.n > r) continue;
      await setCone(ctx, cone, r + 1);
      if (talkFirst && r === 0 && cone === ctx.v.cones[0]) await sell(ctx, L().forYou);
    }
  }
}

// Whatever happened before, everybody has a cone with the scoops the seller gives for the chain.
async function ensureCones(ctx) {
  const v = ctx.v;
  await order(ctx);
  if (!v.cones.length) {
    for (const [j, r] of eaters(ctx).entries()) await addCone(ctx, j, r);
  }
  if (!v.gift) { v.gift = true; await dealUpTo(ctx, GIFT); }
}

async function scoopOnto(ctx, id, cone) {
  ctx.v.scoops = ctx.v.scoops.filter((x) => x !== id);
  await ctx.stage.move(id, HOLDER[ctx.v.cones.indexOf(cone)], 200);
  ctx.stage.remove(id);
  await setCone(ctx, cone, cone.n + 1);
}
async function newScoop(ctx, i) {
  const id = `scoop-${(ctx.v.next += 1)}`;
  await ctx.stage.add(id, P.scoop(i % 3), COUNTER[i], { size: SIZE.scoop, layer: 'front' });
  ctx.v.scoops.push(id);
}
const fair = (ctx) => !ctx.v.scoops.length && ctx.v.cones.every((x) => x.n === ctx.v.cones[0].n);
const least = (ctx) => ctx.v.cones.reduce((a, b) => (b.n < a.n ? b : a));
const most = (ctx) => ctx.v.cones.reduce((a, b) => (b.n > a.n ? b : a));
// The child shares by hand: drags a scoop onto a cone, or taps a scoop and then a cone.
const shareSpec = (ctx, wait) => ({
  kind: 'feed', wait,
  things: () => [...ctx.v.scoops], targets: () => ctx.v.cones.filter((x) => x.n < 5).map((x) => x.id),
  onFeed: (id, target) => scoopOnto(ctx, id, ctx.v.cones.find((x) => x.id === target)), until: () => !ctx.v.scoops.length,
});

// ---------- The events

const events = {};

// Waiting in the queue: who is last (we stand behind them), how many are in front of us (the guest waits for that
// many)? (Eulentour e.lang, e.letzter, e.hintenSteht, e.vorUns, e.vorUnsSind, e.wirDran)
events['ice-cream-van.queue'] = {
  async show(ctx) {
    return { last: ctx.v.queue.filter((c) => isKid(ctx, c)).at(-1), shift: Math.floor(ctx.random() * 3), vars: { things: L().things.children } };
  },
  async prepare(ctx, type) {
    if (type === 'N11:recognize') { await pikoSays(ctx, L().joinBack); return; }
    await inQueue(ctx);
    await tell(ctx, 'waitInQueue');
    await guestSays(ctx, L().whenOurTurn);
    await pikoSays(ctx, L().beforeUs);
  },
  questions: {
    'N11:recognize': (ctx) => (queued(ctx) || ctx.v.queue.length < 2 ? null : {
      answer: { kind: 'pick', ids: [...ctx.v.queue] },
      correct: ctx.facts.last, say: (v) => L().nameSay(nameOf(v)), pointAt: (v) => v,
    }),
    'N6:recognize': (ctx) => (queued(ctx) || !ctx.facts.last ? {
      answer: { kind: 'number', options: numberCards(Math.max(1, kidsAhead(ctx).length), ctx.facts.shift, { min: 1, max: 6 }) },
      correct: kidsAhead(ctx).length, say: (v) => L().numberSay(v),
    } : {
      // Before we have joined, how many are in front of us is how many queue already.
      answer: { kind: 'number', options: numberCards(Math.max(1, ctx.v.queue.length), ctx.facts.shift, { min: 1, max: 6 }) },
      correct: ctx.v.queue.length, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    if (!queued(ctx)) {
      // Who is last: we stand behind whoever the child named.
      const last = ctx.facts.last, got = result?.none ? null : result?.value ?? last;
      if (got && got !== last) {
        await standBehind(ctx, got);
        const q = ctx.v.queue;
        ctx.stage.point?.(q[q.indexOf(got) + 1]);
        await guestSays(ctx, L().somebodyBehind(nameOf(got)));
        await sayAlong(ctx, [...q], (c) => L().nameSay(nameOf(c)), L().lookAlong);
      }
      await joinBack(ctx);
      if (result) await pikoSays(ctx, L().lastResult(nameOf(last)));
      await moreBehind(ctx);
      return;
    }
    // How many are in front of us: the guest counts those served and steps forward after the child's number.
    const ahead = kidsAhead(ctx).length;
    if (!result) return;
    const n = typeof result.value === 'number' ? result.value : ahead, g = ctx.character(guest(ctx));
    await guestSays(ctx, L().iCountThem);
    const served = [];
    let early = false;
    while (kidsAhead(ctx).length) {
      served.push(await serveOne(ctx));
      if (!early) await ctx.say(guest(ctx), L().numberSay(served.length));
      if (!early && served.length === n && kidsAhead(ctx).length) {
        early = true;
        const at = ctx.stage.where?.(`fig:${g}`);
        await ctx.stage.walk(g, { x: QUEUE_SPOT[0].x - 30, y: QUEUE_SPOT[0].y + 30 }, 600);
        await guestSays(ctx, L().stillSomebody);
        await ctx.stage.walk(g, at ?? QUEUE_SPOT[ctx.v.queue.indexOf(g)], 600);
      }
    }
    if (n > ahead) {
      await guestSays(ctx, L().stillWaiting(n));
      await pikoSays(ctx, L().ourTurnAlready);
    }
    if (n !== ahead) {
      ctx.invited = false;
      await countTogether(ctx, served);
    }
    await pikoSays(ctx, L().aheadResult(ahead));
  },
};

// The broken chain (Eulentour e.kaputt, e.angebot, e.annehmen, e.naechste, e.legstDu, e.wo, e.muster,
// e.dannKommt, e.inDieLuecke, e.ganz, e.geschenkt). Which ring comes next, which one goes into the gap, which
// one is swapped? The ring the child picks is hung in; the ring the child names is swapped.
events['ice-cream-van.chain'] = {
  async show(ctx) {
    await inQueue(ctx);
    await serveAhead(ctx);
    await servedGo(ctx);
    await sell(ctx, L().next);
    await tell(ctx, 'ourTurn');
    return { vars: { things: L().things.rings } };
  },
  async prepare(ctx, type) {
    const mode = MODE[type] ?? BY_AGE[ctx.plan.group] ?? 'next';
    await hangChain(ctx, mode);
    await sell(ctx, mode === 'swapped' ? L().mended : L().broken);
    await sell(ctx, L().offer);
    await pikoSays(ctx, L().weDoIt);
    const c = ctx.v.chain;
    // Spare rings on the counter: the two colours of a short pattern, otherwise one of each.
    if (mode !== 'swapped') await laySpares(ctx, mode === 'next' ? [...c.core].sort() : [0, 1, 2]);
    ctx.stage.point?.(c.have[c.at] ?? `gap:${c.at}`);
  },
  questions: Object.fromEntries(Object.keys(MODE).map((type) => [type, (ctx) => {
    const c = ctx.v.chain;
    // Before the chain hangs, every type is possible; afterwards only the one that fits how it is broken.
    if (!c) return { answer: { kind: 'pick', ids: [] }, correct: null, say: () => '' };
    if (c.mode !== MODE[type]) return null;
    if (type === 'P4:do') return { answer: fillSpec(ctx), check: () => chainWhole(ctx) };
    if (type === 'P4:recognize') {
      return { answer: { kind: 'pick', ids: c.have.filter(Boolean) }, correct: c.have[c.at], say: () => L().thisOne, pointAt: (v) => v };
    }
    const right = c.loose.find((id) => colourOf(ctx, id) === c.want[c.at]);
    return { answer: { kind: 'pick', ids: [...c.loose] }, correct: right, say: (v) => L().colourSay(colourOf(ctx, v)), pointAt: (v) => v };
  }])),
  async reveal(ctx, result) {
    const c = ctx.v.chain;
    if (c.mode === 'swapped') {
      // The guest swaps the ring the child named for another colour.
      const picked = result?.none ? null : result?.value ?? c.have[c.at], j = c.have.indexOf(picked);
      if (j >= 0) {
        await guestSays(ctx, L().iSwap);
        const colour = j === c.at ? c.want[j] : [0, 1, 2].find((x) => x !== c.want[j] && x !== colourOf(ctx, picked));
        await hangAt(ctx, await newRing(ctx, colour, LOOSE[1]), j);
      }
      await mendTogether(ctx, { two: true });
    } else {
      // The ring the child picked hangs at the end; the one put into the gap hangs there already.
      if (c.mode !== 'gap' && result?.value && c.loose.includes(result.value)) await hangAt(ctx, result.value, c.at);
      await mendTogether(ctx);
    }
    if (result) await chainResult(ctx);
    await sell(ctx, L().whole);
    await sell(ctx, L().gift);
  },
};

// The cones come out. Are there enough for everybody? The seller acts on the answer: on yes hands them out, on no
// gets one more first. (Eulentour e.reichen, e.uebrig, e.fehlt, e.hole)
events['ice-cream-van.cones'] = {
  async show(ctx) {
    await order(ctx);
    const people = eaters(ctx).length;
    const n = Math.max(1, Math.min(4, people + Math.floor(ctx.random() * 3) - 1));
    await sell(ctx, L().conesOut);
    for (let j = 0; j < n; j++) await addCone(ctx, j, eaters(ctx)[j] ?? null);
    return { n, people, vars: { things: L().things.cones } };
  },
  questions: {
    'N8-same:recognize': (ctx) => ({
      answer: { kind: 'yesno' }, correct: ctx.facts.n >= ctx.facts.people, say: (v) => L().enoughSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { people } = ctx.facts, v = ctx.v;
    const yes = result && !result.none ? result.value !== false : ctx.facts.n >= people;
    if (!yes) {
      await sell(ctx, L().getOne);
      await addCone(ctx, v.cones.length, eaters(ctx)[v.cones.length] ?? null);
    }
    await sell(ctx, L().handOut);
    const have = v.cones.length;
    if (have !== people) {
      await guestSays(ctx, have < people ? L().noCone : L().coneLeft(have - people));
      await pikoSays(ctx, L().countUsCones);
      ctx.invited = true;
      await countTogether(ctx, eaters(ctx).map((r) => ctx.character(r)));
      await pikoSays(ctx, L().weAre(people));
      ctx.countAlongSaid = true;
      await countTogether(ctx, v.cones.map((x) => x.id));
      await pikoSays(ctx, L().conesAre(have));
      if (have < people) {
        await sell(ctx, L().getOne);
        while (v.cones.length < people) await addCone(ctx, v.cones.length, eaters(ctx)[v.cones.length]);
      } else {
        await sell(ctx, L().takeBack);
        while (v.cones.length > people) ctx.stage.remove(v.cones.pop().id);
      }
    }
    if (result) await pikoSays(ctx, L().usCones(people));
    v.gift = true;
    await dealUpTo(ctx, GIFT);
  },
};

// The seller has scoops left: the child shares them out onto the cones, or says how many each gets and the guest
// deals that many. (Eulentour e.habe, e.gleich, e.fuer, e.wieViele, e.jederHat)
events['ice-cream-van.scoops'] = {
  async show(ctx) {
    await ensureCones(ctx);
    const people = ctx.v.cones.length, per = people === 2 && ctx.random() < 0.5 ? 3 : 2, k = per * people;
    ctx.v.scoops = [];
    for (let i = 0; i < k; i++) await newScoop(ctx, i);
    await sell(ctx, L().scoopsLeft);
    return { per, k, people, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.scoops } };
  },
  async prepare(ctx, type) {
    if (type === 'N12:do') await pikoSays(ctx, L().nScoops(ctx.facts.k));
  },
  questions: {
    'N12:do': (ctx) => ({ answer: shareSpec(ctx), check: () => fair(ctx) }),
    'N12:apply': (ctx) => ({
      vars: { n: ctx.facts.k, k: ctx.facts.people },
      answer: { kind: 'number', options: numberCards(ctx.facts.per, ctx.facts.shift, { min: 1, max: 6 }) },
      correct: ctx.facts.per, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { per, k, people } = ctx.facts, goal = GIFT + per;
    if (result?.type === 'N12:do' && result.mine) {
      // Every scoop stays where the child put it. If the cones do not have the same, the guest notices, the cones
      // are counted together, Piko puts the extra ones back on the counter and the child shares them again.
      if (!fair(ctx)) {
        const g = coneOf(ctx, guest(ctx));
        await guestSays(ctx, g && g.n === least(ctx).n && g.n < most(ctx).n ? L().moreThanMe : L().notSame);
        await sayAlong(ctx, v.cones.map((x) => x.id), (id) => L().numberSay(v.cones.find((x) => x.id === id).n), L().countCones);
        const low = least(ctx).n;
        if (v.cones.some((x) => x.n > low)) await pikoSays(ctx, L().backOnCounter);
        for (const cone of v.cones) {
          while (cone.n > low) { await setCone(ctx, cone, cone.n - 1); await newScoop(ctx, v.scoops.length); }
        }
        await pikoSays(ctx, L().shareAgain);
        await ctx.stage.answer(shareSpec(ctx, HAND_WAIT_MS));
        if (!fair(ctx)) {
          await guestSays(ctx, L().iHelp);
          while (v.scoops.length) await scoopOnto(ctx, v.scoops[0], least(ctx));
          while (!fair(ctx)) { const a = most(ctx), b = least(ctx); ctx.stage.point?.(a.id); await setCone(ctx, a, a.n - 1); await setCone(ctx, b, b.n + 1); }
        }
      }
      await pikoSays(ctx, L().everyHas(goal));
      return;
    }
    if (!result || !result.mine) {
      // Nobody asked the child: the guest gives them out, round by round.
      await guestSays(ctx, L().iGiveOut);
      while (v.scoops.length) await scoopOnto(ctx, v.scoops[0], least(ctx));
      if (result) await pikoSays(ctx, L().perResult(k, people, per));
      return;
    }
    // How many each gets: the guest gives everybody the child's number, round by round.
    const n = typeof result.value === 'number' ? result.value : per;
    await guestSays(ctx, L().iGiveOut);
    for (let r = 0; r < n && v.scoops.length; r++) {
      for (const cone of v.cones) if (v.scoops.length) await scoopOnto(ctx, v.scoops[0], cone);
    }
    if (n !== per) {
      await guestSays(ctx, n < per ? L().stillSome : L().allGone(n));
      await sayAlong(ctx, v.cones.map((x) => x.id), (id) => L().numberSay(v.cones.find((x) => x.id === id).n - GIFT), L().countNew);
      if (v.scoops.length) {
        await guestSays(ctx, L().iGiveRest);
        while (v.scoops.length) await scoopOnto(ctx, v.scoops[0], least(ctx));
      }
    }
    await pikoSays(ctx, L().perResult(k, people, per));
    await pikoSays(ctx, L().withFirst(goal));
  },
};

// On the bench. The guest's scoop melted, or the guest gave the child one: the child eats its extra scoops first,
// then we eat together, one scoop each per bite. (Eulentour e.duMehr, e.hastMehr, e.eineMehr, e.nMehr)
events['ice-cream-van.bench'] = {
  async show(ctx) {
    await ensureCones(ctx);
    await toBench(ctx);
    const g = guest(ctx), mine = coneOf(ctx, 'player'), theirs = coneOf(ctx, g);
    if (!theirs || theirs.n < 1) return { diff: 0 };
    const give = theirs.n >= 2 && ctx.random() < 0.5;
    if (give) {
      await guestSays(ctx, L().full);
      await setCone(ctx, theirs, theirs.n - 1);
      await setCone(ctx, mine, mine.n + 1);
    } else {
      await guestSays(ctx, L().melted);
      await setCone(ctx, theirs, theirs.n - 1);
    }
    const diff = mine.n - theirs.n;
    if (diff >= 1) await guestSays(ctx, L().extraFirst);
    return { friend: g, diff, a: mine.n, b: theirs.n, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.scoops } };
  },
  questions: {
    'N19:recognize': (ctx) => (!(ctx.facts.diff >= 1) ? null : {
      childOnly: true, who: ctx.facts.friend,
      answer: { kind: 'number', options: numberCards(ctx.facts.diff, ctx.facts.shift, { min: 0, max: 5 }) },
      correct: ctx.facts.diff, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { friend, a, b, diff } = ctx.facts;
    if (!result || !(diff >= 1)) return;
    const mine = coneOf(ctx, 'player'), theirs = coneOf(ctx, friend);
    const n = typeof result.value === 'number' ? result.value : diff;
    // The child's character eats that many first, then we eat together, a scoop each per bite.
    for (let i = 0; i < n && mine.n > 0; i++) await setCone(ctx, mine, mine.n - 1);
    await guestSays(ctx, L().nowTogether);
    while (mine.n > 0 && theirs.n > 0) {
      await setCone(ctx, mine, mine.n - 1);
      await setCone(ctx, theirs, theirs.n - 1);
    }
    if (mine.n !== theirs.n) {
      await guestSays(ctx, mine.n > 0 ? L().youStillHave(mine.n) : L().iStillHave(theirs.n));
      await pikoSays(ctx, L().howManyHad);
      // The cones as they were, side by side: the child's extra scoops beside it, counted together.
      await setCone(ctx, mine, b);
      await setCone(ctx, theirs, b);
      const extra = [], at = ctx.stage.where?.(mine.id) ?? TREAT[0];
      for (let i = 0; i < diff; i++) {
        const id = `scoop-${(ctx.v.next += 1)}`;
        await ctx.stage.add(id, P.scoop(mine.flavour), { x: at.x + 30, y: at.y - 14 - i * 22 }, { size: SIZE.scoop, layer: 'front' });
        extra.push(id);
      }
      ctx.invited = true;
      await countTogether(ctx, extra);
      for (const id of extra) ctx.stage.remove(id);
      await setCone(ctx, mine, 0);
      await setCone(ctx, theirs, 0);
    }
    ctx.v.eaten = true;
    await pikoSays(ctx, L().hadMore(a, nameOf(ctx.character(friend)), b, diff));
  },
};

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

// ---------- Arriving, queueing up, eating and going on

// The seller: the polar bear, who is never a guest (src/frame/day.js, mayBeGuest); if the child plays the polar
// bear, the bear, who is then never a guest either. The rest of the list only holds for a cast set by hand.
export const SELLERS = ['polarbear', 'bear', 'kangaroo'];
export function sellerFor(ctx, ours) {
  return SELLERS.find((c) => !ours.includes(c))
    ?? shuffle(ctx, PICKABLE.filter((c) => c !== 'smiley' && !ours.includes(c)))[0];
}

export default {
  activity: 'ice-cream-van',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx, w = ctx.world;
    const ours = ctx.roles.map((r) => ctx.character(r));
    const seller = sellerFor(ctx, ours);
    ctx.v = {
      queue: [], kids: [], pool: shuffle(ctx, PICKABLE.filter((c) => !ours.includes(c) && c !== seller)), seller,
      colour: {}, chain: null, flavour: {}, ordered: false, cones: [], scoops: [], gift: false, onBench: false, next: 0, served: [], behind: false, eaten: false,
    };
    stage.backdrop();
    await stage.addCharacter(seller, SELLER, 'seller', { standing: true });
    // Children of the playground are in the queue already.
    for (let i = 0; i < w.ahead; i++) ctx.v.queue.push(await newKid(ctx, QUEUE_SPOT[i]));
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // It is hot, the van is here (Eulentour e.ankommen.*). We join at the back (e.lang): before the first scene, or
    // behind whoever the child names as last.
    await talk(ctx, 'arrive');
    await tell(ctx, 'longQueue');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    if (!v.chain) {
      await inQueue(ctx);
      await serveAhead(ctx);
      await servedGo(ctx);
      v.chain = { mode: 'none', loose: [] };
    }
    await ensureCones(ctx);
    for (const id of v.scoops) stage.remove(id);
    v.scoops = [];
    await sell(ctx, L().enjoy);
    await toBench(ctx);
    // Eating (Eulentour e.kalt, e.meins), unless we have eaten together on the bench; the napkins into the bin;
    // then on.
    if (!v.eaten) await talk(ctx, 'eat');
    for (const [j, cone] of v.cones.entries()) {
      stage.remove(cone.id);
      await stage.add(`napkin-${j}`, P.napkin(), TREAT[j] ?? TREAT[0], { size: SIZE.napkin, layer: 'front' });
    }
    await tell(ctx, 'napkins');
    for (const j of v.cones.keys()) { await stage.move(`napkin-${j}`, BIN, 500); stage.remove(`napkin-${j}`); }
    await sell(ctx, L().bye);
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};

