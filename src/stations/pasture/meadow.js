// The pasture (the flow of 10 December 2026, plans/grober-verlauf-stationen.md): a place of its own, the meadow
// with a fence, a shed and a tree. Today there are sheep, cows or blackbirds, one kind per visit. Two small
// stations share this file: the farmer lets more out (5a, 'meadow') and are all there (5b, 'all-there': some walk
// behind the shed, the farmer says how many he has, and how many are hidden?).
//
// The farmer lets more out (the main task since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md, N16):
// tonight he takes them all back into the shed and must know how many are out, and he lets some more out first.
// How many will there be then? The child's number becomes chalk lines on the shed wall; then they come out, and
// lines and animals side by side show whether it fits. Above it, once the main task is secure, some go back in
// (N17) and the farmer changes his lines. Only the guest claims, right about half the time (ctx.guestRight()),
// and names its own mistake once the world has shown it. The farmer is counted by nobody and counts nothing
// (ctx.join, maths: false): he writes and wipes. Whoever brought the apple (the berries) gives it to the animals
// at the end, without a question.
import { table } from '../../../content/lang/index.js';
import { PICKABLE } from '../../../content/characters.js';
import { TEACHER, PARTNER } from '../../core/cast.js';
import { linesFor, fillLine, numberCards } from '../story.js';
import { plannedTask, Word } from '../../play/visit.js';
import { LINES } from './meadow-lines.js';
import PHRASINGS from './meadow-phrasings.js';
import { TALLY, OFF, STAND, SPOTS, BEHIND, SKY, WAITING, MARKS, ON_FENCE, RAIL, PICTURES as P, SIZE, FEED_PLACES, ON_RAIL, AT_FENCE, FOOD, FOOD_SIZE, HIDE_PLACES, BY_HIDEOUT, AT_HIDEOUT } from './meadow-scene.js';

const L = () => linesFor(LINES);
// Where the farmer stops, right of the friends.
const FARMER = { x: STAND.guest.x + 130, y: STAND.guest.y };
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };

