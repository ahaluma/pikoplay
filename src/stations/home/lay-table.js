// Eating at home (content/model/activities.js): home, from Eulentour H1 (docs/station-plans.md, home). There is
// soup for dinner, and visitors are coming. The table is laid in the dining room: plates from the dresser, a
// chair for every plate, the spoons on the right, the napkins. The doorbell rings: the visitors, and somebody
// else came along. Everybody sits down and eats, and after the soup the cake is shared fairly. In the end the
// visitors go home.
//
// Nobody judges an answer. Every answer plays out: as many plates as the child brings or says stand on the table
// until somebody goes round the table and fetches the missing ones or takes some back; as many chairs as the child
// says are fetched from the wall; a spoon laid on the left stays there until somebody checks place by place; the
// pieces of cake lie where the child put them until somebody evens them out (docs/concept.md, "Every answer
// counts").
//
// Right and left are the child's: the table is drawn as the child sees it (Eulentour: "Die Szene ist aus Sicht des
// Kindes gezeichnet").
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { PICKABLE } from '../../../content/characters.js';
import { pickSpeaker } from '../../core/cast.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { goOut } from './go-out.js';
import { LINES } from './table-lines.js';
import PHRASINGS from './table-phrasings.js';
import {
  OFF, ORDER, PLACES, SEAT, DISH, NAPKIN, SPOON, CHAIR, SPARE, WAIT, DRESSER, SANDWICHES, TABLE, DOOR, BY_DRESSER, BY_WALL,
  TABLE_PICTURES as P, TABLE_SIZE as SIZE,
} from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];

// The hosts are the friends who were here from the start; visitors are guests in the house and do not fetch
// things or say what happens in it.
const hosts = (ctx) => ctx.roles.filter((r) => !r.startsWith('visitor'));
const hostFriend = (ctx, except = null) => pickSpeaker(ctx.rested(hosts(ctx).filter((r) => r !== 'player' && r !== except), 1), ctx.talk, ctx.random) ?? 'piko';
const tell = (ctx, key, who = null, vars = {}) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t, hosts(ctx));
};
// A line made by a function of the lines (numbers in words): said by `who`, or by a host.
const sayLine = (ctx, line, who = null) => (who ? ctx.say(who, line) : ctx.anyone(line, hosts(ctx)));
const talk = (ctx, key, a = hostFriend(ctx), vars = {}) => storyTalk(ctx, LINES, key, { a, vars, except: ctx.roles.filter((r) => r.startsWith('visitor')) });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
// Whoever shows how it is at the table is one of the hosts where possible: it is their house.
// If the only host said "Let's check.", the visitor checks after all.
const hostShower = (ctx, except) => {
  const who = ctx.shower(except);
  if (!who.startsWith('visitor')) return who;
  const host = hostFriend(ctx, ctx.checkSaidBy);
  return host === ctx.checkSaidBy ? who : host;
};

// After an answer by doing (plates, spoons, pieces of cake) nobody says the answer aloud, so the script says
// "Let's check." itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  if (ctx.checking) return;
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
  ctx.byHand = true;
}

// Where somebody stands now: at their place at the table once they sit, otherwise by the door.
const spotOf = (ctx, role) => (ctx.v.seatOf[role] !== undefined && ctx.v.seated.has(role) ? SEAT[ctx.v.seatOf[role]] : WAIT[role] ?? SEAT[ctx.v.seatOf[role] ?? 0]);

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

// ---------- Plates, chairs, napkins and spoons

// The places in use, in the order they are laid: the middle first.
const placeAt = (j) => ORDER[j];
const dishId = (seat) => `dish-${seat}`;
const chairId = (seat) => `chair-${seat}`;
const napkinId = (seat) => `napkin-${seat}`;
const laidSeats = (ctx) => ORDER.slice(0, ctx.v.plates);

