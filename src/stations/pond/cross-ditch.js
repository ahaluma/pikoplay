// The board over the ditch (station 3b of the flow of 10 December 2026, plans/grober-verlauf-stationen.md).
// The problem: we want to get across dry, and a board has to lie on both banks. The child's sub-task: which board
// is longer (M1: push both to the stick, or pick the longer one, or say whether the guest's board reaches). The
// board the child picks, or the guest's, is tried first: a short one slips into the water, and the guest fishes it
// out. Piko brings it together: "The long board lies here and there. It holds." Everybody walks across.
//
// A short visit: arrive with one line, the two boards are just there side by side, the maths, one closing line,
// leave. The flowers are a station of their own (pick-flowers.js); sorting the boards by length and the
// footprints are gone (the flow: neither solves the problem).
//
// When the board the child picked is too short, the levels down help within the visit: the guest says a board
// has to lie on both sides and the child picks again; then both boards are pushed to the stick; then the long one
// is tried. For the oldest the two boards are nearly the same length.
//
// Piko as teacher (plans/pond-teacher-report.md, section B): the guest makes every claim (right about half the
// time), tries things first, notices what does not fit and names its own mistake once the world has shown it.
import { TEACHER, PARTNER } from '../../core/cast.js';
import { takeUp } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { LINES } from './ditch-lines.js';
import PHRASINGS from './ditch-phrasings.js';
import { OFF, HERE, THERE, EDGE, JUMBLE, STICK, ACROSS, WATER, FLOWERS, rowAt, GAP, stepAt, PICTURES as P, SIZE } from './ditch-scene.js';

const L = () => linesFor(LINES);

// at: what the speaker points at (src/play/visit.js, ctx.say).
const tell = (ctx, key, who = null, vars = {}, at = null) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t, { at }) : ctx.anyone(t, undefined, { at });
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend(piko(ctx)));
// One of several wordings (a list is picked); a sentence the speaker says of themselves stays with them.
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v, at = null) => ctx.say(guest(ctx), one(ctx, v), { keep: true, at });
const pikoSays = (ctx, v, at = null) => ctx.say(piko(ctx), one(ctx, v), { keep: true, at });
const walk = (ctx, who, at, ms = 800) => ctx.stage.walk(ctx.character(who), at, ms);

// ---------- The boards

// Boards are known by their place in length, 0 the shortest. Only the longest reaches across the ditch.
const boardId = (j) => `board-${j}`;
const jOf = (id) => Number(id.split('-')[1]);
const longest = (ctx) => ctx.v.boards.length - 1;
const lenOf = (ctx, j) => ctx.v.boards[j].len;
const reaches = (ctx, j) => lenOf(ctx, j) > GAP;

async function moveBoard(ctx, j, at, where, ms = 450) {
  ctx.v.boards[j].at = where;
  await ctx.stage.move(boardId(j), at, ms);
}
// A board lies in row i at the stick (flush), or off is how far its left end lies from the stick.
const rowSpot = (ctx, j, i, off = 0) => { const p = rowAt(i, lenOf(ctx, j)); return { x: p.x + off, y: p.y }; };
const flush = (ctx, j) => ctx.v.boards[j].at === 'row' && !ctx.v.boards[j].off;
async function toRow(ctx, j, i, off = 0, ms = 450) {
  const b = ctx.v.boards[j];
  b.row = i;
  b.off = off;
  await moveBoard(ctx, j, rowSpot(ctx, j, i, off), 'row', ms);
}

// A board is carried to the ditch and laid across. A short one slips into the water; the guest notices it is too
// short and fishes it out, and the longest is tried. Returns when a board lies on both banks.
async function tryBoard(ctx, j, { then = true } = {}) {
  const v = ctx.v, who = ctx.brings('boards');
  await walk(ctx, who, EDGE.here, 700);
  await moveBoard(ctx, j, ACROSS, 'across', 500);
  if (reaches(ctx, j)) {
    v.across = j;
    await tell(ctx, 'liesOn');
    await walk(ctx, who, HERE[who], 600);
    return true;
  }
  v.splashed = true;
  await moveBoard(ctx, j, WATER, 'water', 400);
  await ctx.anyone(L().splash);
  const g = guest(ctx);
  await guestSays(ctx, L().tooShort);
  await guestSays(ctx, L().fishOut);
  await walk(ctx, g, EDGE.here, 500);
  await moveBoard(ctx, j, JUMBLE[j % JUMBLE.length], 'jumble', 500);
  await Promise.all([walk(ctx, g, HERE[g], 600), who === g ? null : walk(ctx, who, HERE[who], 600)]);
  if (!then) return false;
  await pikoSays(ctx, L().longest);
  return tryBoard(ctx, longest(ctx));
}