// A line of the meadow: a string, a list (one is picked), a table by age group, or a table by kind of animal
// holding any of these. Placeholders: {things}, {Look|Look}, and `vars`.
function lineOf(ctx, key, vars = {}) {
  let v = L()[key];
  if (v && typeof v === 'object' && !Array.isArray(v) && v[ctx.v.kind] !== undefined) v = v[ctx.v.kind];
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  if (Array.isArray(v)) v = ctx.pick(v);
  if (typeof v !== 'string') throw new Error(`No meadow line ${key}`);
  return fillLine(ctx, v, { things: things(ctx), ...vars });
}
const tell = (ctx, key, who = null, vars = {}) => {
  const t = lineOf(ctx, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
// A conversation of the meadow, by kind of animal: turns [slot, line] as in story.js ('a', 'b', 'b?', 'p').
async function talk(ctx, key, a = ctx.friend()) {
  let list = L()[key];
  if (!Array.isArray(list)) list = list[ctx.v.kind];
  const b = ctx.roles.filter((r) => r !== 'player' && r !== a)[0] ?? null;
  for (const [slot, line] of ctx.pick(list)) {
    if (slot === 'b?' && !b) continue;
    const who = slot === 'p' ? 'player' : slot === 'a' ? a : b ?? a;
    await ctx.say(who, fillLine(ctx, line, { things: things(ctx) }));
  }
}
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const things = (ctx) => L().things[ctx.v.kind];
const say = {
  are: (ctx) => (n) => L().are(n, ctx.v.kind),
  now: (ctx) => (n) => L().now(n, ctx.v.kind),
  left: (ctx) => (n) => L().left(n, ctx.v.kind),
  hidden: (ctx) => (n) => L().hidden(n, ctx.v.kind),
  came: (ctx) => (n) => L().came(n, ctx.v.kind),
  // What somebody expects before it happens.
  then: (ctx) => (n) => L().then(n, ctx.v.kind),
  thenLeft: (ctx) => (n) => L().thenLeft(n, ctx.v.kind),
};
const cards = (ctx, n, max = 10) => numberCards(n, ctx.facts.shift ?? 1, { min: 1, max });

// ---------- The animals

// Every animal has an id and a spot on the meadow. ctx.v.on: the ids on the meadow, in the order they came.
const flies = (ctx) => ctx.v.kind === 'blackbirds';
// An animal's picture; `id` keeps the straw on the back of one that just came (B6).
const picture = (ctx, opts = {}, id = null) => P.animal(ctx.v.kind, { ...opts, straw: id != null && !!ctx.v.straw?.has(id) });
const freeSpots = (ctx) => SPOTS.map((_, i) => i).filter((i) => !Object.values(ctx.v.spot).includes(i));
// The animals on the meadow from left to right, as one counts them.
const row = (ctx, ids = ctx.v.on) => [...ids].sort((a, b) => SPOTS[ctx.v.spot[a]].x - SPOTS[ctx.v.spot[b]].x);

async function newAnimal(ctx, at, opts = {}) {
  const id = `animal-${ctx.v.made++}`;
  await ctx.stage.add(id, picture(ctx, opts), at, { size: SIZE.animal(ctx.v.kind), layer: 'things' });
  return id;
}
// A spot for a newcomer: free, and near `near` when given (where the child let it go).
function spotFor(ctx, near = null) {
  const free = freeSpots(ctx);
  if (!near) return free[Math.floor(ctx.random() * free.length)];
  return free.sort((a, b) => Math.hypot(SPOTS[a].x - near.x, SPOTS[a].y - near.y) - Math.hypot(SPOTS[b].x - near.x, SPOTS[b].y - near.y))[0];
}

// Animals that are about to come wait in sight: in the shed's door, or flying in the sky.
async function waitInSight(ctx, k) {
  const ids = [];
  const from = ctx.v.coming.length;
  for (let i = 0; i < k; i++) ids.push(await newAnimal(ctx, WAITING(ctx.v.kind, from + i), { flying: flies(ctx) }));
  ctx.v.coming.push(...ids);
  return ids;
}
// The waiting ones step (or fly down) onto the meadow, each to a free spot.
async function comeIn(ctx, ids = ctx.v.coming, near = null) {
  for (const id of ids) {
    const s = spotFor(ctx, near);
    ctx.v.spot[id] = s;
    await ctx.stage.move(id, SPOTS[s], flies(ctx) ? 700 : 900);
    if (flies(ctx)) ctx.stage.change(id, picture(ctx, {}, id));
    ctx.v.on.push(id);
  }
  ctx.v.coming = ctx.v.coming.filter((id) => !ids.includes(id));
}
// Animals leave: into the shed, or up and away.
async function goAway(ctx, ids) {
  for (const id of ids) {
    if (flies(ctx)) {
      ctx.stage.change(id, picture(ctx, { flying: true, right: true }, id));
      await ctx.stage.move(id, SKY.right, 700);
    } else {
      ctx.stage.change(id, picture(ctx, { right: true }, id));
      await ctx.stage.move(id, WAITING(ctx.v.kind), 900);
    }
    ctx.stage.remove(id);
    ctx.v.on = ctx.v.on.filter((x) => x !== id);
    delete ctx.v.spot[id];
  }
  ctx.v.going = [];
}
// Some animals get ready to go: they turn to the shed, or flap their wings.
function readyToGo(ctx, k) {
  const ids = row(ctx).slice(-k);
  for (const id of ids) ctx.stage.change(id, picture(ctx, { right: true, flying: flies(ctx) }, id));
  ctx.v.going = ids;
  return ids;
}


// ---------- Who does what (docs/concept.md, "Who says what")

// Piko asks, takes up, invites to count, counts along and says the result. The guest lays the food out, claims,
// notices and names its own mistake.
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
// A line (a string or a list) said by the guest or by Piko: it stays with them.
const words = (ctx, v) => fillLine(ctx, Array.isArray(v) ? ctx.pick(v) : v, { things: things(ctx) });
const guestSays = (ctx, v) => ctx.say(guest(ctx), words(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), words(ctx, v), { keep: true });
// What was answered: the child's answer, or the friend's in a group question; null when nothing was asked.
const answered = (result) => (result && !result.none ? result.value : null);

// The guest's claim, right about half the time: the true number, or one off (never below one).
function claimFor(ctx, n) {
  if (!ctx.roles.includes(PARTNER)) return null;
  if (ctx.guestRight()) return n;
  return n <= 1 || ctx.random() < 0.5 ? n + 1 : n - 1;
}

// A check question about the guest's claim: the guest says it and asks the child for help; yes or no.
const checkSpec = (ctx, vars, claim, right) => (ctx.facts.claim == null ? null : {
  who: PARTNER, vars, claim, answer: { kind: 'yesno' }, correct: right, say: (yes) => L().rightSay(yes),
});

// The child counts, Piko counts along (every tap anywhere is the next one).
async function countTogether(ctx, ids, from = 1) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids, { from });
}

// ---------- Feeding at the fence (plans/crossroads-teacher-report.md, B)

// Where the food lies and where the animals eat: on the fence, or by the shed (under the tree) for the ones that
// were hidden (B5).
const FENCE_PLACES = { food: ON_RAIL, eat: AT_FENCE, places: FEED_PLACES, where: 'fence' };
const HIDEOUT_PLACES = (kind) => ({ food: BY_HIDEOUT, eat: AT_HIDEOUT, places: () => HIDE_PLACES, where: kind === 'blackbirds' ? 'tree' : 'shed' });

