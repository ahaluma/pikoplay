// Over the ditch (content/model/activities.js): the pond, from Eulentour T2 "Über den Graben"
// (docs/station-plans.md, the ditch). The path past the pond ends at a ditch, and over there flowers bloom. The
// boards on the pile are carried to the meadow (carrying rotates, the player's character too). The friends
// compare two boards at the stick, lay the boards in a row, try which board reaches across, and walk over it;
// every step leaves a wet footprint on the board. The board stays as a bridge, and everybody walks on.
//
// Piko as teacher (decided 9 December 2026, plans/pond-teacher-report.md, section B): every question is a
// practical problem that plays out in the world, and the result is said after every answer. The guest makes every
// claim (right about half the time, ctx.guestRight()), tries things first, notices what does not fit and names its
// own mistake once the world has shown it. Piko asks, invites the child to count or look together, and says the
// result; she never claims anything. A big bunch is picked where there are more flowers; the board the child picks
// is tried first and a short one slips into the water; the guest takes the last board of its row; the guest steps
// in the footprints with the child's number of steps.
import { TEACHER, PARTNER } from '../../core/cast.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './ditch-lines.js';
import PHRASINGS from './ditch-phrasings.js';
import {
  OFF, HERE, THERE, EDGE, PILE, JUMBLE, STICK, ACROSS, WATER, FLOWERS, rowAt, GAP, printAt, stepAt, PICTURES as P, SIZE,
} from './ditch-scene.js';

const L = () => linesFor(LINES);

const tell = (ctx, key, who = null, vars = {}) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend(piko(ctx)));
// One of several wordings (a list is picked); a sentence the speaker says of themselves stays with them.
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });
// The child counts, Piko counts along (every tap anywhere is the next one); the total is said next.
async function countTogether(ctx, ids) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids);
}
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

// Somebody carries a board from the pile to the meadow. Carrying rotates, the player's character too.
async function carry(ctx, j, k) {
  const v = ctx.v, who = ctx.brings('boards');
  if (who === 'player' && !v.playerCarried) { v.playerCarried = true; await talk(ctx, 'carryMine'); }
  else if (who !== 'player' && !v.carried) await tell(ctx, 'carry', who);
  v.carried = true;
  await walk(ctx, who, { x: PILE[0].x + 40, y: HERE.piko.y }, 600);
  await Promise.all([moveBoard(ctx, j, JUMBLE[k], 'jumble', 600), walk(ctx, who, { x: JUMBLE[k].x, y: HERE.piko.y }, 600)]);
  await walk(ctx, who, HERE[who], 600);
}