// One more plate from the dresser onto the next place.
async function addPlate(ctx, ms = 450) {
  const v = ctx.v;
  if (v.plates >= PLACES || v.stack <= 0) return false;
  const seat = placeAt(v.plates);
  v.stack -= 1;
  ctx.stage.change('dishes', P.dishes(v.stack));
  await ctx.stage.add(dishId(seat), P.dish(), DRESSER.dishes, { size: SIZE.dish, layer: 'front' });
  v.plates += 1;
  await ctx.stage.move(dishId(seat), DISH[seat], ms);
  return true;
}
// The last plate goes back onto the dresser, with its napkin and spoon.
async function takePlate(ctx) {
  const v = ctx.v;
  if (!v.plates) return;
  const seat = placeAt(v.plates - 1);
  v.plates -= 1;
  if (v.napkin[seat]) { ctx.stage.remove(napkinId(seat)); delete v.napkin[seat]; }
  if (v.spoon[seat]) { ctx.stage.remove(v.spoon[seat].id); delete v.spoon[seat]; v.box += 1; ctx.stage.change('spoons', P.spoons(v.box)); }
  await ctx.stage.move(dishId(seat), DRESSER.dishes, 450);
  ctx.stage.remove(dishId(seat));
  v.stack += 1;
  ctx.stage.change('dishes', P.dishes(v.stack));
}
// Plates until there are n on the table, fetched by `who`.
async function platesTo(ctx, n, who = null) {
  const v = ctx.v;
  n = Math.max(0, Math.min(PLACES, n));
  if (v.plates === n) return;
  if (who) await walkTo(ctx, who, BY_DRESSER);
  while (v.plates < n) await addPlate(ctx);
  while (v.plates > n) await takePlate(ctx);
  if (who) await walkBack(ctx, who);
}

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

