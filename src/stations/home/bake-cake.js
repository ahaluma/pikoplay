// Eggs for the cake (12b; plans/hauptaufgabe-stufen-konzept.md, home): home, from Eulentour H3
// (docs/station-plans.md, home). The player's character has started the dough: flour, sugar, butter and salt are in
// the bowl, only the eggs are missing. Hands are washed. The recipe shows the eggs as dots. The main task: get as many
// eggs out of the carton as the recipe shows; then the guest cracks them into the bowl, one for each dot, and a dot
// that has its egg gets a tick (the ladder of src/stations/one-each.js, the dots taking the part of those who get
// one). Below it: the guest needs to know how many dots there are, then the dots are counted together, then one egg
// for each dot, one by one. Above it, from about 5 and a half once that is secure: the muffins on the back of the
// recipe show a numeral; are the eggs left in the carton enough, and how many are missing? Then the cake bakes, the
// table is cleared, and everybody gets a piece.
//
// Nobody judges an answer. Every answer plays out: as many eggs as the child takes lie on the table, and a dot left
// without an egg or an egg left over shows how it fits; the order the child picks is tried (docs/concept.md, "Every
// answer counts"). Only the guest makes wrong claims.
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { oneEachScene } from '../one-each.js';
import { plannedTask, takeUp } from '../../play/visit.js';
import { cartonPlace } from '../../stage/things.js';
import { goOut } from './go-out.js';
import { arriveHome } from './rooms.js';
import { LINES } from './bake-lines.js';
import PHRASINGS from './bake-phrasings.js';
import { STAND, OFF, RECIPE, CARTON, BOWL, TIN, OVEN, IN_OVEN, FRIDGE, BY, EGG, PICTURES as P, SIZE, TABLE_PICTURES, TABLE_SIZE } from './scene.js';

const L = () => linesFor(LINES);

// at: what the speaker points at (src/play/visit.js, ctx.say).
const tell = (ctx, key, who = null, vars = {}, at = null) => (who ? ctx.say(who, storyText(ctx, LINES, key, vars), { at }) : ctx.anyone(storyText(ctx, LINES, key, vars), undefined, { at }));
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');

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

// ---------- The dots on the recipe: an egg for each

// Where dot k of the recipe lies (as the recipe card draws them, src/stage/things.js: four in a row).
const DOT = (k) => ({ x: RECIPE.x + 4 + (k % 4) * 11, y: RECIPE.y - 10 + Math.floor(k / 4) * 16 });
const dotId = (k) => `dot-${k}`;
const TICK = '<path d="M-6 0 L-2 5 L7 -6" fill="none" stroke="#2f9e6a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
const unticked = (ctx) => ctx.v.ticked.map((t, k) => (t ? null : k)).filter((k) => k !== null);
async function addDots(ctx) {
  const v = ctx.v;
  if (v.dotsOn) return;
  v.dotsOn = true;
  for (let k = 0; k < v.eggs; k++) await ctx.stage.add(dotId(k), '', DOT(k), { size: [9, 9], layer: 'front' });
}
// The eggs lying on the table come to k: out of the carton, or back into it.
async function setReady(ctx, k) {
  const v = ctx.v;
  await openCarton(ctx, 0);
  while (v.row.length < k && v.cartons[0].n) await takeEgg(ctx, 0, 250);
  while (v.row.length > k) await putBack(ctx);
}
// An egg lying on the table is cracked into the bowl for dot k, and the dot gets a tick. false when there is none.
async function eggFor(ctx, k, id = null) {
  const v = ctx.v;
  if (v.ticked[k]) return false;
  const i = id ? v.row.findIndex((e) => e.id === id) : 0;
  if (i < 0 || !v.row.length) return false;
  const [egg] = v.row.splice(i, 1);
  await ctx.stage.move(egg.id, BOWL, 300);
  ctx.stage.remove(egg.id);
  v.yolks += 1;
  ctx.stage.change('bowl', P.bowl(v.yolks));
  v.ticked[k] = true;
  await ctx.stage.add(`tick-${k}`, TICK, DOT(k), { size: [8, 8], layer: 'front' });
  await tidyRow(ctx);
  return true;
}
// Before baking, every dot has its egg: quietly.
async function ensureEggs(ctx) {
  const v = ctx.v;
  for (const k of unticked(ctx)) { if (!v.row.length) await setReady(ctx, 1); await eggFor(ctx, k); }
  await setReady(ctx, 0);
}

