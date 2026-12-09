// Eggs for the cake (content/model/activities.js): home, from Eulentour H3 (docs/station-plans.md, home). The
// player's character has started the dough: flour, sugar, butter and salt are in the bowl, only the eggs are
// missing. Hands are washed, the recipe shows how many eggs, the eggs come out of the carton, are cracked into the
// bowl, the dough is stirred and the cake goes into the oven. While it bakes, the table is cleared. Then the clock
// rings, and everybody gets a piece.
//
// Two ways through it (the state model, content/model/states/home.js): the carton is full, and the eggs are
// fetched by the recipe; or the carton turns out nearly empty, and a new one comes from the fridge.
//
// Nobody judges an answer. Every answer plays out: as many eggs as the child takes lie on the table until somebody
// counts them against the recipe and puts some back or fetches more; the order the child picks is tried; the
// eggs the child splits between the two cartons stay where they are (docs/concept.md, "Every answer counts").
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards, oneOrMore } from '../story.js';
import { cartonPlace } from '../../stage/things.js';
import { SHORT_BY } from '../../../content/model/states/home.js';
import { goOut } from './go-out.js';
import { LINES } from './bake-lines.js';
import PHRASINGS from './bake-phrasings.js';
import { STAND, OFF, RECIPE, CARTON, BOWL, TIN, OVEN, IN_OVEN, FRIDGE, BY, EGG, PILE_AT, SPLIT, PICTURES as P, SIZE, TABLE_PICTURES, TABLE_SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];

const tell = (ctx, key, who = null, vars = {}) => (who ? ctx.say(who, storyText(ctx, LINES, key, vars)) : ctx.anyone(storyText(ctx, LINES, key, vars)));
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');

// After an answer by doing (taking eggs out, splitting them) nobody says the answer aloud, so the script says
// "Let's check." itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
  ctx.byHand = true;
}

// ---------- The eggs

const cartonId = (k) => `carton-${k}`;
let eggCount = 0;
const newEggId = () => `egg-${(eggCount += 1)}`;

// The carton k shows how many eggs are in it now.
function showCarton(ctx, k) {
  const c = ctx.v.cartons[k];
  ctx.stage.change(cartonId(k), P.carton(c.cap, c.open ? c.n : 99));
}
async function openCarton(ctx, k) {
  const c = ctx.v.cartons[k];
  if (c.open) return;
  c.open = true;
  showCarton(ctx, k);
}

// One egg comes out of carton k and lies in the row in front of the bowl.
async function takeEgg(ctx, k, ms = 350) {
  const v = ctx.v, c = v.cartons[k];
  if (c.n <= 0) return false;
  const slot = cartonPlace(c.cap, c.n - 1);
  c.n -= 1;
  showCarton(ctx, k);
  const id = newEggId();
  const from = { x: CARTON[k].x + slot.x, y: CARTON[k].y + slot.y };
  await ctx.stage.add(id, P.egg(), from, { size: SIZE.egg, layer: 'front' });
  v.row.push({ id, from: k });
  await ctx.stage.move(id, EGG[v.row.length - 1], ms);
  return true;
}
// The last egg in the row goes back into its carton.
async function putBack(ctx) {
  const v = ctx.v, egg = v.row.pop();
  if (!egg) return;
  const c = v.cartons[egg.from], slot = cartonPlace(c.cap, c.n);
  await ctx.stage.move(egg.id, { x: CARTON[egg.from].x + slot.x, y: CARTON[egg.from].y + slot.y }, 350);
  ctx.stage.remove(egg.id);
  c.n += 1;
  showCarton(ctx, egg.from);
}
// The eggs in the row lie in order again (after the split).
async function tidyRow(ctx) {
  for (const [i, egg] of ctx.v.row.entries()) await ctx.stage.move(egg.id, EGG[i], 250);
}

// Spots over the eggs in a carton, so a friend can count them one by one. Removed with clearSpots().
async function cartonSpots(ctx, k) {
  const c = ctx.v.cartons[k], ids = [];
  for (let j = 0; j < c.n; j++) {
    const s = cartonPlace(c.cap, j), id = `spot-${k}-${j}`;
    await ctx.stage.add(id, '', { x: CARTON[k].x + s.x, y: CARTON[k].y + s.y }, { size: [12, 12], layer: 'front' });
    ids.push(id);
  }
  ctx.v.spots.push(...ids);
  return ids;
}
const clearSpots = (ctx) => { for (const id of ctx.v.spots) ctx.stage.remove(id); ctx.v.spots = []; };

