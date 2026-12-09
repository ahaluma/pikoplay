// Feeding the ducks (content/model/activities.js): the script that stages every event of the activity.
// The friends arrive at the bank, somebody brought bread, the ducks swim over. What happens next follows the
// state model; the controller decides which questions go to the child (src/play/visit.js).
//
// What the pond trains, kept simple: how many ducks, counting each once, one piece of bread for each duck,
// what happens while some ducks are under water, and (from five) ducks landing or flying away. The child does
// the work with their own hands: puts the bread out, feeds the ducks, fetches more from the bag.
//
// Nobody judges an answer. Every answer plays out, and afterwards somebody shows how it is (docs/concept.md,
// "Every answer counts").
import { language, SOURCE } from '../../core/languages.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, SIZE, BAG, BOARD, STAND, OFFSTAGE, OUT_AGAIN, water, farOut, atBank, boardPlace } from './scene.js';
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

// Bread on the board: puts pieces from the bag until there are n. from: where a new piece starts (the bag, or
// where the child let it go).
async function breadOnBoard(ctx, n, from = BAG) {
  const p = ctx.pond;
  while (p.board.length > n) { const id = p.board.pop(); await ctx.stage.move(id, BAG, 300); ctx.stage.remove(id); }
  while (p.board.length < n) {
    const id = newId(ctx, 'bread');
    await ctx.stage.add(id, PICTURES.bread(), from, { size: SIZE.bread, layer: 'front' });
    await ctx.stage.move(id, boardPlace(p.board.length), 320);
    p.board.push(id);
  }
}

// One piece of bread from the board to a duck; the duck eats it. piece: the one the child took, otherwise
// the last one on the board.
async function feed(ctx, duck, piece = null) {
  const p = ctx.pond;
  if (!p.board.length || p.fed.has(duck)) return false;
  const id = p.board.includes(piece) ? piece : p.board.at(-1);
  p.board.splice(p.board.indexOf(id), 1);
  p.fed.add(duck);
  await ctx.stage.move(id, ctx.stage.where(duck), 400);
  ctx.stage.remove(id);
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

// After an answer, how it is: nothing more when a friend already agreed with the child; otherwise the one
// whose turn it is to check counts it out. Nobody says right or wrong (docs/concept.md, "Every answer counts").
// One friend proposes to count and the other counts: a friend other than the counter, and not the one whose
// claim is counted (nobody checks their own); with nobody else there, the counter says it.
const proposer = (ctx, counter) => ctx.roles.find((r) => r !== 'player' && r !== counter && r !== ctx.claimant) ?? counter;

async function confirmOrCount(ctx, result, ids, text) {
  if (ctx.agreed) return;
  const who = ctx.shower();
  if (result?.mine && result.correct) {
    ctx.stage.nod?.(ctx.character(who));
    await ctx.say(who, text);
    return;
  }
  // After the child's answer (ctx.checking), the counting is the check itself.
  if (!ctx.checking) await ctx.say(proposer(ctx, who), L().letUsCount);
  await ctx.count(who, ids);
  await ctx.say(who, text);
}

const pluralDucks = (n) => L().ducks(n);

// Where are more ducks, on top or under the water? The child answers with a tap on a duck of that group; any duck
// of the group with more is right. A friend answering for the group points at one of them.
function moreWhere(ducks, f) {
  const under = (id) => f.ids.includes(id);
  const more = f.m > f.k ? ducks.filter((d) => !under(d)) : f.ids;
  return {
    correct: more[0], check: (v) => more.includes(v), pointAt: (v) => v,
    say: (v) => (under(v) ? L().moreUnder : L().moreOnTop),
  };
}

// ---------- The events

const events = {};

events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    // Why we count: the bread (the question never comes from nowhere).
    await tell(ctx, 'whyCount', host(ctx));
    return { n: ctx.world.ducks, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': ({ facts: f }) => ({ vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N6:apply': ({ facts: f }) => ({ answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }), dots: true }, correct: f.n, say: pluralDucks }),
    // Counting along (docs/concept.md, "Counting by hand"): every tap anywhere is the next duck; counted to the end.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.counted === ctx.pond.ducks.length }),
  },
  async reveal(ctx, result) {
    // "Each one tapped once" only when it is true; otherwise somebody counts.
    if (result?.mine && result.type === 'N4:do' && result.correct) {
      await ctx.say(ctx.shower(), L().eachTappedOnce(ctx.facts.n));
      return;
    }
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.n));
  },
};