async function foodAt(ctx, kind, slot, at = FENCE_PLACES) {
  const id = `food-${ctx.v.made++}`;
  await ctx.stage.add(id, FOOD(kind), ctx.stage.where?.('gift') ?? ON_FENCE, { size: FOOD_SIZE, layer: 'front' });
  await ctx.stage.move(id, at.food(kind, slot), 280);
  return id;
}
// The guest lays k pieces (berries) out, one beside the other.
async function layOut(ctx, k, { kind = ctx.v.kind, at = FENCE_PLACES } = {}) {
  const food = [];
  for (let i = 0; i < Math.max(0, Math.min(k, at.places(kind))); i++) food.push(await foodAt(ctx, kind, i, at));
  return food;
}

// The guest lays k pieces (berries) on the fence, the animals (eaters) come up to it, and each one in front of a
// piece eats it. Then the ending, the same whatever was answered: one still waiting, or a piece left over, the
// guest notices, the child counts the animals with Piko (countOn: { m, ids }: Piko says how many were there
// before and the child counts on over the newcomers), and the guest puts it right. mistake: the guest's own
// claim did not fit, and the guest says so after the count. Then Piko says the result, and the animals go back.
//   laid      pieces already lying there (B3, bring animals out); k is then how many
//   fix       'food': more pieces, or the rest kept for later; 'animals': the extra ones go back in, or more come
//   at        where: FENCE_PLACES or HIDEOUT_PLACES(kind)
//   are       what Piko says after the count (default: "Five sheep."); result: the result line (default: "Five
//             sheep, five pieces."); always: count together even when it fits
async function feed(ctx, k, {
  eaters = row(ctx), kind = ctx.v.kind, mistake = null, countOn = null, back = true,
  laid = null, fix = 'food', at = FENCE_PLACES, are = null, result = null, always = false,
} = {}) {
  eaters = [...eaters];
  const places = at.places(kind), slot = (j) => Math.min(j, places - 1);
  const food = laid ?? await layOut(ctx, k, { kind, at });
  k = food.length;
  const n = eaters.length;
  await ctx.anyone(words(ctx, L().comeEat[kind]));
  await Promise.all(eaters.map((id, j) => {
    ctx.stage.show(id, true);
    return ctx.stage.move(id, at.eat(kind, slot(j)), 800);
  }));
  if (flies(ctx)) for (const id of eaters) ctx.stage.change(id, picture(ctx, {}, id));
  const fed = new Set();
  for (const [j, id] of eaters.entries()) {
    if (j >= k) continue;
    ctx.stage.remove(food[j]);
    ctx.stage.nod?.(id);
    fed.add(id);
  }
  const left = food.slice(Math.min(k, n));
  const waiting = eaters.filter((id) => !fed.has(id));
  let counted = false;
  const countThem = async () => {
    await ctx.lookTogether();
    if (countOn) {
      await pikoSays(ctx, L().before(countOn.m, kind));
      await countTogether(ctx, countOn.ids, countOn.m + 1);
    } else await countTogether(ctx, eaters);
    await pikoSays(ctx, are ?? L().are(n, kind));
    counted = true;
    if (mistake) await guestSays(ctx, L().mistake[mistake]);
  };
  if (waiting.length) {
    for (const id of waiting) ctx.stage.point?.(id);
    await guestSays(ctx, L().noticeWaiting(waiting.length, kind));
    await countThem();
    if (fix === 'animals') {
      // One piece too few for the animals the child let out: the extra ones go back in.
      await guestSays(ctx, L().tooMany(waiting.length, kind));
      await goAway(ctx, waiting);
      eaters = eaters.filter((id) => !waiting.includes(id));
    } else {
      await guestSays(ctx, L().more(waiting.length, kind));
      for (const id of waiting) {
        const piece = await foodAt(ctx, kind, slot(eaters.indexOf(id)), at);
        ctx.stage.remove(piece);
        ctx.stage.nod?.(id);
      }
    }
  }
  if (left.length) {
    for (const id of left) ctx.stage.point?.(id);
    await guestSays(ctx, L().noticeLeft(left.length, kind, at.where));
    if (!counted) await countThem();
    if (fix === 'animals') {
      // Pieces left over: the ones still waiting in the door come out and eat them.
      while (ctx.v.coming.length < left.length) await waitInSight(ctx, left.length - ctx.v.coming.length);
      const more = ctx.v.coming.slice(0, left.length);
      await guestSays(ctx, L().stillWaiting(left.length, kind));
      await comeIn(ctx, more);
      await Promise.all(more.map((id, j) => ctx.stage.move(id, at.eat(kind, slot(n + j)), 800)));
      for (const [j, id] of more.entries()) { ctx.stage.remove(left[j]); ctx.stage.nod?.(id); }
      eaters.push(...more);
      // The count ended before they came: we count on with the ones who came out, so it ends with the total.
      if (counted) {
        await countTogether(ctx, more, eaters.length - more.length + 1);
        await pikoSays(ctx, L().are(eaters.length, kind));
      }
    } else {
      await guestSays(ctx, L().keepIt(left.length));
      for (const id of left) { await ctx.stage.move(id, ctx.stage.where?.('gift') ?? ON_FENCE, 280); ctx.stage.remove(id); }
    }
  }
  if (always && !counted) await countThem();
  await pikoSays(ctx, result ?? L().result(eaters.length, kind));
  if (back) await Promise.all(eaters.map((id) => ctx.stage.move(id, SPOTS[ctx.v.spot[id]], 800)));
}

