// The ice-cream van (content/model/activities.js): the van on the playground from Eulentour S2, kept small
// (docs/station-plans.md, the playground). It is hot; the van is there, and the friends queue up: who is last,
// how many are in front of us? At the front the seller's chain is broken: whoever mends it gets ice cream.
// Which ring comes next, which one goes into the gap, which one is swapped? Then everybody picks a flavour, the
// cones come out (are there enough?), the scoops are shared, and the friends eat on the bench (how many more
// scoops do you have?).
//
// Nobody judges an answer. Every answer plays out: the ring the child picks is hung in, the scoops stay where
// the child puts them; afterwards somebody says the pattern ring by ring or passes a scoop over, and it is put
// right (docs/concept.md, "Every answer counts"). The ice cream is a gift whatever was answered: we mended the
// chain together.
import { PICKABLE } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { characterName } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './van-lines.js';
import PHRASINGS from './van-phrasings.js';
import { STAND, OFF, KIDS, QUEUE_SPOT, SELLER, HOLDER, COUNTER, CHAIN, HOOK, LOOSE, BENCH_SPOT, TREAT, BIN, VAN_PICTURES as P, VAN_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
const MOVE = 320;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const shuffle = (ctx, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const nameOf = (c) => characterName(c);
const me = (ctx) => ctx.character('player');

// The seller speaks from the van; the seller is not one of us, so the cast does not count them.
const sell = (ctx, text) => ctx.stage.say(ctx.v.seller, fillLine(ctx, text));

// After an answer by doing (a ring into the gap, scoops onto the cones) nobody says the answer aloud, so the
// script says "Let's check." itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

// ---------- The queue

const isKid = (ctx, c) => ctx.v.kids.includes(c);
const kidsAhead = (ctx) => { const q = ctx.v.queue, i = q.findIndex((c) => !isKid(ctx, c)); return q.slice(0, i < 0 ? q.length : i); };
const moveUp = (ctx, ms = 800) => Promise.all(ctx.v.queue.map((c, i) => ctx.stage.walk(c, QUEUE_SPOT[i], ms)));

async function newKid(ctx, at) {
  const v = ctx.v, c = v.pool.shift();
  v.kids.push(c);
  await ctx.stage.addCharacter(c, at, `kid${(v.kids.length - 1) % KIDS}`, { standing: true });
  return c;
}

// The seller serves whoever is in front of us, one after the other; they go, and the queue moves up.
async function serveAhead(ctx) {
  const v = ctx.v;
  while (v.queue.length && isKid(ctx, v.queue[0])) {
    const c = v.queue.shift();
    await sell(ctx, ctx.pick(L().next));
    // The child gets its ice cream over the counter and takes it along.
    const treat = `treat-${(v.next += 1)}`, lift = TREAT[0].y - BENCH_SPOT[0].y;
    await ctx.stage.add(treat, P.cone(v.kids.indexOf(c) % 3, 1), COUNTER[0], { size: SIZE.cone, layer: 'front' });
    await ctx.stage.move(treat, { x: QUEUE_SPOT[0].x, y: QUEUE_SPOT[0].y + lift }, MOVE);
    await ctx.stage.say(c, L().thanks);
    await Promise.all([ctx.stage.walk(c, OFF.right, 1400), ctx.stage.move(treat, { x: OFF.right.x, y: OFF.right.y + lift }, 1400), moveUp(ctx)]);
    ctx.stage.remove(treat);
  }
}

// ---------- The chain

// Patterns: two colours taking turns (short), or three-part ones (long). Colours: 0 red, 1 yellow, 2 blue.
const CORES = [[0, 0, 1], [0, 1, 1], [0, 1, 2]];
const MODE = { 'P3:predict': 'next', 'P5:predict': 'next-long', 'P4:do': 'gap', 'P4:recognize': 'swapped' };
const BY_AGE = { little: 'next', middle: 'next', big: 'gap', school: 'swapped' };
const FITS = { 'P3:predict': 'next', 'P5:predict': 'next-long', 'P4:do': 'gap', 'P4:recognize': 'swapped' };
const colourOf = (ctx, id) => ctx.v.colour[id];

async function addRing(ctx, id, colour, at) {
  ctx.v.colour[id] = colour;
  await ctx.stage.add(id, P.ring(colour), at, { size: SIZE.ring, layer: 'front' });
}

// The chain as it hangs when the group gets to the front: a ring is missing or swapped.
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
    if (j === at && mode !== 'swapped') continue;
    const id = `ring-${(v.next += 1)}`;
    await addRing(ctx, id, j === at ? ctx.pick(others) : want[j], CHAIN[j]);
    v.chain.have[j] = id;
  }
  if (mode !== 'swapped') await ctx.stage.add('gap', P.gap(), CHAIN[at], { size: SIZE.gap, layer: 'front' });
}