async function bake(ctx) {
  const v = ctx.v;
  if (v.baking) return;
  await ensureEggs(ctx);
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
// What comes first (12a, its own station, src/stations/home/bake-order.js): egg carton, bowl and oven. (Eulentour
// vs.zuerst, vs.naechstes, vs.h3.*) Below it, when the order does not fit: the world tries it, and the guest says
// what it sees („Kann das schon in den Ofen?“); then Piko does the first step and the child says the next one.
const STEP_OF = { carton: 0, bowl: 1, 'oven-spot': 2 };
const IDS = ['carton-0', 'bowl', 'oven-spot'];
const step = (id) => STEP_OF[id === 'carton-0' ? 'carton' : id];
export const orderScene = {
  async show(ctx) {
    await tell(ctx, 'stepByStep');
    for (const id of IDS) { ctx.stage.point?.(id); await ctx.stage.wait(300); }
    return { swapped: !ctx.guestRight(), vars: { things: L().things.steps } };
  },
  questions: {
    'M6:recognize': () => ({ answer: { kind: 'pick', ids: IDS }, correct: 'carton-0', say: (id) => L().firstSay[step(id)], pointAt: (id) => id }),
    'M6:predict': () => ({ answer: { kind: 'pick', ids: IDS }, correct: 'bowl', say: (id) => L().nextSay[step(id)], pointAt: (id) => id }),
    'M6:check': (ctx) => (ctx.roles.includes('guest') ? {
      who: 'guest', claim: ctx.facts.swapped ? L().swappedOrder : L().rightOrder,
      answer: { kind: 'yesno' }, correct: !ctx.facts.swapped, say: (v) => L().right(v),
    } : null),
  },
  async reveal(ctx, result) {
    const g = ctx.roles.includes('guest') ? 'guest' : ctx.friend(), piko = ctx.roles.includes('piko') ? 'piko' : ctx.friend();
    const say = (who, t, at = null) => ctx.say(who, Array.isArray(t) ? ctx.pick(t) : t, { keep: true, at });
    const v = result && !result.none ? result.value : null;
    // What the order the child chose does in the kitchen: baking first finds the tin empty, stirring first finds
    // no eggs in the bowl.
    let tried = null;
    if (result?.type === 'M6:recognize' && v && v !== 'carton-0') tried = v;
    if (result?.type === 'M6:predict' && v === 'oven-spot') tried = 'oven-spot';
    // Agreeing with a swapped order, or doubting the right one, means baking first.
    if (result?.type === 'M6:check' && ((v === true && ctx.facts.swapped) || (v === false && !ctx.facts.swapped))) tried = 'oven-spot';
    if (tried) {
      await say(g, tried === 'oven-spot' ? L().ovenHint : L().eggsHint, tried === 'oven-spot' ? 'tin' : 'bowl');
      // Piko does the first step, and the child says the next one (not scored).
      await say(piko, L().order[0], 'carton-0');
      await say(piko, L().whatNext);
      const next = await ctx.stage.answer({ kind: 'pick', ids: ['bowl', 'oven-spot'], wait: 15000 });
      if (next) { await ctx.say('player', L().nextSay[step(next)]); await say(piko, takeUp(ctx, next)); }
      if (next === 'oven-spot') await say(g, L().ovenHint, 'tin');
    }
    // The order, said by Piko. A swapped claim of the guest: once it is seen, the guest names its mistake.
    for (const [i, id] of IDS.entries()) {
      await say(piko, L().order[i], id);
    }
    if (result?.type === 'M6:check' && ctx.facts.swapped) await say(g, L().orderMistake);
  },
};

// The lines of the ladder, by the names src/stations/one-each.js uses.
function ladderLine(ctx, key, ...args) {
  const v = L().eggsLadder[key];
  return typeof v === 'function' ? v(...args) : v;
}
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : ctx.friend());
const pikoRole = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const callGuest = (ctx) => { const n = ctx.name('guest'); return String(n?.name ?? n).replace(/^(the|der|die|das) /i, '').replace(/^./, (x) => x.toUpperCase()); };

