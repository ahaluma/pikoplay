// Nuts for the squirrels at the picnic (new, plans/fehlende-faehigkeiten-bericht.md, approved: N8 fewer). The
// picnic is over and a bag of nuts is left. Two squirrels come down the tree, each with the nuts it has collected
// for the winter: one pile lies close together, the other spread wide, so the wide one looks like more. The rule
// is fair: the squirrel with fewer nuts gets the next nut from our bag.
//   The main task (N8-fewer): which squirrel has fewer? The child taps one, and the guest gives it the nut. When
//   it had more, the other squirrel looks cross, and the guest takes the nut back. Or the guest points at the
//   small, tight pile and says that one has fewer, right about half the time (its mistake is a child's: it looks
//   at how much room the nuts take).
//   Levels down: how many nuts does the spread squirrel have (N6)? The guest lays that many in a row, and a nut
//   still lying there, or none left to lay, shows how it fits; Piko counts the tight pile. Then counting the spread
//   nuts together (N4), at last Piko lays both piles side by side and a nut is left over.
//   At the end the squirrel with fewer gets nuts until both have the same: "Now both have four nuts."
//
// Nobody judges an answer. The squirrels have no lines; a cross face shows that something was not fair.
import { linesFor, fillLine, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './squirrel-lines.js';
import PHRASINGS from './squirrel-phrasings.js';
import { STAND, OFF, BLANKET, PICTURES, SIZE, NUTS, NUT_PICTURES as P, NUT_SIZE } from './scene.js';
import { TEACHER, PARTNER } from '../../core/cast.js';

const L = () => linesFor(LINES);
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : piko(ctx));
const guestSays = (ctx, v, o = {}) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });
const pikoSays = (ctx, v, o = {}) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });

// The pairs of piles (fewer, more) for each number range: one apart at first, later two apart too. Up to three
// it is two and three: a single nut spread wide looks like nothing.
export const PAIRS = { 3: [[2, 3]], 5: [[3, 4], [4, 5], [2, 4], [3, 5]], 10: [[6, 7], [7, 8], [5, 7], [8, 9], [6, 8]] };

// ---------- The world: ctx.v.pile[j] are the ids of squirrel j's nuts, ctx.v.look[j] 'tight' or 'wide'.

const sq = (j) => `squirrel-${j}`;
const spot = (ctx, j, k) => (ctx.v.rows ? NUTS.row(j, k) : NUTS[ctx.v.look[j]](j, k));
async function newNut(ctx, at) {
  const id = `nut-${ctx.v.made++}`;
  await ctx.stage.add(id, P.nut(), at, { size: NUT_SIZE.nut, layer: 'front' });
  return id;
}
// A nut from our bag to squirrel j: the guest gives it.
async function give(ctx, j) {
  const v = ctx.v, id = await newNut(ctx, NUTS.bag);
  await ctx.stage.move(id, spot(ctx, j, v.pile[j].length), 420);
  v.pile[j].push(id);
}
// The nut just given goes back into the bag.
async function takeBack(ctx, j) {
  const id = ctx.v.pile[j].pop();
  await ctx.stage.move(id, NUTS.bag, 380);
  ctx.stage.remove(id);
}
function cross(ctx, j, on) { ctx.stage.change(sq(j), P.squirrel(j, on)); }
// Put squirrel j's nuts back where they lay.
async function relay(ctx, j) {
  await Promise.all(ctx.v.pile[j].map((id, k) => ctx.stage.move(id, spot(ctx, j, k), 260)));
}