// Spare rings on the counter: the two colours of a short pattern, otherwise one of each.
async function spareRings(ctx) {
  const c = ctx.v.chain;
  if (c.mode === 'swapped') return;
  const colours = c.mode === 'next' ? [...c.core].sort() : [0, 1, 2];
  for (const [x, colour] of colours.entries()) {
    const id = `ring-${(ctx.v.next += 1)}`;
    await addRing(ctx, id, colour, LOOSE[x]);
    c.loose.push(id);
  }
}
const spareOf = (ctx, colour) => ctx.v.chain.loose.find((id) => colourOf(ctx, id) === colour) ?? null;

// A ring into the missing place (or in place of the swapped one).
async function hang(ctx, id) {
  const c = ctx.v.chain;
  c.loose = c.loose.filter((x) => x !== id);
  const old = c.have[c.at];
  if (old && old !== id) ctx.stage.remove(old);
  c.have[c.at] = id;
  ctx.stage.remove('gap');
  await ctx.stage.move(id, CHAIN[c.at], MOVE);
}

// The right ring goes in: a spare one of the right colour, or a new one from the seller.
async function hangRight(ctx) {
  const c = ctx.v.chain, colour = c.want[c.at];
  let id = spareOf(ctx, colour);
  if (!id) { id = `ring-${(ctx.v.next += 1)}`; await addRing(ctx, id, colour, LOOSE[1]); }
  await hang(ctx, id);
}

const chainWhole = (ctx) => { const c = ctx.v.chain; return c.want.every((w, j) => c.have[j] && colourOf(ctx, c.have[j]) === w); };

// Somebody says the pattern ring by ring, pointing, and then which ring belongs at the place.
async function sayPattern(ctx, who) {
  const c = ctx.v.chain, upto = Math.min(c.at, c.core.length * 2);
  for (let j = 0; j < upto; j++) if (c.have[j]) ctx.stage.point?.(c.have[j]);
  await ctx.say(who, L().pattern(c.want.slice(0, upto)));
  ctx.stage.point?.(c.have[c.at] ?? 'gap');
  await ctx.say(who, c.mode === 'swapped' ? L().belongsHere(c.want[c.at]) : c.mode === 'gap' ? L().intoGap(c.want[c.at]) : L().thenComes(c.want[c.at]));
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

// Whatever happened before, everybody has a cone with the scoop the seller gives for the chain.
async function ensureCones(ctx) {
  const v = ctx.v;
  await order(ctx);
  if (!v.cones.length) {
    for (const [j, r] of eaters(ctx).entries()) await addCone(ctx, j, r);
  }
  if (!v.gift) { v.gift = true; await dealUpTo(ctx, 1); }
}


// ---------- The events

const events = {};

// Waiting in the queue: who is last, how many are in front of us? (Eulentour e.letzter, e.vorUns, e.hintenSteht)
events['ice-cream-van.queue'] = {
  async show(ctx) {
    await tell(ctx, 'waitInQueue');
    const q = ctx.v.queue;
    return { last: q.at(-1), ahead: kidsAhead(ctx).length, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.children } };
  },
  questions: {
    'N11:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: [...ctx.v.queue].filter((c) => c !== me(ctx)) },
      correct: ctx.facts.last, say: (v) => L().nameSay(nameOf(v)), pointAt: (v) => v,
    }),
    'N6:recognize': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.ahead, ctx.facts.shift, { min: 1, max: 6 }) },
      correct: ctx.facts.ahead, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed || !ctx.checking) return;
    const who = ctx.shower();
    if (result.type === 'N11:recognize') {
      await ctx.say(who, L().lastIsBack);
      ctx.stage.point?.(ctx.facts.last);
      await ctx.say(who, L().lastIs(nameOf(ctx.facts.last)));
    } else {
      await ctx.count(who, kidsAhead(ctx));
      await ctx.say(who, L().aheadAre(ctx.facts.ahead));
    }
  },
};