// Somebody walks over the board to the other side.
async function walkAcross(ctx, who) {
  await walk(ctx, who, EDGE.here, 600);
  for (let j = 0; j < 3; j++) await walk(ctx, who, stepAt(j, 3), 300);
  await walk(ctx, who, EDGE.there, 300);
  await walk(ctx, who, THERE[who], 600);
}

// Everybody walks over; the player's character last.
async function crossAll(ctx) {
  for (const r of [...ctx.roles.filter((x) => x !== 'player'), 'player']) await walkAcross(ctx, r);
}

// ---------- The events

const events = {};

// Two boards lie askew: push them to the stick (M1 do). They lie flush: we need the longer board for the ditch,
// which one shall we take (M1 recognize)? Clearly different for the youngest, only a little different later (begin). The board
// the child picks is tried first at the ditch. (Eulentour ordnen.sehen, ordnen.gut)
events['cross-ditch.compare'] = {
  async show(ctx) {
    const [a, b] = [0, longest(ctx)];
    const [top, bottom] = ctx.random() < 0.5 ? [a, b] : [b, a];
    await tell(ctx, 'stickHere', null, {}, 'stick');
    await toRow(ctx, top, 0, 54, 500);
    await toRow(ctx, bottom, 1, 18, 500);
    return { top, bottom, vars: { things: L().things.boards } };
  },
  async prepare(ctx, type) {
    if (type === 'M1:do') return;
    // To say which is longer, they lie flush first.
    const { top, bottom } = ctx.facts;
    await Promise.all([toRow(ctx, top, 0), toRow(ctx, bottom, 1)]);
  },
  questions: {
    'M1:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => [ctx.facts.top, ctx.facts.bottom].filter((j) => !flush(ctx, j)).map(boardId), targets: () => ['stick'],
        until: () => flush(ctx, ctx.facts.top) && flush(ctx, ctx.facts.bottom),
        onFeed: async (id) => { const j = jOf(id); await toRow(ctx, j, ctx.v.boards[j].row, 0, 300); },
      },
      check: () => flush(ctx, ctx.facts.top) && flush(ctx, ctx.facts.bottom),
    }),
    'M1:recognize': (ctx) => {
      const { top, bottom } = ctx.facts;
      return {
        answer: { kind: 'pick', ids: [boardId(top), boardId(bottom)] },
        correct: boardId(Math.max(top, bottom)), say: (id) => L().boardSay[jOf(id) === top ? 0 : 1], pointAt: (id) => id,
      };
    },
  },
  async reveal(ctx, result) {
    const v = ctx.v, { top, bottom } = ctx.facts, long = Math.max(top, bottom);
    if (result?.type === 'M1:recognize' && result.value) {
      // The board the child picked is the one we take: it is tried first at the ditch, where the result is said.
      v.first = jOf(result.value);
      v.firstMine = !!result.mine;
      await tell(ctx, 'tryFirst', null, {}, { it: boardId(v.first) });
      return;
    }
    if (!(flush(ctx, top) && flush(ctx, bottom))) {
      // Still sticking out: Piko says so and pushes them to the stick.
      if (result?.mine) await ctx.lookTogether();
      await pikoSays(ctx, L().sticksOut);
      await Promise.all([toRow(ctx, top, 0), toRow(ctx, bottom, 1)]);
    }
    await tell(ctx, 'nowSee');
    await pikoSays(ctx, L().thisLonger, boardId(long));
  },
};

