// Snakes of soft blocks in the jumping room (content/model/activities.js): home, new in PikoPlay
// (plans/kinderzimmer-huepfzimmer-plan.md, part 2 B, second half). The friends lay the soft blocks in a long
// snake: sphere, cube, sphere, cube. How does it go on (P3)? One block is wrong, or one is missing (P4). A
// trickier snake: cube, cube, sphere (P5, from five). Build the same snake again below (P2). At the end everybody
// jumps wildly on the mat, as with the shapes (soft-shapes.js).
//
// Nobody judges an answer. Every answer plays out: the block the child lays stays in the snake; then somebody
// says the snake aloud, "sphere, cube, sphere, cube", and swaps the wrong one. In the copy, somebody compares it
// with the snake at the top, block by block (docs/concept.md, "Every answer counts").
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { SOLIDS } from '../../stage/things.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { goOut, asks } from './go-out.js';
import { LINES } from './patterns-lines.js';
import PHRASINGS from './patterns-phrasings.js';
import { jumpScene } from './soft-shapes.js';
import { OFF, PLAY_STAND, ON_MAT, BASKET, SNAKE, PLAN, SOFT_PICTURES as P, SOFT_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];

const tell = (ctx, key, who = null, vars = {}) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const name = (kind) => SOLIDS[kind];
const SPHERE = SOLIDS.indexOf('sphere'), CUBE = SOLIDS.indexOf('cube'), CYLINDER = SOLIDS.indexOf('cylinder');
export const KINDS = [SPHERE, CUBE, CYLINDER];