// The broken chain (Eulentour e.kaputt, e.angebot, e.annehmen, e.naechste, e.legstDu, e.wo, e.vertan, e.ganz,
// e.geschenkt). Which ring comes next, which one goes into the gap, which one is swapped?
events['ice-cream-van.chain'] = {
  async show(ctx) {
    await serveAhead(ctx);
    await sell(ctx, ctx.pick(L().next));
    await tell(ctx, 'ourTurn');
    return { vars: { things: L().things.rings } };
  },
  async prepare(ctx, type) {
    const mode = MODE[type] ?? BY_AGE[ctx.plan.group] ?? 'next';
    await hangChain(ctx, mode);
    await sell(ctx, mode === 'swapped' ? L().mended : L().broken);
    await sell(ctx, L().offer(eaters(ctx).length));
    await ctx.say('piko', L().weDoIt);
    await spareRings(ctx);
    ctx.stage.point?.(ctx.v.chain.have[ctx.v.chain.at] ?? 'gap');
  },
  questions: Object.fromEntries(Object.keys(FITS).map((type) => [type, (ctx) => {
    const c = ctx.v.chain;
    // Before the chain hangs, every type is possible; afterwards only the one that fits how it is broken.
    if (!c) return { answer: { kind: 'pick', ids: [] }, correct: null, say: () => '' };
    if (c.mode !== FITS[type]) return null;
    if (type === 'P4:do') {
      return {
        answer: { kind: 'feed', things: () => [...c.loose], targets: () => (c.have[c.at] ? [] : ['gap']), onFeed: (id) => hang(ctx, id), until: () => Boolean(c.have[c.at]) },
        check: () => chainWhole(ctx),
      };
    }
    if (type === 'P4:recognize') {
      return { answer: { kind: 'pick', ids: c.have.filter(Boolean) }, correct: c.have[c.at], say: () => L().thisOne, pointAt: (v) => v };
    }
    return { answer: { kind: 'pick', ids: [...c.loose] }, correct: spareOf(ctx, c.want[c.at]), say: (v) => L().colourSay(colourOf(ctx, v)), pointAt: (v) => v };
  }])),
  async reveal(ctx, result) {
    const c = ctx.v.chain;
    if (c.mode === 'swapped') {
      // The swapped ring: the seller made a mistake. After "Let's check." somebody says the pattern first.
      if (result && ctx.checking) await sayPattern(ctx, ctx.shower());
      ctx.stage.point?.(c.have[c.at]);
      await sell(ctx, L().myMistake);
      await hangRight(ctx);
    } else {
      // The ring the child picked or put in hangs there first.
      if (c.mode !== 'gap' && result?.value && c.loose.includes(result.value)) await hang(ctx, result.value);
      if (result?.mine && !result.none && !result.correct && !ctx.checking) await letsCheck(ctx);
      if (!chainWhole(ctx)) {
        await sayPattern(ctx, ctx.shower());
        await hangRight(ctx);
      } else if (!result) {
        await sayPattern(ctx, ctx.friend());
      }
    }
    for (const id of c.loose) ctx.stage.remove(id);
    c.loose = [];
    await sell(ctx, L().whole);
    await sell(ctx, L().gift(eaters(ctx).length));
  },
};