// The napkins: one left of each plate.
async function layNapkins(ctx) {
  const v = ctx.v;
  for (const seat of laidSeats(ctx)) {
    if (v.napkin[seat]) continue;
    await ctx.stage.add(napkinId(seat), P.napkin(), DRESSER.spoons, { size: SIZE.napkin, layer: 'front', scale: 0.6 });
    v.napkin[seat] = true;
    await ctx.stage.move(napkinId(seat), NAPKIN[seat], 350);
  }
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
async function spoonSpots(ctx) {
  for (const seat of laidSeats(ctx)) {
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
    ctx.stage.point?.(ctx.v.spoon[seat].id);
    await ctx.say(who, L().thisLeft);
    await laySpoon(ctx, ctx.v.spoon[seat].id, seat, 'r');
  }
  await ctx.say(who, wrong.length ? L().nowRight : L().allRight);
}

// Before the visitors come, the table is laid for everybody expected: quietly, with one line if anything was missing.
async function ensureLaid(ctx) {
  const v = ctx.v;
  if (v.arrived) return;
  let did = false;
  if (v.plates !== v.n) { did = true; await platesTo(ctx, v.n, hostFriend(ctx)); }
  if (withoutChair(ctx).length) { did = true; await fetchChairs(ctx, withoutChair(ctx).length, hostFriend(ctx)); }
  if (laidSeats(ctx).some((s) => !v.napkin[s])) { did = true; await layNapkins(ctx); }
  if (spoonless(ctx).length || leftSpoons(ctx).length) {
    did = true;
    const need = spoonless(ctx);
    await spoonsOut(ctx, need.length);
    for (const seat of need) await laySpoon(ctx, v.heap[0], seat, 'r');
    for (const seat of leftSpoons(ctx)) await laySpoon(ctx, v.spoon[seat].id, seat, 'r');
  }
  if (did && !v.saidLaid) { v.saidLaid = true; await tell(ctx, 'laidQuietly'); }
}

// ---------- The visitors

// The visitors expected and the one who came along ring at the door: a host opens, they come in and sit down.
async function letIn(ctx) {
  const v = ctx.v;
  if (v.arrived) return;
  v.arrived = true;
  const opener = hostFriend(ctx);
  await tell(ctx, 'ring', opener);
  await walkTo(ctx, opener, DOOR.by);
  const taken = ctx.roles.map((r) => ctx.character(r));
  const free = PICKABLE.filter((c) => !taken.includes(c));
  const come = v.total - v.people;
  for (let i = 0; i < come; i++) {
    const c = free.splice(Math.floor(ctx.random() * free.length), 1)[0];
    const role = `visitor${i}`;
    await ctx.stage.addCharacter(c, OFF.left, role, { standing: true });
    ctx.join(role, c);
    v.visitors.push(role);
    v.seatOf[role] = placeAt(v.people + i);
    await ctx.stage.walk(c, { x: DOOR.by.x + 40 + i * 50, y: DOOR.by.y }, 900);
  }
  await walkBack(ctx, opener);
  const [first] = v.visitors;
  if (v.expected === 0) {
    // Nobody was expected: somebody just came by.
    await tell(ctx, 'surprise', first);
    await tell(ctx, 'ofCourse', opener);
  } else {
    await tell(ctx, 'hello', first);
    await tell(ctx, v.visitors.length > 1 ? 'welcomeAll' : 'welcome', opener);
    await tell(ctx, 'cameAlong', first);
  }
}
// The visitors sit down at their places.
async function visitorsSit(ctx) {
  const v = ctx.v;
  for (const role of v.visitors) {
    if (v.seated.has(role)) continue;
    v.seated.add(role);
    await walkTo(ctx, role, SEAT[v.seatOf[role]], 1100);
  }
}
// Everybody sits down.
async function allSit(ctx) {
  const v = ctx.v;
  await visitorsSit(ctx);
  const standing = hosts(ctx).filter((r) => !v.seated.has(r));
  for (const r of standing) v.seated.add(r);
  await Promise.all(standing.map((r, i) => walkTo(ctx, r, SEAT[v.seatOf[r]], 1100 + i * 200)));
}
// Everybody at the table has a plate, a chair, a napkin and a spoon (the one who came along too).
async function readyForAll(ctx) {
  const v = ctx.v;
  if (v.plates !== v.total) await platesTo(ctx, v.total, hostFriend(ctx));
  if (withoutChair(ctx).length) {
    const who = hostFriend(ctx);
    await tell(ctx, 'anotherChair', who);
    await fetchChairs(ctx, withoutChair(ctx).length, who);
  }
  await layNapkins(ctx);
  const need = spoonless(ctx);
  await spoonsOut(ctx, need.length);
  for (const seat of need) await laySpoon(ctx, v.heap[0], seat, 'r');
}

// ---------- The meal

async function eatSoup(ctx) {
  const v = ctx.v;
  if (v.ate) return;
  v.ate = true;
  await readyForAll(ctx);
  await allSit(ctx);
  for (const seat of laidSeats(ctx)) ctx.stage.change(dishId(seat), P.dish(true));
  await tell(ctx, 'appetite');
  await tell(ctx, 'warm');
  await tell(ctx, 'tastes', v.visitors[0] ?? null);
  for (const seat of laidSeats(ctx)) ctx.stage.change(dishId(seat), P.dish(false));
}

// The cake comes from the dresser, cut in pieces: the pieces lie on its plate until they are given out.
let pieceCount = 0;
const diners = (ctx) => laidSeats(ctx);
const onCake = (ctx) => ctx.v.cake.pieces;
const PIECE_AT = (k, all) => {
  const a = (k / all) * 2 * Math.PI;
  return { x: DRESSER.cake.x + Math.cos(a) * 16, y: DRESSER.cake.y - 6 + Math.sin(a) * 6 };
};
const ON_DISH = (seat, j) => ({ x: DISH[seat].x - 9 + (j % 3) * 9, y: DISH[seat].y - 3 - Math.floor(j / 3) * 5 });
async function cutCake(ctx) {
  const v = ctx.v;
  if (v.cake.all) return;
  const d = diners(ctx).length;
  v.cake.each = d <= 3 ? 2 : 1 + (ctx.random() < 0.5 ? 1 : 0);
  v.cake.all = d * v.cake.each;
  ctx.stage.change('cake', P.cake(v.cake.all, 0));
  for (let k = 0; k < v.cake.all; k++) {
    const id = `piece-${(pieceCount += 1)}`;
    await ctx.stage.add(id, P.piece(), PIECE_AT(k, v.cake.all), { size: SIZE.piece, layer: 'front', scale: 0.8 });
    v.cake.pieces.push(id);
  }
}
async function givePiece(ctx, id, seat, ms = 350) {
  const v = ctx.v;
  v.cake.pieces = v.cake.pieces.filter((x) => x !== id);
  for (const s of Object.keys(v.cake.on)) v.cake.on[s] = v.cake.on[s].filter((x) => x !== id);
  const on = (v.cake.on[seat] ??= []);
  on.push(id);
  await ctx.stage.move(id, ON_DISH(seat, on.length - 1), ms);
}
const piecesOn = (ctx, seat) => ctx.v.cake.on[seat]?.length ?? 0;
const fair = (ctx) => !onCake(ctx).length && diners(ctx).every((s) => piecesOn(ctx, s) === ctx.v.cake.each);
// Somebody evens the pieces out: one from a plate with too many to a plate with too few, then the rest round.
async function evenOut(ctx, who) {
  const v = ctx.v, each = v.cake.each;
  let said = false;
  for (;;) {
    const less = diners(ctx).find((s) => piecesOn(ctx, s) < each);
    const more = diners(ctx).find((s) => piecesOn(ctx, s) > each);
    if (less === undefined && more === undefined && !onCake(ctx).length) break;
    if (less !== undefined) {
      const from = more !== undefined ? v.cake.on[more].at(-1) : onCake(ctx).at(-1);
      if (from === undefined) break;
      if (!said) { said = true; await ctx.say(who, L().oneForYou); }
      await givePiece(ctx, from, less);
    } else if (more !== undefined) {
      // Too many on a plate and nobody short: the piece goes back onto the cake plate.
      const id = v.cake.on[more].pop();
      v.cake.pieces.push(id);
      await ctx.stage.move(id, PIECE_AT(v.cake.pieces.length - 1, v.cake.all), 350);
    } else break;
  }
}
// Deals k pieces to each plate in turn while there are pieces.
async function dealEach(ctx, k) {
  for (const seat of diners(ctx)) {
    for (let i = 0; i < k && onCake(ctx).length; i++) await givePiece(ctx, onCake(ctx).at(-1), seat, 250);
  }
}

// ---------- The events

const events = {};

// The plates are in the dresser. A plate for everybody: get them (N5 do), or say how many first (N6 predict).
// (Eulentour t.schrank, t.holstTeller, t.wieVieleTeller, t.brauchenTeller, t.platzLeer, t.zuViel, t.jederTeller)
events['lay-table.plates'] = {
  async show(ctx) {
    ctx.stage.point?.('dishes');
    await tell(ctx, 'cupboard');
    return { shift: Math.floor(ctx.random() * 3), vars: { n: ctx.v.n, things: L().things.plates } };
  },
  questions: {
    'N5:do': (ctx) => ({
      answer: { kind: 'putOut', from: 'dishes', to: 'table', picture: P.dish(), max: PLACES, onPut: async () => { await addPlate(ctx); } },
      check: (n) => n === ctx.v.n,
    }),
    'N6:predict': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.v.n, ctx.facts.shift ?? 1, { min: 1, max: PLACES }) },
      correct: ctx.v.n, say: (n) => L().needPlates(n), pointAt: () => 'dishes',
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    const byHand = result?.mine && result.type === 'N5:do' && !result.none;
    if (!byHand) {
      const n = result?.mine && typeof result.value === 'number' ? result.value : v.n;
      const who = await whoFetches(ctx, 'plates', 'getPlates');
      await platesTo(ctx, n, who);
    }
    if (v.plates === v.n) {
      if (byHand || !ctx.agreed) await tell(ctx, 'everyPlace');
      return;
    }
    if (byHand) await letsCheck(ctx);
    const who = ctx.shower();
    await ctx.say(who, L().needBecause(v.people, v.expected, v.n));
    await ctx.count(who, laidSeats(ctx).map(dishId));
    if (v.plates < v.n) await ctx.say(who, L().missingPlates(v.n - v.plates));
    else await ctx.say(who, L().tooManyPlates(v.plates - v.n));
    await platesTo(ctx, v.n, who);
    await ctx.say(who, L().everyPlace[0]);
  },
};

