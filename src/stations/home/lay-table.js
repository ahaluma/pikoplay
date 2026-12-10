// Eating at home (station 13a of the flow of 10 December 2026): there is soup for dinner, and visitors come. The
// doorbell rings first, and the visitors stand in the room; then everybody takes a plate to their place (no question:
// "one for each" is the pond's main task). But some places have no chair. The main task, agreed 10 December 2026 (each
// main question comes once in the whole game): are there enough chairs, how many are missing (N19, the difference)?
// The ladder is below (events['lay-table.chairs']). Then everybody sits down, eats the soup, and the visitors go home.
//
// Nobody judges an answer. Every answer plays out in the room: as many chairs as the child says are fetched from the
// wall; a place still without a chair, or a chair carried back, shows how it fits (docs/concept.md, "Every answer
// counts").
//
// Right and left are the child's: the table is drawn as the child sees it (Eulentour: "Die Szene ist aus Sicht des
// Kindes gezeichnet").
import { PICKABLE } from '../../../content/characters.js';
import { pickSpeaker } from '../../core/cast.js';
import { Word } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { goOut } from './go-out.js';
import { arriveHome } from './rooms.js';
import { LINES } from './table-lines.js';
import PHRASINGS from './table-phrasings.js';
import {
  OFF, ORDER, PLACES, SEAT, DISH, SPOON, CHAIR, SPARE, WAIT, DRESSER, TABLE, DOOR, BY_DRESSER, BY_WALL,
  TABLE_PICTURES as P, TABLE_SIZE as SIZE,
} from './scene.js';

const L = () => linesFor(LINES);

// The hosts are the friends who were here from the start; visitors are guests in the house and do not fetch
// things or say what happens in it.
const hosts = (ctx) => ctx.roles.filter((r) => !r.startsWith('visitor'));
const hostFriend = (ctx, except = null) => pickSpeaker(ctx.rested(hosts(ctx).filter((r) => r !== 'player' && r !== except), 1), ctx.talk, ctx.random) ?? 'piko';
// at: what the speaker points at (src/play/visit.js, ctx.say).
const tell = (ctx, key, who = null, vars = {}, at = null) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t, { at }) : ctx.anyone(t, hosts(ctx), { at });
};
const talk = (ctx, key, a = hostFriend(ctx), vars = {}) => storyTalk(ctx, LINES, key, { a, vars, except: ctx.roles.filter((r) => r.startsWith('visitor')) });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
// Where somebody stands now: at their place at the table once they sit or took their plate, otherwise by the door.
const spotOf = (ctx, role) => (ctx.v.seatOf[role] !== undefined && (ctx.v.seated.has(role) || ctx.v.plateOf[role]) ? SEAT[ctx.v.seatOf[role]] : WAIT[role] ?? SEAT[ctx.v.seatOf[role] ?? 0]);

// Whoever's turn it is fetches (it rotates, the player's character too: then it asks, and a friend answers).
// Visitors are guests: a host fetches instead.
async function whoFetches(ctx, item, key) {
  let who = ctx.brings(item);
  if (who.startsWith('visitor')) who = hostFriend(ctx);
  if (who === 'player') await talk(ctx, `${key}Mine`);
  else await tell(ctx, key, who);
  return who;
}
const walkTo = (ctx, who, at, ms = 900) => ctx.stage.walk(ctx.character(who), at, ms);
const walkBack = (ctx, who, ms = 900) => walkTo(ctx, who, spotOf(ctx, who), ms);

// ---------- Plates, chairs and spoons

// The places in use, in the order they are laid: the middle first.
const placeAt = (j) => ORDER[j];
const dishId = (seat) => `dish-${seat}`;
const chairId = (seat) => `chair-${seat}`;
const laidSeats = (ctx) => ORDER.slice(0, ctx.v.plates);