// After a check question: believed or doubted, what the guest said is laid out and the animals come to eat, so
// the world shows whether it fits. Only then, if one waits or a piece is left, are the animals counted together
// and the guest names its mistake (feed). Nobody counts before trying (the user's feedback of 10 December 2026).
async function afterClaim(ctx, v, { claim, n, mistake, eaters = row(ctx), countOn = null }) {
  // "Then let's look together" was the feeding, not a count: a count after it is invited afresh.
  ctx.invited = false;
  await guestSays(ctx, L().putOut(claim, ctx.v.kind));
  await feed(ctx, claim, { eaters, mistake: claim !== n ? mistake : null, countOn });
}

// ---------- The events

const events = {};

// The farmer lets more out (the main task since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md, N16):
// tonight the farmer takes them all back into the shed and must know how many are out. Some graze already, and
// more wait in the shed's door (or fly over on a blackbird day, for the bird count). How many will there be then?
// The farmer puts the child's number as chalk lines on the shed wall, then they come out; when lines and animals
// do not match, the guest notices, and the farmer wipes the lines off. Levels down: they come out first and the
// child says how many there are now (N6), counting them together (N4), at last Piko counts. The farmer is counted
// by nobody and counts nothing (ctx.join, maths: false): he writes and wipes.
//   ctx.v.tally   the number of chalk lines on the wall
const LET_OUT = { 3: [[1, 2]], 5: [[2, 2], [1, 3], [2, 3], [3, 2]], 10: [[4, 2], [3, 3], [5, 2], [4, 3], [5, 3], [6, 4]] };
// How many graze already and how many come, for the range of the visit (small numbers first).
function letOutNumbers(ctx, range) {
  const all = LET_OUT[range >= 10 ? 10 : range >= 5 ? 5 : 3], fit = all.filter(([m, k]) => m + k === ctx.world?.animals);
  const [m, k] = ctx.pick(fit.length ? fit : all);
  return { m, k, range };
}
async function chalk(ctx, n) {
  const v = ctx.v;
  if (!ctx.stage.where?.('tally')) await ctx.stage.add('tally', P.tally(0), TALLY, { size: SIZE.tally, layer: 'things' });
  v.tally = n;
  ctx.stage.change('tally', P.tally(n));
  ctx.stage.point?.('tally');
  await ctx.say('visitor', ctx.pick(L().chalked));
}
async function wipe(ctx) {
  await ctx.say('visitor', ctx.pick(L().wipe));
  ctx.v.tally = 0;
  ctx.stage.change('tally', P.tally(0));
}
// The waiting ones come out (or fly down) onto the meadow.
async function letThemOut(ctx) {
  if (!ctx.v.coming.length) return;
  await tell(ctx, 'hereTheyCome');
  await comeIn(ctx);
}
// Lines and animals side by side: true when they match; else the guest notices which is more.
async function matches(ctx) {
  const n = ctx.v.on.length, t = ctx.v.tally;
  if (t === n) return true;
  ctx.stage.point?.('tally');
  await guestSays(ctx, t < n ? L().noticeMore(ctx.v.kind) : L().noticeFewer(ctx.v.kind));
  return false;
}

