// Pretzels for the way (station 1a): how many are left in the bag? (N17 taking away; plans/hauptaufgaben-vielfalt-
// bericht.md in the project files, agreed 10 December 2026: each main question comes once in the whole game, and
// "one for each" is the pond's.)
//
// The practical problem: is there enough left for the way home? Whoever brought the bag lays the pretzels on the
// bench, and Piko counts them aloud, so the whole is known. Some of us are hungry already and take one each; the
// rest is for the way home. The levels of the ladder (content/model/main-tasks.js, 'take-away'):
//   0  the pretzels went into the paper bag, nobody can see in; how many are left in it (N17:predict)? About every
//      second visit the guest shakes the bag first and says how many are left, right about half the time
//      (N17:check). The bag is tipped out on the bench: that is the ending, the same for every answer.
//   1  the pretzels stay on the bench and the hungry ones take theirs from there: how many are left on the bench
//      (N6:recognize: finding how many is below taking away)? The guest puts that many into the bag for the way
//      home; one still lying there, or one too few to take, shows how it fits.
//   2  the guest is mixed up: the child counts what is left with Piko (N4:do)
//   3  Piko counts them alone (not scored, cannot go wrong)
// When an answer does not fit, the world shows it, the guest notices aloud, and we count together (level 2). At
// the end Piko brings it together: "Five pretzels, three eaten, two are still in the bag."
import { TEACHER, PARTNER } from '../../core/cast.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { BENCH_PLACES, CLOTH_AT, MORNING, MORNING_SIZE } from './scene.js';
import { L, piko, guest, one, handOf, pretzelBag, arrive, setOff } from './morning.js';
import { numberCards } from '../story.js';
import { Word } from '../../play/visit.js';

const pickOne = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
// Where the k-th pretzel lies on the cloth on the bench: four places, a fifth on top of the first.
const onBench = (k) => { const p = BENCH_PLACES[k % BENCH_PLACES.length]; return { x: p.x, y: p.y - 6 - 14 * Math.floor(k / BENCH_PLACES.length) }; };
const bagSpot = (ctx) => ctx.stage.where?.('pretzel-bag') ?? handOf(ctx, guest(ctx));
const say = (ctx, who, v, o = {}) => ctx.say(who, one(ctx, pickOne(ctx, v)), { keep: true, ...o });
const pikoSays = (ctx, v, o) => say(ctx, piko(ctx), v, o);
const guestSays = (ctx, v, o) => say(ctx, guest(ctx), v, o);

// ---------- The world: ctx.cross.ready are the pretzels on the bench (ids), ctx.cross.inBag how many are in the bag.

async function newPretzel(ctx, at) {
  const id = `pretzel-${(ctx.cross.made += 1)}`;
  await ctx.stage.add(id, MORNING.pretzel, at, { size: MORNING_SIZE.pretzel, layer: 'front' });
  return id;
}
// One from the bench into the bag.
async function benchToBag(ctx) {
  const x = ctx.cross, id = x.ready.pop();
  if (!id) return false;
  await ctx.stage.move(id, bagSpot(ctx), 300);
  ctx.stage.remove(id);
  x.inBag += 1;
  return true;
}
// The bag is tipped out: everything in it comes onto the cloth.
async function tipOut(ctx) {
  const x = ctx.cross;
  while (x.inBag > 0) {
    x.inBag -= 1;
    const id = await newPretzel(ctx, bagSpot(ctx));
    await ctx.stage.move(id, onBench(x.ready.length), 320);
    x.ready.push(id);
  }
}
const left = (ctx) => ctx.cross.ready.length + ctx.cross.inBag;

// The hungry ones take one each: from the bag, or from the bench when they lie there. Who eats: Piko and the guest
// first, the player's character when three eat. The player's character says nothing (it only asks).
async function eat(ctx, k) {
  const x = ctx.cross;
  const order = [PARTNER, TEACHER, 'player'].filter((r) => ctx.roles.includes(r));
  const eaters = order.slice(0, k);
  await say(ctx, ctx.friend('player'), L().whoHungry);
  for (const r of eaters) {
    let id;
    if (x.inBag > 0) { x.inBag -= 1; id = await newPretzel(ctx, bagSpot(ctx)); } else id = x.ready.pop();
    if (r !== 'player') await say(ctx, r, L().takeOne);
    await ctx.stage.move(id, handOf(ctx, r), 380);
    x.eaten.push(id);
  }
  await ctx.stage.wait?.(400);
  for (const id of x.eaten) ctx.stage.remove(id);
}

// The situation, once the visit knows its level and range: the pretzels are laid on the bench and counted, then
// they go into the bag (main task) or stay there (levels below), and the hungry ones take theirs.
async function setUp(ctx) {
  const x = ctx.cross, f = ctx.facts;
  const range = ctx.task?.range ?? 3;
  f.n = range >= 5 ? 4 + Math.floor(ctx.random() * 2) : 3;
  // Up to 3: three in the bag and one or two eaten; up to 5: four or five, and two or three eaten.
  f.k = (range >= 5 ? 2 : 1) + Math.floor(ctx.random() * 2);
  f.left = f.n - f.k;
  await pretzelBag(ctx);
  // Food never goes on the bare bench: the guest spreads a cloth first, and the pretzels lie on it.
  await guestSays(ctx, L().cloth);
  await ctx.stage.add('bench-cloth', MORNING.cloth, CLOTH_AT, { size: MORNING_SIZE.cloth, layer: 'things' });
  for (let i = 0; i < f.n; i++) {
    const id = await newPretzel(ctx, bagSpot(ctx));
    await ctx.stage.move(id, onBench(i), 260);
    x.ready.push(id);
  }
  await ctx.count(piko(ctx), [...x.ready]);
  await pikoSays(ctx, L().pretzelsN(f.n));
  await pikoSays(ctx, L().forHome);
  if (ctx.task?.start === 0) {
    // Into the bag: nobody can see in any more.
    await pikoSays(ctx, L().intoBag);
    while (x.ready.length) await benchToBag(ctx);
  }
  await eat(ctx, f.k);
  // The player's character asks the question of the story.
  await ctx.say('player', one(ctx, pickOne(ctx, L().enoughHome)));
  // The guest's try: right about half the time, otherwise one off (never below none).
  f.right = ctx.guestRight();
  f.claim = f.right ? f.left : f.left === 0 || ctx.random() < 0.5 ? f.left + 1 : f.left - 1;
}