// One piece of bread for each duck. How many pieces do we need (the child's number goes on the board)? Or the
// child puts the bread out; or a friend puts some out and says how many, or that it is enough. Then the child
// feeds the ducks, and fetches more from the bag while some are still waiting.
events['feed-ducks.bread'] = {
  async show(ctx) {
    const n = ctx.pond.ducks.length;
    // After "How many pieces do we need now?" (a duck landed), as many pieces are put out as the child said.
    const bread = Math.max(1, Math.min(10, ctx.pond.need ?? ctx.world.bread));
    // A friend other than the one who brought the bag puts the bread out.
    const bringer = ctx.friend(ctx.pond.broughtBag);
    // What the one who puts the bread out will say, if a claim is asked about (drawn once, here).
    return { n, bread, bringer, enough: text(ctx, 'claimEnough') };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    // Asked how many pieces we need, or putting them out: the question itself says "one piece for each duck",
    // so the lead-in only opens the bag; the board stays empty for the child.
    if (type === 'N8-same:apply' || type === 'N5:apply') return tell(ctx, 'breadTime', host(ctx));
    // Somebody other than the one who puts the bread out says why: the two talk, nobody holds a speech.
    await ctx.say(ctx.friend(f.bringer), text(ctx, 'onePieceEach'), { keep: true });
    await ctx.say(f.bringer, L().putOutSome);
    await breadOnBoard(ctx, f.bread);
  },
  questions: {
    // Not asked again when the child has just said how many pieces we need (ctx.pond.need).
    'N8-same:apply': (ctx) => (ctx.pond.board.length || ctx.pond.need != null ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.n, Math.floor(ctx.random() * 3), { min: 1, max: 10 }) }, correct: ctx.facts.n, say: (v) => L().pieces(v) }),
    'N5:apply': (ctx) => (ctx.pond.board.length || ctx.pond.need != null ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }, check: (v) => v === ctx.facts.n }),
    'N5:check': ({ facts: f }) => (Math.abs(f.bread - f.n) <= 1
      ? { who: f.bringer, claim: L().claimPieces(f.n), vars: { n: f.n, things: L().words.bread(f.n) }, answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => L().right(v) }
      : null),
    'N8-same:check': ({ facts: f }) => ({ who: f.bringer, claim: f.enough, answer: { kind: 'yesno' }, correct: f.bread >= f.n, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, f = ctx.facts;
    // How many pieces we need: the number that was said goes on the board, whatever it was.
    if (result?.type === 'N8-same:apply') {
      const v = result.value ?? f.bread;
      await ctx.say(f.bringer, L().putOutN(v));
      await breadOnBoard(ctx, Math.min(10, v));
    }
    // Somebody claimed how many pieces there are: unless a friend agreed with the child, they are counted.
    if (result?.type === 'N5:check' && !ctx.agreed) {
      const who = ctx.shower(f.bringer);
      if (!ctx.checking) await ctx.say(who, L().countBread);
      await ctx.count(who, p.board);
      await ctx.say(who, L().breadAndDucks(p.board.length, f.n));
    }
    if (!p.board.length) await breadOnBoard(ctx, f.bread);
    await Promise.all([comeToBank(ctx), ctx.say(ctx.shower(), text(ctx, 'feedNow'))]);
    await feeding(ctx);
    // Ducks still waiting: the child fetches more bread from the bag and feeds them; a friend helps when
    // nothing happens for a while.
    for (let round = 0; round < 3 && hungry(ctx).length; round++) {
      const waiting = hungry(ctx);
      for (const d of waiting) ctx.stage.point?.(d);
      await ctx.say(ctx.shower(), L().gotNothing(waiting.length));
      await ctx.say(ctx.friend(), L().fetchMore);
      await ctx.stage.answer({ kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(), max: 10, wait: 15000, onPut: (at) => breadOnBoard(ctx, p.board.length + 1, at ?? BAG) });
      if (!p.board.length) {
        const who = ctx.friend();
        await ctx.say(who, L().getMore(waiting.length));
        await breadOnBoard(ctx, waiting.length);
      }
      await feeding(ctx);
    }
    // Ducks that still got nothing after three rounds: a friend fetches the rest and feeds them.
    if (hungry(ctx).length) {
      const who = ctx.friend();
      await ctx.say(who, L().getMore(hungry(ctx).length));
      await breadOnBoard(ctx, hungry(ctx).length);
      for (const d of hungry(ctx)) await feed(ctx, d);
      await Promise.all(p.swimming.splice(0));
    }
    await tell(ctx, 'eaten');
    if (p.board.length) await leftOver(ctx);
    else await ctx.anyone(L().justEnough);
  },
};