// The main task (12b): as many eggs as the recipe shows. The eggs taken out lie in the row in front of the bowl;
// the guest cracks them into the bowl, one for each dot. (Eulentour b.rezept, b.holst, b.brauchen, b.zuWenig,
// b.zuViel)
events['bake-cake.eggs'] = oneEachScene({
  async setUp(ctx) {
    await openCarton(ctx, 0);
    await addDots(ctx);
    await tell(ctx, 'recipeShows', null, {}, 'recipe');
    return ctx.v.eggs;
  },
  ready: (ctx) => ctx.v.row.length,
  received: (ctx) => ctx.v.ticked.filter(Boolean).length,
  waiting: (ctx) => unticked(ctx).map(dotId),
  recipients: (ctx) => ctx.v.ticked.map((_, k) => dotId(k)),
  setReady,
  // An egg out of the carton into the row, one per tap (or drag).
  putOut: (ctx) => ({ kind: 'putOut', from: cartonId(0), to: 'row-spot', picture: P.egg(), max: ctx.v.cap, onPut: () => takeEgg(ctx, 0) }),
  // The guest cracks the eggs lying there into the bowl, one for each dot that has none.
  async handOut(ctx) {
    for (const k of unticked(ctx)) if (!(await eggFor(ctx, k))) break;
  },
  // Each dot gets its egg, one by one: the child takes an egg to a dot, and the guest helps.
  async oneEach(ctx, count) {
    const v = ctx.v, idx = (id) => Number(String(id).split('-')[1]);
    await setReady(ctx, unticked(ctx).length);
    await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => v.row.map((e) => e.id), targets: () => unticked(ctx).map(dotId), onFeed: async (id, target) => { if (await eggFor(ctx, idx(target), id)) await count(); }, until: () => !v.row.length || !unticked(ctx).length });
    for (const k of unticked(ctx)) { if (!v.row.length) await setReady(ctx, 1); if (await eggFor(ctx, k)) await count(); }
  },
  piko: pikoRole,
  guest: guestRole,
  say: (ctx, who, v, o = {}) => ctx.say(who, Array.isArray(v) ? ctx.pick(v) : v, { keep: true, ...o }),
  line: ladderLine,
  callGuest,
  numberSay: (n) => L().eggsLadder.total(n),
  cards: (ctx, f) => numberCards(f.n, f.shift, { min: 1, max: 6 }),
  vars: () => ({ things: L().things.dots }),
});

