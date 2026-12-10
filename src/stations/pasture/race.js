// The race to the tree at the pasture (new, plans/fehlende-faehigkeiten-bericht.md, approved: N3 the number word
// sequence). The path is long and empty: a race to the tree. The farmer holds the flag and lays one stone for each
// number at the start line (three, five or ten): somebody counts, every number word lights up the next stone, and
// at the last stone it is "go!".
//   The main task (N3): the guest counts and gets stuck, what comes next? The guest goes on from the child's
//   number, and the stones show whether it fits: go comes while stones are still dark (the guest and the player's
//   character run off, the farmer calls them back), or the stones run out before the last number. Or the guest
//   counts the whole row and asks (N3:check), right about half the time: a number left out leaves a stone dark at
//   go, a number said twice leaves the last number without a stone. The number word sequence has no easier skill
//   below it, so the only level down is Piko counting slowly while the child taps along. "One, two, three, four,
//   five, go. Every stone was lit." Then everybody runs to the tree.
//   Up, from 6½ (up to 10): the race back starts like a rocket, from ten down (G4).
//
// Nobody judges an answer. The farmer holds the flag and calls back, but says no maths.
import { PICKABLE } from '../../../content/characters.js';
import { HAND_WAIT_MS, characterName, plannedTask } from '../../play/visit.js';
import { linesFor, fillLine, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './race-lines.js';
import PHRASINGS from './race-phrasings.js';
import { STAND, OFF, RACE, RACE_PICTURES as P, RACE_SIZE as SIZE } from './meadow-scene.js';

const L = () => linesFor(LINES);
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
// Piko asks, counts slowly and says the result; the guest counts first and notices. Without a guest Piko does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v, o = {}) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true, ...o });
const farmerSays = (ctx, v) => ctx.say('visitor', fillLine(ctx, one(ctx, v)));

// ---------- The stones

const stoneId = (k) => `stone-${k}`;
async function layStones(ctx, n) {
  const v = ctx.v;
  for (const id of v.stones) ctx.stage.remove(id);
  v.stones = [];
  v.lit = 0;
  for (let k = 0; k < n; k++) {
    await ctx.stage.add(stoneId(k), P.pebble(false), RACE.stone(k, n), { size: SIZE.pebble, layer: 'things' });
    v.stones.push(stoneId(k));
  }
}
function darkAgain(ctx) {
  for (const id of ctx.v.stones) ctx.stage.change(id, P.pebble(false));
  ctx.v.lit = 0;
}
// The next stone lights up (none when all are lit). Returns whether there was one.
function lightNext(ctx) {
  const v = ctx.v;
  if (v.lit >= v.stones.length) return false;
  ctx.stage.change(v.stones[v.lit], P.pebble(true));
  ctx.stage.point?.(v.stones[v.lit]);
  v.lit += 1;
  return true;
}
// Somebody says number words one by one; each lights the next stone while there is one. Returns the words said
// while a stone was left (the rest have no stone).
async function sayNumbers(ctx, who, words) {
  for (const n of words) {
    lightNext(ctx);
    await ctx.say(who, L().numberSay(n));
  }
}

// ---------- Running

const runners = (ctx) => ctx.roles.filter((r) => r !== 'visitor');
const lane = (ctx, r) => runners(ctx).indexOf(r);
async function toLine(ctx) {
  await Promise.all(runners(ctx).map((r, i) => ctx.stage.walk(ctx.character(r), RACE[ctx.v.at](i), 700 + i * 120)));
}
// Two start too early and run half way; the farmer calls them back.
async function falseStart(ctx, line) {
  const two = ['guest', 'player'].filter((r) => ctx.roles.includes(r));
  const at = ctx.v.at, half = (i) => ({ x: (RACE[at](i).x + RACE.half(i).x) / 2, y: RACE[at](i).y });
  await Promise.all(two.map((r) => ctx.stage.walk(ctx.character(r), half(lane(ctx, r)), 700)));
  await farmerSays(ctx, line);
  await Promise.all(two.map((r) => ctx.stage.walk(ctx.character(r), RACE[at](lane(ctx, r)), 700)));
}
// Everybody runs: to the tree, or back to the start. Who is first is chance; nobody counts it.
async function run(ctx) {
  const v = ctx.v, to = v.at === 'start' ? 'finish' : 'start';
  const all = runners(ctx), times = all.map(() => 1300 + Math.floor(ctx.random() * 700));
  await farmerSays(ctx, L().wave);
  await Promise.all(all.map((r, i) => ctx.stage.walk(ctx.character(r), RACE[to](i), times[i])));
  v.at = to;
  v.runs += 1;
  const first = all[times.indexOf(Math.min(...times))];
  if (first === 'player') await ctx.say(piko(ctx), ctx.pick(L().firstMe));
  else if (first === piko(ctx)) await ctx.say(guest(ctx), ctx.pick(L().atTree));
  else await pikoSays(ctx, L().first(characterName(ctx.character(first))));
}

// ---------- Counting to the last stone: the main task (N3)

// The situation, once the visit knows its range: the stones (three, five or ten), where the guest gets stuck (it
// says the numbers up to k), and for its own whole count, right about half the time, a number left out or said
// twice (never the first or the last).
async function countSetUp(ctx) {
  const f = ctx.facts, r = ctx.task?.range ?? ctx.world?.stones ?? 3;
  await layStones(ctx, r);
  await farmerSays(ctx, L().farmerRule(r));
  await ctx.say(piko(ctx), ctx.pick(L().toStart));
  await toLine(ctx);
  const k = r <= 3 ? ctx.pick([1, 2]) : r <= 5 ? ctx.pick([2, 3, 4]) : 3 + Math.floor(ctx.random() * 6);
  const all = Array.from({ length: r }, (_, i) => i + 1);
  let words = all, mistake = null, at = null;
  if (ctx.roles.includes('guest') && !ctx.guestRight()) {
    at = 2 + Math.floor(ctx.random() * (r - 2));
    mistake = r <= 3 && ctx.random() < 0.5 ? 'twice' : ctx.pick(['skip', 'twice']);
    // Left out: one stone stays dark at go. Said twice: the stones run out before the last number.
    words = mistake === 'skip' ? all.filter((n) => n !== at) : [...all.slice(0, at), at, ...all.slice(at)];
  }
  Object.assign(f, { r, k, words, mistake, at, shift: Math.floor(ctx.random() * 3) });
}

const events = {};

events['race.count'] = {
  ladder: true,
  async show() {
    return { set: false, shown: false, doubted: false, vars: { things: L().things.stones } };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts;
    if (!f.set) {
      f.set = true;
      await countSetUp(ctx);
      // The guest counts and gets stuck, unless it counts the whole row and asks (its own claim).
      if (!(level === 0 && ctx.task?.view === 'check' && ctx.roles.includes('guest'))) {
        await guestSays(ctx, L().iCount);
        await sayNumbers(ctx, guest(ctx), Array.from({ length: f.k }, (_, i) => i + 1));
        await guestSays(ctx, L().stuck);
      }
    }
    if (first) return;
    darkAgain(ctx);
  },

  questions: {
    // What comes next? The child's number lights the next stone, and the guest goes on from it.
    'N3:do': (ctx, f = ctx.facts) => ({
      vars: { n: f.r },
      answer: { kind: 'number', options: numberCards(f.k + 1, f.shift, { min: 1, max: f.r }) },
      correct: f.k + 1, say: (n) => L().numberCall(n),
    }),
    // The guest counts the whole row and says go.
    'N3:check': (ctx, f = ctx.facts) => (!ctx.roles.includes('guest') ? null : {
      who: 'guest', vars: { n: f.r }, claim: ctx.pick(L().claimGo((f.words ?? [f.r ?? 3]).at(-1))),
      before: async () => { await guestSays(ctx, L().iCount); await sayNumbers(ctx, 'guest', f.words.slice(0, -1)); lightNext(ctx); },
      answer: { kind: 'yesno' }, correct: !f.mistake, say: (yes) => L().rightSay(yes),
    }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N3:check') {
      if (v === false) { f.doubted = true; return 1; }
      if (!f.mistake) { f.goSaid = true; return true; }
      // Believed: the stones show it.
      if (f.mistake === 'skip') await falseStart(ctx, L().tooEarly);
      else await farmerSays(ctx, L().noStone(f.r));
      await guestSays(ctx, f.mistake === 'skip' ? L().oopsSkip(f.at) : L().oopsTwice(f.at));
      f.shown = true;
      return 1;
    }
    if (level === 0) {
      if (typeof v !== 'number') return false;
      // The child's number lights the next stone; the guest goes on from it, as far as the stones or the numbers go.
      lightNext(ctx);
      let n = v;
      while (n < f.r && ctx.v.lit < f.r) { n += 1; lightNext(ctx); await ctx.say(guest(ctx), L().numberSay(n)); }
      if (n >= f.r && ctx.v.lit >= f.r) return true;
      if (n >= f.r) {
        await guestSays(ctx, L().go);
        await falseStart(ctx, L().tooEarly);
        await guestSays(ctx, L().oopsJump);
      } else await guestSays(ctx, L().notThereYet(f.r));
      f.shown = true;
      await ctx.lookTogether();
      return 1;
    }
    // The lowest level: Piko counts slowly, every tap anywhere lights the next stone. Without a tap she goes on.
    darkAgain(ctx);
    await countSlowly(ctx, Array.from({ length: f.r }, (_, i) => i + 1));
    // A doubted claim that did not fit: now the guest hears it.
    if (f.doubted && f.mistake) await guestSays(ctx, f.mistake === 'skip' ? L().oopsSkip(f.at) : L().oopsTwice(f.at));
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we counted afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.mistake ? 0 : level),

  // Go, everybody runs, and Piko brings it together.
  async solved(ctx) {
    const f = ctx.facts;
    while (ctx.v.lit < f.r) lightNext(ctx);
    if (!f.goSaid) await guestSays(ctx, L().go);
    await run(ctx);
    await pikoSays(ctx, L().result(f.r));
  },
};

// Piko says the numbers slowly; every tap anywhere lights the next stone with the next number.
async function countSlowly(ctx, words) {
  const who = piko(ctx), ids = ctx.v.stones.slice(0, words.length);
  ctx.byHand = true;
  ctx.invited = true;
  ctx.countAlongSaid = true;
  await pikoSays(ctx, L().pikoSlow);
  let done = 0;
  const step = async (i) => { lightNext(ctx); await ctx.stage.say(ctx.character(who), L().numberSay(words[i])); };
  await ctx.stage.answer({ kind: 'countAlong', ids, wait: HAND_WAIT_MS, onCount: async (i) => { while (done < i) { await step(done); done += 1; } } });
  while (done < words.length) { await step(done); done += 1; }
}

// ---------- Like a rocket (G4, up from 6½, only with ten stones)

events['race.rocket'] = {
  async show(ctx) {
    const v = ctx.v;
    if (v.stones.length < 10) return { none: true, vars: {} };
    darkAgain(ctx);
    await farmerSays(ctx, L().rocketIntro);
    // The guest counts down from ten and gets stuck after three to five numbers.
    const said = 3 + Math.floor(ctx.random() * 3), words = Array.from({ length: said }, (_, i) => 10 - i);
    await guestSays(ctx, L().iCount);
    await sayNumbers(ctx, guest(ctx), words);
    await guestSays(ctx, L().rocketStuck);
    const next = 10 - said;
    return { next, shift: Math.floor(ctx.random() * 3), vars: { n: 10 } };
  },
  questions: {
    'G4:do': (ctx, f = ctx.facts) => (f.none ? null : {
      vars: { n: 10 },
      answer: { kind: 'number', options: numberCards(f.next, f.shift, { min: 1, max: 10 }) },
      correct: f.next, say: (n) => L().numberCall(n),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (f.none) return;
    const v = typeof result?.value === 'number' ? result.value : null;
    if (v !== null) {
      lightNext(ctx);
      let n = v;
      while (n > 1 && ctx.v.lit < 10) { n -= 1; lightNext(ctx); await ctx.say(guest(ctx), L().numberSay(n)); }
      if (!(n <= 1 && ctx.v.lit >= 10)) {
        if (n <= 1) { await guestSays(ctx, L().go); await falseStart(ctx, L().rocketEarly); } else await guestSays(ctx, L().rocketNotYet);
        await ctx.lookTogether();
        darkAgain(ctx);
        await countSlowly(ctx, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
      }
    } else {
      darkAgain(ctx);
      await countSlowly(ctx, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
    }
    await guestSays(ctx, L().go);
    await run(ctx);
    await pikoSays(ctx, L().rocketResult());
  },
};

// The level up only once the main task is secure (content/model/main-tasks.js, up by event). A plan made by hand
// (tests, a thorough run) gets it whenever it asks for it.
const UP_EVENTS = ['race.rocket'];
function leaveOut(ctx, event) {
  if (event === 'race.rocket' && ctx.v.stones.length < 10) return true;
  const t = plannedTask(ctx.plan, 'race');
  return UP_EVENTS.includes(event) && Boolean(t) && !(t.up ?? []).includes(event);
}

// ---------- Arriving and going on

export default {
  activity: 'race',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  leaveOut,
  async begin(ctx) {
    const { stage } = ctx;
    ctx.v = { stones: [], lit: 0, at: 'start', runs: 0, farmer: null };
    stage.backdrop();
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
    // The farmer comes with his flag; he is counted by nobody and counts nothing (maths: false).
    const taken = ctx.roles.map((r) => ctx.character(r));
    ctx.v.farmer = ctx.pick(PICKABLE.filter((c) => c !== 'smiley' && !taken.includes(c)));
    await stage.addCharacter(ctx.v.farmer, OFF.right, 'visitor', { standing: true });
    await stage.walk(ctx.v.farmer, RACE.farmer, 1600);
    ctx.join('visitor', ctx.v.farmer, { maths: false });
    await stage.add('flag', P.flag(), RACE.flag, { size: SIZE.flag, layer: 'front' });
    await farmerSays(ctx, L().farmerHello);
  },
  async end(ctx) {
    const { stage, v } = ctx;
    // Whoever did not run yet runs now; then back to the start for going on.
    if (!v.runs) { while (v.lit < v.stones.length) lightNext(ctx); await run(ctx); }
    await ctx.say(guest(ctx), ctx.pick(L().thanks));
    await ctx.say('visitor', '{bye}');
    ctx.leave('visitor');
    stage.remove('flag');
    await stage.walk(v.farmer, OFF.right, 1800);
    for (const id of v.stones) stage.remove(id);
    await talk(ctx, 'goodbye');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};
