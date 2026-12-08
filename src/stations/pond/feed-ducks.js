// Feeding the ducks (content/model/activities.js): the script that stages every event of the activity.
// The friends arrive at the bank, somebody brought bread, the ducks swim over. What happens next follows the
// state model; the controller decides which questions go to the child (src/play/visit.js).
//
// What the pond trains, kept simple: how many ducks, counting each once, one piece of bread for each duck,
// what happens while some ducks are under water, and (from five) ducks landing or flying away. The child does
// the work with their own hands: puts the bread out, feeds the ducks, fetches more from the bag.
//
// Nobody judges an answer. Every answer plays out, and afterwards somebody shows how it is (docs/concept.md,
// "Every answer counts").
import { language } from '../../core/languages.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, SIZE, BAYS, BAG, BOARD, STAND, OFFSTAGE, spread, water, boardPlace } from './scene.js';

const SWIM = 900, FLY = 1100;

// What the friends say, in the language that holds (lines.js).
const L = () => LINES[language()] ?? LINES.en;

// ---------- Helpers

// Three number cards around n, never below `min`; where n sits among them comes from the facts.
export function numberCards(n, shift, { min = 0, max = 20 } = {}) {
  let start = Math.max(min, n - shift);
  if (start + 2 > max) start = Math.max(min, max - 2);
  return [start, start + 1, start + 2];
}

const newId = (ctx, kind) => `${kind}-${(ctx.pond.next += 1)}`;
const sky = (x) => ({ x, y: -80 });

// Adds a duck flying in from the sky to a place on the water.
async function landDuck(ctx, at, { picture = 'duck', layer = 'things' } = {}) {
  const id = newId(ctx, 'duck');
  await ctx.stage.add(id, PICTURES.flying(), sky(at.x + 200), { size: SIZE.flying, layer });
  await ctx.stage.move(id, at, FLY);
  ctx.stage.change(id, PICTURES[picture]());
  return id;
}

async function flyAway(ctx, ids) {
  await Promise.all(ids.map((id, i) => { ctx.stage.change(id, PICTURES.flying()); return ctx.stage.move(id, sky(1700 + i * 40), FLY); }));
  for (const id of ids) ctx.stage.remove(id);
}

// Moves the ducks to places (all at the same time).
const swimTo = (ctx, ids, places, ms = SWIM) => Promise.all(ids.map((id, i) => ctx.stage.move(id, places[i], ms)));

// Makes the pond show exactly n ducks, spread over the water: new ones land, extra ones fly away.
async function ducksOnPond(ctx, n) {
  const p = ctx.pond;
  if (p.ducks.length > n) await flyAway(ctx, p.ducks.splice(n));
  const places = water(n, n + p.ducks.length);
  const landing = [];
  for (let i = p.ducks.length; i < n; i++) landing.push(landDuck(ctx, places[i]));
  const moving = swimTo(ctx, p.ducks, places);
  p.ducks.push(...(await Promise.all(landing)));
  await moving;
  for (const id of p.ducks) ctx.stage.show(id, true);
}

// Bread on the board: puts pieces from the bag until there are n. from: where a new piece starts (the bag, or
// where the child let it go).
async function breadOnBoard(ctx, n, from = BAG) {
  const p = ctx.pond;
  while (p.board.length > n) { const id = p.board.pop(); await ctx.stage.move(id, BAG, 300); ctx.stage.remove(id); }
  while (p.board.length < n) {
    const id = newId(ctx, 'bread');
    await ctx.stage.add(id, PICTURES.bread(), from, { size: SIZE.bread, layer: 'front' });
    await ctx.stage.move(id, boardPlace(p.board.length), 320);
    p.board.push(id);
  }
}

// One piece of bread from the board to a duck; the duck eats it.
async function feed(ctx, duck) {
  const p = ctx.pond;
  if (!p.board.length || p.fed.has(duck)) return false;
  const id = p.board.pop();
  p.fed.add(duck);
  await ctx.stage.move(id, ctx.stage.where(duck), 500);
  ctx.stage.remove(id);
  ctx.stage.nod?.(duck);
  return true;
}