// The places at the table that have a plate and no chair.
const withoutChair = (ctx) => laidSeats(ctx).filter((s) => !ctx.v.chair.has(s));
// A spare chair from the wall to place `seat`.
async function bringChair(ctx, seat) {
  const v = ctx.v;
  const k = v.spare.pop();
  if (k === undefined) return false;
  await ctx.stage.move(`spare-${k}`, CHAIR[seat], 600);
  v.chair.set(seat, `spare-${k}`);
  return true;
}
// The chairs at these places go back to the wall.
async function takeBack(ctx, seats) {
  const v = ctx.v;
  if (!seats.length) return;
  await tell(ctx, 'takeBack', pikoRole(ctx));
  for (const seat of seats) {
    const id = v.chair.get(seat), k = Number(id.split('-')[1]);
    await ctx.stage.move(id, SPARE[k], 500);
    v.chair.delete(seat);
    v.spare.push(k);
  }
}
// k chairs from the wall, onto the places without one; any more go back to the wall.
async function fetchChairs(ctx, k, who) {
  const v = ctx.v;
  await walkTo(ctx, who, BY_WALL);
  let left = 0;
  for (let i = 0; i < k && v.spare.length; i++) {
    const seat = withoutChair(ctx)[0];
    if (seat !== undefined) { await bringChair(ctx, seat); continue; }
    // One more than places without a chair: it is carried to the table and back to the wall.
    const spare = v.spare.at(-1);
    await ctx.stage.move(`spare-${spare}`, { x: TABLE.x + 300, y: CHAIR[0].y }, 500);
    await ctx.stage.move(`spare-${spare}`, SPARE[spare], 500);
    left += 1;
  }
  await walkBack(ctx, who);
  return left;
}

// The spoons: taken out of the box they lie in a heap at the front of the table, then one beside each plate.
let spoonCount = 0;
const HEAP = (k) => ({ x: TABLE.x - 270 + k * 9, y: TABLE.y + 26 });
async function spoonsOut(ctx, n) {
  const v = ctx.v;
  const ids = [];
  for (let k = 0; k < n && v.box > 0; k++) {
    v.box -= 1;
    ctx.stage.change('spoons', P.spoons(v.box));
    const id = `spoon-${(spoonCount += 1)}`;
    await ctx.stage.add(id, P.spoon(), DRESSER.spoons, { size: SIZE.spoon, layer: 'front' });
    await ctx.stage.move(id, HEAP(v.heap.length), 350);
    v.heap.push(id);
    ids.push(id);
  }
  return ids;
}
async function laySpoon(ctx, id, seat, side, ms = 350) {
  const v = ctx.v;
  v.heap = v.heap.filter((x) => x !== id);
  v.spoon[seat] = { id, side };
  await ctx.stage.move(id, SPOON[seat][side], ms);
}
const spoonless = (ctx) => laidSeats(ctx).filter((s) => !ctx.v.spoon[s]);

// ---------- The visitors

// The doorbell rings first: a host opens, and the visitors come in and wait in the room.
async function letIn(ctx) {
  const v = ctx.v;
  // Just the three of us (up to 3): nobody rings.
  if (v.total <= v.people) return;
  const opener = hostFriend(ctx);
  await tell(ctx, 'ring', opener);
  await walkTo(ctx, opener, DOOR.by);
  const taken = ctx.roles.map((r) => ctx.character(r));
  const free = PICKABLE.filter((c) => !taken.includes(c));
  for (let i = 0; i < v.total - v.people; i++) {
    const c = free.splice(Math.floor(ctx.random() * free.length), 1)[0];
    const role = `visitor${i}`;
    await ctx.stage.addCharacter(c, OFF.left, role, { standing: true });
    ctx.join(role, c);
    v.visitors.push(role);
    v.seatOf[role] = placeAt(v.people + i);
    await ctx.stage.walk(c, { x: DOOR.by.x + 40 + i * 50, y: DOOR.by.y }, 900);
  }
  await walkBack(ctx, opener);
  await tell(ctx, 'hello', v.visitors[0]);
  await tell(ctx, v.visitors.length > 1 ? 'welcomeAll' : 'welcome', opener);
}
// Everybody sits down at their place.
async function allSit(ctx) {
  const v = ctx.v;
  const standing = ctx.roles.filter((r) => !v.seated.has(r));
  for (const r of standing) v.seated.add(r);
  await Promise.all(standing.map((r, i) => walkTo(ctx, r, SEAT[v.seatOf[r]], 1100 + i * 200)));
}
// Everybody at the table has a plate, a chair and a spoon, quietly.
async function readyForAll(ctx) {
  const v = ctx.v;
  for (const r of withoutPlate(ctx)) { if (!v.ready.length) await readyPlates(ctx, 1); await takePlateFor(ctx, r); }
  await readyPlates(ctx, 0);
  if (withoutChair(ctx).length) {
    const who = hostFriend(ctx);
    await tell(ctx, 'anotherChair', who);
    await fetchChairs(ctx, withoutChair(ctx).length, who);
  }
  const need = spoonless(ctx);
  await spoonsOut(ctx, need.length);
  for (const seat of need) await laySpoon(ctx, v.heap[0], seat, 'r');
}
async function eatSoup(ctx) {
  await readyForAll(ctx);
  await allSit(ctx);
  for (const seat of laidSeats(ctx)) ctx.stage.change(dishId(seat), P.dish(true));
  await tell(ctx, 'appetite');
  await tell(ctx, 'warm');
  await tell(ctx, 'tastes', ctx.v.visitors[0] ?? null);
  for (const seat of laidSeats(ctx)) ctx.stage.change(dishId(seat), P.dish(false));
  ctx.v.ate = true;
}