// Whoever's turn it is gets the eggs (it rotates, the player's character too: then it asks, and a friend answers).
async function whoFetches(ctx, key, before = null) {
  const who = ctx.brings('eggs');
  // What is seen first is said by the other friend, not by the one who then says "I will get them."
  if (before) await tell(ctx, before, who === 'player' ? null : ctx.other(who));
  if (who === 'player') await talk(ctx, `${key}Mine`);
  else await tell(ctx, key, who);
  return who;
}

// A new carton from the fridge: whoever fetches walks there and puts it on the table, full.
async function newCarton(ctx) {
  const v = ctx.v;
  if (v.cartons[1]) return;
  const who = await whoFetches(ctx, 'getCarton', 'fridge');
  const c = ctx.character(who);
  await ctx.stage.walk(c, BY.fridge, 900);
  v.cartons[1] = { cap: v.cap, n: v.cap, open: true };
  await ctx.stage.add(cartonId(1), P.carton(v.cap, v.cap), FRIDGE, { size: SIZE.carton, layer: 'front' });
  await ctx.stage.move(cartonId(1), CARTON[1], 700);
  await ctx.stage.walk(c, STAND[who], 900);
}

// Before cracking, there are as many eggs on the table as the recipe needs: quietly fetched or put back.
async function ensureEggs(ctx) {
  const v = ctx.v;
  if (v.cracked) return;
  if (!v.short) {
    await openCarton(ctx, 0);
    while (v.row.length < v.eggs && v.cartons[0].n) await takeEgg(ctx, 0, 200);
  } else {
    await openCarton(ctx, 0);
    while (v.cartons[0].n) await takeEgg(ctx, 0, 200);
    if (v.row.length < v.eggs) await newCarton(ctx);
    while (v.row.length < v.eggs) await takeEgg(ctx, 1, 200);
  }
  while (v.row.length > v.eggs) await putBack(ctx);
}

// The eggs are cracked into the bowl (the first k, or all), the dough is stirred, and the cake goes into the oven.
async function crack(ctx, k = ctx.v.row.length) {
  const v = ctx.v;
  for (let i = 0; i < k && v.row.length; i++) {
    const egg = v.row.shift();
    await ctx.stage.move(egg.id, BOWL, 300);
    ctx.stage.remove(egg.id);
    v.yolks += 1;
    ctx.stage.change('bowl', P.bowl(v.yolks));
  }
  await tidyRow(ctx);
}
async function bake(ctx) {
  const v = ctx.v;
  if (v.baking) return;
  await ensureEggs(ctx);
  if (!v.cracked) {
    v.cracked = true;
    if (!v.cracker) v.cracker = ctx.friend();
    await tell(ctx, 'iCrack', v.cracker);
    await crack(ctx);
  }
  v.baking = true;
  await tell(ctx, 'allIn');
  await talk(ctx, 'stir');
  ctx.stage.change('bowl', P.bowl(99));
  await tell(ctx, 'smooth');
  // The dough goes into the tin, and the tin into the oven.
  ctx.stage.change('tin', P.tin(1));
  ctx.stage.change('bowl', P.bowl(0));
  const who = ctx.friend();
  await ctx.stage.walk(ctx.character(who), BY.oven, 900);
  await ctx.stage.move('tin', IN_OVEN, 700);
  ctx.stage.show('tin', false);
  await tell(ctx, 'inOven', who);
  await ctx.stage.walk(ctx.character(who), STAND[who], 900);
}

// ---------- The events

const events = {};
const STEP_OF = { carton: 0, bowl: 1, 'oven-spot': 2 };
const IDS = ['carton-0', 'bowl', 'oven-spot'];
const step = (id) => STEP_OF[id === 'carton-0' ? 'carton' : id];