// The guest: "This one will reach for sure. Right?" (M1 check), about the long board or a short one, half and
// half. Whatever the child says, the guest's board is tried: a short one slips into the water. Without the
// question, the board the child picked when comparing is tried first. Result: "The long board reaches across."
// Clearly too short for the youngest, only a little later. (Eulentour brett.kurze, brett.stimmt,
// brett.probieren, brett.zuKurz, brett.laenger, brett.liegt)
events['cross-ditch.across'] = {
  async show(ctx) {
    return { vars: { things: L().things.boards } };
  },
  questions: {
    // The board the child picked is tried without a claim; the guest claims only about a board nobody chose.
    'M1:check': (ctx) => {
      if (ctx.v.first !== undefined) return null;
      // The guest claims about the long board or a short one, half and half.
      const claimed = (ctx.facts.claimed ??= ctx.guestRight() ? longest(ctx) : 0);
      return {
        who: guest(ctx), claim: ctx.pick(claimed === longest(ctx) ? L().claimLong : L().claimShort),
        claimAt: boardId(claimed),
        answer: { kind: 'yesno' }, correct: reaches(ctx, claimed), say: (yes) => L().reachSay(yes),
      };
    },
  },
  async reveal(ctx, result) {
    const v = ctx.v, claimed = result ? ctx.facts.claimed : undefined;
    let j = claimed ?? v.first;
    if (j === undefined) {
      await tell(ctx, 'longest');
      j = longest(ctx);
    } else await tell(ctx, 'letsTry');
    if (claimed === undefined && v.first !== undefined && v.firstMine && !reaches(ctx, j)) {
      // The board the child picked is too short. The levels down, help within the visit. Level 1: the guest says
      // what a board needs, and the child picks again (not scored).
      await tryBoard(ctx, j, { then: false });
      await guestSays(ctx, L().bothSides);
      const ids = v.boards.map((_, k) => boardId(k));
      const again = await ctx.stage.answer({ kind: 'pick', ids, wait: 15000 });
      if (again) { await ctx.say('player', one(ctx, L().thatBoard), { at: again }); await pikoSays(ctx, takeUp(ctx, again)); }
      let k = again ? jOf(again) : longest(ctx);
      if (k !== longest(ctx)) {
        // Level 2: both boards to the stick, side by side; the longer one sticks out.
        await ctx.lookTogether();
        await pikoSays(ctx, L().toStick);
        await Promise.all([toRow(ctx, 0, 0), toRow(ctx, longest(ctx), 1)]);
        await pikoSays(ctx, L().thisLonger, boardId(longest(ctx)));
        k = longest(ctx);
      }
      // Level 3: it is tried.
      await tryBoard(ctx, k);
      await pikoSays(ctx, L().reachResult);
      return;
    }
    await tryBoard(ctx, j);
    if (claimed !== undefined && !reaches(ctx, claimed)) await guestSays(ctx, L().thoughtReach, { it: boardId(claimed) });
    await pikoSays(ctx, L().reachResult);
  },
};


export default {
  activity: 'cross-ditch',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // Two boards side by side: clearly different for the youngest, only a little too short from the big group on,
    // and nearly the same length for the oldest (the level up).
    const lens = ctx.plan.group === 'school' ? [2.0, 2.6] : ctx.plan.group === 'big' ? [1.9, 3.0] : [1.0, 3.0];
    ctx.v = { boards: lens.map((len) => ({ len, at: 'jumble', row: null, off: 0 })), across: null };
    stage.backdrop();
    await stage.add('stick', P.stick(), STICK, { size: SIZE.stick, layer: 'things' });
    // Flowers bloom over there; nobody talks about them here.
    const ft = FLOWERS.there;
    for (let i = 0; i < 8; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      await stage.add(`flower-t${i}`, P.flower(i), { x: ft.x - ft.rx + 30 + col * ((2 * ft.rx - 60) / 3) + (row % 2) * 40, y: ft.y - ft.ry + 20 + row * 46 }, { size: SIZE.flower, layer: 'things' });
    }
    // The two boards lie on the meadow, side by side and a little askew, in an order that comes from chance.
    const order = ctx.random() < 0.5 ? [0, 1] : [1, 0];
    for (const [k, j] of order.entries()) await stage.add(boardId(j), P.plank(lens[j]), JUMBLE[k], { size: SIZE.plank(lens[j]), layer: 'things' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), HERE[r], 1400 + i * 250)));
    await tell(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    if (v.across === null) await tryBoard(ctx, longest(ctx));
    await crossAll(ctx);
    await tell(ctx, 'closing');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: OFF.right.y }, 2600)));
  },
  events,
};
