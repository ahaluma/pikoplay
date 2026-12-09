// Feeding the ducks (content/model/activities.js): the script that stages every event of the activity.
// The friends arrive at the bank, somebody brought bread, the ducks swim over. What happens next follows the
// state model; the controller decides which questions go to the child (src/play/visit.js).
//
// What the pond trains, kept simple: how many ducks, counting each once, one piece of bread for each duck,
// what happens while some ducks are under water, and (from five) ducks landing or flying away. The child does
// the work with their own hands: puts the bread out, feeds the ducks, fetches more from the bag.
//
// Piko as teacher (decided 9 December 2026, plans/pond-teacher-report.md): every question is a practical problem
// that is tried out in the world. The child's number becomes pieces on the board, crumbs, or the divers we wait
// for. Piko asks, takes up the answer without a verdict, invites the child to count together and says the result
// after every answer ("Five ducks, five pieces. One for each."). The guest fetches and puts out the bread, makes
// every claim (right about half the time, ctx.guestRight()), notices what does not fit, and names its own
// mistake once the world has shown it. Piko never claims anything.
import { language, SOURCE } from '../../core/languages.js';
import { TEACHER, PARTNER } from '../../core/cast.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, SIZE, BAG, BAGS, BOARD, STAND, OFFSTAGE, OUT_AGAIN, water, farOut, atBank, boardPlace } from './scene.js';
import { wantsOne } from '../story.js';

const SWIM = 900, FLY = 1100;

// What the friends say, in the language that holds (lines.js).
const L = () => LINES[language()] ?? LINES[SOURCE];

// ---------- Helpers

// The story lines (lines.js): a string, a list (one is picked) or a table by age group; the form for one
// listener or several ({Look|Look}, {Schau|Schaut}).
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };
function text(ctx, key) {
  let v = L()[key];
  if (v && !Array.isArray(v) && typeof v === 'object') {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  if (Array.isArray(v)) v = ctx.pick(v);
  return listeners(ctx, v);
}
const listeners = (ctx, t) => t.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_, one, more) => (ctx.roles.length > 2 ? more : one));

// Somebody (the least talkative friend, or `who`) says a story line.
const tell = (ctx, key, who = null) => (who ? ctx.say(who, text(ctx, key)) : ctx.anyone(text(ctx, key)));

// The friend who speaks for the bread: the one who brought it, or (when the player's character brought it,
// which only asks) the friend who talked about it on arrival.
const host = (ctx) => (ctx.pond.broughtBag === 'player' ? (ctx.pond.host ??= ctx.friend()) : ctx.pond.broughtBag);

// A short conversation (lines.js): 'a' is `a`, 'b' another friend ('b?' is left out when there is none, and
// 'b' is then `a` again), 'p' the player's character, which only asks.
async function talk(ctx, key, a = ctx.friend()) {
  const b = ctx.roles.filter((r) => r !== 'player' && r !== a)[0] ?? null;
  for (const [slot, line] of ctx.pick(L()[key])) {
    if (slot === 'b?' && !b) continue;
    const who = slot === 'p' ? 'player' : slot === 'a' ? a : b ?? a;
    await ctx.say(who, listeners(ctx, line));
  }
}

// Three number cards around n, never below `min`; where n sits among them comes from the facts.
export function numberCards(n, shift, { min = 0, max = 20 } = {}) {
  let start = Math.max(min, n - shift);
  if (start + 2 > max) start = Math.max(min, max - 2);
  return [start, start + 1, start + 2];
}

const newId = (ctx, kind) => `${kind}-${(ctx.pond.next += 1)}`;
const sky = (x) => ({ x, y: -80 });

// Adds a duck flying in from the sky to a place on the water.
async function landDuck(ctx, at, { picture = 'duck', layer = 'things' } = {}) {
  const id = newId(ctx, 'duck');
  await ctx.stage.add(id, PICTURES.flying(), sky(at.x + 200), { size: SIZE.flying, layer });
  await ctx.stage.move(id, at, FLY);
  ctx.stage.change(id, PICTURES[picture]());
  return id;
}

async function flyAway(ctx, ids) {
  await Promise.all(ids.map((id, i) => { ctx.stage.change(id, PICTURES.flying()); return ctx.stage.move(id, sky(1700 + i * 40), FLY); }));
  for (const id of ids) ctx.stage.remove(id);
}