// A board is carried to the ditch and laid across. A short one slips into the water; the guest notices it is too
// short and fishes it out, and the longest is tried. Returns when a board lies on both banks.
async function tryBoard(ctx, j) {
  const v = ctx.v, who = ctx.brings('boards');
  await walk(ctx, who, EDGE.here, 700);
  await moveBoard(ctx, j, ACROSS, 'across', 500);
  if (reaches(ctx, j)) {
    v.across = j;
    await tell(ctx, 'liesOn');
    await walk(ctx, who, HERE[who], 600);
    return;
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
  await pikoSays(ctx, L().longest);
  await tryBoard(ctx, longest(ctx));
}

// ---------- Footprints

const printId = (who, j) => `print-${who}-${j}`;
// Somebody walks over the board; with prints, every step leaves a wet footprint.
async function walkAcross(ctx, who, n, prints = true) {
  const ids = [];
  await walk(ctx, who, EDGE.here, 600);
  for (let j = 0; j < n; j++) {
    await walk(ctx, who, stepAt(j, n), 300);
    if (prints) {
      await ctx.stage.add(printId(who, j), P.print(), printAt(j, n), { size: SIZE.print, layer: 'things' });
      ids.push(printId(who, j));
    }
  }
  await walk(ctx, who, EDGE.there, 300);
  await walk(ctx, who, THERE[who], 600);
  return ids;
}
const dry = (ctx, ids) => { for (const id of ids) ctx.stage.remove(id); };

// The guest steps in the footprints with x steps. Too few: the guest stops on the board ("I'm not across yet!");
// too many: the guest is across and steps on the grass ("Oh, I'm already across."). Returns whether x fitted;
// stepOn() takes the rest of the steps after the footprints were counted.
async function stepIn(ctx, x, n) {
  const g = guest(ctx);
  await walk(ctx, g, EDGE.here, 600);
  for (let j = 0; j < Math.min(x, n); j++) await walk(ctx, g, stepAt(j, n), 350);
  const rest = async () => {
    for (let j = Math.min(x, n); j < n; j++) await walk(ctx, g, stepAt(j, n), 350);
    await walk(ctx, g, EDGE.there, 300);
  };
  if (x < n) {
    await guestSays(ctx, L().notYet);
    return { fits: false, rest };
  }
  await walk(ctx, g, EDGE.there, 300);
  for (let j = n; j < x; j++) await walk(ctx, g, { x: EDGE.there.x + 40 * (j - n + 1), y: EDGE.there.y }, 300);
  await guestSays(ctx, x > n ? L().already : L().made);
  return { fits: x === n, rest: async () => {} };
}

// ---------- The events

const events = {};

// We want to pick a big bunch of flowers: where are more (N1 more recognize)? We leave the side with fewer alone
// (N1 fewer recognize, the only place in the game that trains it). The guest: there are more here, let's pick
// here (N1 more check). The side the child chose is tried: here the bunch stays tiny. Result: "Over there are
// more flowers." (Eulentour graben.A1, drueben.A1)
events['cross-ditch.flowers'] = {
  async show(ctx) {
    await tell(ctx, 'lookFlowers');
    await guestSays(ctx, L().wantBunch);
    return { vars: { things: L().things.flowers } };
  },
  questions: {
    'N1-more:recognize': () => ({
      answer: { kind: 'pick', ids: ['flowers-here', 'flowers-there'] },
      correct: 'flowers-there', say: (id) => L().sideSay[id.split('-')[1]], pointAt: (id) => id,
    }),
    'N1-fewer:recognize': () => ({
      answer: { kind: 'pick', ids: ['flowers-here', 'flowers-there'] },
      correct: 'flowers-here', say: (id) => L().sideSay[id.split('-')[1]], pointAt: (id) => id,
    }),
    'N1-more:check': (ctx) => {
      // The guest's claim: right ("more over there") or wrong ("more here"), half and half.
      const side = (ctx.facts.side ??= ctx.guestRight() ? 'there' : 'here');
      return {
        who: guest(ctx), claim: one(ctx, L().claimMore[side]),
        before: async () => { ctx.stage.point?.(`flowers-${side}`); },
        answer: { kind: 'yesno' }, correct: side === 'there', say: (yes) => L().rightSay(yes),
      };
    },
  },
  async reveal(ctx, result) {
    const g = guest(ctx), v = ctx.v;
    // Where the guest goes picking: the side the child said has more, the side the guest claimed when the
    // child agreed, or the other side from the one the child leaves alone.
    let pickHere = null, fewer = false;
    if (result?.value != null) {
      const side = typeof result.value === 'string' ? result.value.split('-')[1] : result.value ? ctx.facts.side : null;
      if (result.type === 'N1-fewer:recognize') { fewer = true; pickHere = side === 'there'; } else if (side) pickHere = side === 'here';
    }
    if (pickHere) {
      // The guest starts picking here: there is hardly anything.
      if (fewer) await guestSays(ctx, L().pickHere);
      await walk(ctx, g, { x: FLOWERS.here.x, y: HERE[g].y }, 600);
      ctx.stage.point?.('flowers-here');
      await guestSays(ctx, fewer ? L().hardlyAny : L().tinyBunch);
      await walk(ctx, g, HERE[g], 600);
    } else if (pickHere === false) {
      if (fewer) await guestSays(ctx, L().leaveHere);
      await guestSays(ctx, L().needAcross);
    } else if (result?.mine && result.value === false) await ctx.lookTogether();
    // Piko shows both sides and says the result.
    ctx.stage.point?.('flowers-here');
    await pikoSays(ctx, L().fewHere(v.flowers.here));
    ctx.stage.point?.('flowers-there');
    await pikoSays(ctx, fewer ? L().fewerHere : L().moreThere);
    await tell(ctx, 'goThere');
  },
};

// Two boards lie askew: push them to the stick (M1 do). They lie flush: we need the longer board for the ditch,
// which one shall we take (M1 recognize)? Clearly different for the youngest, nearly the same later. The board
// the child picks is tried first at the ditch. (Eulentour ordnen.sehen, ordnen.gut)
events['cross-ditch.compare'] = {
  async show(ctx) {
    const v = ctx.v, near = ['big', 'school'].includes(ctx.plan.group);
    const [a, b] = near ? [v.boards.length - 3, v.boards.length - 2] : [0, longest(ctx)];
    const [top, bottom] = ctx.random() < 0.5 ? [a, b] : [b, a];
    await tell(ctx, 'stickHere');
    ctx.stage.point?.('stick');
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
      ctx.stage.point?.(boardId(v.first));
      await tell(ctx, 'tryFirst');
      return;
    }
    if (!(flush(ctx, top) && flush(ctx, bottom))) {
      // Still sticking out: Piko says so and pushes them to the stick.
      if (result?.mine) await ctx.lookTogether();
      await pikoSays(ctx, L().sticksOut);
      await Promise.all([toRow(ctx, top, 0), toRow(ctx, bottom, 1)]);
    }
    await tell(ctx, 'nowSee');
    ctx.stage.point?.(boardId(long));
    await pikoSays(ctx, L().thisLonger);
  },
};

