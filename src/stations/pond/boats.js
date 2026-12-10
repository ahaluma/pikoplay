// The boat hire at the pond (new, plans/fehlende-faehigkeiten-bericht.md, approved: G15 dividing into groups,
// school preparation). Children from the playground want to go out in the pedal boats, and exactly two fit in each
// boat. How many boats do they need?
//   The main task (G15): the child says how many boats, and the guest pulls that many along the jetty. The children
//   get in two by two: with too few boats some stay on the bank, with too many one boat rocks empty and goes back.
//   Or the guest says how many and asks, right about half the time; its mistake is a child's: one boat for each
//   child.
//   Levels down: the boats are there and the children got in as they came. Are there as many in each boat (G14)?
//   A boat with three sits low and wobbles, one with a single child goes round in circles. Then: the children stand
//   in pairs, how many pairs are there (G5)? At last Piko puts them in pair by pair and counts the boats.
//   At the end everybody goes out for a round, and Piko says it once: "Six children, always two, that is three
//   boats."
//   Up, from 6½: more children come running. Does each child have a partner (G6)? How many are left over (G16)?
//   A child left alone rides with Piko.
//
// Nobody judges an answer. The children have no lines.
import { linesFor, fillLine, talk as storyTalk, numberCards } from '../story.js';
import { plannedTask } from '../../play/visit.js';
import { TEACHER, PARTNER } from '../../core/cast.js';
import { LINES } from './boat-lines.js';
import PHRASINGS from './boat-phrasings.js';
import { STAND, OFFSTAGE, BOATS, BOAT_PICTURES as P, BOAT_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : piko(ctx));
const guestSays = (ctx, v, o = {}) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });
const pikoSays = (ctx, v, o = {}) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });
const HERE = { player: STAND[0], piko: STAND[1], guest: STAND[2] };
const MOVE = 380;

// ---------- The world: ctx.v.kids are the children (ids), ctx.v.boats the boats at the jetty, ctx.v.in[b] the
// children in boat b.

async function newKid(ctx, at) {
  const v = ctx.v, id = `kid-${v.made}`;
  await ctx.stage.add(id, P.kid(v.made), at, { size: SIZE.kid, layer: 'things' });
  v.made += 1;
  v.kids.push(id);
  return id;
}
// The children wait on the bank side by side, or in pairs.
async function standBy(ctx, { pairs = false } = {}) {
  const v = ctx.v, n = v.kids.length;
  await Promise.all(v.kids.map((id, i) => ctx.stage.move(id, pairs ? BOATS.pair(Math.floor(i / 2), i % 2) : BOATS.wait(i, n), MOVE)));
  v.paired = pairs;
}
// The guest pulls k boats from the hire along the jetty.
async function fetchBoats(ctx, k) {
  const v = ctx.v;
  if (k > 0) await guestSays(ctx, L().fetch(k));
  for (let b = 0; b < k; b++) {
    const id = `boat-${v.boatsMade++}`;
    await ctx.stage.add(id, P.boat(), BOATS.hire, { size: SIZE.boat, layer: 'front' });
    await ctx.stage.move(id, BOATS.boat(b, k), 420);
    v.boats.push(id);
    v.in.push([]);
  }
}
// Everybody out of the boats onto the bank again, and the boats back to the hire.
async function allOut(ctx, { pairs = false } = {}) {
  const v = ctx.v;
  v.in = v.boats.map(() => []);
  await standBy(ctx, { pairs });
  for (const id of v.boats) { await ctx.stage.move(id, BOATS.hire, 300); ctx.stage.remove(id); }
  v.boats = [];
  v.in = [];
}
// Child id gets into boat b.
async function getIn(ctx, id, b) {
  const v = ctx.v;
  await ctx.stage.move(id, BOATS.seat(b, v.boats.length, v.in[b].length), 300);
  v.in[b].push(id);
}
// The children get in two by two, in the order they stand, as long as there are boats. Returns how many stay on
// the bank and how many boats stay empty.
async function boardInTwos(ctx) {
  const v = ctx.v;
  let k = 0;
  for (const id of v.kids) {
    const b = Math.floor(k / 2);
    if (b >= v.boats.length) break;
    await getIn(ctx, id, b);
    k += 1;
  }
  return { standing: v.kids.length - k, empty: v.in.filter((x) => x.length === 0).length };
}
// The child's (or the guest's) number of boats is tried out: the boats come and the children get in. When it does
// not fit, the guest notices and everybody gets out again. Returns whether it fit.
async function tryBoats(ctx, k) {
  const f = ctx.facts;
  await fetchBoats(ctx, k);
  const { standing, empty } = await boardInTwos(ctx);
  if (!standing && !empty) { f.seated = true; return true; }
  if (standing) {
    for (const id of ctx.v.kids.slice(-standing)) ctx.stage.point?.(id);
    await guestSays(ctx, L().stillStanding(standing));
  } else {
    for (const [b, kids] of ctx.v.in.entries()) if (!kids.length) ctx.stage.point?.(ctx.v.boats[b]);
    await guestSays(ctx, L().emptyBoat(empty));
  }
  await guestSays(ctx, L().outAgain);
  await allOut(ctx);
  return false;
}