// After an answer by doing nobody says the answer aloud, so the script says "Let's check." itself.
async function letsCheck(ctx) {
  if (ctx.checking) return;
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

// ---------- The snake
//
// v.snake: { unit, cells, row } with unit the repeating kinds (AB: [sphere, cube]), cells the kind lying at each
// place (null: empty) and row SNAKE or PLAN. A block of the supply lies on each basket: whatever the child takes,
// a new one of that kind lies there again.

const cellId = (row, i) => `${row === PLAN ? 'plan' : 'cell'}-${i}`;
const slotId = (i) => `slot-${i}`;
const candId = (k) => `cand-${k}`;
const CAND_AT = (j) => ({ x: BASKET[j].x, y: BASKET[j].y - 24 });
const expected = (unit, i) => unit[i % unit.length];

async function lay(ctx, s, i, kind, ms = 300) {
  const id = cellId(s.row, i);
  if (s.cells[i] !== null) ctx.stage.remove(id);
  s.cells[i] = kind;
  const j = KINDS.indexOf(kind);
  await ctx.stage.add(id, P.solid(kind, ctx.v.colour[kind]), CAND_AT(j), { size: SIZE.solid, layer: 'things' });
  await ctx.stage.move(id, s.row[i], ms);
}
async function clear(ctx, s) {
  if (!s) return;
  for (const [i, k] of s.cells.entries()) if (k !== null) { await ctx.stage.move(cellId(s.row, i), OFF.right, 120); ctx.stage.remove(cellId(s.row, i)); }
  for (const i of s.slots ?? []) ctx.stage.remove(slotId(i));
  s.cells = s.cells.map(() => null);
}
// A new snake of length len with the first `shown` places laid; the rest are empty slots to fill.
async function newSnake(ctx, unit, len, shown, row = SNAKE) {
  const s = { unit, row, cells: Array(len).fill(null), slots: [] };
  for (let i = 0; i < shown; i++) await lay(ctx, s, i, expected(unit, i), 200);
  for (let i = shown; i < len; i++) { await ctx.stage.add(slotId(i), '', row[i], { size: [26, 26], layer: 'things' }); s.slots.push(i); }
  return s;
}
const empty = (s) => s.cells.map((k, i) => (k === null ? i : -1)).filter((i) => i >= 0);
const wrongAt = (s, unit = s.unit) => s.cells.map((k, i) => (k !== null && k !== expected(unit, i) ? i : -1)).filter((i) => i >= 0);
// Somebody says the snake aloud up to place `upto` (as it should be), then sets the wrong ones right; the
// first one is said, any more are swapped quietly.
async function mend(ctx, s, who, unit = s.unit) {
  const wrong = wrongAt(s, unit);
  for (const [k, i] of wrong.entries()) {
    if (k === 0) {
      if (i > 0) await ctx.say(who, L().pattern(Array.from({ length: i }, (_, x) => name(expected(unit, x)))));
      ctx.stage.point?.(cellId(s.row, i));
      await ctx.say(who, L().hereGoes(name(expected(unit, i))));
    }
    await lay(ctx, s, i, expected(unit, i), k === 0 ? 350 : 200);
  }
  return wrong.length;
}
async function fillRest(ctx, s, unit = s.unit) {
  for (const i of empty(s)) await lay(ctx, s, i, expected(unit, i), 200);
  for (const i of s.slots) ctx.stage.remove(slotId(i));
  s.slots = [];
}
// The kinds the child may choose from: the snake's kinds, and for the older ones one more to tell apart.
const supply = (ctx, unit) => KINDS.filter((k) => unit.includes(k) || (ctx.v.older && k === ctx.v.extra));
// The supply blocks the child picks or moves: one on each basket.
const feedSpec = (ctx, s, targets, unit = s.unit) => ({
  kind: 'feed', things: () => supply(ctx, unit).map(candId), targets: () => targets().map(slotId),
  until: () => !targets().length,
  onFeed: async (id, target) => {
    // The supply block goes back onto its basket; a block of its kind is laid at the place.
    const kind = Number(id.split('-')[1]);
    await ctx.stage.move(id, CAND_AT(KINDS.indexOf(kind)), 0);
    await lay(ctx, s, Number(target.split('-')[1]), kind, 250);
  },
});
const pickSpec = (ctx, unit, i) => ({
  answer: { kind: 'pick', ids: supply(ctx, unit).map(candId) },
  correct: candId(expected(unit, i)), say: (id) => L().pickSay(name(Number(String(id).split('-')[1]))), pointAt: (id) => id,
});

// How does the snake go on? One event for AB snakes (P3) and one for the trickier ones (P5).
function continueScene(family) {
  const long = family === 'P5';
  return {
    async show(ctx) {
      const v = ctx.v;
      await clear(ctx, v.snake);
      await tell(ctx, long ? 'longStart' : 'snakeStart');
      const unit = long ? ctx.pick(v.longUnits) : v.unit;
      // AB: four laid, two to go; the longer ones: two rounds laid, one round to go.
      const len = long ? unit.length * 3 : 6, shown = long ? unit.length * 2 : 4;
      v.snake = await newSnake(ctx, unit, len, shown);
      const others = supply(ctx, unit).filter((k) => k !== expected(unit, shown));
      const claimed = ctx.random() < 0.5 || !others.length ? expected(unit, shown) : ctx.pick(others);
      return { unit, len, shown, claimed, claimant: ctx.friend() };
    },
    async prepare(ctx, type) {
      if (type?.endsWith(':check')) ctx.claimant = ctx.facts.claimant;
      // "At the very end": the last empty place is shown.
      if (type?.endsWith(':predict')) ctx.stage.point?.(slotId(ctx.facts.len - 1));
    },
    questions: {
      [`${family}:do`]: (ctx) => ({ answer: feedSpec(ctx, ctx.v.snake, () => empty(ctx.v.snake).slice(0, 1)), check: () => !wrongAt(ctx.v.snake).length }),
      ...(long ? {} : { 'P3:recognize': (ctx) => pickSpec(ctx, ctx.facts.unit, ctx.facts.shown) }),
      [`${family}:predict`]: (ctx) => pickSpec(ctx, ctx.facts.unit, ctx.facts.len - 1),
      ...(long ? {} : {
        'P3:check': (ctx) => ({
          who: ctx.facts.claimant, claim: L().claimNext(name(ctx.facts.claimed)),
          answer: { kind: 'yesno' }, correct: ctx.facts.claimed === expected(ctx.facts.unit, ctx.facts.shown), say: (yes) => L().rightSay(yes),
        }),
      }),
    },
    async reveal(ctx, result) {
      const s = ctx.v.snake, f = ctx.facts;
      const kindOf = (id) => Number(String(id).split('-')[1]);
      if (result?.mine && result.value && result.type?.endsWith(':recognize')) await lay(ctx, s, f.shown, kindOf(result.value));
      else if (result?.mine && result.value && result.type?.endsWith(':predict')) await lay(ctx, s, f.len - 1, kindOf(result.value));
      else if (result?.type?.endsWith(':check')) await lay(ctx, s, f.shown, f.claimed);
      const byHand = result?.mine && result.type?.endsWith(':do') && !result.none;
      if (byHand && wrongAt(s).length) await letsCheck(ctx);
      if (wrongAt(s).length) await mend(ctx, s, ctx.shower());
      else if (!result || !(result.mine || ctx.agreed)) await ctx.anyone(L().pattern(s.cells.filter((k) => k !== null).map(name)));
      if (empty(s).length) await tell(ctx, 'together');
      await fillRest(ctx, s);
      ctx.claimant = null;
      await tell(ctx, 'snakeDone');
    },
  };
}

const events = {};
events['soft-patterns.snake'] = continueScene('P3');
events['soft-patterns.longer'] = continueScene('P5');

// One block in the snake is wrong (P4 recognize), or one is missing (P4 do).
events['soft-patterns.wrong'] = {
  async show(ctx) {
    const v = ctx.v;
    await clear(ctx, v.snake);
    await tell(ctx, 'wrongStart');
    v.snake = await newSnake(ctx, v.unit, 8, 8);
    // The wrong block or the gap is not at the very start, so the snake shows how it goes first.
    return { at: 2 + Math.floor(ctx.random() * 5) };
  },
  async prepare(ctx, type) {
    const s = ctx.v.snake, { at } = ctx.facts;
    if (type === 'P4:do') {
      ctx.stage.remove(cellId(s.row, at));
      s.cells[at] = null;
      await ctx.stage.add(slotId(at), '', s.row[at], { size: [26, 26], layer: 'things' });
      s.slots.push(at);
      await tell(ctx, 'gap');
    } else {
      // The block there is swapped for another kind.
      // It changes where it lies: nobody sees a block fly in, or it would give the answer away.
      const other = supply(ctx, s.unit).find((k) => k !== expected(s.unit, at));
      s.cells[at] = other;
      ctx.stage.change(cellId(s.row, at), P.solid(other, ctx.v.colour[other]));
      await tell(ctx, 'mixedUp');
    }
  },
  questions: {
    'P4:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ctx.v.snake.cells.map((_, i) => cellId(SNAKE, i)) },
      correct: cellId(SNAKE, ctx.facts.at), say: (id) => L().pickSay(name(ctx.v.snake.cells[Number(String(id).split('-')[1])])), pointAt: (id) => id,
    }),
    'P4:do': (ctx) => ({ answer: feedSpec(ctx, ctx.v.snake, () => empty(ctx.v.snake)), check: () => !wrongAt(ctx.v.snake).length && !empty(ctx.v.snake).length }),
  },
  async reveal(ctx, result) {
    const s = ctx.v.snake, { at } = ctx.facts;
    const who = ctx.shower();
    if (result?.type === 'P4:recognize' && result.mine && result.value && result.value !== cellId(SNAKE, at)) {
      // The block the child pointed at is looked at: it is right where it is.
      ctx.stage.point?.(result.value);
      await ctx.say(who, L().isRight);
    }
    if (result?.type === 'P4:do' && result.mine && !result.none && wrongAt(s).length) await letsCheck(ctx);
    if (wrongAt(s).length) await mend(ctx, s, ctx.shower());
    await fillRest(ctx, s);
    await tell(ctx, 'swapped');
  },
};