// Are there enough chairs for everybody (N8 recognize)? How many are missing (N19 apply)? (Eulentour t.fehltWas,
// t.stuehle, t.ohneStuhl, t.stuehleJa, t.wieVieleStuehle, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
events['lay-table.chairs'] = {
  async show(ctx) {
    await ensureLaidPlates(ctx);
    await tell(ctx, 'lookChairs');
    const n = ctx.v.plates, m = n - withoutChair(ctx).length;
    return { missing: n - m, shift: Math.floor(ctx.random() * 3), vars: { n, m, things: L().things.chairs } };
  },
  questions: {
    'N8-same:recognize': (ctx) => ({ answer: { kind: 'yesno' }, correct: ctx.facts.missing === 0, say: (yes) => L().enoughSay(yes) }),
    'N19:apply': (ctx) => (ctx.facts.missing > 0 ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: PLACES }) },
      correct: ctx.facts.missing, say: (n) => L().chairsMissingSay(n),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    // How many the child said are fetched; otherwise as many as are missing.
    const said = result?.mine && result.type === 'N19:apply' && typeof result.value === 'number' ? result.value : null;
    if (!(result && ctx.agreed)) {
      const who = ctx.shower();
      for (const seat of withoutChair(ctx)) { ctx.stage.point?.(dishId(seat)); await ctx.say(who, L().noChair); }
      if (said !== null) await ctx.say(who, L().chairsMissingSay(ctx.facts.missing));
    }
    const who = await whoFetches(ctx, 'chairs', 'getChairs');
    const extra = await fetchChairs(ctx, said ?? withoutChair(ctx).length, who);
    if (extra > 0) await tell(ctx, 'chairLeft');
    if (withoutChair(ctx).length) {
      // Still a plate without a chair: one more from the wall.
      await tell(ctx, 'stillNoChair');
      await fetchChairs(ctx, withoutChair(ctx).length, who);
    }
    await tell(ctx, 'everyChair');
  },
};

