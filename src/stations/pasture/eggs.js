// The eggs in the hen house at the pasture (new, plans/fehlende-faehigkeiten-bericht.md, approved: N14 splitting
// into parts). The farmer says how many eggs his hens laid today. Two nests lie by the shed: in one the eggs lie
// open, on the other a hen still sits. The eggs go into the farmer's carton on the fence.
//   The main task (N14): so many together, some here, how many are under the hen? The guest keeps the child's
//   number of places free in the carton (a straw ring on each), the hen gets up, and the eggs show whether it fits:
//   more eggs than places, or a place left empty. Or the guest says how many and asks, right about half the time;
//   its mistakes are a child's: the eggs here named again, or a guess one off.
//   Levels down: the hen gets up and the child says how many eggs lie in her nest (N6), counting them together
//   (N4), at last Piko counts them into the carton. "Three and two, that is five eggs."
//   Up, from 5: the farmer wants seven eggs for a cake, from his basket into a carton for ten (N5 up to 10). From
//   6: a carton for ten, seven are in, how many more to make ten (G2)?
//
// Nobody judges an answer. The farmer brings the carton and thanks, but says no maths beyond how many eggs there are.
import { PICKABLE } from '../../../content/characters.js';
import { cartonPlace } from '../../stage/things.js';
import { plannedTask } from '../../play/visit.js';
import { linesFor, fillLine, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './egg-lines.js';
import PHRASINGS from './egg-phrasings.js';
import { STAND, OFF, EGGS, EGG_PICTURES as P, EGG_SIZE as SIZE } from './meadow-scene.js';

const L = () => linesFor(LINES);
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
// Piko asks, counts and says the result; the guest keeps places, tries first and notices. Without a guest Piko
// does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v, o = {}) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });
const farmerSays = (ctx, v) => ctx.say('visitor', fillLine(ctx, one(ctx, v)));

// ---------- The carton, the nests and the hen

const placeAt = (cap, k) => { const p = cartonPlace(cap, k); return { x: EGGS.carton.x + p.x, y: EGGS.carton.y + p.y - 2 }; };
async function newCarton(ctx, cap) {
  const v = ctx.v;
  if (v.cap) { ctx.stage.remove('carton'); for (const id of v.inCarton) ctx.stage.remove(id); }
  v.cap = cap;
  v.inCarton = [];
  await ctx.stage.add('carton', P.carton(cap), EGGS.carton, { size: SIZE.carton, layer: 'back' });
}
async function newEgg(ctx, at) {
  const id = `egg-${ctx.v.made++}`;
  await ctx.stage.add(id, P.egg(), at, { size: SIZE.egg, layer: 'things' });
  return id;
}
// An egg goes into the next free place of the carton.
async function intoCarton(ctx, id, ms = 350) {
  const v = ctx.v;
  for (const list of [v.nests[0], v.nests[1], v.basket]) { const i = list.indexOf(id); if (i >= 0) list.splice(i, 1); }
  await ctx.stage.move(id, placeAt(v.cap, v.inCarton.length), ms);
  v.inCarton.push(id);
}
// The hen gets up and steps aside: her eggs can be seen.
async function henUp(ctx) {
  const v = ctx.v, f = ctx.facts;
  if (!v.sitting) return;
  v.sitting = false;
  await farmerSays(ctx, L().henUp);
  ctx.stage.change('hen', P.hen(true));
  await ctx.stage.move('hen', EGGS.henAside, 700);
  for (let k = 0; k < f.h; k++) v.nests[1].push(await newEgg(ctx, EGGS.inNest(1, k, f.h)));
  ctx.stage.point?.('nest-1');
}
// The guest keeps n places free in the carton, a straw ring on each (never more than the carton has).
async function keepFree(ctx, n) {
  const v = ctx.v, k0 = v.inCarton.length, m = Math.min(n, v.cap - k0);
  await guestSays(ctx, L().keepFree(n));
  for (let k = 0; k < m; k++) {
    const id = `ring-${k}`;
    await ctx.stage.add(id, P.ring(), placeAt(v.cap, k0 + k), { size: SIZE.ring, layer: 'front' });
    v.rings.push(id);
  }
}
function clearRings(ctx) {
  for (const id of ctx.v.rings) ctx.stage.remove(id);
  ctx.v.rings = [];
}
// The places kept for the eggs under the hen: the hen gets up, and the eggs show whether they fit. When they do,
// the eggs go onto the places. Returns whether it fit.
async function tryPlaces(ctx, n) {
  const f = ctx.facts, v = ctx.v;
  clearRings(ctx);
  await keepFree(ctx, n);
  await henUp(ctx);
  ctx.stage.point?.('carton');
  if (n === f.h) {
    clearRings(ctx);
    for (const id of [...v.nests[1]]) await intoCarton(ctx, id);
    return true;
  }
  await guestSays(ctx, f.h > n ? L().moreEggs : L().emptyPlace);
  clearRings(ctx);
  return false;
}

// ---------- How many under the hen: the main task (N14)

// The situation, once the visit knows its range: how many eggs together (three; four or five; six to ten), how
// many under the hen (one of three; one to three of five; two to five of ten), the carton (for six, or for ten), and the guest's claim for its own turn.
async function collectSetUp(ctx) {
  const f = ctx.facts, v = ctx.v;
  const r = ctx.task?.range ?? (ctx.world?.eggs > 5 ? 10 : ctx.world?.eggs > 3 ? 5 : 3);
  const right = ctx.guestRight();
  const total = r <= 3 ? 3 : r <= 5 ? ctx.pick([4, 5]) : 6 + Math.floor(ctx.random() * 5);
  // At least two lie open, so that "two are here" is always said of more than one.
  const h = r <= 3 ? 1 : r <= 5 ? 1 + Math.floor(ctx.random() * (total - 2)) : 2 + Math.floor(ctx.random() * Math.min(4, total - 3));
  const a = total - h, cap = total <= 6 ? 6 : 10;
  await newCarton(ctx, cap);
  await ctx.stage.add('nest-0', P.nest(a > 4), EGGS.nest[0], { size: SIZE.nest, layer: 'back' });
  await ctx.stage.add('nest-1', P.nest(h > 4), EGGS.nest[1], { size: SIZE.nest, layer: 'back' });
  for (let k = 0; k < a; k++) v.nests[0].push(await newEgg(ctx, EGGS.inNest(0, k, a)));
  await ctx.stage.add('hen', P.hen(false), EGGS.hen, { size: SIZE.hen, layer: 'front' });
  v.sitting = true;
  // The claim of the guest: right about half the time; otherwise the eggs here named again, or one off.
  let claim = h, mistake = null;
  if (ctx.roles.includes('guest') && !right) {
    const ways = [];
    if (a !== h && a <= cap - a) ways.push([a, 'visible']);
    for (const x of [h - 1, h + 1]) if (x >= 1 && x <= cap - a) ways.push([x, 'guess']);
    [claim, mistake] = ctx.pick(ways);
  }
  Object.assign(f, { r, total, a, h, cap, claim, mistake, shift: Math.floor(ctx.random() * 3) });
  await farmerSays(ctx, L().farmerHello(total));
  ctx.stage.point?.('hen');
  await farmerSays(ctx, L().henSits);
  await pikoSays(ctx, L().theseHere(a), { at: 'nest-0' });
  await guestSays(ctx, L().intoCarton);
  for (const id of [...v.nests[0]]) await intoCarton(ctx, id, 250);
}
const cards = (ctx, f = ctx.facts) => numberCards(f.h, f.shift, { min: 1, max: Math.max(3, f.cap - f.a) });

const events = {};

events['eggs.collect'] = {
  ladder: true,
  async show() {
    return { set: false, shown: false, doubted: false, vars: { things: L().things.eggs } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) { f.set = true; await collectSetUp(ctx); }
    if (level === 0) return;
    // A level down: the hen gets up before the question.
    if (level === 1 && !first && !f.shown && !f.doubted) await guestSays(ctx, L().hintHen);
    await henUp(ctx);
    if (level === 2 && !first && !f.shown && !f.doubted) await guestSays(ctx, L().hintCount);
  },

  questions: {
    'N14:predict': (ctx, f = ctx.facts) => ({
      vars: { n: f.total, m: f.a }, answer: { kind: 'number', options: cards(ctx) }, correct: f.h, say: (n) => L().underSay(n),
    }),
    'N14:check': (ctx, f = ctx.facts) => (!ctx.roles.includes('guest') ? null : {
      who: 'guest', vars: { n: f.total, m: f.a }, claim: ctx.pick(L().claimUnder(f.claim ?? 1)),
      answer: { kind: 'yesno' }, correct: f.claim === f.h, say: (yes) => L().rightSay(yes),
    }),
    'N6:recognize': (ctx, f = ctx.facts) => ({
      answer: { kind: 'number', options: cards(ctx) }, correct: f.h, say: (n) => L().inNestSay(n), pointAt: () => 'nest-1',
    }),
    // Counting together: every tap anywhere is the next egg, Piko counts along.
    'N4:do': (ctx, f = ctx.facts) => ({
      answer: { kind: 'countAlong', ids: [...ctx.v.nests[1]], countAloud: true }, check: (v) => v?.counted === f.h,
    }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N14:check') {
      if (v === false) { f.doubted = true; return 1; }
      if (await tryPlaces(ctx, f.claim)) return true;
      await guestSays(ctx, f.mistake === 'visible' ? L().oopsVisible : L().oopsGuess);
      f.shown = true;
      return 1;
    }
    if (level === 0 || level === 1) {
      if (typeof v !== 'number') return false;
      if (await tryPlaces(ctx, v)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return level === 0 ? 1 : 2;
    }
    if (level === 2) {
      if (result?.value?.counted !== f.h) return false;
      await pikoSays(ctx, L().inNestSay(f.h), { at: 'nest-1' });
      return true;
    }
    // The lowest level: Piko counts the eggs of the nest into the carton.
    await pikoSays(ctx, L().pikoCounts);
    let k = 0;
    for (const id of [...ctx.v.nests[1]]) { await intoCarton(ctx, id); k += 1; await pikoSays(ctx, L().numberSay(k), { at: id }); }
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we looked afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.claim !== ctx.facts.h ? 0 : level),

  // All the eggs go into the carton, and Piko brings it together.
  async solved(ctx) {
    const f = ctx.facts;
    await henUp(ctx);
    clearRings(ctx);
    for (const id of [...ctx.v.nests[1]]) await intoCarton(ctx, id);
    await pikoSays(ctx, L().result(f.a, f.h), { at: 'carton' });
    await farmerSays(ctx, L().farmerThanks);
  },
};

// ---------- Seven for a cake (N5 up to 10, up from 5)

async function fillBasket(ctx, n) {
  const v = ctx.v;
  if (!ctx.stage.where?.('basket') && !v.basketThere) { await ctx.stage.add('basket', P.basket(), EGGS.basket, { size: SIZE.basket, layer: 'back' }); v.basketThere = true; }
  while (v.basket.length < n) v.basket.push(await newEgg(ctx, EGGS.inBasket(v.basket.length)));
}

events['eggs.cake'] = {
  async show(ctx) {
    const n = ctx.pick([6, 7, 8]);
    await newCarton(ctx, 10);
    await fillBasket(ctx, 10);
    await farmerSays(ctx, L().farmerCake(n));
    return { n, vars: { n, things: L().things.eggs } };
  },
  questions: {
    'N5:do': (ctx, f = ctx.facts) => ({
      childOnly: true,
      answer: {
        kind: 'putOut', from: 'basket', to: 'carton', picture: P.egg(), max: 10,
        onPut: async () => { if (ctx.v.basket.length && ctx.v.inCarton.length < 10) await intoCarton(ctx, ctx.v.basket.at(-1), 250); },
      },
      check: (got) => got === f.n,
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, v = ctx.v, c = v.inCarton.length;
    if (result?.mine && !result.none && c !== f.n) {
      await guestSays(ctx, c > f.n ? L().cakeMore(f.n) : L().cakeFewer(f.n));
      await ctx.lookTogether();
      await ctx.count(piko(ctx), [...v.inCarton]);
      await pikoSays(ctx, L().cakeFix);
    }
    while (v.inCarton.length > f.n) { const id = v.inCarton.pop(); v.basket.push(id); await ctx.stage.move(id, EGGS.inBasket(v.basket.length - 1), 250); }
    while (v.inCarton.length < f.n && v.basket.length) await intoCarton(ctx, v.basket.at(-1), 250);
    await pikoSays(ctx, L().cakeResult(f.n), { at: 'carton' });
  },
};

// ---------- How many more to make ten (G2, up from 6)

events['eggs.ten'] = {
  async show(ctx) {
    const v = ctx.v;
    // The carton for ten from the cake, or a new one with some of the basket's eggs.
    if (v.cap !== 10 || v.inCarton.length < 4 || v.inCarton.length > 8) {
      await newCarton(ctx, 10);
      await fillBasket(ctx, 10);
      const m = 4 + Math.floor(ctx.random() * 5);
      while (v.inCarton.length < m) await intoCarton(ctx, v.basket.at(-1), 150);
    }
    await fillBasket(ctx, 10 - v.inCarton.length + 2);
    const m = v.inCarton.length;
    await farmerSays(ctx, L().tenIntro(m));
    return { m, k: 10 - m, shift: Math.floor(ctx.random() * 3), vars: { m, things: L().things.eggs } };
  },
  questions: {
    'G2:recognize': (ctx, f = ctx.facts) => ({
      vars: { m: f.m }, answer: { kind: 'number', options: numberCards(f.k, f.shift, { min: 1, max: 9 }) },
      correct: f.k, say: (n) => L().moreSay(n), pointAt: () => 'carton',
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, v = ctx.v;
    const n = typeof result?.value === 'number' ? result.value : f.k;
    await guestSays(ctx, L().tenPuts);
    const put = [];
    for (let i = 0; i < Math.min(n, f.k); i++) { const id = v.basket.at(-1); await intoCarton(ctx, id, 250); put.push(id); }
    if (n !== f.k) {
      await guestSays(ctx, n > f.k ? L().tenNoPlace : L().tenEmpty);
      await ctx.lookTogether();
      while (v.inCarton.length < 10 && v.basket.length) { const id = v.basket.at(-1); await intoCarton(ctx, id, 250); put.push(id); }
      await ctx.count(piko(ctx), put);
    }
    await pikoSays(ctx, L().tenResult(f.m, f.k), { at: 'carton' });
  },
};

// The levels up only once the main task is secure (content/model/main-tasks.js, up by event). A plan made by hand
// (tests, a thorough run) gets them whenever it asks for them.
const UP_EVENTS = ['eggs.cake', 'eggs.ten'];
function leaveOut(ctx, event) {
  const t = plannedTask(ctx.plan, 'eggs');
  if (UP_EVENTS.includes(event) && !t && !['big', 'school'].includes(ctx.plan.group)) return true;
  if (event === 'eggs.ten' && !t && ctx.plan.group !== 'school') return true;
  return UP_EVENTS.includes(event) && Boolean(t) && !(t.up ?? []).includes(event);
}

// ---------- Arriving and going on

export default {
  activity: 'eggs',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  leaveOut,
  async begin(ctx) {
    const { stage } = ctx;
    ctx.v = { cap: 0, inCarton: [], nests: [[], []], basket: [], rings: [], made: 0, sitting: false, farmer: null, basketThere: false };
    stage.backdrop();
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
    // The farmer comes; he is counted by nobody and counts nothing (maths: false).
    const taken = ctx.roles.map((r) => ctx.character(r));
    ctx.v.farmer = ctx.pick(PICKABLE.filter((c) => c !== 'smiley' && !taken.includes(c)));
    await stage.addCharacter(ctx.v.farmer, OFF.right, 'visitor', { standing: true });
    await stage.walk(ctx.v.farmer, EGGS.farmer, 1600);
    ctx.join('visitor', ctx.v.farmer, { maths: false });
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await ctx.say('visitor', '{bye}');
    ctx.leave('visitor');
    await stage.walk(v.farmer, OFF.right, 1800);
    await talk(ctx, 'goodbye');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};