// ---------- How many boats: the main task (G15)

// The situation, once the visit knows its level: four or six children (the planned task has range 10 only), and
// the guest's claim for its own turn.
async function setUp(ctx) {
  const f = ctx.facts;
  const right = ctx.guestRight();
  const n = ctx.pick([4, 6]);
  Object.assign(f, { n, boats: n / 2, right, claim: right ? n / 2 : n, shift: Math.floor(ctx.random() * 3), seated: false });
  await pikoSays(ctx, L().kidsCome);
  for (let i = 0; i < n; i++) {
    const id = await newKid(ctx, BOATS.gone);
    await ctx.stage.move(id, BOATS.wait(i, n), 500);
  }
  await pikoSays(ctx, L().wantBoats(n));
  await pikoSays(ctx, L().twoEach);
  // The player's character asks the question of the story.
  await ctx.say('player', one(ctx, L().howManyBoats));
}
const cards = (ctx, f = ctx.facts) => numberCards(f.boats, f.shift ?? 0, { min: 1, max: f.n ?? 6 });

// Level 1: the boats are there, and the children got in as they came. Half the time it is two in each; otherwise
// one boat has three and another one.
async function seatAsTheyCame(ctx) {
  const f = ctx.facts, v = ctx.v;
  await standBy(ctx);
  await fetchBoats(ctx, f.boats);
  f.even = ctx.random() < 0.5;
  const counts = Array(f.boats).fill(2);
  if (!f.even) { counts[0] = 3; counts[f.boats - 1] = 1; }
  let i = 0;
  for (const [b, c] of counts.entries()) for (let k = 0; k < c; k++) await getIn(ctx, v.kids[i++], b);
}
// The boats push off: a boat with three sits low and wobbles, one with a single child goes round in circles.
async function pushOff(ctx) {
  const v = ctx.v;
  const odd = v.in.map((kids, b) => [kids.length, b]).filter(([c]) => c !== 2);
  if (!odd.length) { await guestSays(ctx, L().allStraight); return true; }
  for (const [, b] of odd) ctx.stage.point?.(v.boats[b]);
  await guestSays(ctx, L().wobbles);
  return false;
}
// One child changes from the full boat to the one with one: now two in each.
async function evenUp(ctx) {
  const v = ctx.v;
  const from = v.in.findIndex((x) => x.length > 2), to = v.in.findIndex((x) => x.length < 2);
  if (from < 0 || to < 0) return;
  await pikoSays(ctx, L().changeBoat, { at: v.boats[from] });
  const id = v.in[from].pop();
  await getIn(ctx, id, to);
  ctx.facts.seated = true;
}

const events = {};