// The situation, once the visit knows its range: as many graze as the numbers need, the farmer comes and says
// why he must know, and the others wait in the door (or fly over).
async function letOutSetUp(ctx) {
  const v = ctx.v, f = ctx.facts, range = ctx.task?.range ?? 3;
  const { m, k } = v.letOut?.range === range ? v.letOut : letOutNumbers(ctx, range);
  // The meadow as the numbers need it (it is so already when the visit planned this range).
  while (v.on.length > m) { const id = v.on.pop(); delete v.spot[id]; ctx.stage.remove(id); }
  while (v.on.length < m) { const s = spotFor(ctx); const id = await newAnimal(ctx, SPOTS[s]); v.spot[id] = s; v.on.push(id); }
  v.tally = 0;
  await farmerComes(ctx);
  await ctx.say('visitor', lineOf(ctx, 'farmerEvening'));
  f.ids = await waitInSight(ctx, k);
  await tell(ctx, 'severalComing');
  await pikoSays(ctx, L().letsOut(k, v.kind));
  await ctx.say('visitor', ctx.pick(L().chalkIt));
  Object.assign(f, { m, k, n: m + k, claim: claimFor(ctx, m + k) });
}

events['meadow.let-out'] = {
  ladder: true,
  async show(ctx) {
    return { set: false, doubted: false, shown: false, shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx) } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) { f.set = true; await letOutSetUp(ctx); }
    if (level === 0) return;
    // A level down: they come out before the question.
    if (level === 1 && !f.shown) await guestSays(ctx, L().hintPicture);
    await letThemOut(ctx);
    if (level === 2 && !first && !f.shown && !f.doubted) await guestSays(ctx, L().hintCount);
  },

  questions: {
    'N16:predict': (ctx, f = ctx.facts) => ({ vars: { m: f.m, k: f.k }, answer: { kind: 'number', options: cards(ctx, f.n, f.n > 5 ? 10 : 6) }, correct: f.n, say: say.then(ctx) }),
    'N16:check': (ctx, f = ctx.facts) => (f.claim == null ? null : {
      who: PARTNER, vars: { m: f.m, k: f.k, n: f.claim }, claim: L().claimThen(f.claim, ctx.v.kind), answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (yes) => L().rightSay(yes),
    }),
    'N6:recognize': (ctx, f = ctx.facts) => ({ answer: { kind: 'number', options: cards(ctx, f.n, f.n > 5 ? 10 : 6) }, correct: f.n, say: say.now(ctx) }),
    // Counting together: every tap anywhere is the next animal, Piko counts along.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: row(ctx), countAloud: true }, check: (v) => v?.counted === ctx.facts.n }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = answered(result);
    if (level === 0) {
      if (result?.type === 'N16:check' && v === false) { f.doubted = true; return 2; }
      const said = result?.type === 'N16:check' ? f.claim : typeof v === 'number' ? v : f.n;
      await chalk(ctx, said);
      await letThemOut(ctx);
      if (await matches(ctx)) return true;
      if (result?.type === 'N16:check') await guestSays(ctx, L().mistake.miscounted);
      await wipe(ctx);
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 1) {
      await chalk(ctx, typeof v === 'number' ? v : f.n);
      if (await matches(ctx)) return true;
      await wipe(ctx);
      f.shown = true;
      await ctx.lookTogether();
      return false;
    }
    if (level === 2) {
      if (result?.value?.counted !== f.n) return false;
      await pikoSays(ctx, L().are(f.n, ctx.v.kind));
      await chalk(ctx, f.n);
      return true;
    }
    // The lowest level: Piko counts them one by one, and the farmer writes.
    for (const [i, id] of row(ctx).entries()) await ctx.say(piko(ctx), `${Word(i + 1)}.`, { keep: true, at: id });
    await pikoSays(ctx, L().are(f.n, ctx.v.kind));
    await chalk(ctx, f.n);
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though the animals were counted afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.claim !== ctx.facts.n ? 0 : level),

  // Piko brings it together, whatever happened; the apple (the berries) is for the animals.
  async solved(ctx) {
    const f = ctx.facts;
    await pikoSays(ctx, L().letOutResult(f.m, f.k, ctx.v.kind));
    await ctx.say('visitor', ctx.pick(L().farmerThanks));
    await guestSays(ctx, lineOf(ctx, 'appleFor'));
    if (ctx.stage.where?.('gift')) ctx.stage.remove('gift');
  },
};

// The farmer comes along the path and stops by the friends; he is counted by nobody and counts nothing.
async function farmerComes(ctx) {
  if (ctx.v.farmer) return;
  const taken = ctx.roles.map((r) => ctx.character(r));
  ctx.v.farmer = ctx.pick(PICKABLE.filter((c) => !taken.includes(c)));
  await ctx.stage.addCharacter(ctx.v.farmer, OFF.right, 'visitor', { standing: true });
  await ctx.stage.walk(ctx.v.farmer, FARMER, 1600);
  ctx.join('visitor', ctx.v.farmer, { maths: false });
}
async function farmerGoes(ctx) {
  if (!ctx.v.farmer || !ctx.roles.includes('visitor')) return;
  await ctx.say('visitor', '{bye}');
  ctx.leave('visitor');
  await ctx.stage.walk(ctx.v.farmer, OFF.right, 1800);
  ctx.v.farmer = null;
}

