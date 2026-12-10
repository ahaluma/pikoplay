// Eating at home (station 13a of the flow of 10 December 2026, plans/hauptaufgabe-stufen-konzept.md): there is
// soup for dinner, and visitors come. The doorbell rings first, and the visitors stand in the room; then we get the
// plates: everybody should sit at the table with a plate, the ladder of "one for each" (src/stations/one-each.js).
// The main task: the child puts plates from the dresser on its top, one for each of us, and then everybody takes
// one to their place (or the guest gets them first and asks whether it is enough). When it does not fit: how many
// are we, then counting us together, then each a plate, one by one. Above it, from 6 once that is secure: chairs
// are short, how many are missing (N19)? The spoon on the right (13b) was struck on 10 December 2026; its
// scene below is no longer played and goes with the rebuild of this station. Then everybody sits down, eats the soup, and the visitors go home.
//
// Nobody judges an answer. Every answer plays out in the room: as many plates as the child puts out lie on the
// dresser until everybody takes one; as many chairs as the child says are fetched from the wall; a spoon laid on
// the left stays there until somebody checks place by place (docs/concept.md, "Every answer counts").
//
// Right and left are the child's: the table is drawn as the child sees it (Eulentour: "Die Szene ist aus Sicht des
// Kindes gezeichnet").
import { PICKABLE } from '../../../content/characters.js';
import { pickSpeaker } from '../../core/cast.js';
import { plannedTask } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { oneEachScene } from '../one-each.js';
import { goOut } from './go-out.js';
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
const spotId = (seat, side) => `spot-${side}-${seat}`;
const spoonless = (ctx) => laidSeats(ctx).filter((s) => !ctx.v.spoon[s]);
const leftSpoons = (ctx) => laidSeats(ctx).filter((s) => ctx.v.spoon[s]?.side === 'l');
// Places for the spoons, as things the child can put a spoon on.
const spoonSpots = (ctx) => spoonSpotsAt(ctx, laidSeats(ctx));
async function spoonSpotsAt(ctx, seats) {
  for (const seat of seats) {
    for (const side of ['r', 'l']) {
      const id = spotId(seat, side);
      if (!ctx.v.spots.includes(id)) { await ctx.stage.add(id, '', SPOON[seat][side], { size: SIZE.spoon, layer: 'front' }); ctx.v.spots.push(id); }
    }
  }
}
const clearSpots = (ctx) => { for (const id of ctx.v.spots) ctx.stage.remove(id); ctx.v.spots = []; };
// Somebody goes round the table: a spoon on the left moves to the right.
async function spoonsRight(ctx, who) {
  const wrong = leftSpoons(ctx);
  for (const seat of wrong) {
    await ctx.say(who, L().thisLeft, { at: ctx.v.spoon[seat].id });
    await laySpoon(ctx, ctx.v.spoon[seat].id, seat, 'r');
  }
  await ctx.say(who, wrong.length ? L().nowRight : L().allRight);
}


// ---------- The visitors

// The doorbell rings first: a host opens, and the visitors come in and wait in the room.
async function letIn(ctx) {
  const v = ctx.v;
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
const roleOf = (ctx, c) => ctx.roles.find((r) => ctx.character(r) === c) ?? null;
const callGuest = (ctx) => { const n = ctx.name('guest'); return n.name ?? String(n).replace(/^the /, '').replace(/^./, (x) => x.toUpperCase()); };
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : hostFriend(ctx));
const pikoRole = (ctx) => (ctx.roles.includes('piko') ? 'piko' : hostFriend(ctx));

// The lines of the ladder, by the names src/stations/one-each.js uses.
function platesLine(ctx, key, ...args) {
  if (key === 'noticeWaiting') {
    const w = withoutPlate(ctx);
    return w.length > 1 ? L().platesLadder.noticeSeveral(w.length) : w[0] === 'guest' ? L().platesLadder.noticeMine : L().platesLadder.noticeOther(ctx.name(w[0]));
  }
  const v = L().platesLadder[key];
  return typeof v === 'function' ? v(...args) : v;
}

const events = {};