const hungry = (ctx) => ctx.pond.ducks.filter((d) => !ctx.pond.fed.has(d));

// After an answer, how it is: nothing more when a friend already agreed with the child; otherwise the one
// whose turn it is to check counts it out. Nobody says right or wrong (docs/concept.md, "Every answer counts").
async function confirmOrCount(ctx, result, ids, text) {
  if (ctx.agreed) return;
  const who = ctx.shower();
  if (result?.mine && result.correct) {
    ctx.stage.nod?.(ctx.character(who));
    await ctx.say(who, text);
    return;
  }
  // After "Let's check.", the counting is the check itself.
  if (!ctx.checking) await ctx.say(who, L().letUsCount);
  await ctx.count(who, ids);
  await ctx.say(who, text);
}

const pluralDucks = (n) => L().ducks(n);

// ---------- The events

const events = {};

events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    return { n: ctx.world.ducks, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': ({ facts: f }) => ({ vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N6:apply': ({ facts: f }) => ({ answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }), dots: true }, correct: f.n, say: pluralDucks }),
    'N4:do': (ctx) => ({ answer: { kind: 'tapEach', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.doubles === 0 && v.missed === 0 }),
  },
  async reveal(ctx, result) {
    // "Each one tapped once" only when it is true; otherwise somebody counts.
    if (result?.mine && result.type === 'N4:do' && result.correct) {
      await ctx.say(ctx.shower(), L().eachTappedOnce(ctx.facts.n));
      return;
    }
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.n));
  },
};

// One piece of bread for each duck. How many pieces do we need (the child's number goes on the board)? Or the
// child puts the bread out; or a friend puts some out and says how many, or that it is enough. Then the child
// feeds the ducks, and fetches more from the bag while some are still waiting.
events['feed-ducks.bread'] = {
  async show(ctx) {
    const n = ctx.pond.ducks.length;
    const bread = Math.max(1, Math.min(10, ctx.world.bread));
    // Somebody other than the one who brought the bag puts it out (src/core/cast.js rotates who brings things).
    const bringer = ctx.friend(ctx.pond.broughtBag);
    return { n, bread, bringer };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    // Asked how many pieces we need, or putting them out: the board stays empty for the child.
    if (type === 'N8-same:apply' || type === 'N5:apply') return;
    if (type === 'N5:check') await ctx.say(f.bringer, L().putOutExact(f.n));
    else await ctx.say(f.bringer, L().putOutSome);
    await breadOnBoard(ctx, f.bread);
  },
  questions: {
    'N8-same:apply': (ctx) => (ctx.pond.board.length ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.n, Math.floor(ctx.random() * 3), { min: 1, max: 10 }) }, correct: ctx.facts.n, say: (v) => L().pieces(v) }),
    'N5:apply': (ctx) => (ctx.pond.board.length ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }, check: (v) => v === ctx.facts.n }),
    'N5:check': ({ facts: f }) => (Math.abs(f.bread - f.n) <= 1
      ? { who: f.bringer, vars: { n: f.n, things: L().words.bread(f.n) }, answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => L().right(v) }
      : null),
    'N8-same:check': ({ facts: f }) => ({ who: f.bringer, answer: { kind: 'yesno' }, correct: f.bread >= f.n, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts;
    // How many pieces we need: the number that was said goes on the board, whatever it was.
    if (result?.type === 'N8-same:apply') {
      const v = result.value ?? f.bread;
      await ctx.say(f.bringer, L().putOutN(v));
      await breadOnBoard(ctx, Math.min(10, v));
    }
    // Somebody claimed how many pieces there are: unless a friend agreed with the child, they are counted.
    if (result?.type === 'N5:check' && !ctx.agreed) {
      const who = ctx.shower(f.bringer);
      if (!ctx.checking) await ctx.say(who, L().countBread);
      await ctx.count(who, p.board);
      await ctx.say(who, L().breadAndDucks(p.board.length, f.n));
    }
    if (!p.board.length) await breadOnBoard(ctx, f.bread);
    await ctx.say(ctx.shower(), L().feedNow);
    await feeding(ctx);
    // Ducks still waiting: the child fetches more bread from the bag and feeds them; a friend helps when
    // nothing happens for a while.
    for (let round = 0; round < 3 && hungry(ctx).length; round++) {
      const waiting = hungry(ctx);
      for (const d of waiting) ctx.stage.point?.(d);
      await ctx.say(ctx.shower(), L().gotNothing(waiting.length));
      await ctx.say(ctx.friend(), L().fetchMore);
      await ctx.stage.answer({ kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(), max: 10, wait: 15000, onPut: (at) => breadOnBoard(ctx, p.board.length + 1, at ?? BAG) });
      if (!p.board.length) {
        const who = ctx.friend();
        await ctx.say(who, L().getMore(waiting.length));
        await breadOnBoard(ctx, waiting.length);
      }
      await feeding(ctx);
    }
    if (p.board.length) await leftOver(ctx);
    else await ctx.anyone(L().justEnough);
  },
};