// The levels up (content/model/main-tasks.js, up by event): some go back in only once the main task is secure,
// reading the farmer's lines from 6. A plan made by hand (tests, a thorough run) gets them whenever it asks for them;
// reading the lines only from the school group on.
const UP_EVENTS = ['meadow.several-go', 'meadow.tally'];
function leaveOut(ctx, event) {
  const t = plannedTask(ctx.plan, 'meadow');
  if (event === 'meadow.tally' && !t && ctx.plan.group !== 'school') return true;
  return UP_EVENTS.includes(event) && Boolean(t) && !(t.up ?? []).includes(event);
}

// ---------- Reading the farmer's lines (G12 tally chart, a level up from 6; plans/fehlende-faehigkeiten-bericht.md)
//
// Evening: the farmer takes the animals back into the shed. His chalk lines say how many are out; every fifth line
// goes across the four before. How many must go in (G12:recognize)? Or the guest reads the lines and asks, right
// about half the time; its mistake is a child's: the lines across are not counted. The farmer closes the door
// after that many: one still outside, or the door open and nobody else coming, shows how it fits. Piko counts the
// lines in fives ("Five, six, seven. Seven lines."), and the rest go in. "Seven lines, seven sheep. All are in."
const fivesSay = (n) => `${Word(Math.min(5, n))}${[...Array(Math.max(0, n - 5)).keys()].map((i) => `, ${Word(i + 6).toLowerCase()}`).join('')}.`;
async function countLines(ctx, n) {
  ctx.stage.point?.('tally');
  await ctx.say(piko(ctx), fivesSay(n), { keep: true, at: 'tally' });
  await pikoSays(ctx, L().linesSay(n));
}
events['meadow.tally'] = {
  async show(ctx) {
    const v = ctx.v, n = v.on.length;
    await farmerComes(ctx);
    // The lines on the wall are one for each animal out.
    if (v.tally !== n) { if (!ctx.stage.where?.('tally')) await ctx.stage.add('tally', P.tally(0), TALLY, { size: SIZE.tally, layer: 'things' }); v.tally = n; ctx.stage.change('tally', P.tally(n)); }
    const right = ctx.roles.includes(PARTNER) && ctx.guestRight();
    // The guest's mistake: the lines across are not counted.
    const claim = !ctx.roles.includes(PARTNER) ? null : right ? n : n - Math.max(1, Math.floor(n / 5));
    await ctx.say('visitor', lineOf(ctx, 'evening'));
    ctx.stage.point?.('tally');
    await ctx.say('visitor', lineOf(ctx, 'myLines'));
    return { n, claim, right, shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx), n } };
  },
  questions: {
    'G12:recognize': (ctx, f = ctx.facts) => ({
      askAt: 'tally', answer: { kind: 'number', options: numberCards(f.n, f.shift ?? 0, { min: 3, max: 12 }) }, correct: f.n, say: (k) => L().linesSay(k),
    }),
    'G12:check': (ctx, f = ctx.facts) => (f.claim == null ? null : {
      who: guest(ctx), claim: lineOf(ctx, 'claimLines', { k: Word(f.claim) }), claimAt: 'tally',
      answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (yes) => L().rightLines(yes),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, v = ctx.v, val = result && !result.none ? result.value : null;
    const check = result?.type === 'G12:check';
    // A doubt: Piko counts the lines first, and the farmer closes the door after that many.
    let k = check ? (val === false ? null : f.claim) : typeof val === 'number' ? val : f.n;
    if (k == null) { await countLines(ctx, f.n); k = f.n; f.counted = true; }
    await ctx.say('visitor', lineOf(ctx, 'closeAfter', { k: Word(k).toLowerCase() }));
    const ids = row(ctx);
    for (const id of ids.slice(0, k)) await goAway(ctx, [id]);
    if (k !== f.n) {
      if (k < f.n) { for (const id of v.on) ctx.stage.point?.(id); await guestSays(ctx, L().stillOutside(f.n - k)); }
      else await guestSays(ctx, L().nobodyElse);
      if (check) await guestSays(ctx, L().oopsAcross);
      await ctx.lookTogether();
    }
    if (!f.counted) await countLines(ctx, f.n);
    if (v.on.length) { await ctx.say('visitor', lineOf(ctx, 'openAgain')); await goAway(ctx, [...v.on]); }
    await pikoSays(ctx, L().tallyResult(f.n, v.kind));
    await ctx.say('visitor', lineOf(ctx, 'wipeAll'));
    v.tally = 0;
    ctx.stage.change('tally', P.tally(0));
  },
};

// The step of one or several going: they get ready (turn to the shed, flap their wings), and go before the
// question, or after it when the question asks how many will be left (predict).
function going(step) {
  const types = step === 'one'
    ? { recognize: 'N9-fewer:recognize', predict: 'N9-fewer:predict', check: 'N9-fewer:check' }
    : { recognize: 'N17:apply', predict: 'N17:predict', check: 'N17:check' };
  const sayIt = (ctx) => (step === 'one' ? say.now(ctx) : say.left(ctx));
  return {
    async show(ctx) {
      const n = ctx.v.on.length, k = n - (ctx.next?.animals ?? n - 1);
      ctx.v.later = false;
      readyToGo(ctx, k);
      await tell(ctx, step === 'one' ? 'oneGoing' : 'severalGoing');
      // The farmer's lines on the wall must change too.
      await farmerComes(ctx);
      await ctx.say('visitor', ctx.pick(L().changeLines));
      return { n, k, claim: claimFor(ctx, n - k), shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx) } };
    },
    async prepare(ctx, type) {
      if (type === types.predict) return;
      if (type === null && ctx.random() < 0.4) { ctx.v.later = true; return; }
      await tell(ctx, 'bye');
      await goAway(ctx, ctx.v.going);
    },
    questions: {
      [types.recognize]: (ctx) => (ctx.v.later ? null : {
        vars: step === 'one' ? { n: ctx.facts.n, k: 1 } : { n: ctx.facts.n, k: ctx.facts.k },
        answer: { kind: 'number', options: cards(ctx, ctx.facts.n - ctx.facts.k) }, correct: ctx.facts.n - ctx.facts.k, say: sayIt(ctx),
      }),
      [types.predict]: (ctx) => (ctx.v.going.length ? {
        vars: { n: ctx.facts.n, k: ctx.facts.k },
        answer: { kind: 'number', options: cards(ctx, ctx.facts.n - ctx.facts.k) }, correct: ctx.facts.n - ctx.facts.k, say: step === 'one' ? say.then(ctx) : say.thenLeft(ctx),
      } : null),
      [types.check]: (ctx) => (ctx.v.later ? null : checkSpec(ctx,
        step === 'one' ? { n: ctx.facts.n, k: 1, m: ctx.facts.claim } : { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim },
        step === 'one' ? L().claimNow(ctx.facts.claim, ctx.v.kind) : L().claimLeft(ctx.facts.claim, ctx.v.kind), ctx.facts.claim === ctx.facts.n - ctx.facts.k)),
    },
    async reveal(ctx, result) {
      const left = ctx.facts.n - ctx.facts.k, v = answered(result);
      if (ctx.v.going.length) {
        await tell(ctx, 'bye');
        await goAway(ctx, ctx.v.going);
      }
      // The farmer writes what was said; lines and animals side by side show whether it fits.
      const f = ctx.facts, doubted = result?.type === types.check && v === false;
      if (!doubted) {
        if (ctx.v.tally) await wipe(ctx);
        await chalk(ctx, result?.type === types.check ? f.claim : typeof v === 'number' ? v : left);
      }
      if (doubted || !(await matches(ctx))) {
        if (result?.type === types.check && !doubted) await guestSays(ctx, L().mistake.miscounted);
        await ctx.lookTogether();
        await countTogether(ctx, row(ctx));
        await pikoSays(ctx, L().are(left, ctx.v.kind));
        if (ctx.v.tally) await wipe(ctx);
        await chalk(ctx, left);
      }
      await pikoSays(ctx, L().leftResult(f.n, f.k, ctx.v.kind));
    },
  };
}