// A level up (from about 5 and a half): on the back of the recipe, muffins for tomorrow, with a numeral. How many
// eggs is that (N20 apply)? Are the eggs left in the carton enough (N8-same recognize)? How many are missing (N15
// apply)? The missing ones go on the shopping list. (Eulentour b.braucht, b.reichen, b.fehlen, b.fehlenSind)
events['bake-cake.muffins'] = {
  async show(ctx) {
    const v = ctx.v;
    await ensureEggs(ctx);
    const left = v.cartons[0].n, need = Math.min(5, left + 1 + Math.floor(ctx.random() * 2));
    await tell(ctx, 'backSide', pikoRole(ctx));
    ctx.stage.change('recipe', P.recipe(need, true));
    ctx.stage.point?.('recipe');
    return { need, left, missing: need - left, shift: Math.floor(ctx.random() * 3), vars: { n: need, m: left, things: L().things.eggs } };
  },
  questions: {
    'N20:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.need, ctx.facts.shift ?? 1, { min: 1, max: 6 }) },
      correct: ctx.facts.need, say: (n) => L().needSay(n), pointAt: () => 'recipe',
    }),
    'N8-same:recognize': (ctx) => ({ answer: { kind: 'yesno' }, correct: ctx.facts.left >= ctx.facts.need, say: (yes) => L().enoughSay(yes) }),
    'N15:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: 5 }) },
      correct: ctx.facts.missing, say: (n) => L().missingSay(n),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { need, left, missing } = ctx.facts, g = guestRole(ctx), piko = pikoRole(ctx);
    const say = (who, t, at = null) => ctx.say(who, Array.isArray(t) ? ctx.pick(t) : t, { keep: true, at });
    const said = result && !result.none && typeof result.value === 'number' ? result.value : null;
    // What the numeral says, and the eggs still in the carton, counted.
    await say(piko, L().numeralSays(need), 'recipe');
    if (result?.type === 'N20:apply' && said !== null && said !== need) await say(g, L().readWrong(said));
    await say(g, L().lookInCarton);
    await ctx.count(g, await cartonSpots(ctx, 0));
    clearSpots(ctx);
    await say(g, L().stillIn(left));
    if (result?.type === 'N8-same:recognize' && result.value === true) await say(g, L().notEnoughAfterAll);
    // The shopping list: as many eggs as the child said are missing, or as many as there are.
    const onList = result?.type === 'N15:apply' && said !== null ? said : missing;
    await say(g, L().onList(onList));
    if (onList !== missing) {
      await say(g, L().thenWeHave(left + onList));
      await ctx.lookTogether();
      await say(piko, L().countOn(left, need));
      await say(g, L().listFixed(missing));
    }
    await say(piko, L().muffinsResult(left, missing, need));
    ctx.stage.change('recipe', P.recipe(v.eggs, false));
  },
};

// The level up only once the main task is secure (content/model/main-tasks.js, up by event). A plan made by hand
// (tests, a thorough run) gets it whenever it asks for it.
const UP_EVENTS = ['bake-cake.muffins'];
function leaveOut(ctx, event) {
  const t = plannedTask(ctx.plan, 'bake-cake');
  return UP_EVENTS.includes(event) && Boolean(t) && !(t.up ?? []).includes(event);
}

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
    ctx.v = {
      eggs: w.eggs ?? (ctx.plan.setup?.range >= 5 ? 5 : 3), cap: 6, row: [], yolks: 0, spots: [], ticked: [], dotsOn: false,
      cartons: [{ cap: 6, n: 6, open: false }, null], baking: false, cleared: false,
    };
    ctx.v.ticked = Array(ctx.v.eggs).fill(false);
    await arriveHome(ctx);
    stage.backdrop();
    await stage.add('recipe', P.recipe(ctx.v.eggs, false), RECIPE, { size: SIZE.recipe, layer: 'front' });
    await stage.add(cartonId(0), P.carton(6, 99), CARTON[0], { size: SIZE.carton, layer: 'front' });
    await stage.add('bowl', P.bowl(0), BOWL, { size: SIZE.bowl, layer: 'front' });
    await stage.add('tin', P.tin(0), TIN, { size: SIZE.tin, layer: 'front' });
    await stage.add('oven-spot', '', OVEN, { size: SIZE.oven, layer: 'front' });
    await stage.add('row-spot', '', EGG[3], { size: [110, 26], layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Home, in the kitchen: the player's character has started the dough (Eulentour b.an.*, b.angefangen,
    // b.nurEier, z.haende).
    await talk(ctx, 'arrive');
    await tell(ctx, 'started', null, {}, 'bowl');
    await tell(ctx, 'onlyEggs');
    await tell(ctx, 'hands');
  },
  leaveOut,
  async end(ctx) {
    const { stage } = ctx;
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
    await goOut(ctx, () => talk(ctx, 'moveOn'));
  },
  events,
};
