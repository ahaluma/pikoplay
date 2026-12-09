// Over the ditch (content/model/activities.js): the pond, from Eulentour T2 "Über den Graben"
// (docs/station-plans.md, the ditch). The path past the pond ends at a ditch, and over there flowers bloom. The
// boards on the pile are carried to the meadow (carrying rotates, the player's character too). The friends
// compare two boards at the stick, lay the boards in a row, try which board reaches across, and walk over it;
// every step leaves a wet footprint on the board. The board stays as a bridge, and everybody walks on.
//
// Nobody judges an answer. Every answer plays out: the boards stay where the child pushes them until somebody
// pushes them flush; the board the child picks is tried first; a short board slips into the water and is fished
// out; a swapped row stays until somebody swaps the two; the footprints are counted again by hand (docs/concept.md,
// "Every answer counts").
import { CHARACTERS } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './ditch-lines.js';
import PHRASINGS from './ditch-phrasings.js';
import {
  OFF, HERE, THERE, EDGE, PILE, JUMBLE, STICK, ACROSS, WATER, FLOWERS, rowAt, GAP, printAt, stepAt, PICTURES as P, SIZE,
} from './ditch-scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];

const tell = (ctx, key, who = null, vars = {}) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const walk = (ctx, who, at, ms = 800) => ctx.stage.walk(ctx.character(who), at, ms);

// After an answer by doing (pushing the boards) nobody says the answer aloud, so the script says "Let's check."
// itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  if (ctx.checking) return;
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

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

// A board is carried to the ditch and laid across. A short one slips into the water and is fished out; then
// a longer one is tried. Returns when a board lies on both banks.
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
  await moveBoard(ctx, j, WATER, 'water', 400);
  await ctx.anyone(L().splash);
  // One says it is too short, the other fishes it out.
  const fisher = ctx.shower();
  await tell(ctx, 'tooShort', ctx.friend(fisher));
  await tell(ctx, 'fishOut', fisher);
  await walk(ctx, fisher, EDGE.here, 500);
  await moveBoard(ctx, j, JUMBLE[j % JUMBLE.length], 'jumble', 500);
  await Promise.all([walk(ctx, fisher, HERE[fisher], 600), walk(ctx, who, HERE[who], 600)]);
  await tell(ctx, 'longer');
  await tryBoard(ctx, longest(ctx));
}

// ---------- Footprints

const tall = (ctx, role) => CHARACTERS[ctx.character(role)]?.height ?? 200;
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

// ---------- The events

const events = {};

// Over there are many flowers, here only a few: where are more (N1 more recognize), where are fewer (N1 fewer
// recognize)? Somebody says: there are more here (N1 more check). (Eulentour graben.A1, drueben.A1)
events['cross-ditch.flowers'] = {
  async show(ctx) {
    await tell(ctx, 'lookFlowers');
    const side = ctx.random() < 0.7 ? 'there' : 'here';
    return { side, claimant: ctx.friend(), vars: { things: L().things.flowers } };
  },
  questions: {
    'N1-more:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ['flowers-here', 'flowers-there'] },
      correct: 'flowers-there', say: (id) => L().sideSay[id.split('-')[1]], pointAt: (id) => id,
    }),
    'N1-fewer:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: ['flowers-here', 'flowers-there'] },
      correct: 'flowers-here', say: (id) => L().sideSay[id.split('-')[1]], pointAt: (id) => id,
    }),
    'N1-more:check': (ctx) => ({
      who: ctx.facts.claimant, claim: L().claimMore[ctx.facts.side],
      before: async () => { ctx.stage.point?.(`flowers-${ctx.facts.side}`); },
      answer: { kind: 'yesno' }, correct: ctx.facts.side === 'there', say: (yes) => L().rightSay(yes),
    }),
  },
  async reveal(ctx, result) {
    if (result && !ctx.agreed) {
      // Somebody points at both sides.
      const who = ctx.shower();
      ctx.stage.point?.('flowers-here');
      await ctx.say(who, L().fewHere(ctx.v.flowers.here));
      ctx.stage.point?.('flowers-there');
    }
    await tell(ctx, 'goThere');
  },
};