events['meadow.several-go'] = going('several');

// Are all there (5b)? Some animals walk round behind the shed; then the farmer comes by and says how many he
// has. How many are behind the shed (N15 predict)? They get their pieces too (B5): the guest lays the child's
// number by the shed, the hidden ones come out to eat, and the child counts them with Piko. Then Piko says that
// all are there, and the farmer goes on.
const hidden = {};
hidden['all-there.hide'] = {
  async show(ctx) {
    const n = ctx.v.on.length, h = 1 + Math.floor(ctx.random() * (n - 1));
    const ids = row(ctx).slice(-h);
    await tell(ctx, h === 1 ? 'oneHides' : 'someHide');
    for (const id of ids) {
      await ctx.stage.move(id, BEHIND.shed, 700);
      ctx.stage.show(id, false);
    }
    // The farmer comes along the path and stops by the friends; he is counted by nobody and counts nothing.
    const taken = ctx.roles.map((r) => ctx.character(r));
    ctx.v.farmer = ctx.pick(PICKABLE.filter((c) => !taken.includes(c)));
    await ctx.stage.addCharacter(ctx.v.farmer, OFF.right, 'visitor', { standing: true });
    await ctx.stage.walk(ctx.v.farmer, FARMER, 1600);
    ctx.join('visitor', ctx.v.farmer, { maths: false });
    await ctx.say('visitor', L().farmerAsks(n, ctx.v.kind));
    await tell(ctx, 'notAllInSight');
    await guestSays(ctx, lineOf(ctx, 'hiddenGet'));
    return { n, h, ids, shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx), hideout: L().hideout[ctx.v.kind] } };
  },
  questions: {
    'N15:predict': (ctx) => ({
      vars: { n: ctx.facts.n, m: ctx.facts.n - ctx.facts.h, hideout: L().hideout[ctx.v.kind] },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.h, 5) }, correct: ctx.facts.h, say: say.hidden(ctx),
    }),
  },
  async reveal(ctx, result) {
    const { n, h, ids } = ctx.facts, v = answered(result), kind = ctx.v.kind;
    const k = typeof v === 'number' ? v : h;
    await guestSays(ctx, L().putThere(k, kind));
    const at = HIDEOUT_PLACES(kind);
    const laid = await layOut(ctx, k, { at });
    await tell(ctx, h === 1 ? 'comesOut' : 'comeOut');
    await feed(ctx, laid.length, { eaters: ids, laid, at, are: L().hidden(h, kind), result: L().hideResult(n - h, h, kind), always: true });
    await pikoSays(ctx, L().allHere);
    await ctx.say('visitor', ctx.pick(L().farmerGlad));
    await ctx.say('visitor', '{bye}');
    ctx.leave('visitor');
    await ctx.stage.walk(ctx.v.farmer, OFF.right, 1800);
  },
};