// The cones come out. A friend says there are enough for everybody: is that right? (Eulentour e.reichen,
// e.uebrig, e.fehlt, e.hole)
events['ice-cream-van.cones'] = {
  async show(ctx) {
    await order(ctx);
    const people = eaters(ctx).length;
    const n = Math.max(1, Math.min(4, people + Math.floor(ctx.random() * 3) - 1));
    await sell(ctx, ctx.pick(L().conesOut));
    for (let j = 0; j < n; j++) await addCone(ctx, j, eaters(ctx)[j] ?? null);
    return { n, people, vars: { things: L().things.cones } };
  },
  questions: {
    'N8-same:recognize': (ctx) => ({
      answer: { kind: 'yesno' }, correct: ctx.facts.n >= ctx.facts.people, say: (v) => L().enoughSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { n, people } = ctx.facts, v = ctx.v;
    const who = result && ctx.checking ? ctx.shower() : null;
    if (who) for (const cone of v.cones) ctx.stage.point?.(cone.id);
    if (n > people) {
      await (who ? ctx.say(who, L().oneLeftOver) : ctx.anyone(L().oneLeftOver));
      const extra = v.cones.pop();
      ctx.stage.remove(extra.id);
    } else if (n < people) {
      await (who ? ctx.say(who, L().oneMissing) : ctx.anyone(L().oneMissing));
      await sell(ctx, L().getOne);
      await addCone(ctx, n, eaters(ctx)[n]);
    } else if (!ctx.agreed) await (who ? ctx.say(who, L().everyoneCone) : ctx.anyone(L().everyoneCone));
    v.gift = true;
    await dealUpTo(ctx, 1);
  },
};

// The seller has scoops left: the child shares them out onto the cones, or says how many each gets. (Eulentour
// e.habe, e.gleich, e.fuer, e.wieViele, e.jederHat)
events['ice-cream-van.scoops'] = {
  async show(ctx) {
    await ensureCones(ctx);
    const people = ctx.v.cones.length, per = people === 2 && ctx.random() < 0.5 ? 3 : 2, k = per * people;
    ctx.v.scoops = [];
    for (let i = 0; i < k; i++) {
      const id = `scoop-${(ctx.v.next += 1)}`;
      await ctx.stage.add(id, P.scoop(i % 3), COUNTER[i], { size: SIZE.scoop, layer: 'front' });
      ctx.v.scoops.push(id);
    }
    await sell(ctx, L().scoopsLeft(k));
    return { per, k, people, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.scoops } };
  },
  questions: {
    'N12:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => [...ctx.v.scoops], targets: () => ctx.v.cones.filter((x) => x.n < 5).map((x) => x.id),
        onFeed: (id, target) => scoopOnto(ctx, id, ctx.v.cones.find((x) => x.id === target)), until: () => !ctx.v.scoops.length,
      },
      check: () => !ctx.v.scoops.length && ctx.v.cones.every((x) => x.n === ctx.v.cones[0].n),
    }),
    'N12:apply': (ctx) => ({
      vars: { n: ctx.facts.k, k: ctx.facts.people },
      answer: { kind: 'number', options: numberCards(ctx.facts.per, ctx.facts.shift, { min: 1, max: 6 }) },
      correct: ctx.facts.per, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { per } = ctx.facts, goal = 1 + per;
    if (result?.type === 'N12:do' && result.mine) {
      // What the child left lies on the counter: the seller gives it out, round by round.
      while (v.scoops.length) {
        const cone = v.cones.reduce((a, b) => (b.n < a.n ? b : a));
        await scoopOnto(ctx, v.scoops[0], cone);
      }
      if (!v.cones.every((x) => x.n === goal)) {
        if (!ctx.checking) await letsCheck(ctx);
        const who = ctx.shower();
        let talked = false;
        while (!v.cones.every((x) => x.n === goal)) {
          const most = v.cones.reduce((a, b) => (b.n > a.n ? b : a)), least = v.cones.reduce((a, b) => (b.n < a.n ? b : a));
          ctx.stage.point?.(most.id);
          if (!talked) { await ctx.say(who, L().thisHasMore); talked = true; }
          await setCone(ctx, most, most.n - 1);
          await setCone(ctx, least, least.n + 1);
        }
      }
    } else {
      // The seller gives them out, one for each, round by round; everybody sees how many each gets.
      for (const id of v.scoops) ctx.stage.remove(id);
      v.scoops = [];
      await dealUpTo(ctx, goal, { talkFirst: false });
    }
    // Each got `per` of these scoops; with the one from before that makes `goal`.
    await sell(ctx, L().eachGot(per, goal));
  },
};