// The spoon goes to the right of the plate: put them down (S3 do), or are all of them on the right (S3 check)?
// (Eulentour t.loeffelRechts, t.legstLoeffel, t.dasRechts, t.fertig, t.alleRechts, t.dieserLinks, t.jetztRechts,
// t.alleRechtsJa)
events['lay-table.spoons'] = {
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
      // A friend lays the spoons; maybe one ends up on the left.
      ctx.facts.layer = hostFriend(ctx);
      await tell(ctx, 'getSpoons', ctx.facts.layer);
      const seats = laidSeats(ctx);
      const wrong = ctx.random() < 0.5 ? seats[Math.floor(ctx.random() * seats.length)] : null;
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
    'S3:check': (ctx) => (friends(ctx).length ? {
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
    if (byHand) await letsCheck(ctx);
    await spoonsRight(ctx, ctx.shower(ctx.facts.layer ?? null));
  },
};
// The spoons need plates to lie beside: those are there before.
async function ensureLaidPlates(ctx) {
  const v = ctx.v;
  if (v.plates !== v.n) await platesTo(ctx, v.n, hostFriend(ctx));
}

// The napkins are square. What on the table is round, or has three corners (S4 recognize)? (Eulentour t.eckig,
// t.wasRund, t.tellerRund)
const SHAPE_OF = { dish: 'round', napkin: 'square', sandwiches: 'three' };
const kindOf = (id) => (id === 'sandwiches' ? 'sandwiches' : id.split('-')[0]);
events['lay-table.napkins'] = {
  async show(ctx) {
    const v = ctx.v;
    await ensureLaidPlates(ctx);
    const who = await whoFetches(ctx, 'napkins', 'getNapkins');
    await walkTo(ctx, who, BY_DRESSER);
    await layNapkins(ctx);
    await walkBack(ctx, who);
    await tell(ctx, 'napkinsSquare');
    const seat = laidSeats(ctx)[0];
    const shape = ctx.random() < 0.5 ? 'round' : 'three';
    return { shape, ids: [dishId(seat), napkinId(seat), 'sandwiches'], vars: { place: L().shapes[shape], things: L().things.shapes } };
  },
  questions: {
    'S4:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ctx.facts.ids },
      correct: ctx.facts.ids.find((id) => SHAPE_OF[kindOf(id)] === ctx.facts.shape),
      say: (id) => L().thingSay[kindOf(id)], pointAt: (id) => id,
    }),
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed) return;
    const who = ctx.shower();
    const picked = result.value && kindOf(result.value);
    if (picked) { ctx.stage.point?.(result.value); await ctx.say(who, L().shapeIs[picked]); }
    const right = ctx.facts.ids.find((id) => SHAPE_OF[kindOf(id)] === ctx.facts.shape);
    ctx.stage.point?.(right);
    await ctx.say(who, L().shapeIs[kindOf(right)]);
  },
};