events['lay-table.plates'] = oneEachScene({
  async setUp(ctx) {
    ctx.stage.point?.('dishes');
    if (!ctx.stage.where?.('dresser-top')) await ctx.stage.add('dresser-top', '', READY_AT(1), { size: [70, 30], layer: 'front' });
    return ctx.v.total;
  },
  ready: (ctx) => ctx.v.ready.length,
  received: (ctx) => ctx.v.plates,
  waiting: (ctx) => withoutPlate(ctx).map((r) => ctx.character(r)),
  recipients: (ctx) => ctx.roles.map((r) => ctx.character(r)),
  setReady: readyPlates,
  // A plate from the stack onto the top of the dresser, one per tap (or drag).
  putOut: (ctx) => ({ kind: 'putOut', from: 'dishes', to: 'dresser-top', picture: P.dish(), max: PLACES + 1, onPut: () => readyPlates(ctx, ctx.v.ready.length + 1) }),
  // Everybody who has none takes one to their place: the visitors first, the guest last.
  async handOut(ctx) {
    for (const r of withoutPlate(ctx)) if (!(await takePlateFor(ctx, r))) break;
  },
  // Each who has none gets a plate, one by one; the child hands them out, and the friends help.
  async oneEach(ctx, count) {
    const v = ctx.v;
    await readyPlates(ctx, withoutPlate(ctx).length);
    await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...v.ready], targets: () => withoutPlate(ctx).map((r) => ctx.character(r)), onFeed: async (id, c) => { if (await takePlateFor(ctx, roleOf(ctx, c), id)) await count(); }, until: () => !v.ready.length || !withoutPlate(ctx).length });
    for (const r of withoutPlate(ctx)) { if (!v.ready.length) await readyPlates(ctx, 1); if (await takePlateFor(ctx, r)) await count(); }
  },
  piko: pikoRole,
  guest: guestRole,
  say: (ctx, who, v, o = {}) => ctx.say(who, Array.isArray(v) ? ctx.pick(v) : v, { keep: true, ...o }),
  line: platesLine,
  callGuest,
  numberSay: (n) => L().platesLadder.total(n),
  cards: (ctx, f) => numberCards(f.n, f.shift, { min: 1, max: PLACES }),
  vars: () => ({ things: L().things.plates }),
});

// Chairs are short (from 6, a level up of the plates): how many are missing (N19 apply)? As many as the child says
// are fetched from the wall; one still without a chair, or one carried back, shows how it fits. (Eulentour
// t.fehltWas, t.stuehle, t.ohneStuhl, t.wieVieleStuehle, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
events['lay-table.chairs'] = {
  async show(ctx) {
    await tell(ctx, 'lookChairs');
    const n = ctx.v.plates, m = n - withoutChair(ctx).length;
    return { missing: n - m, shift: Math.floor(ctx.random() * 3), vars: { n, m, things: L().things.chairs } };
  },
  questions: {
    'N19:apply': (ctx) => (ctx.facts.missing > 0 ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: PLACES }) },
      correct: ctx.facts.missing, say: (n) => L().chairsMissingSay(n),
    } : null),
  },
  async reveal(ctx, result) {
    // As many as the child said are fetched; otherwise as many as are missing.
    const said = typeof result?.value === 'number' ? result.value : null;
    const who = await whoFetches(ctx, 'chairs', 'getChairs');
    const extra = await fetchChairs(ctx, said ?? withoutChair(ctx).length, who);
    if (extra > 0) await tell(ctx, 'chairLeft');
    if (withoutChair(ctx).length) {
      // Still a plate without a chair: the guest notices, we count the chairs that were missing, and one more comes.
      await tell(ctx, 'stillNoChair', guestRole(ctx), {}, withoutChair(ctx).map(dishId));
      await fetchChairs(ctx, withoutChair(ctx).length, who);
    }
    await ctx.say(pikoRole(ctx), L().chairsResult(ctx.v.plates, ctx.v.plates - ctx.facts.missing, ctx.facts.missing));
  },
};