// Build the same snake again below (P2 do): the snake at the top is the plan.
events['soft-patterns.copy'] = {
  async show(ctx) {
    const v = ctx.v;
    await clear(ctx, v.snake);
    await tell(ctx, 'planStart');
    const len = v.older ? 6 : 4;
    // The plan is a snake of its own: AB, or for the older ones a trickier one.
    const unit = v.older ? ctx.pick(v.longUnits) : v.unit;
    v.plan = await newSnake(ctx, unit, len, len, PLAN);
    v.snake = await newSnake(ctx, unit, len, 0);
    await tell(ctx, 'copyBelow');
    return { unit, len };
  },
  questions: {
    'P2:do': (ctx) => ({ answer: feedSpec(ctx, ctx.v.snake, () => empty(ctx.v.snake).slice(0, 1)), check: () => !wrongAt(ctx.v.snake).length && !empty(ctx.v.snake).length }),
  },
  async reveal(ctx, result) {
    const s = ctx.v.snake, { unit } = ctx.facts;
    const byHand = result?.mine && !result.none;
    const wrong = wrongAt(s, unit);
    if (byHand && wrong.length) {
      await letsCheck(ctx);
      const who = ctx.shower();
      // Compared with the plan, block by block: the first is said, the rest swapped quietly.
      for (const [k, i] of wrong.entries()) {
        if (k === 0) { ctx.stage.point?.(cellId(PLAN, i)); await ctx.say(who, L().copyFix(name(expected(unit, i)))); }
        await lay(ctx, s, i, expected(unit, i), 250);
      }
    }
    await fillRest(ctx, s, unit);
    await tell(ctx, 'same');
    await clear(ctx, ctx.v.plan);
    ctx.v.plan = null;
  },
};