// Egg carton, bowl and oven: what do we do first, what comes next? (Eulentour vs.zuerst, vs.naechstes,
// vs.h3.*). Somebody may say an order, right or swapped.
events['bake-cake.order'] = {
  async show(ctx) {
    await tell(ctx, 'stepByStep');
    for (const id of IDS) { ctx.stage.point?.(id); await ctx.stage.wait(300); }
    return { swapped: ctx.random() < 0.5, vars: { things: L().things.steps } };
  },
  questions: {
    'M6:recognize': () => ({ answer: { kind: 'pick', ids: IDS }, correct: 'carton-0', say: (id) => L().firstSay[step(id)], pointAt: (id) => id }),
    'M6:predict': () => ({ answer: { kind: 'pick', ids: IDS }, correct: 'bowl', say: (id) => L().nextSay[step(id)], pointAt: (id) => id }),
    'M6:check': (ctx) => (friends(ctx).length ? {
      claim: ctx.facts.swapped ? L().swappedOrder : L().rightOrder,
      answer: { kind: 'yesno' }, correct: !ctx.facts.swapped, say: (v) => L().right(v),
    } : null),
  },
  async reveal(ctx, result) {
    if (result && ctx.agreed) return;
    const who = ctx.shower();
    // The order the child picked is tried first: baking first finds the tin empty.
    if (result?.mine && ctx.checking && (result.value === 'oven-spot' || (result.type === 'M6:check' && ctx.facts.swapped && result.value))) {
      ctx.stage.point?.('tin');
      await ctx.say(who, L().tinEmpty);
    }
    for (const [i, id] of IDS.entries()) {
      ctx.stage.point?.(id);
      await ctx.say(who, L().order[i]);
    }
  },
};

// The recipe shows how many eggs: take that many out of the carton (N5 do), or say how many the numeral on the
// recipe means (N20 apply). (Eulentour b.rezept, b.holst, b.welche, b.wieViele, b.brauchen, b.zuWenig, b.zuViel)
events['bake-cake.fetch'] = {
  async show(ctx) {
    await openCarton(ctx, 0);
    ctx.stage.point?.('recipe');
    await tell(ctx, 'recipeShows');
    return { vars: { n: ctx.v.eggs, things: L().things.eggs } };
  },
  async prepare(ctx, type) {
    if (type === 'N20:apply' && !ctx.v.numeral) { ctx.v.numeral = true; ctx.stage.change('recipe', P.recipe(ctx.v.eggs, true)); }
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N5:do': (ctx) => ({
      answer: {
        kind: 'putOut', from: cartonId(0), to: 'row-spot', picture: P.egg(), max: ctx.v.cap,
        onPut: async () => { await takeEgg(ctx, 0); },
      },
      check: (n) => n === ctx.v.eggs,
    }),
    'N20:apply': (ctx) => (ctx.v.numeral ? {
      answer: { kind: 'number', options: numberCards(ctx.v.eggs, ctx.facts.shift ?? 1, { min: 1, max: 10 }) },
      correct: ctx.v.eggs, say: (n) => L().needSay(n), pointAt: () => 'recipe',
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    // Taken by hand: the eggs lie on the table. Said: whoever's turn it is takes that many.
    const byHand = result?.mine && result.type === 'N5:do' && !result.none;
    if (!byHand) {
      const n = result?.mine && typeof result.value === 'number' ? Math.min(result.value, v.cap) : v.eggs;
      await whoFetches(ctx, 'getEggs');
      while (v.row.length < n && v.cartons[0].n) await takeEgg(ctx, 0);
    }
    if (v.row.length === v.eggs) {
      if (byHand) await tell(ctx, 'justRight', null, { n: v.eggs });
      return;
    }
    if (!ctx.checking) await letsCheck(ctx);
    const who = ctx.shower();
    ctx.stage.point?.('recipe');
    await ctx.say(who, L().recipeSays(v.eggs));
    await ctx.count(who, v.row.map((e) => e.id));
    if (v.row.length > v.eggs) {
      await ctx.say(who, L().tooMany);
      while (v.row.length > v.eggs) await putBack(ctx);
    } else {
      await ctx.say(who, L().tooFew);
      while (v.row.length < v.eggs) await takeEgg(ctx, 0);
    }
    await ctx.say(who, L().nowRight(v.eggs));
  },
};