// The spoon goes to the right of the plate (13b, struck on 10 December 2026, no longer played): put them down
// (S3 do, the main task), or the guest lays them and says all are on the right (S3 check). When a spoon lies on the
// left, the levels down are help within the visit: first the guest asks where the spoon goes and Piko shows which
// side is right, and the child moves its spoons once more; if one is still on the left, Piko moves one as an example
// and the child does the next. At the end everybody goes round the table and every spoon lies on the right.
// (Eulentour t.loeffelRechts, t.legstLoeffel, t.dasRechts, t.fertig, t.alleRechts, t.dieserLinks, t.jetztRechts,
// t.alleRechtsJa)
export const spoonsScene = {
  async show(ctx) {
    const v = ctx.v;
    await ensureLaidPlates(ctx);
    await tell(ctx, 'spoonRight');
    // Spoons already lying (laid quietly) go back into the box, so they can be laid now.
    for (const seat of laidSeats(ctx)) if (v.spoon[seat]) { ctx.stage.remove(v.spoon[seat].id); delete v.spoon[seat]; v.box += 1; }
    ctx.stage.change('spoons', P.spoons(v.box));
    return { vars: { things: L().things.spoons } };
  },
  async prepare(ctx, type) {
    const v = ctx.v;
    if (type === 'S3:check' || !type) {
      // The guest lays the spoons, and maybe one ends up on the left; without a guest a friend lays them right
      // (only the guest makes mistakes).
      const guest = ctx.roles.includes('guest');
      ctx.facts.layer = guest ? 'guest' : hostFriend(ctx);
      await tell(ctx, 'getSpoons', ctx.facts.layer);
      const seats = laidSeats(ctx);
      const wrong = guest && ctx.random() < 0.5 ? seats[Math.floor(ctx.random() * seats.length)] : null;
      await spoonsOut(ctx, seats.length);
      for (const seat of seats) await laySpoon(ctx, v.heap[0], seat, seat === wrong ? 'l' : 'r');
      ctx.facts.wrong = wrong;
      await tell(ctx, 'spoonsOut', ctx.other(ctx.facts.layer));
    } else {
      const who = await whoFetches(ctx, 'spoons', 'getSpoons');
      await walkTo(ctx, who, BY_DRESSER);
      await spoonsOut(ctx, v.plates);
      await walkBack(ctx, who);
      await spoonSpots(ctx);
    }
  },
  questions: {
    'S3:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => [...ctx.v.heap],
        targets: () => spoonless(ctx).flatMap((s) => [spotId(s, 'r'), spotId(s, 'l')]),
        until: () => !spoonless(ctx).length || !ctx.v.heap.length,
        onFeed: async (id, target) => {
          const [, side, seat] = target.split('-');
          await laySpoon(ctx, id, Number(seat), side, 200);
        },
      },
      check: () => !leftSpoons(ctx).length && !spoonless(ctx).length,
    }),
    'S3:check': (ctx) => (ctx.roles.includes('guest') ? {
      who: ctx.facts.layer, claim: L().allRightClaim, answer: { kind: 'yesno' }, correct: ctx.facts.wrong === null, say: (yes) => L().rightSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    clearSpots(ctx);
    // Not asked, or the child did nothing: the spoons lie as they were laid, and the rest are laid on the right.
    for (const seat of spoonless(ctx)) { if (!v.heap.length) await spoonsOut(ctx, 1); await laySpoon(ctx, v.heap[0], seat, 'r'); }
    const byHand = result?.mine && result.type === 'S3:do';
    if (byHand && !leftSpoons(ctx).length) { await tell(ctx, 'thatsRight'); return; }
    if (result && ctx.agreed && !leftSpoons(ctx).length) return;
    const piko = pikoRole(ctx);
    if (byHand) {
      // Level 1: the guest sees a spoon on the left and asks; Piko shows which side is right; the child moves its
      // spoons once more (not scored).
      await spoonSpotsAt(ctx, leftSpoons(ctx));
      await tell(ctx, 'whereSpoon', guestRole(ctx), {}, v.spoon[leftSpoons(ctx)[0]].id);
      await tell(ctx, 'rightIsHere', piko, {}, spotId(leftSpoons(ctx)[0], 'r'));
      await moveAgain(ctx, leftSpoons(ctx));
      // Level 2: still one on the left: Piko moves one as an example, and the child does the next.
      if (leftSpoons(ctx).length) {
        await ctx.lookTogether();
        const [first, next] = leftSpoons(ctx);
        await tell(ctx, 'showOne', piko, {}, v.spoon[first].id);
        await laySpoon(ctx, v.spoon[first].id, first, 'r');
        if (next !== undefined) {
          await tell(ctx, 'andThisOne', piko, {}, v.spoon[next].id);
          await moveAgain(ctx, [next]);
        }
      }
    }
    const wasLeft = leftSpoons(ctx).length > 0, leftOne = wasLeft ? v.spoon[leftSpoons(ctx)[0]].id : null;
    await spoonsRight(ctx, byHand ? piko : ctx.shower(ctx.facts.layer ?? null));
    // The guest laid one on the left and said all were right: once it is seen, the guest names it lightly.
    if (!byHand && wasLeft && ctx.facts.layer === 'guest' && result?.type === 'S3:check') await tell(ctx, 'spoonMistake', 'guest', {}, { it: leftOne });
  },
};
// The child moves the spoons of these places once more, each at most once (onto the right or the left of its plate).
async function moveAgain(ctx, seats) {
  const v = ctx.v, moved = new Set();
  await spoonSpotsAt(ctx, seats);
  const open = () => seats.filter((s) => !moved.has(s) && v.spoon[s]);
  await ctx.stage.answer({
    kind: 'feed', wait: 15000, things: () => open().map((s) => v.spoon[s].id),
    targets: () => open().flatMap((s) => [spotId(s, 'r'), spotId(s, 'l')]),
    until: () => !open().length,
    onFeed: async (id, target) => {
      const [, side, seat] = target.split('-');
      const from = seats.find((s) => v.spoon[s]?.id === id);
      if (from === undefined || Number(seat) !== from) return;
      moved.add(from);
      await laySpoon(ctx, id, from, side, 200);
    },
  });
  clearSpots(ctx);
}
// The spoons need plates to lie beside: those are there before.
async function ensureLaidPlates(ctx) {
  for (const r of withoutPlate(ctx)) { if (!ctx.v.ready.length) await readyPlates(ctx, 1); await takePlateFor(ctx, r); }
  await readyPlates(ctx, 0);
}


