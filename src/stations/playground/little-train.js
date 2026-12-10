// The little train on the playground (new on 10 December 2026, plans/bahn-station-bericht.md in the project files).
// A locomotive with three cars (five from 5) stands on the rails; there is room for one in each car. The driver
// shows where counting starts: the first car is the one right behind the locomotive. Nobody pushes in: everybody
// picks a car while it is free.
//   The main task (N11, ordinal numbers): the guest would like to sit in the third car, and the child puts it in
//   (drag it there, or tap the guest and then the car). Or the guest gets in by itself and says which car it is,
//   right about half the time; its mistakes are a child's: it counted the locomotive too, or counted from the back.
//   Levels down: counting the cars from the locomotive up to the wished one (N4), at last Piko counts.
//   "The bear is sitting in the third car." Then we get in too, and the train drives a round.
//   Up, from 5 (S2): a child of the playground comes running and would like to sit between two of us.
//
// Nobody judges an answer. Whoever was put in a car sits there; if it is not the wished one, the guest wonders, we
// count from the locomotive together, and Piko says the result after every answer (docs/concept.md). The driver
// drives and shows the rule, but says no maths beyond it.
import { PICKABLE } from '../../../content/characters.js';
import { characterName, plannedTask } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText } from '../story.js';
import { LINES } from './train-lines.js';
import PHRASINGS from './train-phrasings.js';
import { STAND, OFF, WAGON, ABOARD, LOCO, CAB, TRAIN_PICTURES as P, TRAIN_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const shuffle = (ctx, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nameOf = (c) => characterName(c);
const me = (ctx) => ctx.character('player');
// Piko asks, counts along and says the result; the guest wishes, tries first and wonders (docs/concept.md, Piko as
// teacher). Without a guest Piko does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v, o = {}) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });
// The driver and the children of the playground are not among us; they speak through the stage.
const driverSays = (ctx, v) => ctx.stage.say(ctx.v.driver, fillLine(ctx, one(ctx, v)));
const kidSays = (ctx, c, v) => ctx.stage.say(c, fillLine(ctx, one(ctx, v)));

// ---------- The cars

const carId = (i) => `car-${i}`;
const carOf = (id) => Number(String(id).split('-')[1]);
const freeCars = (ctx) => ctx.v.cars.map((c, i) => (c.who ? null : i)).filter((i) => i !== null);
const seatOf = (ctx, c) => ctx.v.cars.findIndex((x) => x.who === c);
// Somebody climbs into car i (out of the car they sat in before).
async function sit(ctx, c, i) {
  const v = ctx.v, was = seatOf(ctx, c);
  if (was === i) return;
  if (was >= 0) v.cars[was].who = null;
  v.cars[i].who = c;
  await ctx.stage.walk(c, ABOARD[i], 900);
}

// ---------- The seats: the main task (N11)

// The situation, once the visit knows its range: the guest wishes a car (the second or third of three; the third,
// fourth or fifth of five), or, for its own claim, gets in by itself, right about half the time.
function seatsSetUp(ctx) {
  const f = ctx.facts, n = ctx.v.n;
  const wisher = guest(ctx), wc = ctx.character(wisher);
  const k = n >= 5 ? ctx.pick([3, 4, 5]) : ctx.pick([2, 3]);
  let j = null, mistake = null;
  if (ctx.roles.includes('guest')) {
    const wrong = [[k - 1, 'loco'], [n + 1 - k, 'back']].filter(([x]) => x >= 1 && x !== k);
    if (ctx.guestRight() || !wrong.length) j = k;
    else [j, mistake] = ctx.pick(wrong);
  }
  Object.assign(f, { wisher, wc, k, j, mistake, n });
}

const events = {};

events['little-train.seats'] = {
  ladder: true,
  async show() {
    return { set: false, shown: false, doubted: false, chosen: null, vars: { things: L().things.cars } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) {
      f.set = true;
      seatsSetUp(ctx);
      // The wish, unless the guest gets in by itself and says it.
      if (!(level === 0 && ctx.task?.view === 'check' && f.j != null)) await guestSays(ctx, L().wish(f.k));
    }
    if (first || f.shown || f.doubted) return;
    if (level === 1) await guestSays(ctx, L().hintStart);
  },

  questions: {
    // The child puts the guest into a car: drag it there, or tap it and then the car (or just the car).
    'N11:do': (ctx, f = ctx.facts) => ({
      childOnly: true, who: f.wisher, vars: { place: L().place(f.k) },
      answer: {
        kind: 'feed', things: () => (f.chosen == null ? [f.wc] : []), targets: () => freeCars(ctx).map(carId),
        onFeed: async (_, car) => { f.chosen = carOf(car); }, until: () => f.chosen != null,
      },
      check: () => f.chosen === f.k - 1,
    }),
    // The guest gets in by itself and says which car it is.
    'N11:check': (ctx, f = ctx.facts) => (f.j == null ? null : {
      who: 'guest', vars: { place: L().place(f.k) }, claim: ctx.pick(L().claimSit(f.k)), claimAt: carId(f.j - 1),
      before: async () => { await guestSays(ctx, L().getIn); await sit(ctx, f.wc, f.j - 1); },
      answer: { kind: 'yesno' }, correct: f.j === f.k, say: (yes) => L().rightSay(yes),
    }),
    // Counting the cars from the locomotive up to the wished one: every tap anywhere is the next car, Piko says
    // its place.
    'N4:do': (ctx, f = ctx.facts) => ({
      vars: { place: L().place(f.k) },
      answer: { kind: 'countAlong', ids: Array.from({ length: f.k }, (_, i) => carId(i)), onCount: (i) => ctx.stage.say(ctx.character(piko(ctx)), L().ordinalSay(i)) },
      check: (v) => v?.counted === f.k,
    }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N11:check') {
      if (v === false) { f.doubted = true; return 1; }
      if (f.j === f.k) return true;
      ctx.stage.look?.(f.wc, carId(0));
      await guestSays(ctx, f.mistake === 'loco' ? L().noticeLoco : L().noticeBack);
      f.shown = true;
      return 1;
    }
    if (level === 0) {
      if (f.chosen == null) return false;
      await ctx.say('player', ctx.pick(L().inHere), { at: carId(f.chosen) });
      await sit(ctx, f.wc, f.chosen);
      if (f.chosen === f.k - 1) return true;
      await guestSays(ctx, L().noticeChild(f.k));
      f.shown = true;
      await ctx.lookTogether();
      return 1;
    }
    if (level === 1) {
      if (result?.value?.counted !== f.k) return false;
      await pikoSays(ctx, L().thatsCar(f.k), { at: carId(f.k - 1) });
      await moveIn(ctx);
      return true;
    }
    // The lowest level: Piko counts from the locomotive alone, pointing at each car.
    await pikoSays(ctx, L().pikoCounts);
    for (let i = 0; i < f.k; i++) await pikoSays(ctx, L().ordinalSay(i + 1), { at: carId(i) });
    await moveIn(ctx);
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we counted afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.j !== ctx.facts.k ? 0 : level),

  // Piko brings it together, and we get in too: from 5 so that one free car lies between two of us.
  async solved(ctx) {
    const f = ctx.facts;
    await moveIn(ctx);
    await pikoSays(ctx, L().result(nameOf(f.wc), f.k), { at: carId(f.k - 1) });
    await pikoSays(ctx, L().weGetIn);
    await othersIn(ctx);
  },
};

// The guest climbs into the wished car, out of the one it sat in.
async function moveIn(ctx) {
  const f = ctx.facts, was = seatOf(ctx, f.wc);
  if (was === f.k - 1) return;
  if (was >= 0) await guestSays(ctx, L().moveOver);
  await sit(ctx, f.wc, f.k - 1);
}

// Who of us has no car yet gets in: with five cars so that a free car lies between two of us and another one
// is free too (the place the child of the playground may wish, above the main task).
const between = (cars) => cars.map((c, i) => (!c.who && cars[i - 1]?.who && cars[i + 1]?.who ? i : null)).filter((i) => i !== null);
async function othersIn(ctx) {
  const v = ctx.v, rest = ctx.roles.map((r) => ctx.character(r)).filter((c) => seatOf(ctx, c) < 0);
  const free = freeCars(ctx);
  let pick = null;
  if (v.n >= 5 && rest.length === 2) {
    const ways = [];
    for (const a of free) for (const b of free) {
      if (a === b) continue;
      const cars = v.cars.map((c, i) => ({ who: c.who ?? (i === a || i === b ? 'x' : null) }));
      if (between(cars).length && cars.filter((c) => !c.who).length >= 2) ways.push([a, b]);
    }
    if (ways.length) pick = ctx.pick(ways);
  }
  pick = pick ?? shuffle(ctx, free).slice(0, rest.length);
  for (const [i, c] of rest.entries()) if (pick[i] != null) await sit(ctx, c, pick[i]);
}

// ---------- Between (S2, up from 5)

// How a place names somebody in a car: "the bear", or the player's character as "you" (null).
const whoName = (ctx, c) => (c === me(ctx) ? null : nameOf(c));

events['little-train.between'] = {
  async show(ctx) {
    const v = ctx.v, gaps = between(v.cars);
    if (!gaps.length) return { none: true, vars: {} };
    const gap = ctx.pick(gaps), kid = v.pool.shift();
    v.kid = kid;
    await ctx.stage.addCharacter(kid, OFF.left, 'kid0', { standing: true });
    await ctx.stage.walk(kid, STAND.guest, 1400);
    await kidSays(ctx, kid, L().kidCome);
    await pikoSays(ctx, L().kidYes);
    const place = L().between(whoName(ctx, v.cars[gap - 1].who), whoName(ctx, v.cars[gap + 1].who));
    await kidSays(ctx, kid, L().kidWish(place));
    return { gap, kid, place, chosen: null, vars: { figure: nameOf(kid), place } };
  },

  questions: {
    'S2:do': (ctx, f = ctx.facts) => (f.none ? null : {
      childOnly: true,
      answer: {
        kind: 'feed', things: () => (f.chosen == null ? [f.kid] : []), targets: () => freeCars(ctx).map(carId),
        onFeed: async (_, car) => { f.chosen = carOf(car); }, until: () => f.chosen != null,
      },
      check: () => f.chosen === f.gap,
    }),
  },

  async reveal(ctx) {
    const f = ctx.facts;
    if (f.none) return;
    if (f.chosen != null) {
      await ctx.say('player', ctx.pick(L().inHere), { at: carId(f.chosen) });
      await sit(ctx, f.kid, f.chosen);
      if (f.chosen !== f.gap) {
        await kidSays(ctx, f.kid, L().kidNotice);
        await pikoSays(ctx, L().pikoBetween, { at: carId(f.gap) });
      }
    }
    await sit(ctx, f.kid, f.gap);
    await pikoSays(ctx, L().kidResult(nameOf(f.kid), f.place), { at: carId(f.gap) });
  },
};

// The level up only once the main task is secure (content/model/main-tasks.js, up by event). A plan made by hand
// (tests, a thorough run) gets it whenever it asks for it.
const UP_EVENTS = ['little-train.between'];
function leaveOut(ctx, event) {
  if (event === 'little-train.between' && ctx.v.n < 5) return true;
  const t = plannedTask(ctx.plan, 'little-train');
  return UP_EVENTS.includes(event) && Boolean(t) && !(t.up ?? []).includes(event);
}

// ---------- The round

// Everybody who rides: the locomotive and the cars as things, the driver and whoever sits in a car as characters.
// They all go the same way at the same speed: right out of the picture, and back in from the left.
const SHIFT = 1400;
async function round(ctx) {
  const v = ctx.v, ms = SHIFT * 1.6;
  const things = [['loco', LOCO], ...v.cars.map((_, i) => [carId(i), WAGON[i]])];
  const riders = [[v.driver, CAB], ...v.cars.map((c, i) => [c.who, ABOARD[i]]).filter(([c]) => c)];
  const go = (dx, quick = false) => Promise.all([
    ...things.map(([id, p]) => ctx.stage.move(id, { x: p.x + dx, y: p.y }, quick ? 1 : ms)),
    ...riders.map(([c, p]) => (quick ? ctx.stage.put(c, { x: p.x + dx, y: p.y }) : ctx.stage.walk(c, { x: p.x + dx, y: p.y }, ms))),
  ]);
  await driverSays(ctx, L().allAboard);
  await driverSays(ctx, L().toot);
  await go(SHIFT);
  await go(-SHIFT, true);
  await tell(ctx, 'wave', ctx.friend());
  await go(0);
}

// ---------- Arriving and going on

export const DRIVERS = ['kangaroo', 'polarbear', 'bear'];
function driverFor(ctx, ours) {
  return DRIVERS.find((c) => !ours.includes(c)) ?? shuffle(ctx, PICKABLE.filter((c) => c !== 'smiley' && !ours.includes(c)))[0];
}

export default {
  activity: 'little-train',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  leaveOut,
  async begin(ctx) {
    const { stage } = ctx;
    const n = ctx.world?.cars ?? (ctx.plan.setup?.range >= 5 ? 5 : 3);
    const ours = ctx.roles.map((r) => ctx.character(r)), driver = driverFor(ctx, ours);
    ctx.v = { n, driver, cars: Array.from({ length: n }, () => ({ who: null })), pool: shuffle(ctx, PICKABLE.filter((c) => c !== 'smiley' && !ours.includes(c) && c !== driver)), kid: null };
    stage.backdrop();
    await stage.addCharacter(driver, CAB, 'driver', { standing: true });
    await stage.add('loco', P.loco(), LOCO, { size: SIZE.loco });
    for (let i = 0; i < n; i++) await stage.add(carId(i), P.car(i), WAGON[i], { size: SIZE.car });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // The short frame: the train is there, we may ride, and the driver shows where counting starts.
    await tell(ctx, 'arriveTrain', ctx.friend());
    await ctx.say('player', ctx.pick(L().canWeRide));
    await driverSays(ctx, L().driverHello);
    stage.point?.(carId(0));
    await driverSays(ctx, L().driverRule);
  },
  async end(ctx) {
    const { stage, v } = ctx;
    // Whoever has no car yet gets in, and the train drives a round.
    for (const c of ctx.roles.map((r) => ctx.character(r))) if (seatOf(ctx, c) < 0 && freeCars(ctx).length) await sit(ctx, c, freeCars(ctx)[0]);
    await round(ctx);
    await driverSays(ctx, L().backAgain);
    await Promise.all(ctx.roles.map((r) => { const c = ctx.character(r), i = seatOf(ctx, c); if (i >= 0) v.cars[i].who = null; return stage.walk(c, STAND[r], 900); }));
    await tell(ctx, 'thanks', ctx.friend());
    await driverSays(ctx, L().bye);
    if (v.kid) await stage.walk(v.kid, OFF.right, 1600);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};