// The child feeds: each tap on a duck gives it one piece from the board. Nobody tapped for a while: the friends
// feed the ducks that are still waiting, as long as there is bread.
async function feeding(ctx) {
  const p = ctx.pond;
  if (!p.board.length || !hungry(ctx).length) return;
  await ctx.stage.answer({ kind: 'tapEach', ids: [...p.ducks], free: true, wait: 15000, onTap: (d) => feed(ctx, d), until: () => !p.board.length || !hungry(ctx).length });
  for (const d of hungry(ctx)) if (p.board.length) await feed(ctx, d);
}

// Bread is left on the board: somebody says so, and it is kept for later.
async function leftOver(ctx) {
  const who = ctx.shower();
  await ctx.say(who, L().leftOver(ctx.pond.board.length));
  await ctx.say(ctx.friend(who), L().keepIt);
  await breadOnBoard(ctx, 0);
}

// Some ducks dive for crumbs. While they are under water: how many will come up again (ages 3 and 4: one or
// two dive), how many are under water, how many are there in all, where are more, and is a claim right?
events['feed-ducks.dive'] = {
  async show(ctx) {
    const p = ctx.pond, n = p.ducks.length;
    const young = ['little', 'middle'].includes(ctx.plan.group);
    const k = Math.min(n - 1, 1 + Math.floor(ctx.random() * (young ? 2 : 3)));
    const ids = p.ducks.slice(0, k), m = n - k;
    // The claim forgets the ones under the water, or counts them (never "1 ducks").
    const claim = m >= 2 && ctx.random() < 0.5 ? m : n;
    await ctx.anyone(L().diveForCrumbs);
    for (const id of ids) ctx.stage.change(id, PICTURES.diving());
    await ctx.stage.wait(500);
    for (const id of ids) ctx.stage.show(id, false);
    // How many dived, as somebody claims it: right, or one off.
    const glance = Math.max(1, Math.min(3, k + [0, 1, -1][Math.floor(ctx.random() * 3)]));
    return { n, k, m, ids, claim, glance };
  },
  questions: {
    'N2:recognize': ({ facts: f }) => ({ answer: { kind: 'number', options: [1, 2, 3], dots: true, digits: false }, correct: f.k, say: (v) => L().comeUp(v) }),
    'N2:check': ({ facts: f }) => ({ vars: { n: f.glance }, answer: { kind: 'yesno' }, correct: f.glance === f.k, say: (v) => L().right(v) }),
    'N15:predict': ({ facts: f }) => ({ vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: numberCards(f.k, 1, { min: 1 }) }, correct: f.k, say: (v) => L().underWater(v) }),
    'N7:predict': ({ facts: f }) => ({ answer: { kind: 'number', options: numberCards(f.n, 1, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N7:check': ({ facts: f }) => ({ vars: { n: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (v) => L().right(v) }),
    'N8-more:recognize': ({ facts: f }) => (f.m === f.k ? null : {
      answer: { kind: 'words', options: [{ value: 'top', label: L().onTop }, { value: 'under', label: L().under }] },
      correct: f.m > f.k ? 'top' : 'under', say: (v) => (v === 'top' ? L().moreOnTop : L().moreUnder),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, p = ctx.pond;
    for (const id of f.ids) { ctx.stage.change(id, PICTURES.duck()); ctx.stage.show(id, true); }
    if (ctx.agreed) return;
    const who = ctx.shower();
    if (!ctx.checking) await ctx.say(who, L().letUsCount);
    if (['N7:predict', 'N7:check'].includes(result?.type)) {
      await ctx.count(who, p.ducks);
      await ctx.say(who, pluralDucks(f.n));
    } else if (result?.type === 'N8-more:recognize') {
      await ctx.count(who, f.ids);
      await ctx.say(who, L().onTopAndUnder(f.m, f.k));
    } else {
      await ctx.count(who, f.ids);
      await ctx.say(who, L().dived(f.k));
    }
  },
};

// From five: ducks land or fly away. How many are there now?
events['feed-ducks.land'] = {
  async show(ctx) {
    const n = ctx.world.ducks, delta = ctx.next.ducks - n, k = Math.abs(delta);
    const off = [0, 1, -1][Math.floor(ctx.random() * 3)];
    return { n, k, up: delta > 0, total: ctx.next.ducks, claim: Math.max(0, ctx.next.ducks + off), done: false };
  },
  questions: {
    'N16:apply': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, ctx.facts.k % 3, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx) } : null),
    'N16:check': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k, n: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v), before: () => change(ctx) } : null),
    'N17:apply': (ctx) => (!ctx.facts.up ? { vars: { n: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx) } : null),
    'N17:check': (ctx) => (!ctx.facts.up ? { vars: { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v), before: () => change(ctx) } : null),
  },
  async reveal(ctx, result) {
    if (!ctx.facts.done) await change(ctx);
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.total));
  },
};