// The situation, once the visit knows its range: the two piles and which one is spread. The guest's claim is
// always that the tight pile has fewer, and it is right about half the time.
async function setUp(ctx) {
  const f = ctx.facts, v = ctx.v;
  const right = ctx.guestRight();
  const r = ctx.task?.range ?? (ctx.world?.most > 5 ? 10 : ctx.world?.most > 3 ? 5 : 3);
  const [few, many] = ctx.pick(PAIRS[r >= 10 ? 10 : r >= 5 ? 5 : 3]);
  const fj = ctx.random() < 0.5 ? 0 : 1, mj = 1 - fj;
  // Half the time the spread pile is the one with fewer, so neither look gives it away.
  const tightFewer = right;
  v.look[fj] = tightFewer ? 'tight' : 'wide';
  v.look[mj] = tightFewer ? 'wide' : 'tight';
  const wj = v.look[0] === 'wide' ? 0 : 1, tj = 1 - wj;
  Object.assign(f, { r, few, many, fj, mj, wj, tj, right: tightFewer, given: false, compared: false, shift: Math.floor(ctx.random() * 3) });
  await pikoSays(ctx, L().squirrelsCome);
  for (const j of [0, 1]) {
    await ctx.stage.add(sq(j), P.squirrel(j), NUTS.tree, { size: NUT_SIZE.squirrel, layer: 'front' });
    await ctx.stage.move(sq(j), NUTS.squirrel[j], 900);
  }
  await pikoSays(ctx, L().collecting);
  for (const j of [0, 1]) {
    const n = j === fj ? few : many;
    for (let k = 0; k < n; k++) {
      const id = await newNut(ctx, NUTS.squirrel[j]);
      await ctx.stage.move(id, spot(ctx, j, k), 200);
      v.pile[j].push(id);
    }
  }
  await pikoSays(ctx, L().rule);
  // The player's character asks the question of the story.
  await ctx.say('player', one(ctx, L().whoGets));
}
const count = (ctx, j) => ctx.v?.pile[j ?? 0]?.length ?? 0;
const cards = (ctx, f = ctx.facts) => numberCards(count(ctx, f.wj), f.shift ?? 0, { min: 1, max: 10 });

// The guest gives the nut to squirrel j. When j had fewer, it fits; otherwise the other one looks cross and the
// nut goes back. Returns whether it fit.
async function tryGive(ctx, j) {
  const f = ctx.facts;
  await guestSays(ctx, L().giveNut, { at: sq(j) });
  await give(ctx, j);
  if (j === f.fj) { f.given = true; return true; }
  cross(ctx, f.fj, true);
  ctx.stage.point?.(sq(f.fj));
  await guestSays(ctx, L().crossOther);
  await guestSays(ctx, L().takeBack);
  await takeBack(ctx, j);
  return false;
}
// After the spread pile is known: Piko counts the tight one, says which has fewer, and the nut goes there.
async function compareAndGive(ctx) {
  const f = ctx.facts;
  await pikoSays(ctx, L().otherOne, { at: sq(f.tj) });
  await ctx.count(piko(ctx), [...ctx.v.pile[f.tj]]);
  await pikoSays(ctx, L().andThisOne(count(ctx, f.tj)), { at: sq(f.tj) });
  await pikoSays(ctx, L().compare(f.few, f.many), { at: sq(f.fj) });
  f.compared = true;
  await tryGive(ctx, f.fj);
}

const events = {};