// The carton is not full any more: how many eggs are still in it? (Eulentour b.nichtVoll, b.nochKarton,
// b.reiheUnd, b.imKarton)
events['bake-cake.left'] = {
  async show(ctx) {
    await tell(ctx, 'notFull');
    return { left: ctx.v.cartons[0].n, vars: { things: L().things.eggs, place: L().inCarton } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N6:recognize': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift ?? 1, { min: 0, max: 10 }) },
      correct: ctx.facts.left, say: (n) => L().stillIn(n), pointAt: () => cartonId(0),
    }),
    // Seen at once only where a full row shows: the small carton, three or more left.
    'N13:recognize': (ctx) => (ctx.v.cap === 6 && ctx.facts.left >= 3 ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift ?? 1, { min: 0, max: 10 }) },
      correct: ctx.facts.left, say: (n) => L().stillIn(n), pointAt: () => cartonId(0),
    } : null),
  },
  async reveal(ctx, result) {
    if (result && ctx.agreed) return;
    const v = ctx.v, left = ctx.facts.left, row = v.cap / 2, who = ctx.shower();
    ctx.stage.point?.(cartonId(0));
    if (left >= row && !ctx.byHand) await ctx.say(who, L().rowAnd(row, left - row));
    else {
      await ctx.count(who, await cartonSpots(ctx, 0));
      clearSpots(ctx);
      await ctx.say(who, L().stillIn(left));
    }
  },
};

// The carton is nearly empty: whoever's turn it is takes out what is there. The recipe needs more: are there
// enough eggs? (Eulentour b.braucht, b.reichen, b.reichenNein)
events['bake-cake.enough'] = {
  async show(ctx) {
    const v = ctx.v;
    await openCarton(ctx, 0);
    await whoFetches(ctx, 'getEggs', 'nearlyEmpty');
    while (v.cartons[0].n) await takeEgg(ctx, 0);
    ctx.stage.point?.('recipe');
    return { vars: { n: v.eggs, m: v.row.length, things: L().things.eggs } };
  },
  questions: {
    'N8-same:recognize': (ctx) => ({ answer: { kind: 'yesno' }, correct: ctx.v.row.length >= ctx.v.eggs, say: (yes) => L().enoughSay(yes) }),
  },
  async reveal(ctx, result) {
    if (result && ctx.agreed) return;
    const v = ctx.v, who = ctx.shower();
    if (result) {
      ctx.stage.point?.('recipe');
      await ctx.say(who, L().needHave(v.eggs, v.row.length));
      await ctx.count(who, v.row.map((e) => e.id));
    }
    await ctx.say(who, L().notEnough);
  },
};

// There are not enough: how many eggs are missing? (Eulentour b.fehlen, b.fehlenSind, b.fehlt1)
events['bake-cake.missing'] = {
  async show(ctx) {
    const v = ctx.v;
    return { missing: v.eggs - v.row.length, vars: { n: v.eggs, m: v.row.length, things: L().things.eggs } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N15:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: 10 }) },
      correct: ctx.facts.missing, say: (n) => L().missingSay(n),
    }),
  },
  async reveal(ctx, result) {
    if (result && ctx.agreed) return;
    const v = ctx.v, who = ctx.shower();
    // Counting on from the eggs we have up to the recipe, one finger for each missing egg.
    ctx.stage.point?.('recipe');
    await ctx.say(who, L().countOn(v.row.length, v.eggs));
  },
};