// The doorbell: the visitors, and somebody else came along. How many plates now: one more (N9 apply), or the ones
// at home and the ones who came in (N16 apply)? (Eulentour t.klingelt, t.komm, t.kommt, t.nochJemand,
// t.tellerJetzt, t.jetztTeller, t.setzt)
events['lay-table.doorbell'] = {
  async show(ctx) {
    const v = ctx.v;
    await ensureLaid(ctx);
    await letIn(ctx);
    const k = v.total - v.people;
    return { k, shift: Math.floor(ctx.random() * 3), vars: { n: v.plates, m: v.people, k, things: L().things.plates } };
  },
  questions: {
    // One came along: one more; two or more: adding (decided 9 December 2026, first one, later more).
    'N9-more:apply': (ctx) => (ctx.facts.k === 1 ? {
      answer: { kind: 'number', options: numberCards(ctx.v.total, ctx.facts.shift ?? 1, { min: 1, max: PLACES }) },
      correct: ctx.v.total, say: (n) => L().needPlatesNow(n),
    } : null),
    'N16:apply': (ctx) => (ctx.facts.k >= 2 ? {
      answer: { kind: 'number', options: numberCards(ctx.v.total, ctx.facts.shift ?? 1, { min: 1, max: PLACES }) },
      correct: ctx.v.total, say: (n) => L().needPlatesNow(n),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    // As many plates as the child said are put out; otherwise one more.
    const n = result?.mine && typeof result.value === 'number' ? result.value : v.total;
    // Somebody fetches plates only when more are needed; with fewer, plates go back; with as many, nothing.
    if (n > v.plates) await platesTo(ctx, n, await whoFetches(ctx, 'plates', 'getPlates'));
    else if (n < v.plates) {
      const back = hostFriend(ctx);
      await ctx.say(back, L().platesBack(v.plates - n));
      await platesTo(ctx, n, back);
    }
    await tell(ctx, 'sitDown', hostFriend(ctx));
    await visitorsSit(ctx);
    if (v.plates !== v.total) {
      const shower = hostShower(ctx);
      await ctx.say(shower, L().cameIn(v.people, v.total - v.people, v.total));
      await ctx.count(shower, laidSeats(ctx).map(dishId));
      if (v.plates < v.total) await ctx.say(shower, L().missingPlates(v.total - v.plates));
      else await ctx.say(shower, L().tooManyPlates(v.plates - v.total));
      await platesTo(ctx, v.total, shower.startsWith('visitor') ? hostFriend(ctx) : shower);
    }
    await readyForAll(ctx);
  },
};

// Some are sitting already: how many are still coming to the table (N15 apply)? (Eulentour t.sitzen,
// t.kommenNoch, t.kommenNochSind, t.kommtNoch1, t.setzt)
events['lay-table.sitting'] = {
  async show(ctx) {
    const v = ctx.v;
    await readyForAll(ctx);
    await visitorsSit(ctx);
    const sitting = v.seated.size, coming = v.total - sitting;
    await sayLine(ctx, L().sittingAlready(sitting), v.visitors[0]);
    return { coming, shift: Math.floor(ctx.random() * 3), vars: { n: v.total, m: sitting, things: L().things.places } };
  },
  questions: {
    'N15:apply': (ctx) => (ctx.facts.coming > 0 ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.coming, ctx.facts.shift ?? 1, { min: 1, max: PLACES }) },
      correct: ctx.facts.coming, say: (n) => L().comingSay(n),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    if (result && !ctx.agreed) {
      const who = hostShower(ctx);
      const empty = laidSeats(ctx).filter((s) => ![...v.seated].some((r) => v.seatOf[r] === s));
      await ctx.say(who, L().emptyChairs);
      await ctx.count(who, empty.map((s) => v.chair.get(s)));
      await ctx.say(who, L().comingSay(ctx.facts.coming));
    }
    await tell(ctx, 'comeSit', v.visitors[0]);
    await allSit(ctx);
  },
};

// After the soup there is cake: give everybody the same number of pieces (N12 do), or how many does each get (N12
// apply)? (Eulentour t.geschnitten, t.gleich, t.fuerDich, t.jederHat, t.jederEins, t.fuer, t.wieVieleJeder,
// t.kuchenGut)
events['lay-table.cake'] = {
  async show(ctx) {
    const v = ctx.v;
    await eatSoup(ctx);
    await tell(ctx, 'cakeToo');
    await cutCake(ctx);
    const who = hostFriend(ctx);
    ctx.stage.point?.('cake');
    await sayLine(ctx, L().cut(v.cake.all), who);
    return { cutter: who, shift: Math.floor(ctx.random() * 3), vars: { n: v.cake.all, m: diners(ctx).length, things: L().things.pieces } };
  },
  questions: {
    'N12:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => [...onCake(ctx)], targets: () => diners(ctx).map(dishId),
        until: () => !onCake(ctx).length,
        onFeed: async (id, target) => { await givePiece(ctx, id, Number(target.split('-')[1]), 250); },
      },
      check: () => fair(ctx),
    }),
    'N12:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.v.cake.each, ctx.facts.shift ?? 1, { min: 1, max: 5 }) },
      correct: ctx.v.cake.each, say: (k) => L().eachGetsSay(k),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    const byHand = result?.mine && result.type === 'N12:do';
    if (!byHand) {
      // The cutter deals as many as were said to each, as far as the pieces go.
      const k = result?.mine && typeof result.value === 'number' ? result.value : v.cake.each;
      await dealEach(ctx, k);
    }
    if (fair(ctx)) {
      await sayLine(ctx, L().eachHasSay(v.cake.each));
      if (byHand) ctx.v.cake.fairByChild = true;
    } else {
      if (byHand) await letsCheck(ctx);
      const who = hostShower(ctx, ctx.facts.cutter);
      await ctx.say(who, onCake(ctx).length && diners(ctx).every((s) => piecesOn(ctx, s) <= v.cake.each) ? L().stillOnCake : L().notSame);
      await evenOut(ctx, who);
      await ctx.say(who, L().eachHasSay(v.cake.each));
    }
    await tell(ctx, 'cakeGood', v.visitors[0] ?? null);
  },
};