// Moves the ducks to places (all at the same time).
const swimTo = (ctx, ids, places, ms = SWIM) => Promise.all(ids.map((id, i) => ctx.stage.move(id, places[i], ms)));

// Makes the pond show exactly n ducks: new ones land where there is room, extra ones fly away; the others stay.
async function ducksOnPond(ctx, n) {
  const p = ctx.pond;
  if (p.ducks.length > n) await flyAway(ctx, p.ducks.splice(n));
  for (const id of p.ducks) ctx.stage.show(id, true);
  // Already there: everyone stays where they are.
  if (p.ducks.length === n) return;
  const places = water(n - p.ducks.length, n + 5, placesOf(ctx, p.ducks));
  p.ducks.push(...(await Promise.all(places.map((at) => landDuck(ctx, at)))));
}

// The ducks are far out when the friends arrive, and swim over, each to its own place with space around it.
async function ducksFarOut(ctx, n) {
  const p = ctx.pond, far = farOut(n);
  for (let i = 0; i < n; i++) {
    const id = newId(ctx, 'duck');
    await ctx.stage.add(id, PICTURES.duck(), far[i], { size: SIZE.duck, layer: 'things' });
    p.ducks.push(id);
  }
}
const ducksSwimOver = (ctx) => swimTo(ctx, ctx.pond.ducks, water(ctx.pond.ducks.length, ctx.pond.ducks.length), 1800);

const placesOf = (ctx, ids) => ids.map((id) => ctx.stage.where(id)).filter(Boolean);

// ---------- Who does what (docs/concept.md, "Who says what")

// Piko asks, takes up, invites to count, counts along and says the result. The guest fetches, puts out, claims,
// notices and names its own mistake. Without one of them (never at the pond), another friend.
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
// One of several wordings (a list is picked), for one listener or several.
const one = (ctx, v) => listeners(ctx, Array.isArray(v) ? ctx.pick(v) : v);
// The guest notices something or speaks of itself: the sentence stays with the guest.
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });

// The child counts, Piko counts along (every tap anywhere is the next one), and Piko says the total next.
async function countTogether(ctx, ids) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids);
}

// ---------- Bread and crumbs

// The pieces are cut in geometric shapes (the user, 9 December 2026): only how they look, never asked about.
// Crumbs (after the feeding) are the same shapes, smaller.
function piece(ctx) {
  const p = ctx.pond, svg = PICTURES.bread(p.shape++);
  return p.food === 'crumbs' ? `<g transform="scale(.7)">${svg}</g>` : svg;
}

// Bread on the board: puts pieces from the bag until there are n (at most 15). from: where a new piece starts
// (the bag, or where the child let it go).
async function breadOnBoard(ctx, n, from = BAG) {
  const p = ctx.pond;
  n = Math.max(0, Math.min(15, n));
  while (p.board.length > n) { const id = p.board.pop(); await ctx.stage.move(id, BAG, 300); ctx.stage.remove(id); }
  while (p.board.length < n) {
    const id = newId(ctx, 'bread');
    await ctx.stage.add(id, piece(ctx), from, { size: SIZE.bread, layer: 'front' });
    await ctx.stage.move(id, boardPlace(p.board.length), 320);
    p.board.push(id);
  }
}

// One piece of bread from the board to a duck; the duck eats it. piece: the one the child took, otherwise
// the last one on the board.
async function feed(ctx, duck, id = null) {
  const p = ctx.pond;
  if (!p.board.length || p.fed.has(duck)) return false;
  const take = p.board.includes(id) ? id : p.board.at(-1);
  p.board.splice(p.board.indexOf(take), 1);
  p.fed.add(duck);
  await ctx.stage.move(take, ctx.stage.where(duck), 400);
  ctx.stage.remove(take);
  ctx.stage.nod?.(duck);
  // It has eaten and swims out again, to a free place away from the bank. The feeding goes on meanwhile.
  const at = water(1, p.next + p.fed.size, [...p.away.values(), ...placesOf(ctx, p.ducks.filter((d) => !p.away.has(d)))], OUT_AGAIN)[0];
  p.away.set(duck, at);
  p.swimming.push(ctx.stage.move(duck, at, SWIM));
  return true;
}