// The guest lays the boards in a row from short to long, and two are swapped about half the time: "The last one
// is the longest. Right?" (M2 check). The guest takes the last board; where two are swapped it notices one that
// is shorter than the one before, and the two are swapped back. Result: "Each board is longer than the one
// before." (Eulentour ordnen.kurz, ordnen.dann, ordnen.lang)
events['cross-ditch.row'] = {
  async show(ctx) {
    const v = ctx.v;
    await guestSays(ctx, L().iOrder);
    const order = v.boards.map((_, j) => j);
    const swapped = !ctx.guestRight();
    const pair = Math.floor(ctx.random() * (order.length - 1));
    if (swapped) [order[pair], order[pair + 1]] = [order[pair + 1], order[pair]];
    for (const [i, j] of order.entries()) await toRow(ctx, j, i, 0, 400);
    return { swapped, pair, order, vars: { things: L().things.boards } };
  },
  questions: {
    'M2:check': (ctx) => ({
      who: guest(ctx), claim: ctx.pick(L().rowClaim),
      answer: { kind: 'yesno' }, correct: !ctx.facts.swapped, say: (yes) => L().rowSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const { swapped, pair, order } = ctx.facts;
    if (result?.mine && result.value === false) await ctx.lookTogether();
    if (swapped) {
      // The guest goes along the row and finds one shorter than the one before; the two are swapped.
      const [x, y] = [order[pair], order[pair + 1]];
      ctx.stage.point?.(boardId(y));
      await guestSays(ctx, L().shorterThanBefore);
      await Promise.all([toRow(ctx, x, pair + 1), toRow(ctx, y, pair)]);
      await guestSays(ctx, L().mistakeRow);
    }
    ctx.stage.point?.(boardId(longest(ctx)));
    await guestSays(ctx, L().takeLast);
    await pikoSays(ctx, L().rowFits);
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
      const near = ['big', 'school'].includes(ctx.plan.group);
      const claimed = (ctx.facts.claimed ??= ctx.guestRight() ? longest(ctx) : near ? ctx.v.boards.length - 2 : 0);
      return {
        who: guest(ctx), claim: ctx.pick(claimed === longest(ctx) ? L().claimLong : L().claimShort),
        before: async () => { ctx.stage.point?.(boardId(claimed)); },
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
    await tryBoard(ctx, j);
    if (claimed !== undefined && !reaches(ctx, claimed)) await guestSays(ctx, L().thoughtReach);
    await pikoSays(ctx, L().reachResult);
  },
};

// Piko walks across first and leaves wet footprints. The guest wants to step exactly in the footprints: how many
// steps does it need (M5 apply)? Or the guest counts them aloud, sometimes skipping one or counting one twice,
// and says how many steps it needs (N6 check). The guest walks that many steps; if it does not fit, the footprints
// are counted together. Result: "Four footprints, four steps." (Eulentour hinueber.vor, hinueber.schritte,
// hinueber.waren, hinueber.zaehle)
events['cross-ditch.cross'] = {
  async show(ctx) {
    const v = ctx.v;
    if (v.across === null) await tryBoard(ctx, longest(ctx));
    const n = v.width, first = piko(ctx);
    await pikoSays(ctx, L().goFirst);
    const prints = await walkAcross(ctx, first, n);
    v.over.push(first);
    await guestSays(ctx, L().stepInPrints);
    return { n, first, prints, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.footprints } };
  },
  questions: {
    'M5:apply': (ctx) => ({
      who: guest(ctx),
      answer: { kind: 'number', options: numberCards(ctx.facts.n, ctx.facts.shift ?? 1, { min: 2, max: 7 }) },
      correct: ctx.facts.n, say: (x) => L().stepsSay(x), pointAt: () => ctx.facts.prints[0],
    }),
    'N6:check': (ctx) => {
      // The guest counts right, or skips one, or counts one twice (typical mistakes), half and half.
      const f = ctx.facts;
      if (f.slip === undefined) Object.assign(f, ctx.guestRight() ? { slip: null, at: -1 } : { slip: ctx.random() < 0.5 ? 'skipped' : 'twice', at: 1 + Math.floor(ctx.random() * (f.n - 2)) });
      const { n, slip, at, prints } = f, claimed = slip === 'skipped' ? n - 1 : slip === 'twice' ? n + 1 : n;
      return {
        who: guest(ctx), claim: L().needSteps(claimed), vars: { n: claimed },
        before: async () => {
          let k = 0;
          for (const [j, id] of prints.entries()) {
            if (slip === 'skipped' && j === at) continue;
            const times = slip === 'twice' && j === at ? 2 : 1;
            for (let t = 0; t < times; t++) {
              ctx.stage.point?.(id);
              await ctx.say(guest(ctx), L().numbers[k++], { keep: true });
            }
          }
          await ctx.say(guest(ctx), L().counted(claimed), { keep: true });
        },
        answer: { kind: 'yesno' }, correct: !slip, say: (yes) => L().rightSay(yes),
      };
    },
  },
  async reveal(ctx, result) {
    const v = ctx.v, { n, prints } = ctx.facts, g = guest(ctx);
    // How many steps the guest takes: the child's number, or the guest's own count.
    let x = n;
    if (result?.type === 'M5:apply' && typeof result.value === 'number') x = result.value;
    if (result?.type === 'N6:check') x = ctx.facts.slip === 'skipped' ? n - 1 : ctx.facts.slip === 'twice' ? n + 1 : n;
    if (result?.mine && result.value === false) await ctx.lookTogether();
    const { fits, rest } = await stepIn(ctx, x, n);
    if (!fits) {
      // The footprints are counted together, and the guest names its own counting mistake.
      await countTogether(ctx, prints);
      await pikoSays(ctx, L().counted(n));
      if (result?.type === 'N6:check' && ctx.facts.slip) await guestSays(ctx, L().mistakeCount[ctx.facts.slip]);
      await rest();
    }
    await walk(ctx, g, THERE[g], 600);
    if (!v.over.includes(g)) v.over.push(g);
    await pikoSays(ctx, L().printsSteps(n));
    await tell(ctx, 'dry');
    dry(ctx, prints);
    await crossAll(ctx);
  },
};

// Everybody still on this side walks over; the player's character last, when a friend calls.
async function crossAll(ctx) {
  const v = ctx.v;
  for (const r of ctx.roles.filter((x) => x !== 'player' && !v.over.includes(x))) { await walkAcross(ctx, r, v.width, false); v.over.push(r); }
  if (!v.over.includes('player')) {
    await tell(ctx, 'nowYou', v.over.find((r) => r !== 'player') ?? null);
    await walkAcross(ctx, 'player', v.width, false);
    v.over.push('player');
  }
}

// ---------- Arriving and going on

export default {
  activity: 'cross-ditch',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // Three boards for the youngest, four from the big group on: only the longest reaches across. The middle
    // one of four is only a little too short.
    const lens = ['big', 'school'].includes(ctx.plan.group) ? [1.0, 1.5, 1.9, 3.0] : [1.0, 1.5, 3.0];
    const here = 2 + Math.floor(ctx.random() * 2), there = Math.max(2 * here, 6 + Math.floor(ctx.random() * 3));
    ctx.v = {
      boards: lens.map((len) => ({ len, at: 'pile', row: null, off: 0 })), width: ctx.world?.width ?? 4,
      flowers: { here, there }, across: null, over: [], carried: false, playerCarried: false,
    };
    stage.backdrop();
    await stage.add('stick', P.stick(), STICK, { size: SIZE.stick, layer: 'things' });
    // The flowers: a few here by the ditch, many over there. Tap areas over both.
    const fh = FLOWERS.here, ft = FLOWERS.there;
    for (let i = 0; i < here; i++) await stage.add(`flower-h${i}`, P.flower(i + 1), { x: fh.x - fh.rx + 12 + (i * (2 * fh.rx - 24)) / Math.max(1, here - 1), y: fh.y }, { size: SIZE.flower, layer: 'things' });
    for (let i = 0; i < there; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      await stage.add(`flower-t${i}`, P.flower(i), { x: ft.x - ft.rx + 30 + col * ((2 * ft.rx - 60) / 3) + (row % 2) * 40, y: ft.y - ft.ry + 20 + row * 46 }, { size: SIZE.flower, layer: 'things' });
    }
    await stage.add('flowers-here', '', fh, { size: [fh.rx, fh.ry], layer: 'front' });
    await stage.add('flowers-there', '', ft, { size: [ft.rx, ft.ry], layer: 'front' });
    for (const [j, b] of ctx.v.boards.entries()) await stage.add(boardId(j), P.plank(b.len), PILE[ctx.v.boards.length - 1 - j], { size: SIZE.plank(b.len), layer: 'things' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), HERE[r], 1400 + i * 250)));
    // The path ends at the ditch; over there flowers bloom (Eulentour graben.A*, graben.B*).
    await talk(ctx, 'arrive');
    // The boards are carried to the meadow, in a jumble (never already in order).
    const spots = [[1, 0, 2, 3], [2, 1, 0, 3], [0, 2, 1, 3]][Math.floor(ctx.random() * 3)];
    for (const j of ctx.v.boards.keys()) await carry(ctx, j, spots[j]);
    await tell(ctx, 'mixedUp');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    if (v.across === null) await tryBoard(ctx, longest(ctx));
    await crossAll(ctx);
    // Over there (Eulentour drueben.*): the board stays as a bridge, and the path goes on.
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: OFF.right.y }, 2600)));
  },
  events,
};