// Ducks land or fly away.
async function change(ctx) {
  const f = ctx.facts, p = ctx.pond;
  f.done = true;
  if (f.up) {
    for (const at of spread(f.k, BAYS.right, f.total)) p.ducks.push(await landDuck(ctx, at));
  } else await flyAway(ctx, p.ducks.splice(p.ducks.length - f.k));
}

// ---------- Arriving and leaving

export default {
  activity: 'feed-ducks',
  // The words the questions fill in, per language: things, singular, figure (src/play/visit.js).
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  // The pond's own wording of the questions whose shared wording fits another scene (phrasings.js).
  phrasings: PHRASINGS,
  // Question types the activity lists that this script does not stage, and why. The tests hold every other
  // type to a staging.
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    ctx.pond = { ducks: [], board: [], fed: new Set(), next: 0 };
    stage.backdrop();
    const where = { player: STAND[0], piko: STAND[1], guest: STAND[2] };
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFFSTAGE, r);
    await stage.add('board', PICTURES.board(), BOARD, { size: SIZE.board, layer: 'back' });
    await stage.add('bag', PICTURES.bag(), BAG, { size: SIZE.bag, layer: 'back' });
    stage.show('board', false);
    stage.show('bag', false);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), where[r], 1400 + i * 250)));
    const occasion = ctx.pick(L().occasions ?? ctx.model.activity['feed-ducks'].occasions);
    const brings = ctx.friend();
    ctx.pond.broughtBag = brings;
    await ctx.say(brings, occasion);
    stage.show('board', true);
    stage.show('bag', true);
    await ctx.anyone(L().hereTheyCome, ctx.roles.filter((r) => r !== brings));
    await ducksOnPond(ctx, ctx.world.ducks);
  },
  async end(ctx) {
    const { stage } = ctx;
    await ctx.anyone(L().bye);
    await swimTo(ctx, ctx.pond.ducks, spread(ctx.pond.ducks.length, { x: 300, y: 440, w: 1000, h: 60 }, 3), 1500);
    stage.show('board', false);
    stage.show('bag', false);
    await ctx.anyone(L().whereNext);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: 1800 + i * 120, y: STAND[0].y }, 1400)));
  },
  events,
};