// ---------- Arriving and setting off

// Arriving at the fence: the animals are on the meadow already, the friends come along the path, and whoever
// brought it lays the apple (or the blueberries) on the fence.
async function arrive(ctx) {
  const { stage } = ctx;
  const kind = ctx.world?.kind ?? ctx.plan.setup?.kind ?? 'sheep';
  ctx.v = { kind, on: [], spot: {}, coming: [], going: [], made: 0, later: false, laid: null, straw: null, ready: [], fed: new Set(), atFence: {}, called: false, tally: 0, farmer: null, letOut: null };
  stage.backdrop();
  for (const [id, m] of Object.entries(MARKS)) await stage.add(id, '', m.at, { size: m.size, layer: 'front' });
  // The animals are on the meadow already, spread out with room between them. When the farmer lets more out
  // (the main task), as many graze already as the planned range needs.
  const planned = ctx.plan.activity === 'meadow' ? plannedTask(ctx.plan, 'meadow') : null;
  if (planned) ctx.v.letOut = letOutNumbers(ctx, planned.range);
  const n = ctx.v.letOut?.m ?? ctx.world?.animals ?? 3;
  const spots = SPOTS.map((_, i) => i).sort(() => ctx.random() - 0.5).slice(0, n);
  for (const s of spots) {
    const id = await newAnimal(ctx, SPOTS[s]);
    ctx.v.spot[id] = s;
    ctx.v.on.push(id);
  }
  // The friends come along the path and stop at the fence.
  for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
  await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
  await talk(ctx, 'arrive');
  // Somebody brought something for the animals: an apple, or blueberries for the blackbirds. Bringing rotates,
  // the player's character too; then it only asks, and a friend says the rest.
  // Whoever brought the apple (or the blueberries) shows it and lays it on the fence, where the animals see it.
  const who = ctx.brings(flies(ctx) ? 'berries' : 'apple');
  const hand = STAND[who] ?? STAND.guest;
  await stage.add('gift', P.gift(kind), { x: hand.x + 34, y: hand.y - 70 }, { size: SIZE.gift(kind), layer: 'front' });
  if (who === 'player') await talk(ctx, 'broughtMine');
  else await tell(ctx, 'brought', who);
  await stage.move('gift', ON_FENCE, 700);
}

export default {
  activity: 'meadow',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  begin: arrive,
  leaveOut,
  // The friends say goodbye and go on (the frame brings them back to the signpost).
  end: leaveFence,
  events,
};

async function leaveFence(ctx) {
  for (const id of ctx.v.coming) ctx.stage.remove(id);
  for (const id of ctx.v.going) ctx.stage.change(id, picture(ctx, {}, id));
  ctx.v.coming = [];
  ctx.v.going = [];
  await farmerGoes(ctx);
  await talk(ctx, 'goodbye');
  await Promise.all(ctx.roles.map((r, i) => ctx.stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2200)));
}

// Are all there (5b): the same fence and arrival, the farmer's sheep or cows.
export const allThere = {
  activity: 'all-there',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  begin: arrive,
  end: leaveFence,
  events: hidden,
};