events['squirrels.fewer'] = {
  ladder: true,
  async show() {
    return { set: false, shown: false, doubted: false, vars: { things: L().words.things } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) { f.set = true; await setUp(ctx); }
    // A level down, or a child who starts below the main task: the guest looks at the spread nuts, out of its own
    // need, so it is clear which nuts we look at.
    if (f.shown || f.doubted || level === 0 || level === 3) return;
    await guestSays(ctx, level === 1 || first ? L().hintFar : L().hintCount, { at: sq(f.wj) });
  },

  questions: {
    'N8-fewer:recognize': (ctx, f = ctx.facts) => ({
      answer: { kind: 'pick', ids: [sq(0), sq(1)] }, correct: sq(f.fj ?? 0), say: (v) => L().pickSay[v === sq(1) ? 1 : 0], pointAt: (v) => v,
    }),
    // The guest points at the tight pile and asks the child for help (src/play/visit.js).
    'N8-fewer:check': (ctx, f = ctx.facts) => (!ctx.roles.includes(PARTNER) ? null : {
      who: guest(ctx), claim: ctx.pick(L().claimFewer), claimAt: sq(f.tj ?? 0),
      answer: { kind: 'yesno' }, correct: Boolean(f.right), say: (yes) => L().rightSay(yes),
    }),
    'N6:recognize': (ctx, f = ctx.facts) => ({
      answer: { kind: 'number', options: cards(ctx) }, correct: count(ctx, f.wj ?? 0), say: (n) => L().nutsSay(n), pointAt: () => sq(f.wj ?? 0),
    }),
    // Counting together: every tap anywhere is the next nut, Piko counts along.
    'N4:do': (ctx, f = ctx.facts) => ({
      answer: { kind: 'countAlong', ids: [...(ctx.v?.pile[f.wj ?? 0] ?? [])], countAloud: true }, check: (v) => v?.counted === count(ctx, f.wj),
    }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, v = ctx.v, level = ctx.level, val = result && !result.none ? result.value : null;
    if (level === 0) {
      if (result?.type === 'N8-fewer:check') {
        // A doubt: we look at how many the spread squirrel has.
        if (val === false) { f.doubted = true; return 1; }
        if (await tryGive(ctx, f.tj)) return true;
        await guestSays(ctx, L().oopsSmall);
        f.shown = true;
        await ctx.lookTogether();
        return 1;
      }
      const j = val === sq(0) ? 0 : val === sq(1) ? 1 : null;
      if (j == null) return 1;
      if (await tryGive(ctx, j)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 1;
    }
    if (level === 1) {
      // The guest lays the child's number of the spread nuts in a row.
      const n = typeof val === 'number' ? val : 0, have = count(ctx, f.wj);
      if (n > 0) await guestSays(ctx, L().lineUp(n));
      for (let k = 0; k < Math.min(n, have); k++) await ctx.stage.move(v.pile[f.wj][k], NUTS.row(f.wj, k), 260);
      if (n === have) {
        await relay(ctx, f.wj);
        await compareAndGive(ctx);
        return true;
      }
      if (n < have) { for (const id of v.pile[f.wj].slice(n)) ctx.stage.point?.(id); await guestSays(ctx, L().stillThere); } else await guestSays(ctx, L().notThatMany);
      await relay(ctx, f.wj);
      f.shown = true;
      await ctx.lookTogether();
      return false;
    }
    if (level === 2) {
      if (result?.value?.counted !== count(ctx, f.wj)) return false;
      await pikoSays(ctx, L().nutsSay(count(ctx, f.wj)), { at: sq(f.wj) });
      await compareAndGive(ctx);
      return true;
    }
    // The lowest level: Piko lays both piles side by side, and the nuts left over show who has fewer.
    await pikoSays(ctx, L().sideBySide);
    v.rows = true;
    await relay(ctx, 0);
    await relay(ctx, 1);
    for (const id of v.pile[f.mj].slice(f.few)) ctx.stage.point?.(id);
    await pikoSays(ctx, L().leftOver(f.many - f.few), { at: sq(f.fj) });
    f.compared = true;
    await tryGive(ctx, f.fj);
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we looked afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && !ctx.facts.right ? 0 : level),

  // The squirrel with fewer gets nuts until both have the same, and Piko says it.
  async solved(ctx) {
    const f = ctx.facts;
    cross(ctx, f.fj, false);
    if (!f.given) await tryGive(ctx, f.fj);
    if (!f.compared) await pikoSays(ctx, L().compare(f.few, f.many), { at: sq(f.fj) });
    while (count(ctx, f.fj) < count(ctx, f.mj)) {
      await guestSays(ctx, L().oneMore, { at: sq(f.fj) });
      await give(ctx, f.fj);
    }
    await pikoSays(ctx, L().result(f.many));
  },
};
// ---------- Arriving and going on

export default {
  activity: 'squirrels',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    ctx.v = { pile: [[], []], look: ['tight', 'wide'], made: 0, rows: false };
    stage.backdrop();
    await stage.add('blanket', PICTURES.blanket(), BLANKET, { size: SIZE.blanket, layer: 'back' });
    await stage.add('nut-bag', P.bag(), NUTS.bag, { size: NUT_SIZE.bag, layer: 'things' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    // The squirrels carry their nuts up the tree.
    await pikoSays(ctx, L().carry);
    for (const j of [0, 1]) {
      await Promise.all([...v.pile[j], sq(j)].map((id) => stage.move(id, NUTS.tree, 900)));
      for (const id of [...v.pile[j], sq(j)]) stage.remove(id);
    }
    await talk(ctx, 'goodbye');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};