events['soft-patterns.jump'] = jumpScene;

// ---------- Arriving and going on

export default {
  activity: 'soft-patterns',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const older = ['big', 'school'].includes(ctx.plan.group);
    // AB of sphere and cube for the youngest; for the older ones any two of the three, and the third to tell apart.
    const pair = older ? [...KINDS].map((k) => [ctx.random(), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k).slice(0, 2) : [SPHERE, CUBE];
    const extra = KINDS.find((k) => !pair.includes(k));
    const [a, b] = pair;
    const colours = [0, 1, 2, 3, 4].map((c) => [ctx.random(), c]).sort((x, y) => x[0] - y[0]).map(([, c]) => c);
    ctx.v = {
      older, unit: pair, extra, colour: { [SPHERE]: colours[0], [CUBE]: colours[1], [CYLINDER]: colours[2] },
      // The trickier snakes: AAB, ABB, and for the older ones ABC with all three.
      longUnits: [[a, a, b], [a, b, b], ...(older ? [[a, b, extra]] : [])],
      snake: null, plan: null, jumps: 0, onMat: false, jumped: false,
    };
    ctx.v.tidy = async () => { await clear(ctx, ctx.v.snake); await clear(ctx, ctx.v.plan); };
    stage.backdrop();
    // The baskets with a block of the supply on top: the third kind for the older ones only.
    for (const [j, k] of KINDS.entries()) {
      if (!older && !pair.includes(k)) continue;
      await stage.add(`basket-${j}`, P.basket(k), BASKET[j], { size: SIZE.basket, layer: 'front', scale: 1.3 });
      await stage.add(candId(k), P.solid(k, ctx.v.colour[k]), CAND_AT(j), { size: SIZE.solid, layer: 'front' });
    }
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), PLAY_STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await v.tidy();
    if (!v.onMat) await Promise.all(ctx.roles.map((r) => stage.walk(ctx.character(r), ON_MAT[r] ?? ON_MAT.guest, 700)));
    await goOut(ctx, () => talk(ctx, 'moveOn'), asks(ctx));
  },
  events,
};