// A new carton from the fridge: we take the missing eggs from it. How many are there together? (Eulentour
// b.neuerKarton, b.dazu, b.zusammen, b.zusammenSind, b.genug)
events['bake-cake.new-carton'] = {
  async show(ctx) {
    const v = ctx.v;
    await newCarton(ctx);
    const m = v.row.length, k = v.eggs - m;
    while (v.row.length < v.eggs) await takeEgg(ctx, 1);
    return { vars: { m, k, n: v.eggs, things: L().things.eggs } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  // One egg more: one more; two or more: adding (decided 9 December 2026, first one, later more).
  questions: {
    'N9-more:recognize': (ctx) => (ctx.facts.vars.k === 1 ? {
      answer: { kind: 'number', options: numberCards(ctx.v.eggs, ctx.facts.shift ?? 1, { min: 1, max: 10 }) },
      correct: ctx.v.eggs, say: (n) => L().togetherSay(n),
    } : null),
    'N16:apply': (ctx) => (ctx.facts.vars.k >= 2 ? {
      answer: { kind: 'number', options: numberCards(ctx.v.eggs, ctx.facts.shift ?? 1, { min: 1, max: 10 }) },
      correct: ctx.v.eggs, say: (n) => L().togetherSay(n),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    if (!(result && ctx.agreed)) {
      const who = ctx.shower();
      await ctx.count(who, v.row.map((e) => e.id));
      await ctx.say(who, L().togetherSay(v.eggs));
    }
    await tell(ctx, 'enoughNow');
  },
};

// The eggs came from two cartons: so many from the old one and the rest from the new one. Take the same number
// from the two cartons another way. (Eulentour ze.nehme, ze.und, ze.anders, ze.sind)
events['bake-cake.two-cartons'] = {
  async show(ctx) {
    const v = ctx.v;
    await ensureEggs(ctx);
    // The eggs lie in two heaps, in front of the carton they came from.
    const heaps = [[], []];
    for (const egg of v.row) heaps[egg.from].push(egg);
    for (const s of [0, 1]) for (const [j, egg] of heaps[s].entries()) await ctx.stage.move(egg.id, PILE_AT(s, j), 300);
    const a = heaps[0].length, b = heaps[1].length;
    const who = ctx.friend();
    await ctx.say(who, L().iTook(a, b));
    return { a, b, who, vars: { n: v.eggs, things: L().things.eggs } };
  },
  questions: {
    'N14:do': (ctx) => (ctx.v.eggs >= 2 ? {
      who: ctx.facts.who,
      answer: { kind: 'split', ids: ctx.v.row.map((e) => e.id), areas: SPLIT },
      check: (got) => got && got.left !== ctx.facts.a && got.left + got.right === ctx.v.eggs,
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { a, b } = ctx.facts;
    if (result?.mine && result.value) {
      const { left, right } = result.value;
      if (left === a) {
        // The same as before: somebody shows another way by moving one egg across.
        await letsCheck(ctx);
        const who = ctx.shower(ctx.facts.who);
        await ctx.say(who, L().sameAsMine(a, b));
        const to = a > 0 ? [a - 1, b + 1] : [a + 1, b - 1];
        await ctx.say(who, L().makeSum(to[0], to[1], v.eggs));
      } else {
        await ctx.anyone(L().makeSum(left, right, v.eggs));
      }
    } else {
      await ctx.anyone(L().makeSum(a, b, v.eggs));
    }
    await tidyRow(ctx);
  },
};

// Some eggs are cracked into the bowl already: how many are still lying there? (Eulentour b.wer, b.ich,
// b.zweiDrin, b.liegenNoch, b.liegen, b.liegt1)
events['bake-cake.crack'] = {
  async show(ctx) {
    const v = ctx.v;
    await ensureEggs(ctx);
    v.cracker = ctx.friend();
    await talk(ctx, 'whoCracks', v.cracker);
    // One egg first, later two (decided 9 December 2026): one for a child who practises one fewer.
    const n = v.row.length, k = oneOrMore(ctx, 'bake-cake.crack', ['N9-fewer'], ['N17'], 2, n >= 3 ? 2 : 1);
    await crack(ctx, k);
    v.cracked = true;
    return { left: n - k, vars: { n, k, things: L().things.eggs } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N9-fewer:recognize': (ctx) => (ctx.facts.vars.k === 1 ? {
      who: ctx.v.cracker,
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift ?? 1, { min: 0, max: 10 }) },
      correct: ctx.facts.left, say: (n) => L().lyingSay(n),
    } : null),
    'N17:apply': (ctx) => (ctx.facts.vars.k >= 2 ? {
      who: ctx.v.cracker,
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift ?? 1, { min: 0, max: 10 }) },
      correct: ctx.facts.left, say: (n) => L().lyingSay(n),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    if (!(result && ctx.agreed)) {
      const who = ctx.shower(v.cracker);
      await ctx.count(who, v.row.map((e) => e.id));
      await ctx.say(who, L().lyingSay(ctx.facts.left));
    }
    await crack(ctx);
  },
};

// While the cake bakes we clear up: which is heavier to carry, the egg carton or the recipe? (Eulentour
// b.ofen2, b.schwerTragen, b.wasSchwerer, b.kartonSchwer, b.ichTrage)
events['bake-cake.carry'] = {
  async show(ctx) {
    await bake(ctx);
    await tell(ctx, 'tidyUp');
    const k = ctx.v.cartons[1] ? 1 : 0;
    return { carton: cartonId(k), vars: { things: L().things.carry } };
  },
  questions: {
    'M3:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: [ctx.facts.carton, 'recipe'] },
      correct: ctx.facts.carton, say: (id) => (id === 'recipe' ? L().recipeHeavier : L().cartonHeavier), pointAt: (id) => id,
    }),
  },
  async reveal(ctx, result) {
    const who = ctx.shower();
    if (!(result && ctx.agreed)) await ctx.say(who, L().eggsInIt);
    await ctx.say(who, L().bothHands);
    await clearTable(ctx, who);
  },
};

// The cartons go back into the fridge, the recipe onto the shelf.
async function clearTable(ctx, who = ctx.friend()) {
  const v = ctx.v;
  if (v.cleared) return;
  v.cleared = true;
  await ctx.stage.walk(ctx.character(who), BY.fridge, 900);
  for (const k of [0, 1]) if (v.cartons[k]) { await ctx.stage.move(cartonId(k), FRIDGE, 600); ctx.stage.remove(cartonId(k)); }
  ctx.stage.remove('recipe');
  await ctx.stage.walk(ctx.character(who), STAND[who], 900);
}

// ---------- Arriving and going on

export default {
  activity: 'bake-cake',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const w = ctx.world;
    const numeral = [...(ctx.plan.anchorQuestions ?? []), ...(ctx.plan.questions ?? [])].includes('N20:apply') || ctx.plan.group === 'school';
    // A nearly empty carton has one or two eggs fewer than the recipe needs; a full one is full.
    const shortBy = SHORT_BY(w.eggs);
    ctx.v = {
      eggs: w.eggs, cap: w.cap, numeral, short: false, shortBy, row: [], yolks: 0, spots: [],
      cartons: [{ cap: w.cap, n: w.cap, open: false }, null], cracked: false, cracker: null, baking: false, cleared: false,
    };
    stage.backdrop();
    await stage.add('recipe', P.recipe(w.eggs, numeral), RECIPE, { size: SIZE.recipe, layer: 'front' });
    await stage.add(cartonId(0), P.carton(w.cap, 99), CARTON[0], { size: SIZE.carton, layer: 'front' });
    await stage.add('bowl', P.bowl(0), BOWL, { size: SIZE.bowl, layer: 'front' });
    await stage.add('tin', P.tin(0), TIN, { size: SIZE.tin, layer: 'front' });
    await stage.add('oven-spot', '', OVEN, { size: SIZE.oven, layer: 'front' });
    await stage.add('row-spot', '', EGG[3], { size: [110, 26], layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Home, in the kitchen: the player's character has started the dough (Eulentour b.an.*, b.angefangen,
    // b.nurEier, z.haende).
    await talk(ctx, 'arrive');
    ctx.stage.point?.('bowl');
    await tell(ctx, 'started');
    await tell(ctx, 'onlyEggs');
    await tell(ctx, 'hands');
  },
  // The way through decides the carton: when the first egg scene is "are there enough?", it is nearly empty.
  leaveOut(ctx, event) {
    if (event === 'bake-cake.enough' && !ctx.v.short) {
      ctx.v.short = true;
      ctx.v.cartons[0].n = ctx.v.eggs - ctx.v.shortBy;
    }
    return false;
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await bake(ctx);
    await clearTable(ctx);
    // The clock rings, the cake comes out, and everybody gets a piece (Eulentour b.ofen3, b.ofen4, b.heissWarten,
    // b.fuerJeden, b.gutGeworden).
    await tell(ctx, 'smells');
    await tell(ctx, 'ready');
    const who = ctx.friend();
    await stage.walk(ctx.character(who), BY.oven, 900);
    stage.change('tin', P.tin(2));
    stage.show('tin', true);
    await stage.move('tin', TIN, 700);
    await stage.walk(ctx.character(who), STAND[who], 900);
    await tell(ctx, 'hot');
    // They wait until it has cooled; then the cake is cut, and a piece for each of us lies in front of the tin.
    await stage.wait(1500);
    stage.change('tin', P.tin(0));
    const pieces = ctx.roles.map((_, j) => `cake-piece-${j}`);
    for (const [j, id] of pieces.entries()) {
      await stage.add(id, TABLE_PICTURES.piece(), TIN, { size: TABLE_SIZE.piece, layer: 'front' });
      await stage.move(id, EGG[2 + 2 * j], 400);
    }
    await tell(ctx, 'pieceEach');
    // Eaten up.
    for (const id of pieces) { await stage.wait(250); stage.remove(id); }
    await goOut(ctx, () => talk(ctx, v.short ? 'moveOnShort' : 'moveOn'));
  },
  events,
};