// ---------- A plate for everybody (the ladder)

// Plates put ready lie on top of the dresser, beside the stack, apart from the table.
//   ctx.v.ready   the plates lying ready; ctx.v.plateOf: who has taken a plate to their place
const READY_AT = (k) => ({ x: DRESSER.dishes.x - 52 - (k % 3) * 30, y: DRESSER.dishes.y + 6 - Math.floor(k / 3) * 5 });
const withoutPlate = (ctx) => {
  // The visitors first, then us, the guest last.
  const order = [...ctx.v.visitors, ...hosts(ctx).filter((r) => r !== 'guest'), ...hosts(ctx).filter((r) => r === 'guest')];
  return order.filter((r) => !ctx.v.plateOf[r]);
};
let readyCount = 0;
async function readyPlates(ctx, k) {
  const v = ctx.v;
  while (v.ready.length > k) {
    const id = v.ready.pop();
    await ctx.stage.move(id, DRESSER.dishes, 350);
    ctx.stage.remove(id);
    v.stack += 1;
    ctx.stage.change('dishes', P.dishes(v.stack));
  }
  while (v.ready.length < k && v.stack > 0) {
    const id = `ready-${(readyCount += 1)}`;
    v.stack -= 1;
    ctx.stage.change('dishes', P.dishes(v.stack));
    await ctx.stage.add(id, P.dish(), DRESSER.dishes, { size: SIZE.dish, layer: 'front' });
    await ctx.stage.move(id, READY_AT(v.ready.length), 350);
    v.ready.push(id);
  }
}
// Somebody takes a plate from the dresser (the given one, else the last) to their place, and stands there.
async function takePlateFor(ctx, role, id = null) {
  const v = ctx.v;
  if (!role || v.plateOf[role] || !v.ready.length) return false;
  const take = v.ready.includes(id) ? id : v.ready.at(-1);
  v.ready.splice(v.ready.indexOf(take), 1);
  const seat = v.seatOf[role];
  ctx.stage.remove(take);
  await ctx.stage.add(dishId(seat), P.dish(), READY_AT(0), { size: SIZE.dish, layer: 'front' });
  v.plateOf[role] = dishId(seat);
  v.plates += 1;
  await Promise.all([ctx.stage.move(dishId(seat), DISH[seat], 450), walkTo(ctx, role, SEAT[seat], 900)]);
  return true;
}
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : hostFriend(ctx));
const pikoRole = (ctx) => (ctx.roles.includes('piko') ? 'piko' : hostFriend(ctx));

const events = {};

// ---------- Are there enough chairs? (the ladder, type 'difference')
//
// Everybody has taken a plate to their place, but some places have no chair. How many chairs are missing
// (N19:apply), or the guest says how many and asks (N19:check)? As many as said are fetched from the wall: a
// place still without a chair, or a chair carried back, shows how it fits; then we count the places that had no
// chair. Levels down: the places with a chair and those without are seen, how many have none (N15:recognize);
// counting the places without a chair (N4:do); a chair for each place without one, one by one (not scored).
const say = (ctx, who, v, o = {}) => ctx.say(who, Array.isArray(v) ? ctx.pick(v) : v, { keep: true, ...o });
const pikoSays = (ctx, v, o) => say(ctx, pikoRole(ctx), v, o);
const guestSays = (ctx, v, o) => say(ctx, guestRole(ctx), v, o);
const chairCards = (ctx) => numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: SPARE.length });