// ---------- Arriving and going home

export default {
  activity: 'lay-table',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const w = ctx.world;
    const people = ctx.roles.length;
    const total = w.total, n = total - 1;
    // A chair or two short (never more than the wall has spare for everybody).
    const missing = n >= 4 && ctx.random() < 0.5 ? 2 : 1;
    ctx.v = {
      people, total, n, expected: total - people - 1, plates: 0, stack: 8, box: 7, heap: [], spots: [],
      chair: new Map(), spare: [0, 1, 2], napkin: {}, spoon: {}, visitors: [], seated: new Set(), arrived: false,
      seatOf: Object.fromEntries(ctx.roles.map((r, i) => [r, placeAt(i)])), ate: false, saidLaid: false,
      cake: { all: 0, each: 0, pieces: [], on: {}, fairByChild: false },
    };
    stage.backdrop();
    await stage.add('dishes', P.dishes(8), DRESSER.dishes, { size: SIZE.dishes, layer: 'front' });
    await stage.add('spoons', P.spoons(7), DRESSER.spoons, { size: SIZE.spoons, layer: 'front' });
    await stage.add('cake', P.cake(), DRESSER.cake, { size: SIZE.cake, layer: 'front' });
    await stage.add('sandwiches', P.sandwiches(), SANDWICHES, { size: SIZE.sandwiches, layer: 'front' });
    await stage.add('table', '', TABLE, { size: SIZE.table, layer: 'front' });
    for (const seat of ORDER.slice(0, n - missing)) {
      await stage.add(chairId(seat), P.chair(), CHAIR[seat], { size: SIZE.chair, layer: 'back' });
      ctx.v.chair.set(seat, chairId(seat));
    }
    for (const [k, at] of SPARE.entries()) await stage.add(`spare-${k}`, P.chair(), at, { size: SIZE.chair, layer: 'back' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), WAIT[r], 1400 + i * 250)));
    // Home, in the dining room: dinner, and visitors are coming (Eulentour t.an.*, t.wirSind*, z.haende).
    await talk(ctx, ctx.v.expected ? 'arrive' : 'arriveAlone');
    await tell(ctx, 'hands');
    await sayLine(ctx, L().weAre(people, ctx.v.expected));
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await ensureLaid(ctx);
    await letIn(ctx);
    await eatSoup(ctx);
    if (!v.cake.all) {
      // The cake quietly: a piece for everyone (Eulentour t.ohneKuchen).
      await cutCake(ctx);
      await dealEach(ctx, v.cake.each);
      if (v.cake.each === 1) await tell(ctx, 'cakeQuiet');
      else await sayLine(ctx, L().eachHasSay(v.cake.each));
    }
    // The visitors thank us and go home (Eulentour t.ab.*, z.bisMorgenGast).
    await tell(ctx, 'thanks', v.visitors[0]);
    await tell(ctx, 'goodbye');
    for (const [i, role] of [...v.visitors].entries()) {
      const c = ctx.character(role);
      // Each visitor says goodbye in their own words.
      await ctx.say(role, '{bye}');
      ctx.leave(role);
      v.seated.delete(role);
      await stage.walk(c, { x: OFF.left.x - i * 120, y: OFF.left.y }, 1600);
    }
    await goOut(ctx, () => talk(ctx, 'moveOn'));
  },
  events,
};