// Two boards lie askew: push them to the stick (M1 do). They lie flush: which one is longer (M1 recognize)?
// Clearly different for the youngest, nearly the same later. (Eulentour ordnen.sehen, ordnen.gut)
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
    if (result?.type === 'M1:recognize') {
      // The board the child picked (or the one a friend said) is tried first.
      if (result.value) v.first = jOf(result.value);
      if (!ctx.agreed) {
        const who = ctx.shower();
        ctx.stage.point?.(boardId(long));
        await ctx.say(who, L().thisLonger);
      }
      if (v.first !== undefined) { ctx.stage.point?.(boardId(v.first)); await tell(ctx, 'tryFirst'); }
      return;
    }
    if (!(flush(ctx, top) && flush(ctx, bottom))) {
      // Still sticking out: somebody says so and pushes them to the stick.
      if (result?.mine) {
        await letsCheck(ctx);
        await ctx.say(ctx.shower(), L().sticksOut);
      }
      await Promise.all([toRow(ctx, top, 0), toRow(ctx, bottom, 1)]);
    }
    await tell(ctx, 'nowSee');
    ctx.stage.point?.(boardId(long));
    await ctx.anyone(L().thisLonger);
  },
};

// Somebody lays the boards in a row by length, sometimes with two swapped. Is the row right (M2 check)?
// (Eulentour ordnen.kurz, ordnen.dann, ordnen.lang)
events['cross-ditch.row'] = {
  async show(ctx) {
    const v = ctx.v, who = ctx.friend();
    await tell(ctx, 'iOrder', who);
    const order = v.boards.map((_, j) => j);
    const swapped = ctx.random() < 0.5;
    const pair = Math.floor(ctx.random() * (order.length - 1));
    if (swapped) [order[pair], order[pair + 1]] = [order[pair + 1], order[pair]];
    for (const [i, j] of order.entries()) await toRow(ctx, j, i, 0, 400);
    return { who, swapped, pair, order, vars: { things: L().things.boards } };
  },
  questions: {
    'M2:check': (ctx) => ({
      who: ctx.facts.who, claim: ctx.pick(L().rowClaim),
      answer: { kind: 'yesno' }, correct: !ctx.facts.swapped, say: (yes) => L().rowSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const { swapped, pair, order } = ctx.facts;
    if (!swapped) {
      if (result && !ctx.agreed) await tell(ctx, 'rowFits', ctx.shower());
      return;
    }
    // The two swapped boards are laid side by side and swapped.
    const who = result ? ctx.shower() : ctx.facts.who;
    const [x, y] = [order[pair], order[pair + 1]];
    ctx.stage.point?.(boardId(x));
    await ctx.say(who, L().swapped);
    await Promise.all([toRow(ctx, x, pair + 1), toRow(ctx, y, pair)]);
    await tell(ctx, 'nowRow', who);
  },
};

// Somebody says: this board reaches across. Is that right (M1 check)? It is tried: a short one slips into the
// water. Clearly too short for the youngest, only a little later. (Eulentour brett.kurze, brett.stimmt,
// brett.probieren, brett.zuKurz, brett.laenger, brett.liegt)
events['cross-ditch.across'] = {
  async show(ctx) {
    const v = ctx.v, near = ['big', 'school'].includes(ctx.plan.group);
    const short = near ? v.boards.length - 2 : 0;
    // The board the child chose when comparing is the one somebody is sure about; otherwise a short or the longest one.
    const claimed = v.first ?? (ctx.random() < 0.7 ? short : longest(ctx));
    return { claimed, claimant: ctx.friend(), vars: { things: L().things.boards } };
  },
  questions: {
    'M1:check': (ctx) => ({
      who: ctx.facts.claimant, claim: ctx.pick(ctx.facts.claimed === longest(ctx) ? L().claimLong : L().claimShort),
      before: async () => { ctx.stage.point?.(boardId(ctx.facts.claimed)); },
      answer: { kind: 'yesno' }, correct: reaches(ctx, ctx.facts.claimed), say: (yes) => L().reachSay(yes),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    // Whatever the child says, the board somebody named is tried; otherwise the one the child picked before,
    // otherwise the longest.
    let j = result ? ctx.facts.claimed : v.first;
    if (j === undefined || j === null) {
      await tell(ctx, 'longest');
      j = longest(ctx);
    } else await tell(ctx, 'letsTry');
    await tryBoard(ctx, j);
  },
};

// Everybody walks over the board and leaves wet footprints: how many steps was that (M5 apply)? Somebody counts
// them and sometimes skips one: is that right (N6 check)? Each friend needs a different number of steps.
// (Eulentour hinueber.vor, hinueber.schritte, hinueber.waren, hinueber.zaehle)
events['cross-ditch.cross'] = {
  async show(ctx) {
    const v = ctx.v;
    if (v.across === null) await tryBoard(ctx, longest(ctx));
    const n = v.width, first = ctx.friend();
    await tell(ctx, 'goFirst', first);
    const prints = await walkAcross(ctx, first, n);
    v.over.push(first);
    // Somebody counts them aloud for the check, and sometimes skips one.
    const skip = n >= 3 && ctx.random() < 0.5 ? 1 + Math.floor(ctx.random() * (n - 2)) : -1;
    return { n, first, prints, skip, claimant: ctx.friend(), shift: Math.floor(ctx.random() * 3), vars: { things: L().things.footprints } };
  },
  questions: {
    'M5:apply': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.n, ctx.facts.shift ?? 1, { min: 2, max: 7 }) },
      correct: ctx.facts.n, say: (x) => L().stepsSay(x), pointAt: () => ctx.facts.prints[0],
    }),
    'N6:check': (ctx) => {
      const { n, skip, prints, claimant } = ctx.facts, claimed = skip >= 0 ? n - 1 : n;
      return {
        who: claimant, claim: L().counted(claimed), vars: { n: claimed },
        before: async () => {
          let k = 0;
          for (const [j, id] of prints.entries()) {
            if (j === skip) continue;
            ctx.stage.point?.(id);
            await ctx.say(claimant, L().numbers[k++]);
          }
        },
        answer: { kind: 'yesno' }, correct: skip < 0, say: (yes) => L().rightSay(yes),
      };
    },
  },
  async reveal(ctx, result) {
    const v = ctx.v, { n, first, prints, skip } = ctx.facts;
    const counted = result?.type === 'N6:check' ? skip < 0 : result?.correct;
    if (!result) await ctx.anyone(L().were(n));
    else if (!(ctx.agreed && counted)) {
      // Counted again, footprint by footprint (by hand after "Let's check.").
      const who = ctx.shower();
      // One friend says what went wrong, the other counts again.
      if (result.type === 'N6:check' && skip >= 0) await ctx.say(ctx.friend(who), L().skipped);
      await tell(ctx, 'iCount', who);
      await ctx.count(who, prints);
      await ctx.say(who, L().were(n));
    }
    await tell(ctx, 'dry');
    dry(ctx, prints);
    // A second friend needs another number of steps over the same board.
    const second = friends(ctx).find((r) => r !== first);
    if (second) {
      // Who is taller takes bigger steps, and so fewer; the same height, either. Where the plank leaves no
      // room for that (three steps cannot become two, five not six), the second one only says the number.
      const taller = Math.sign(tall(ctx, second) - tall(ctx, first));
      const m = n === 5 ? 4 : n === 3 ? 4 : taller > 0 ? n - 1 : taller < 0 ? n + 1 : ctx.random() < 0.5 ? n - 1 : n + 1;
      const ids = await walkAcross(ctx, second, m);
      v.over.push(second);
      const fits = taller === 0 || (m < n) === (taller > 0);
      await ctx.say(second, !fits ? L().mySteps(m) : m > n ? L().smallSteps(m) : L().bigSteps(m));
      dry(ctx, ids);
    }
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