// Plates for everybody, without a question: whoever's turn it is gets them, and everybody takes one to their place.
async function platesForAll(ctx) {
  await whoFetches(ctx, 'plates', 'getPlates');
  for (const r of withoutPlate(ctx)) { if (!ctx.v.ready.length) await readyPlates(ctx, 1); await takePlateFor(ctx, r); }
  await readyPlates(ctx, 0);
}

// The chairs fetched for the child's number (or the guest's): onto the places without one; one more goes back.
// true when it fits: every place has a chair and nothing went back.
async function tryChairs(ctx, k) {
  const who = ctx.facts.fetcher ?? (ctx.facts.fetcher = await whoFetches(ctx, 'chairs', 'getChairs'));
  const before = new Set(ctx.v.chair.keys());
  const extra = await fetchChairs(ctx, k, who);
  if (extra > 0) {
    // Too many: the spare ones went back, and so do the ones just put at the table, so the empty places can be counted.
    await guestSays(ctx, L().chairLeft(extra));
    await takeBack(ctx, [...ctx.v.chair.keys()].filter((s) => !before.has(s)));
    return false;
  }
  if (withoutChair(ctx).length) { await guestSays(ctx, L().stillNoChair(withoutChair(ctx).length), { at: withoutChair(ctx).map(dishId) }); return false; }
  return true;
}

events['lay-table.chairs'] = {
  ladder: true,
  async show(ctx) {
    await platesForAll(ctx);
    await tell(ctx, 'sitDown', pikoRole(ctx));
    // Those with a chair sit down; the others stand at their place.
    for (const r of ctx.roles) if (ctx.v.chair.has(ctx.v.seatOf[r])) { ctx.v.seated.add(r); await walkTo(ctx, r, SEAT[ctx.v.seatOf[r]], 700); }
    await tell(ctx, 'lookChairs');
    const empty = withoutChair(ctx), n = ctx.v.plates, missing = empty.length;
    const right = ctx.guestRight();
    // A wrong claim is one off; never more than the spare chairs by the wall, so that trying it out shows it.
    const claim = right ? missing : missing === 1 || (missing < SPARE.length && ctx.random() < 0.5) ? missing + 1 : missing - 1;
    return { n, m: n - missing, missing, empty, right, claim, doubted: false, shown: false, shift: Math.floor(ctx.random() * 3), vars: { n, m: n - missing, things: L().things.chairs } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (level === 0 && ctx.task.view === 'check') await guestSays(ctx, L().guessChairs);
    if (first || f.shown || f.doubted) return;
    if (level === 2) await guestSays(ctx, L().hintCountChairs);
  },

  questions: {
    'N19:apply': (ctx, f = ctx.facts) => ({ vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: chairCards(ctx) }, correct: f.missing, say: (n) => L().chairsMissingSay(n) }),
    'N19:check': (ctx, f = ctx.facts) => ({ vars: { n: f.n, m: f.m, k: f.claim }, claim: L().chairsMissingSay(f.claim), answer: { kind: 'yesno' }, correct: f.claim === f.missing, say: (v) => L().rightOrNot(v) }),
    'N15:recognize': (ctx, f = ctx.facts) => ({ vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: chairCards(ctx) }, correct: f.missing, say: (n) => L().placesWithout(n), pointAt: () => f.empty.map(dishId) }),
    // Counting together: every tap anywhere is the next place, Piko counts along.
    'N4:do': (ctx, f = ctx.facts) => ({ answer: { kind: 'countAlong', ids: f.empty.map(dishId), countAloud: true }, check: (v) => v?.counted === f.missing }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N19:check') {
      if (v === false) { f.doubted = true; return 2; }
      if (await tryChairs(ctx, f.claim)) return true;
      await guestSays(ctx, L().guessedChairs);
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level <= 1) {
      if (await tryChairs(ctx, typeof v === 'number' ? v : f.missing)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 2) {
      const counted = result?.value?.counted === f.missing;
      if (!counted) return false;
      await pikoSays(ctx, L().hadNoChair(f.missing), { at: f.empty.map(dishId) });
      if (withoutChair(ctx).length) {
        // Not the player's character: it only asks, or says the child's answer.
        const who = f.fetcher && f.fetcher !== 'player' ? f.fetcher : hostFriend(ctx);
        await say(ctx, who, L().moreChairs(withoutChair(ctx).length));
        await fetchChairs(ctx, withoutChair(ctx).length, who);
      }
      return true;
    }
    // The lowest level: a chair for each place without one, one by one, while Piko counts along.
    const who = f.fetcher ?? hostFriend(ctx);
    let k = 0;
    for (const seat of [...withoutChair(ctx)]) {
      await fetchChairs(ctx, 1, who);
      k += 1;
      await ctx.say(pikoRole(ctx), `${Word(k)}.`, { keep: true, at: dishId(seat) });
    }
    return true;
  },

  // A doubt about the guest's wrong claim is the main task solved; the count afterwards only shows it.
  solvedOn: (ctx, level) => (ctx.facts.doubted && !ctx.facts.right ? 0 : level),

  // Piko brings it together, the same sentence whatever happened; then everybody sits.
  async solved(ctx) {
    const f = ctx.facts;
    if (withoutChair(ctx).length) await fetchChairs(ctx, withoutChair(ctx).length, f.fetcher ?? hostFriend(ctx));
    await pikoSays(ctx, L().chairsResult(f.n, f.m, f.missing));
  },
};