events['boats.hire'] = {
  ladder: true,
  async show() {
    return { set: false, shown: false, doubted: false, vars: { things: L().words.things } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) { f.set = true; await setUp(ctx); }
    if (level === 1) await seatAsTheyCame(ctx);
    if (level === 2) {
      if (ctx.v.boats.length) await allOut(ctx);
      if (!first && !f.shown && !f.doubted) await guestSays(ctx, L().hintPairs);
      await pikoSays(ctx, L().standInTwos);
      await standBy(ctx, { pairs: true });
    }
  },

  questions: {
    'G15:predict': (ctx, f = ctx.facts) => ({
      vars: { n: f.n }, answer: { kind: 'number', options: cards(ctx) }, correct: f.boats, say: (k) => L().boatsSay(k),
    }),
    // The guest claims and asks the child for help (src/play/visit.js).
    'G15:check': (ctx, f = ctx.facts) => (!ctx.roles.includes(PARTNER) ? null : {
      who: guest(ctx), vars: { n: f.n }, claim: ctx.pick(L().claimBoats(f.n ?? 4, f.claim ?? 2)),
      answer: { kind: 'yesno' }, correct: f.claim === f.boats, say: (yes) => L().rightSay(yes),
    }),
    'G14:recognize': (ctx, f = ctx.facts) => ({
      answer: { kind: 'yesno' }, correct: Boolean(f.even), say: (yes) => L().sameSay(yes),
    }),
    'G5:recognize': (ctx, f = ctx.facts) => ({
      vars: { n: f.n }, answer: { kind: 'number', options: cards(ctx) }, correct: f.boats, say: (k) => L().pairsSay(k),
    }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, val = result && !result.none ? result.value : null;
    if (level === 0) {
      if (result?.type === 'G15:check') {
        // A doubt: the children stand in pairs, and we look how many pairs there are.
        if (val === false) { f.doubted = true; return 2; }
        if (await tryBoats(ctx, f.claim)) return true;
        await guestSays(ctx, L().oopsEach);
        f.shown = true;
        return 1;
      }
      if (typeof val !== 'number') return 1;
      if (await tryBoats(ctx, val)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 1;
    }
    if (level === 1) {
      // The boats push off; when it is not two in each, a child changes boats.
      const even = await pushOff(ctx);
      if (!even) await evenUp(ctx);
      f.seated = true;
      if (val === f.even) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 2) {
      if (typeof val === 'number' && await tryBoats(ctx, val)) return true;
      if (typeof val !== 'number') await allOut(ctx, { pairs: true });
      else await standBy(ctx, { pairs: true });
      f.shown = true;
      return false;
    }
    // The lowest level: Piko puts the children in pair by pair and counts the boats.
    if (ctx.v.boats.length) await allOut(ctx, { pairs: true });
    await pikoSays(ctx, L().pairByPair);
    for (let b = 0; b < f.boats; b++) {
      const id = `boat-${ctx.v.boatsMade++}`;
      await ctx.stage.add(id, P.boat(), BOATS.hire, { size: SIZE.boat, layer: 'front' });
      await ctx.stage.move(id, BOATS.boat(b, f.boats), 420);
      ctx.v.boats.push(id);
      ctx.v.in.push([]);
      await getIn(ctx, ctx.v.kids[2 * b], b);
      await getIn(ctx, ctx.v.kids[2 * b + 1], b);
      await pikoSays(ctx, L().boatCount(b + 1), { at: id });
    }
    f.seated = true;
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we looked afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && !ctx.facts.right ? 0 : level),

  // Everybody in, a round on the water, and Piko says it once.
  async solved(ctx) {
    const f = ctx.facts;
    if (!f.seated) {
      if (ctx.v.boats.length) await allOut(ctx);
      await fetchBoats(ctx, f.boats);
      await boardInTwos(ctx);
    }
    await ride(ctx);
    await pikoSays(ctx, L().result(f.n, f.boats));
  },
};

// A round on the water: the boats go out with their children and come back to the jetty.
async function ride(ctx) {
  const v = ctx.v, n = v.boats.length;
  await guestSays(ctx, L().offWeGo);
  const go = async (b, to) => {
    const at = to(b);
    await Promise.all([ctx.stage.move(v.boats[b], at, 1400), ...v.in[b].map((id, j) => ctx.stage.move(id, { x: at.x + (j === 0 ? -25 : 25) + (j > 1 ? 12 : 0), y: at.y - 26 - (j > 1 ? 10 : 0) }, 1400))]);
  };
  await Promise.all(v.boats.map((_, b) => go(b, (x) => BOATS.out(x, n))));
  await Promise.all(v.boats.map((_, b) => go(b, (x) => BOATS.boat(x, n))));
}

// ---------- More children come (G6 even and odd, G16 the remainder; up from 6½)

events['boats.late'] = {
  async show(ctx) {
    const v = ctx.v;
    // Everybody out of the boats first; the boats wait at the hire.
    if (v.boats.length) await allOut(ctx);
    const more = ctx.random() < 0.65 ? 1 : 2;
    const n0 = v.kids.length;
    await guestSays(ctx, L().moreCome(more));
    for (let i = 0; i < more; i++) await newKid(ctx, BOATS.gone);
    await standBy(ctx);
    const n = n0 + more;
    await pikoSays(ctx, L().nowWeAre(n));
    return { n, left: n % 2, shift: Math.floor(ctx.random() * 2), vars: { things: L().words.things, n } };
  },
  questions: {
    'G6:predict': (ctx, f = ctx.facts) => ({
      vars: { n: f.n }, answer: { kind: 'yesno' }, correct: f.left === 0, say: (yes) => L().partnerSay(yes),
    }),
    'G16:predict': (ctx, f = ctx.facts) => ({
      vars: { n: f.n }, answer: { kind: 'number', options: [0, 1, 2] }, correct: f.left, say: (k) => L().leftSay(k),
    }),
  },
  // They stand in pairs: a child alone at the end shows it. It rides with Piko.
  async reveal(ctx) {
    const f = ctx.facts, v = ctx.v;
    await pikoSays(ctx, L().standInTwos);
    await standBy(ctx, { pairs: true });
    if (f.left) {
      ctx.stage.point?.(v.kids.at(-1));
      await pikoSays(ctx, L().aloneSay);
      await pikoSays(ctx, L().withPiko);
    } else await pikoSays(ctx, L().everyonePartner);
    const k = Math.floor(f.n / 2);
    await fetchBoats(ctx, k);
    await boardInTwos(ctx);
    if (f.left) { const id = v.kids.at(-1); await ctx.stage.move(id, HERE[piko(ctx)] ?? HERE.piko, MOVE); }
    await ride(ctx);
    await pikoSays(ctx, f.left ? L().resultLeft(f.n, k) : L().result(f.n, k));
  },
};

// The level up only once the main task is secure (content/model/main-tasks.js, up by event). A plan made by hand
// (tests, a thorough run) gets it whenever it asks for it.
function leaveOut(ctx, event) {
  if (event !== 'boats.late') return false;
  const t = plannedTask(ctx.plan, 'boats');
  if (!t) return ctx.plan.group !== 'school';
  return !(t.up ?? []).includes(event);
}

// ---------- Arriving and going on

export default {
  activity: 'boats',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  leaveOut,
  async begin(ctx) {
    const { stage } = ctx;
    ctx.v = { kids: [], boats: [], in: [], made: 0, boatsMade: 0, paired: false };
    stage.backdrop();
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFFSTAGE, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), HERE[r] ?? HERE.guest, 1400 + i * 250)));
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    // The children get out, wave and run back to the playground.
    if (v.boats.length) await allOut(ctx);
    await talk(ctx, 'goodbye');
    await Promise.all(v.kids.map((id, i) => stage.move(id, { x: BOATS.gone.x + i * 40, y: BOATS.gone.y }, 1600)));
    for (const id of v.kids) stage.remove(id);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFFSTAGE.x + i * 120, y: OFFSTAGE.y }, 2600)));
  },
  events,
};