// The ducks that have not eaten yet come to the bank and wait there in a row, left to right as they were.
async function comeToBank(ctx) {
  const waiting = hungry(ctx).sort((a, b) => ctx.stage.where(a).x - ctx.stage.where(b).x);
  await swimTo(ctx, waiting, atBank(waiting.length));
}

const hungry = (ctx) => ctx.pond.ducks.filter((d) => !ctx.pond.fed.has(d));

// The child feeds the ducks waiting at the bank: drags a piece from the board to a duck, or taps a piece and
// then a duck, or just taps a duck (docs/concept.md, "Moving things"). A duck that has eaten swims out again;
// only those still waiting at the bank are destinations and glow. Nobody did anything for a while: the friends
// feed the ducks that are still waiting, as long as there is bread.
async function feeding(ctx) {
  const p = ctx.pond;
  if (!p.board.length || !hungry(ctx).length) return;
  await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...p.board], targets: () => hungry(ctx), onFeed: (id, duck) => feed(ctx, duck, id), until: () => !p.board.length || !hungry(ctx).length });
  for (const d of hungry(ctx)) if (p.board.length) await feed(ctx, d);
  await Promise.all(p.swimming.splice(0));
}

// The ending of every bread and crumb question: what lies on the board is handed out, and the world shows how it
// fits. A duck still waits: the guest notices, the child counts the ducks with Piko, and more is fetched. A piece
// is left: the guest notices, the ducks are counted, and it is kept for later. Then Piko says the result, the
// same sentence whatever was answered ("Five ducks, five pieces. One for each."). If the guest's claim was wrong
// (ctx.pond.mistake), the guest names it after the count and fetches what is missing itself.
async function handOut(ctx) {
  const p = ctx.pond, n = p.ducks.length;
  p.fed.clear();
  p.away.clear();
  await Promise.all([comeToBank(ctx), ctx.say(piko(ctx), text(ctx, 'feedNow'))]);
  await feeding(ctx);
  let counted = false;
  const countDucks = async () => {
    await countTogether(ctx, p.ducks);
    await pikoSays(ctx, L().ducks(n));
    counted = true;
    if (p.mistake) await guestSays(ctx, L().mistake[p.mistake]);
  };
  if (hungry(ctx).length) {
    for (const d of hungry(ctx)) ctx.stage.point?.(d);
    await guestSays(ctx, L().noticeWaiting(hungry(ctx).length));
    await countDucks();
    if (p.mistake) {
      // The guest's own mistake: the guest fetches what is missing.
      await guestSays(ctx, L().getMore(hungry(ctx).length));
      await breadOnBoard(ctx, hungry(ctx).length);
      await feeding(ctx);
    }
    // The child fetches more from the bag and feeds them; the guest helps when nothing happens for a while.
    for (let round = 0; round < 3 && hungry(ctx).length; round++) {
      for (const d of hungry(ctx)) ctx.stage.point?.(d);
      await guestSays(ctx, L().fetchMore);
      await ctx.stage.answer({ kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(p.shape), max: 10, wait: 15000, onPut: (at) => breadOnBoard(ctx, p.board.length + 1, at ?? BAG) });
      if (!p.board.length) {
        await guestSays(ctx, L().getMore(hungry(ctx).length));
        await breadOnBoard(ctx, hungry(ctx).length);
      }
      await feeding(ctx);
    }
    if (hungry(ctx).length) {
      await guestSays(ctx, L().getMore(hungry(ctx).length));
      await breadOnBoard(ctx, hungry(ctx).length);
      for (const d of hungry(ctx)) await feed(ctx, d);
      await Promise.all(p.swimming.splice(0));
    }
  }
  if (p.board.length) {
    const left = p.board.length;
    await guestSays(ctx, L().noticeLeft(left));
    if (!counted) await countDucks();
    await pikoSays(ctx, L().resultLeft(n, p.food, left));
    await guestSays(ctx, L().keepIt);
    await breadOnBoard(ctx, 0);
  } else {
    if (!counted) await tell(ctx, 'eaten', guest(ctx));
    await pikoSays(ctx, L().result(n, p.food));
  }
  p.mistake = null;
}