const cards = (ctx) => numberCards(ctx.facts.left, ctx.facts.shift, { min: 0, max: ctx.facts.n });
const sayN = (n) => L().pretzelsN(n);

export const scene = {
  ladder: true,
  async show(ctx) {
    ctx.cross.state = { doubted: false, set: false, shown: false };
    return { shift: Math.floor(ctx.random() * 3) };
  },

  async level(ctx, level, { first }) {
    const o = ctx.cross.state;
    if (!o.set) { o.set = true; await setUp(ctx); }
    if (level === 0 && ctx.task.view === 'check') await guestSays(ctx, L().shakeBag);
    // On the way down the guest says what it needs, out of its own need.
    if (!first && level === 2 && !o.doubted && !o.shown) await guestSays(ctx, L().hintCount);
  },

  questions: {
    'N17:predict': (ctx, f = ctx.facts) => ({ vars: { n: f.n, k: f.k }, answer: { kind: 'number', options: cards(ctx) }, correct: f.left, say: sayN }),
    // The guest claims and asks the child for help (src/play/visit.js).
    'N17:check': (ctx, f = ctx.facts) => ({ vars: { n: f.n, k: f.k, m: f.claim }, claim: L().claimLeft(f.claim), answer: { kind: 'yesno' }, correct: f.claim === f.left, say: (v) => L().right(v) }),
    'N6:recognize': (ctx, f = ctx.facts) => ({ vars: { n: f.n, k: f.k }, answer: { kind: 'number', options: cards(ctx) }, correct: f.left, say: sayN }),
    // Counting together: every tap anywhere is the next one, Piko counts along, the count ends with the total.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: [...ctx.cross.ready], countAloud: true }, check: (v) => v?.counted === ctx.facts.left }),
  },

  // Plays the answer out. true: solved; false: the next level down; a number: go on with that level.
  async reveal(ctx, result) {
    const f = ctx.facts, o = ctx.cross.state, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0) {
      const check = result?.type === 'N17:check';
      // A doubt: the player's character said so, Piko takes it up; the bag is tipped out and we count.
      if (check && v === false) {
        o.doubted = true;
        await guestSays(ctx, L().tipOut);
        await tipOut(ctx);
        return 2;
      }
      const said = check ? f.claim : v;
      await guestSays(ctx, L().tipOut);
      await tipOut(ctx);
      if (said === f.left) return true;
      for (const id of ctx.cross.ready) ctx.stage.point?.(id);
      await guestSays(ctx, typeof said === 'number' && said > f.left ? L().onlyThere(f.left) : L().soMany(f.left));
      if (check) await guestSays(ctx, L().mistake);
      o.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 1) {
      // The guest puts the child's number into the bag for the way home.
      const want = typeof v === 'number' ? v : f.left;
      if (want > 0) await guestSays(ctx, L().putIn(want));
      for (let i = 0; i < want && ctx.cross.ready.length; i++) await benchToBag(ctx);
      if (want === f.left) return true;
      if (ctx.cross.ready.length) {
        for (const id of ctx.cross.ready) ctx.stage.point?.(id);
        await guestSays(ctx, L().stillHere(ctx.cross.ready.length));
      } else await guestSays(ctx, L().onlyThere(f.left));
      // Everything back on the bench, so all that is left can be counted.
      await tipOut(ctx);
      await ctx.lookTogether();
      return false;
    }
    if (level === 2) {
      if (ctx.cross.inBag) await tipOut(ctx);
      const counted = result?.value?.counted === f.left;
      if (counted) await pikoSays(ctx, sayN(f.left));
      return counted;
    }
    // The lowest level: Piko counts them alone.
    if (ctx.cross.inBag) await tipOut(ctx);
    const ids = [...ctx.cross.ready];
    for (const [i, id] of ids.entries()) await ctx.say(piko(ctx), `{@it}${Word(i + 1)}.`, { at: { it: id }, keep: true });
    await pikoSays(ctx, sayN(f.left));
    return true;
  },

  // A doubt about the guest's wrong claim is the main task solved: checking it is one of its two views. The count
  // afterwards only shows it.
  solvedOn: (ctx, level) => (ctx.cross.state.doubted && !ctx.facts.right ? 0 : level),

  // Piko brings it together: the same sentence whatever happened. What is left goes into the bag for the way home.
  async solved(ctx) {
    const f = ctx.facts;
    while (ctx.cross.ready.length) await benchToBag(ctx);
    ctx.stage.point?.('pretzel-bag');
    await pikoSays(ctx, L().result(f.n, f.k, f.left));
    await pikoSays(ctx, L().wayHome(f.left, ctx.roles.length));
  },
};

export default {
  activity: 'pretzels',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    await arrive(ctx);
    Object.assign(ctx.cross, { inBag: 0, eaten: [] });
  },
  end: setOff,
  events: { 'pretzels.share': scene },
};