// The child feeds the ducks waiting at the bank: drags a piece from the board to a duck, or taps a piece and
// then a duck, or just taps a duck (docs/concept.md, "Moving things"). A duck that has eaten swims out again;
// only those still waiting at the bank are destinations and glow. Nobody did anything for a while: the friends feed the ducks that are still waiting,
// as long as there is bread.
async function feeding(ctx) {
  const p = ctx.pond;
  if (!p.board.length || !hungry(ctx).length) return;
  await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => [...p.board], targets: () => hungry(ctx), onFeed: (piece, duck) => feed(ctx, duck, piece), until: () => !p.board.length || !hungry(ctx).length });
  for (const d of hungry(ctx)) if (p.board.length) await feed(ctx, d);
  await Promise.all(p.swimming.splice(0));
}

// Bread is left on the board: somebody says so, and it is kept for later.
async function leftOver(ctx) {
  const who = ctx.shower();
  await ctx.say(who, L().leftOver(ctx.pond.board.length));
  await ctx.say(ctx.friend(who), L().keepIt);
  await breadOnBoard(ctx, 0);
}

// Some ducks dive for crumbs. While they are under water: how many dived (ages 3 and 4: one or
// two dive), how many are under water, how many are there in all, where are more, and is a claim right?
events['feed-ducks.dive'] = {
  async show(ctx) {
    const p = ctx.pond, n = p.ducks.length;
    const small = young(ctx);
    const k = Math.min(n - 1, 1 + Math.floor(ctx.random() * (small ? 2 : 3)));
    const ids = p.ducks.slice(0, k), m = n - k;
    // The claim forgets the ones under the water, or counts them (never "1 ducks").
    const claim = m >= 2 && ctx.random() < 0.5 ? m : n;
    await tell(ctx, 'watch');
    for (const id of ids) ctx.stage.change(id, PICTURES.diving());
    await ctx.stage.wait(500);
    await talk(ctx, 'whatAreTheyDoing');
    // Under water, not gone: the child sees them down there, through the water (decided 9 December 2026).
    for (const id of ids) ctx.stage.change(id, PICTURES.under());
    // Why we ask: we watch out that they all come back up.
    await tell(ctx, 'watchThem');
    // How many dived, as somebody claims it: right, or one off.
    const glance = Math.max(1, Math.min(3, k + [0, 1, -1][Math.floor(ctx.random() * 3)]));
    // Ages 3 and 4 only get the easy question: how many dived.
    return { n, k, m, ids, claim, glance, young: small };
  },
  questions: {
    'N2:recognize': ({ facts: f }) => ({ answer: { kind: 'number', options: [1, 2, 3], dots: true, digits: false }, correct: f.k, say: (v) => L().dived(v) }),
    'N2:check': ({ facts: f }) => ({ claim: L().claimDived(f.glance), vars: { n: f.glance }, answer: { kind: 'yesno' }, correct: f.glance === f.k, say: (v) => L().right(v) }),
    'N15:predict': ({ facts: f }) => (f.young ? null : { vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: numberCards(f.k, 1, { min: 1 }) }, correct: f.k, say: (v) => L().underWater(v) }),
    'N7:predict': ({ facts: f }) => (f.young ? null : { answer: { kind: 'number', options: numberCards(f.n, 1, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N7:check': ({ facts: f }) => (f.young ? null : { claim: L().claimAll(f.claim, f.claim === f.n), vars: { n: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (v) => L().right(v) }),
    'N8-more:recognize': (ctx, f = ctx.facts) => (f.young || f.m === f.k ? null : {
      // The child taps a duck of the group it means (no word cards: the children cannot read yet).
      answer: { kind: 'pick', ids: [...ctx.pond.ducks] },
      ...moreWhere(ctx.pond.ducks, f),
    }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, p = ctx.pond;
    for (const id of f.ids) ctx.stage.change(id, PICTURES.duck());
    if (ctx.agreed) return;
    const who = ctx.shower();
    if (!ctx.checking) await ctx.say(proposer(ctx, who), L().letUsCount);
    if (['N7:predict', 'N7:check'].includes(result?.type)) {
      await ctx.count(who, p.ducks);
      await ctx.say(who, pluralDucks(f.n));
    } else if (result?.type === 'N8-more:recognize') {
      await ctx.count(who, f.ids);
      await ctx.say(who, L().onTopAndUnder(f.m, f.k));
    } else {
      await ctx.count(who, f.ids);
      await ctx.say(who, L().dived(f.k));
    }
  },
};

// From five: ducks land or fly away. How many are there now?
events['feed-ducks.land'] = {
  async show(ctx) {
    const n = ctx.world.ducks, delta = ctx.next.ducks - n, k = Math.abs(delta);
    // What is about to happen, so the question has a reason (docs/concept.md, "The story comes first").
    // Ducks only fly away once they are fed (the state model); newcomers come before or after the feeding.
    await tell(ctx, `${delta < 0 ? 'leaving' : ctx.world.fed ? 'landingFed' : 'landing'}${k === 1 ? 'One' : ''}`);
    const off = [0, 1, -1][Math.floor(ctx.random() * 3)];
    // The ducks land or fly away first, so every question and every claim is about what everybody just saw.
    ctx.facts = { k, up: delta > 0, total: ctx.next.ducks };
    await change(ctx);
    // At least two ducks stay, so nobody claims that one is left.
    return { n, k, up: delta > 0, total: ctx.next.ducks, claim: Math.max(2, ctx.next.ducks + off) };
  },
  questions: {
    // One lands or flies away: one more, one fewer. Two or more: adding and taking away (decided 9 December 2026).
    'N9-more:recognize': (ctx) => (ctx.facts.up && ctx.facts.k === 1 ? { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    // One more duck before the feeding: one more piece of bread is needed (decided 9 December 2026). The number the
    // child says is the number of pieces put out in the bread scene, and the feeding shows how it fits.
    'N9-more:apply': (ctx) => (ctx.facts.up && ctx.facts.k === 1 && !ctx.world.fed ? { vars: { n: ctx.facts.total }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: (v) => L().pieces(v) } : null),
    'N9-fewer:recognize': (ctx) => (!ctx.facts.up && ctx.facts.k === 1 ? { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    'N16:apply': (ctx) => (ctx.facts.up && ctx.facts.k >= 2 ? { vars: { m: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, ctx.facts.k % 3, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    'N16:check': (ctx) => (ctx.facts.up && ctx.facts.k >= 2 ? { claim: L().claimNow(ctx.facts.claim), vars: { m: ctx.facts.n, k: ctx.facts.k, n: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v) } : null),
    'N17:apply': (ctx) => (!ctx.facts.up && ctx.facts.k >= 2 ? { vars: { n: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks } : null),
    'N17:check': (ctx) => (!ctx.facts.up && ctx.facts.k >= 2 ? { claim: L().claimNow(ctx.facts.claim), vars: { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v) } : null),
  },
  async reveal(ctx, result) {
    // How many pieces we need now: nobody counts or tells. The pieces are put out as the child said, and the
    // feeding is the check.
    if (result?.type === 'N9-more:apply') {
      if (result.mine && typeof result.value === 'number') ctx.pond.need = result.value;
      return;
    }
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.total));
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
    ctx.pond = { ducks: [], board: [], fed: new Set(), away: new Map(), swimming: [], next: 0 };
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