// The levels up of the plates (content/model/main-tasks.js, up by event): chairs short only from 6, once a plate
// for everybody is secure. A plan made by hand (tests, a thorough run) gets them whenever it asks.
// The spoon on the right (13b) plays in the same room: there every chair is at the table.
const chairsNow = (ctx) => {
  if (ctx.plan?.activity && ctx.plan.activity !== 'lay-table') return false;
  const t = plannedTask(ctx.plan, 'lay-table');
  return !t || (t.up ?? []).includes('lay-table.chairs');
};

export default {
  activity: 'lay-table',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  leaveOut: (ctx, event) => event === 'lay-table.chairs' && !chairsNow(ctx),
  async begin(ctx) {
    const { stage } = ctx;
    const w = ctx.world;
    const people = ctx.roles.length, total = w.total;
    // Chairs for everybody, unless the chairs may be a question: then one or two short.
    const missing = !chairsNow(ctx) ? 0 : total >= 4 && ctx.random() < 0.5 ? 2 : 1;
    ctx.v = {
      people, total, n: total, plates: 0, stack: 8, box: 7, heap: [], spots: [], ready: [], plateOf: {},
      chair: new Map(), spare: [0, 1, 2], spoon: {}, visitors: [], seated: new Set(),
      seatOf: Object.fromEntries(ctx.roles.map((r, i) => [r, placeAt(i)])),
    };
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
    await talk(ctx, 'arrive');
    await tell(ctx, 'hands');
    await letIn(ctx);
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await eatSoup(ctx);
    // The visitors thank us and go home (Eulentour t.ab.*, z.bisMorgenGast).
    await tell(ctx, 'thanks', v.visitors[0]);
    await tell(ctx, 'goodbye');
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