// Crumbs after the feeding: the guest puts out as many as were said, and they are handed out.
async function crumbs(ctx, k) {
  const p = ctx.pond;
  p.food = 'crumbs';
  await guestSays(ctx, L().putOutCrumbs(k));
  await breadOnBoard(ctx, k);
  await handOut(ctx);
}

const pluralDucks = (n) => L().ducks(n);
// What the child said: a number, a yes or no, or null when nothing was answered.
const said = (result) => result?.value ?? null;

// ---------- The events

// "How many ducks?" or the bread question first: whichever of the two comes first among the child's open
// questions (placement questions first, then goals). When it is a bread question (how many pieces, put them
// out, is it enough), "how many ducks" is not asked, neither of the child nor among the friends: the bread
// question is the practical problem itself (docs/concept.md), and the child's number of ducks would answer it.
const BREAD = /^(N8-same|N5)-\d+:(apply|check)$/;
const DUCKS = /^(N6-\d+:(recognize|apply)|N4-\d+:do)$/;
function breadWanted(ctx) {
  const first = [...(ctx.plan.anchorQuestions ?? []), ...(ctx.plan.questions ?? [])].find((q) => !ctx.asked.includes(q) && (BREAD.test(q) || DUCKS.test(q)));
  return Boolean(first && BREAD.test(first));
}

const events = {};