export default {
  activity: 'lay-table',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const w = ctx.world;
    const people = ctx.roles.length, total = w.total;
    // Some places have no chair: one or two (at a table for three, just us, one or two), at a table for five up to three (never more than the chairs by the wall).
    const missing = 1 + Math.floor(ctx.random() * (total >= 5 ? 3 : 2));
    ctx.v = {
      people, total, n: total, plates: 0, stack: 8, box: 7, heap: [], spots: [], ready: [], plateOf: {},
      chair: new Map(), spare: [0, 1, 2], spoon: {}, visitors: [], seated: new Set(),
      seatOf: Object.fromEntries(ctx.roles.map((r, i) => [r, placeAt(i)])),
    };
    await arriveHome(ctx);
    stage.backdrop();
    await stage.add('dishes', P.dishes(8), DRESSER.dishes, { size: SIZE.dishes, layer: 'front' });
    await stage.add('spoons', P.spoons(7), DRESSER.spoons, { size: SIZE.spoons, layer: 'front' });
    await stage.add('table', '', TABLE, { size: SIZE.table, layer: 'front' });
    for (const seat of ORDER.slice(0, total - missing)) {
      await stage.add(chairId(seat), P.chair(), CHAIR[seat], { size: SIZE.chair, layer: 'back' });
      ctx.v.chair.set(seat, chairId(seat));
    }
    for (const [k, at] of SPARE.entries()) await stage.add(`spare-${k}`, P.chair(), at, { size: SIZE.chair, layer: 'back' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), WAIT[r], 1400 + i * 250)));
    // Home, in the dining room: dinner, and the visitors ring first (Eulentour t.an.*, z.haende).
    await talk(ctx, total > people ? 'arrive' : 'arriveAlone');
    await tell(ctx, 'hands');
    await letIn(ctx);
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await eatSoup(ctx);
    // The visitors thank us and go home (Eulentour t.ab.*, z.bisMorgenGast).
    if (v.visitors.length) {
      await tell(ctx, 'thanks', v.visitors[0]);
      await tell(ctx, 'goodbye');
    }
    for (const [i, role] of [...v.visitors].entries()) {
      const c = ctx.character(role);
      await ctx.say(role, '{bye}');
      ctx.leave(role);
      v.seated.delete(role);
      await stage.walk(c, { x: OFF.left.x - i * 120, y: OFF.left.y }, 1600);
    }
    await goOut(ctx, () => talk(ctx, 'moveOn'));
  },
  events,
};