async function scoopOnto(ctx, id, cone) {
  ctx.v.scoops = ctx.v.scoops.filter((x) => x !== id);
  await ctx.stage.move(id, HOLDER[ctx.v.cones.indexOf(cone)], 200);
  ctx.stage.remove(id);
  await setCone(ctx, cone, cone.n + 1);
}

// On the bench. A friend gives the child a scoop, or eats one quickly: how many more scoops does the child have?
// (Eulentour e.hastMehr, e.eineMehr, e.nMehr)
events['ice-cream-van.bench'] = {
  async show(ctx) {
    await ensureCones(ctx);
    await toBench(ctx);
    const friend = ctx.pick(friends(ctx)), mine = coneOf(ctx, 'player'), theirs = coneOf(ctx, friend);
    const give = theirs.n >= 1 && ctx.random() < 0.5;
    if (give) {
      await ctx.say(friend, ctx.pick(L().full));
      await setCone(ctx, theirs, theirs.n - 1);
      await setCone(ctx, mine, mine.n + 1);
    } else {
      await ctx.say(friend, ctx.pick(L().melting));
      await setCone(ctx, theirs, Math.max(0, theirs.n - 1));
    }
    const diff = mine.n - theirs.n;
    return { friend, diff, a: mine.n, b: theirs.n, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.scoops } };
  },
  questions: {
    'N19:recognize': (ctx) => (ctx.facts.diff < 1 ? null : {
      childOnly: true, who: ctx.facts.friend,
      answer: { kind: 'number', options: numberCards(ctx.facts.diff, ctx.facts.shift, { min: 0, max: 5 }) },
      correct: ctx.facts.diff, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed || !ctx.checking) return;
    const { friend, a, b, diff } = ctx.facts, who = ctx.shower(friend);
    ctx.stage.point?.(coneOf(ctx, 'player').id);
    ctx.stage.point?.(coneOf(ctx, friend).id);
    await ctx.say(who, L().youHave(a, ctx.name(friend), b));
    await ctx.say(who, L().nMoreIs(diff));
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
      colour: {}, chain: null, flavour: {}, ordered: false, cones: [], scoops: [], gift: false, onBench: false, next: 0,
    };
    stage.backdrop();
    await stage.addCharacter(seller, SELLER, 'seller', { standing: true });
    // Children of the playground are in the queue already.
    for (let i = 0; i < w.ahead; i++) ctx.v.queue.push(await newKid(ctx, QUEUE_SPOT[i]));
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // It is hot, the van is here (Eulentour e.ankommen.*); the friends queue up at the back (e.lang).
    await talk(ctx, 'arrive');
    await tell(ctx, 'longQueue');
    for (const r of ['guest', 'player', 'piko'].filter((x) => ctx.roles.includes(x))) {
      ctx.v.queue.push(ctx.character(r));
      await stage.walk(ctx.character(r), QUEUE_SPOT[ctx.v.queue.length - 1], 1300);
    }
    // More come behind us (e.nochWelche).
    const behind = 1 + Math.floor(ctx.random() * 2);
    for (let i = 0; i < behind; i++) {
      const c = await newKid(ctx, OFF.left);
      ctx.v.queue.push(c);
      await stage.walk(c, QUEUE_SPOT[ctx.v.queue.length - 1], 1500);
    }
    await tell(ctx, 'moreBehind');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    if (!v.chain) {
      await serveAhead(ctx);
      v.chain = { mode: 'none', loose: [] };
    }
    await ensureCones(ctx);
    for (const id of v.scoops) stage.remove(id);
    v.scoops = [];
    await sell(ctx, ctx.pick(L().enjoy));
    await toBench(ctx);
    // Eating (Eulentour e.kalt, e.meins); the napkins into the bin; then on.
    await talk(ctx, 'eat');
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