// How many ducks are there? The guest is about to fetch bread, one piece for each duck: the child's number
// (or the bag the child picks, or the ducks the child counts) becomes the bread on the board, and the feeding
// shows how it fits (plans/pond-teacher-report.md, A1).
events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    const n = ctx.world.ducks, shift = Math.floor(ctx.random() * 3);
    // The three bags Piko brought: n-1, n and n+1 pieces, in an order that comes from the facts.
    const bags = numberCards(n, shift, { min: 1, max: 12 });
    return { n, shift, bags };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    if (type === 'N6:apply') {
      await pikoSays(ctx, L().bagsBrought);
      for (const [i, k] of f.bags.entries()) await ctx.stage.add(`bread-bag-${i}`, PICTURES.breadBag(k), BAGS[i], { size: SIZE.breadBag, layer: 'front' });
      return;
    }
    // Why we need to know: the guest is about to fetch the bread (the question never comes from nowhere).
    if (type) await guestSays(ctx, L().getBreadEach);
  },
  questions: {
    'N6:recognize': (ctx, f = ctx.facts) => (breadWanted(ctx) ? null : { vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    // Which bag has one piece for each duck? Only the child picks a bag; the bags are not there otherwise.
    'N6:apply': (ctx, f = ctx.facts) => (breadWanted(ctx) ? null : {
      childOnly: true, answer: { kind: 'pick', ids: f.bags.map((_, i) => `bread-bag-${i}`) },
      correct: `bread-bag-${f.bags.indexOf(f.n)}`, say: () => L().thisBag, pointAt: (v) => v,
    }),
    // Counting along (docs/concept.md, "Counting by hand"): every tap anywhere is the next duck; counted to the end.
    'N4:do': (ctx) => (breadWanted(ctx) ? null : { answer: { kind: 'countAlong', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.counted === ctx.pond.ducks.length }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts;
    if (result?.type === 'N6:apply') {
      const i = f.bags.findIndex((_, j) => `bread-bag-${j}` === result.value);
      const k = i >= 0 ? f.bags[i] : f.bags[1];
      await guestSays(ctx, L().emptyBag);
      for (const [j] of f.bags.entries()) if (j !== i) ctx.stage.remove(`bread-bag-${j}`);
      await breadOnBoard(ctx, k, BAGS[Math.max(0, i)]);
      ctx.stage.remove(`bread-bag-${i}`);
      p.given = true;
      return;
    }
    if (result?.type === 'N4:do') {
      await pikoSays(ctx, L().ducks(f.n));
      await guestSays(ctx, L().putOutThen(f.n));
      await breadOnBoard(ctx, f.n);
      p.given = true;
      return;
    }
    // How many ducks: the number the child said is the number of pieces the guest puts out, whatever it was.
    // Asked among the friends, Piko's answer only says how many there are; the bread scene asks the child.
    const v = said(result);
    if (result?.mine && typeof v === 'number') {
      await guestSays(ctx, L().putOutN(v));
      await breadOnBoard(ctx, v);
      p.given = true;
    }
  },
};

// One piece of bread for each duck. How many pieces do we need (the child's number goes on the board)? Or the
// child puts the bread out; or the guest puts some out first and says how many, or that it is enough. Then the
// child feeds the ducks, and the ending shows how it fits (handOut). When the child already gave the number
// (how many ducks, which bag, a duck landed), nothing more is asked here: the feeding shows it.
events['feed-ducks.bread'] = {
  async show(ctx) {
    const p = ctx.pond, n = p.ducks.length;
    p.food = 'pieces';
    // A duck landed before the feeding and the child said how many pieces we need now.
    if (p.need != null) {
      await guestSays(ctx, L().putOutN(p.need));
      await breadOnBoard(ctx, p.need);
      p.need = null;
      p.given = true;
    }
    // The guest's claim: right about half the time (ctx.guestRight()). Wrong, one piece is missing.
    const right = ctx.guestRight();
    return { n, right, bread: right ? n : n - 1, enough: text(ctx, 'claimEnough') };
  },
  async prepare(ctx, type) {
    const f = ctx.facts, p = ctx.pond;
    if (p.given) return;
    // Asked how many pieces we need, or putting them out: the question itself says "one piece for each duck",
    // so the lead-in only opens the bag; the board stays empty for the child.
    if (type === 'N8-same:apply' || type === 'N5:apply') return tell(ctx, 'breadTime', host(ctx));
    // A wrong count may also be one too many.
    if (type === 'N5:check' && !f.right && ctx.random() < 0.5) f.bread = f.n + 1;
    // Piko says the rule, the guest tries first.
    await pikoSays(ctx, text(ctx, 'onePieceEach'));
    await guestSays(ctx, L().tryFirst);
    await breadOnBoard(ctx, f.bread);
    f.tried = true;
  },
  questions: {
    'N8-same:apply': (ctx) => (ctx.pond.given || ctx.facts.tried ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.n, Math.floor(ctx.random() * 3), { min: 1, max: 11 }) }, correct: ctx.facts.n, say: (v) => L().pieces(v) }),
    'N5:apply': (ctx) => (ctx.pond.given || ctx.facts.tried ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(ctx.pond.shape), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }, check: (v) => v === ctx.facts.n }),
    // The guest claims; it asks the child for help (src/play/visit.js).
    'N5:check': (ctx, f = ctx.facts) => (ctx.pond.given ? null
      : { claim: L().claimPieces(f.n), vars: { n: f.n, things: L().words.bread(f.n) }, answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => L().right(v) }),
    'N8-same:check': (ctx, f = ctx.facts) => (ctx.pond.given ? null
      : { claim: f.enough, answer: { kind: 'yesno' }, correct: f.bread >= f.n, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts, type = result?.type, v = said(result);
    // How many pieces we need: the number that was said goes on the board, whatever it was.
    if (type === 'N8-same:apply' && typeof v === 'number') {
      await guestSays(ctx, L().putOutN(v));
      await breadOnBoard(ctx, v);
    }
    // A claim the child doubted: count together, and the guest puts it right.
    if (type === 'N5:check' && v === false) {
      await countTogether(ctx, [...p.board]);
      await pikoSays(ctx, L().pieces(p.board.length));
      if (p.board.length !== f.n) {
        await guestSays(ctx, L().mistake.miscounted);
        await guestSays(ctx, p.board.length < f.n ? L().getMore(f.n - p.board.length) : L().putBack(p.board.length - f.n));
        await breadOnBoard(ctx, f.n);
      }
    } else if (type === 'N8-same:check' && v === false) {
      await countTogether(ctx, p.ducks);
      await pikoSays(ctx, L().breadAndDucks(p.board.length, f.n));
      if (p.board.length < f.n) {
        await guestSays(ctx, L().mistake.guessed);
        await guestSays(ctx, L().getMore(f.n - p.board.length));
        await breadOnBoard(ctx, f.n);
      }
    } else if (['N5:check', 'N8-same:check'].includes(type) && v === true && !result.spec.correct) {
      // The child went along with a wrong claim: what the guest claimed happens, and the world shows it.
      p.mistake = type === 'N5:check' ? 'miscounted' : 'guessed';
    }
    // Nothing on the board yet (nothing asked, nothing answered): the guest tries first.
    if (!p.board.length) {
      await guestSays(ctx, L().tryFirst);
      await breadOnBoard(ctx, f.bread);
    }
    await handOut(ctx);
    p.given = false;
  },
};

// Some ducks dive for the crumbs. We wait until they are all back up. While they are under water: how many dived
// (ages 3 and 4: one or two dive), how many are we still waiting for, how many are there in all, and is the
// guest's claim right? The divers always come back up one by one at the end (plans/pond-teacher-report.md, A3).
events['feed-ducks.dive'] = {
  async show(ctx) {
    const p = ctx.pond, n = p.ducks.length;
    const small = young(ctx);
    const k = Math.min(n - 1, 1 + Math.floor(ctx.random() * (small ? 2 : 3)));
    const ids = p.ducks.slice(0, k), m = n - k;
    // The guest's claims, right about half the time: how many dived (one off when wrong), and how many ducks
    // there are in all (the divers forgotten when wrong).
    const right = ctx.guestRight();
    const off = k === 1 ? 1 : k === 3 ? -1 : ctx.pick([-1, 1]);
    const glance = right ? k : k + off;
    const claim = right ? n : m;
    await tell(ctx, 'watch');
    for (const id of ids) ctx.stage.change(id, PICTURES.diving());
    await ctx.stage.wait(500);
    await talk(ctx, 'whatAreTheyDoing');
    // Under water, not gone: the child sees them down there, through the water (decided 9 December 2026).
    for (const id of ids) ctx.stage.change(id, PICTURES.under());
    // Why we ask: we wait until they all come back up.
    await tell(ctx, 'watchThem');
    return { n, k, m, ids, glance, claim, young: small };
  },
  questions: {
    'N2:recognize': ({ facts: f }) => ({ answer: { kind: 'number', options: [1, 2, 3], dots: true, digits: false }, correct: f.k, say: (v) => L().dived(v) }),
    'N2:check': ({ facts: f }) => ({ claim: L().claimDived(f.glance), vars: { n: f.glance }, answer: { kind: 'yesno' }, correct: f.glance === f.k, say: (v) => L().right(v) }),
    'N15:predict': ({ facts: f }) => (f.young ? null : { vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: numberCards(f.k, 1, { min: 1 }) }, correct: f.k, say: (v) => L().underWater(v) }),
    'N7:predict': ({ facts: f }) => (f.young ? null : { answer: { kind: 'number', options: numberCards(f.n, 1, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N7:check': ({ facts: f }) => (f.young ? null : { claim: L().claimCrumbs(f.claim, f.claim === f.n), vars: { n: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, p = ctx.pond, type = result?.type, v = said(result);
    // How many in all: every duck gets a crumb once they are all back up. The crumbs are as many as were said
    // (or as the guest claimed); a doubt is counted first.
    if (type === 'N7:predict' || type === 'N7:check') {
      let k = type === 'N7:predict' ? v : f.claim;
      if (type === 'N7:check' && v === true && f.claim !== f.n) p.mistake = 'forgot';
      await surface(ctx);
      if (type === 'N7:check' && v === false) {
        await countTogether(ctx, p.ducks);
        await pikoSays(ctx, L().ducks(f.n));
        k = f.n;
      }
      await crumbs(ctx, typeof k === 'number' ? k : f.claim);
      return;
    }
    // How many dived, how many are we waiting for: we wait for the number that was said (or that the guest
    // claimed). The divers come up one by one; the world shows whether it fits.
    const wait = type === 'N2:check' ? (v === true ? f.glance : null) : typeof v === 'number' ? v : null;
    if (wait !== null) await guestSays(ctx, L().waitFor(wait));
    if (type === 'N2:check' && v === true && f.glance !== f.k) p.mistake = 'miscounted';
    const fits = await surface(ctx, wait);
    if (!fits) {
      await countTogether(ctx, f.ids);
      await pikoSays(ctx, L().dived(f.k));
      if (p.mistake) await guestSays(ctx, L().mistake[p.mistake]);
    }
    p.mistake = null;
    await pikoSays(ctx, type === 'N15:predict' ? L().topUnderAll(f.m, f.k, f.n) : L().divedResult(f.k));
  },
};

// The divers come back up one by one. wait: how many we wait for. Too few: the guest says they are all back,
// and then another one comes up. Too many: the guest still waits. Returns whether it fit.
async function surface(ctx, wait = null) {
  const f = ctx.facts;
  for (const [i, id] of f.ids.entries()) {
    if (wait !== null && i === wait && i > 0) await guestSays(ctx, L().allBack);
    await ctx.stage.wait(700);
    ctx.stage.change(id, PICTURES.duck());
    ctx.stage.point?.(id);
    if (wait !== null && i === wait && i > 0) await guestSays(ctx, L().anotherOne);
  }
  if (wait === null) return false;
  if (wait > f.k) { await ctx.stage.wait(900); await guestSays(ctx, L().stillOne); return false; }
  if (wait < f.k) return false;
  await guestSays(ctx, L().allBack);
  return true;
}

// From five: ducks land or fly away. Every duck gets bread: before the feeding the newcomers need pieces too,
// after it each one gets a crumb (or a goodbye crumb). The child's number is the bread or the crumbs.
events['feed-ducks.land'] = {
  async show(ctx) {
    const n = ctx.world.ducks, delta = ctx.next.ducks - n, k = Math.abs(delta), total = ctx.next.ducks;
    // What is about to happen, so the question has a reason (docs/concept.md, "The story comes first").
    // Ducks only fly away once they are fed (the state model); newcomers come before or after the feeding.
    await tell(ctx, `${delta < 0 ? 'leaving' : ctx.world.fed ? 'landingFed' : 'landing'}${k === 1 ? 'One' : ''}`);
    // The ducks land or fly away first, so every question and every claim is about what everybody just saw.
    ctx.facts = { k, up: delta > 0, total };
    await change(ctx);
    // The guest's claim, right about half the time; wrong, one off (never fewer than one).
    const off = total <= 1 ? 1 : ctx.pick([-1, 1]);
    const food = ctx.world.fed ? 'crumbs' : 'pieces';
    // The practical problem: every duck gets bread (before the feeding) or a crumb (after it, a goodbye crumb
    // when some flew away).
    await pikoSays(ctx, L().eachGets[delta < 0 ? 'goodbye' : food]);
    return { n, k, up: delta > 0, total, food, claim: ctx.guestRight() ? total : total + off };
  },
  questions: {
    // One lands or flies away: one more, one fewer. Two or more: adding and taking away (decided 9 December 2026).
    'N9-more:recognize': (ctx) => (ctx.facts.up && ctx.facts.k === 1 ? { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    // One more duck before the feeding: one more piece of bread is needed (decided 9 December 2026).
    'N9-more:apply': (ctx) => (ctx.facts.up && ctx.facts.k === 1 && !ctx.world.fed ? { vars: { n: ctx.facts.total }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: (v) => L().pieces(v) } : null),
    'N9-fewer:recognize': (ctx) => (!ctx.facts.up && ctx.facts.k === 1 ? { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    'N16:apply': (ctx) => (ctx.facts.up && ctx.facts.k >= 2 ? { vars: { m: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, ctx.facts.k % 3, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    'N16:check': (ctx) => (ctx.facts.up && ctx.facts.k >= 2 ? { claim: L().claimNowCrumbs(ctx.facts.claim, ctx.facts.food), vars: { m: ctx.facts.n, k: ctx.facts.k, n: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v) } : null),
    'N17:apply': (ctx) => (!ctx.facts.up && ctx.facts.k >= 2 ? { vars: { n: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    'N17:check': (ctx) => (!ctx.facts.up && ctx.facts.k >= 2 ? { claim: L().claimNowCrumbs(ctx.facts.claim, ctx.facts.food), vars: { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v) } : null),
  },
  async reveal(ctx, result) {
    if (!result) return;
    const p = ctx.pond, f = ctx.facts, v = said(result), check = result.type.endsWith(':check');
    let k = check ? f.claim : v;
    if (check && v === false) {
      // A doubt: the ducks are counted together first.
      await countTogether(ctx, p.ducks);
      await pikoSays(ctx, L().ducks(f.total));
      k = f.total;
    } else if (check && v === true && f.claim !== f.total) p.mistake = 'miscounted';
    if (typeof k !== 'number') return;
    // Before the feeding: the child's number is the pieces we need, handed out in the bread scene. Among the
    // friends it only says how many there are; the bread scene asks the child.
    if (!ctx.world.fed) {
      if (result.mine) p.need = k;
      p.mistake = null;
      return;
    }
    await crumbs(ctx, k);
  },
};

// Ducks land or fly away.
async function change(ctx) {
  const f = ctx.facts, p = ctx.pond;
  if (f.up) {
    // New ducks land where there is room, away from the ones already there.
    for (const at of water(f.k, f.total + 5, placesOf(ctx, p.ducks))) p.ducks.push(await landDuck(ctx, at));
  } else await flyAway(ctx, p.ducks.splice(p.ducks.length - f.k));
}

// ---------- Arriving and leaving

const young = (ctx) => ['little', 'middle'].includes(ctx.plan.group);

export default {
  activity: 'feed-ducks',
  // From five: ducks land or fly away. Younger children do not get that scene at all.
  leaveOut: (ctx, event) => event === 'feed-ducks.land' && young(ctx),
  // One duck lands or flies away for a child who practises one more or one fewer, two for adding and taking away.
  prefer: (ctx, options, world) => {
    // The child's number of ducks is on the board: the feeding comes next, so that it shows how that number
    // fits before more ducks land.
    if (ctx.pond.given && !world.fed && options.some((o) => o.event !== 'feed-ducks.land')) options = options.filter((o) => o.event !== 'feed-ducks.land');
    const one = wantsOne(ctx, 'feed-ducks.land', ['N9-more', 'N9-fewer'], ['N16', 'N17']);
    if (one === null) return options;
    return options.filter((o) => o.event !== 'feed-ducks.land' || (Math.abs(o.state.world.ducks - world.ducks) === 1) === one);
  },
  // The words the questions fill in, per language: things, singular, figure (src/play/visit.js).
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  // The pond's own wording of the questions whose shared wording fits another scene (phrasings.js).
  phrasings: PHRASINGS,
  // Question types the activity lists that this script does not stage, and why. The tests hold every other
  // type to a staging.
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // shape: the shape of the next piece of bread; food: pieces or crumbs; given: the child's number is on the
    // board; need: the pieces we need after a duck landed; mistake: the guest's claim was wrong and went through.
    ctx.pond = { ducks: [], board: [], fed: new Set(), away: new Map(), swimming: [], next: 0, shape: Math.floor(ctx.random() * 6), food: 'pieces', given: false, need: null, mistake: null };
    stage.backdrop();
    const where = { player: STAND[0], piko: STAND[1], guest: STAND[2] };
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFFSTAGE, r);
    await stage.add('board', PICTURES.board(), BOARD, { size: SIZE.board, layer: 'back' });
    await stage.add('bag', PICTURES.bag(), BAG, { size: SIZE.bag, layer: 'back' });
    stage.show('board', false);
    stage.show('bag', false);
    // The ducks are far out on the pond when the friends arrive: what is said about them can be seen.
    await ducksFarOut(ctx, ctx.world.ducks);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), where[r], 1400 + i * 250)));
    // Arriving: a real conversation first (Eulentour ankommen.*), then the ducks swim over and look hungry.
    // Bringing the bread rotates through everybody, the player's character too. It only asks, so when it
    // brought the bread, the friends say so and it asks ("Shall I get the bread out?").
    const brings = ctx.brings('bread');
    ctx.pond.broughtBag = brings;
    await talk(ctx, brings === 'player' ? 'arriveMine' : 'arrive', host(ctx));
    stage.show('board', true);
    stage.show('bag', true);
    await Promise.all([ducksSwimOver(ctx), tell(ctx, 'comeOver', ctx.friend(host(ctx)))]);
    await tell(ctx, 'hungry');
  },
  async end(ctx) {
    const { stage } = ctx;
    await talk(ctx, 'goodbye');
    await swimTo(ctx, ctx.pond.ducks, farOut(ctx.pond.ducks.length), 1800);
    stage.show('board', false);
    stage.show('bag', false);
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: 1800 + i * 120, y: STAND[0].y }, 1400)));
  },
  events,
};
