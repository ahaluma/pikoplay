// Feeding the ducks (content/model/activities.js): the script that stages every event of the activity.
// The friends arrive at the bank, somebody brought bread, the ducks swim over. What happens next follows the
// state model; the controller decides which questions go to the child (src/play/visit.js).
//
// Nobody judges an answer. Afterwards somebody shows how it is: counts, uncovers, lets the ducks come back.
import { language } from '../../core/languages.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { PICTURES, SIZE, BAYS, BAG, BOARD, STAND, OFFSTAGE, spread, water, row, cluster, behindReeds, boardPlace } from './scene.js';

const SWIM = 900, FLY = 1100;

// What the friends say, in the language that holds (lines.js).
const L = () => LINES[language()] ?? LINES.en;

// ---------- Helpers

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

// Makes the pond show exactly n ducks, spread over the water: new ones land, extra ones fly away.
async function ducksOnPond(ctx, n) {
  const p = ctx.pond;
  if (p.ducks.length > n) await flyAway(ctx, p.ducks.splice(n));
  const places = water(n, n + p.ducks.length);
  const landing = [];
  for (let i = p.ducks.length; i < n; i++) landing.push(landDuck(ctx, places[i]));
  const moving = swimTo(ctx, p.ducks, places);
  p.ducks.push(...(await Promise.all(landing)));
  await moving;
  for (const id of p.ducks) ctx.stage.show(id, true);
}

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

// One piece of bread from the board to a duck; the duck eats it.
async function feed(ctx, duck) {
  const p = ctx.pond;
  if (!p.board.length || p.fed.has(duck)) return false;
  const id = p.board.pop();
  p.fed.add(duck);
  await ctx.stage.move(id, ctx.stage.where(duck), 500);
  ctx.stage.remove(id);
  ctx.stage.nod?.(duck);
  return true;
}

const inside = (p, a) => p && p.x >= a.x && p.x <= a.x + a.w && p.y >= a.y && p.y <= a.y + a.h;

const hungry = (ctx) => ctx.pond.ducks.filter((d) => !ctx.pond.fed.has(d));

// After an answer, how it is: nothing more when a friend already agreed with the child; otherwise the one
// whose turn it is to check counts it out. Nobody says right or wrong (docs/concept.md, "Every answer counts").
async function confirmOrCount(ctx, result, ids, text) {
  if (ctx.agreed) return;
  const who = ctx.shower();
  if (result?.mine && result.correct) {
    ctx.stage.nod?.(ctx.character(who));
    await ctx.say(who, text);
    return;
  }
  // After "Let's check.", the counting is the check itself.
  if (!ctx.checking) await ctx.say(who, L().letUsCount);
  await ctx.count(who, ids);
  await ctx.say(who, text);
}

const pluralDucks = (n) => L().ducks(n);

// ---------- The events

const events = {};

events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    return { n: ctx.world.ducks, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': ({ facts: f }) => ({ vars: { place: L().words.place }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N6:apply': ({ facts: f }) => ({ answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }), dots: true }, correct: f.n, say: pluralDucks }),
    'N4:do': (ctx) => ({ answer: { kind: 'tapEach', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.doubles === 0 && v.missed === 0 }),
  },
  async reveal(ctx, result) {
    // "Each one tapped once" only when it is true; otherwise somebody counts.
    if (result?.mine && result.type === 'N4:do' && result.correct) {
      const who = ctx.shower();
      await ctx.say(who, L().eachTappedOnce(ctx.facts.n));
      return;
    }
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.n));
  },
};

events['feed-ducks.bread'] = {
  async show(ctx) {
    const n = ctx.pond.ducks.length;
    const bread = Math.max(1, Math.min(10, ctx.world.bread));
    // Somebody other than last time brings the bread (src/core/cast.js rotates who brings things).
    const bringer = ctx.friend(ctx.pond.broughtBag);
    return { n, bread, bringer };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    if (type === 'N5:apply') return; // the child puts the bread out
    if (type === 'N5:check') {
      await ctx.say(f.bringer, L().putOutExact(f.n));
    } else await ctx.say(f.bringer, L().putOutSome);
    await breadOnBoard(ctx, f.bread);
  },
  questions: {
    'N5:apply': (ctx) => ({ vars: { n: ctx.facts.n }, answer: { kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }, check: (v) => v === ctx.facts.n }),
    'N8-same:apply': ({ facts: f }) => ({ answer: { kind: 'yesno' }, correct: f.bread >= f.n, say: (v) => L().enough(v) }),
    'N19:apply': ({ facts: f }) => (f.bread < f.n
      ? { vars: { n: f.n, m: f.bread }, answer: { kind: 'number', options: numberCards(f.n - f.bread, 1, { min: 1 }) }, correct: f.n - f.bread, say: (k) => L().missing(k) }
      : null),
    'N5:check': ({ facts: f }) => (Math.abs(f.bread - f.n) <= 1
      ? { who: f.bringer, vars: { n: f.n, things: L().words.bread(f.n) }, answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => L().right(v) }
      : null),
  },
  async reveal(ctx, result) {
    const p = ctx.pond;
    // After putting out: the board holds what the child put there.
    if (result?.type === 'N5:apply') ctx.facts.bread = p.board.length;
    if (!p.board.length) await breadOnBoard(ctx, ctx.facts.bread);
    // Somebody claimed how many pieces there are: now they are counted.
    if (result?.type === 'N5:check' && !ctx.agreed) {
      const who = ctx.shower(ctx.facts.bringer);
      await ctx.say(who, L().countBread);
      await ctx.count(who, p.board);
      await ctx.say(who, L().breadAndDucks(p.board.length, ctx.facts.n));
    }
    // The child's answer changes the bread: "not enough" brings one more piece, the missing pieces they named
    // are fetched. Feeding then shows how it fits: ducks still waiting, or bread left over.
    if (result?.mine && result.value != null) {
      const more = result.type === 'N8-same:apply' && result.value === false ? 1 : result.type === 'N19:apply' ? result.value : 0;
      if (more) {
        await ctx.say(ctx.shower(), L().getMore(more));
        await breadOnBoard(ctx, Math.min(10, p.board.length + more));
      }
    }
    const feeder = ctx.shower();
    await ctx.say(feeder, L().feedNow);
    await ctx.stage.answer({ kind: 'tapEach', ids: [...p.ducks], free: true, wait: 15000, onTap: (d) => feed(ctx, d), until: () => !p.board.length || !hungry(ctx).length });
    // Nobody tapped for a while: the friends feed the ducks that are still waiting.
    for (const d of hungry(ctx)) if (p.board.length) await feed(ctx, d);
    if (p.board.length) {
      await leftOver(ctx);
    } else if (!hungry(ctx).length) {
      await ctx.anyone(L().justEnough);
    }
  },
  // The follow-up comes exactly when ducks are still waiting.
  next: (ctx, options) => options.find((o) => (o.state.part === 'follow-up') === (hungry(ctx).length > 0)),
};

// Bread is left on the board: somebody says so, and it is kept for later.
async function leftOver(ctx) {
  const who = ctx.shower();
  await ctx.say(who, L().leftOver(ctx.pond.board.length));
  await ctx.say(ctx.friend(who), L().keepIt);
  await breadOnBoard(ctx, 0);
}

events['feed-ducks.missing'] = {
  async show(ctx) {
    const waiting = hungry(ctx);
    for (const d of waiting) ctx.stage.point?.(d);
    await ctx.anyone(L().gotNothing(waiting.length));
    return { n: ctx.pond.ducks.length, m: ctx.pond.ducks.length - waiting.length, k: waiting.length };
  },
  questions: {
    'N19:apply': ({ facts: f }) => ({ vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: numberCards(f.k, 1, { min: 1 }) }, correct: f.k, say: (k) => L().missing(k) }),
  },
  // The pieces the child named are fetched, and the ducks are fed: then it shows whether that was right.
  async reveal(ctx, result) {
    const named = result?.mine && result.value != null ? result.value : ctx.facts.k;
    await ctx.say(ctx.shower(), L().getMore(named));
    await breadOnBoard(ctx, Math.min(10, named));
    for (const d of hungry(ctx)) if (ctx.pond.board.length) await feed(ctx, d);
    if (ctx.pond.board.length) await leftOver(ctx);
    const waiting = hungry(ctx);
    if (waiting.length) {
      // Still some waiting: somebody fetches the rest.
      for (const d of waiting) ctx.stage.point?.(d);
      const who = ctx.shower();
      await ctx.say(who, L().gotNothing(waiting.length));
      await ctx.say(who, L().getMore(waiting.length));
      await breadOnBoard(ctx, waiting.length);
      for (const d of waiting) await feed(ctx, d);
    }
  },
};

events['feed-ducks.dive'] = {
  async show(ctx) {
    const k = 1 + Math.floor(ctx.random() * 3);
    return { k, ids: ctx.pond.ducks.slice(0, Math.min(k, ctx.pond.ducks.length)), shift: 0 };
  },
  questions: {
    'N2:recognize': (ctx) => {
      const f = ctx.facts;
      if (f.ids.length < f.k) return null;
      return {
        answer: { kind: 'number', options: [1, 2, 3], dots: true, digits: false }, correct: f.k, say: (v) => L().number(v),
        // The ducks are only there for a moment, then they dive.
        before: async () => {
          await swimTo(ctx, f.ids, cluster(f.k, { x: 520, y: 620 }), 600);
          for (const id of ctx.pond.ducks) if (!f.ids.includes(id)) ctx.stage.show(id, false);
          await ctx.stage.wait(1400);
          for (const id of f.ids) ctx.stage.change(id, PICTURES.diving());
          await ctx.stage.wait(500);
          for (const id of f.ids) ctx.stage.show(id, false);
          f.dived = true;
        },
      };
    },
  },
  async reveal(ctx) {
    const f = ctx.facts;
    // First the ones that dived come up, and somebody says how many; then the others swim back into view.
    for (const id of f.ids) { ctx.stage.change(id, PICTURES.duck()); ctx.stage.show(id, true); }
    if (f.dived && !ctx.agreed) await ctx.say(ctx.shower(), L().upAgain(f.ids.length));
    for (const id of ctx.pond.ducks) { ctx.stage.change(id, PICTURES.duck()); ctx.stage.show(id, true); }
  },
};

events['feed-ducks.land'] = {
  async show(ctx) {
    const n = ctx.world.ducks, delta = ctx.next.ducks - n, k = Math.abs(delta);
    const off = [0, 1, -1][Math.floor(ctx.random() * 3)];
    return { n, k, up: delta > 0, total: ctx.next.ducks, claim: Math.max(0, ctx.next.ducks + off), done: false };
  },
  // Predicting: the ducks swim behind the reeds before the question says they are there.
  async prepare(ctx, type) {
    if (type === 'N16:predict' && ctx.facts.up) await hide(ctx);
  },
  questions: {
    'N16:apply': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, ctx.facts.k % 3, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx) } : null),
    'N16:predict': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k, hideout: L().words.hideout }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx, { hidden: true }) } : null),
    'N16:check': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k, n: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v), before: () => change(ctx) } : null),
    'N17:apply': (ctx) => (!ctx.facts.up ? { vars: { n: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx) } : null),
    'N17:check': (ctx) => (!ctx.facts.up ? { vars: { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => L().right(v), before: () => change(ctx) } : null),
  },
  async reveal(ctx, result) {
    if (!ctx.facts.done) await change(ctx);
    if (ctx.facts.hidden) {
      await ctx.say(ctx.shower(), L().comeOut);
      await ducksOnPond(ctx, ctx.facts.total);
    }
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.total));
  },
};

// Ducks land or fly away. hidden: all of them swim behind the reeds first, the new ones land there too.
async function hide(ctx) {
  const p = ctx.pond;
  if (ctx.facts.hidden) return;
  ctx.facts.hidden = true;
  await swimTo(ctx, p.ducks, behindReeds(p.ducks.length));
  for (const id of p.ducks) ctx.stage.show(id, false);
}

async function change(ctx, { hidden = false } = {}) {
  const f = ctx.facts, p = ctx.pond;
  f.done = true;
  if (hidden) await hide(ctx);
  if (f.up) {
    const places = hidden ? behindReeds(f.total).slice(f.n) : spread(f.k, BAYS.right, f.total);
    for (const at of places) {
      const id = await landDuck(ctx, at);
      if (hidden) ctx.stage.show(id, false);
      p.ducks.push(id);
    }
  } else await flyAway(ctx, p.ducks.splice(p.ducks.length - f.k));
}

events['feed-ducks.reeds'] = {
  async show(ctx) {
    const n = ctx.pond.ducks.length, h = 1 + Math.floor(ctx.random() * Math.min(4, n - 1));
    const off = [0, 1, -1][Math.floor(ctx.random() * 3)];
    const hidden = ctx.pond.ducks.slice(n - h), seen = ctx.pond.ducks.slice(0, n - h);
    await ctx.anyone(L().intoReeds);
    await swimTo(ctx, hidden, behindReeds(h));
    for (const id of hidden) ctx.stage.show(id, false);
    return { n, h, m: n - h, hidden, seen, claim: Math.max(1, h + off) };
  },
  questions: {
    'N15:predict': ({ facts: f }) => ({ vars: { n: f.n, m: f.m, hideout: L().words.hideout }, answer: { kind: 'number', options: numberCards(f.h, 1, { min: 1 }) }, correct: f.h, say: (v) => L().hidden(v) }),
    'N15:check': ({ facts: f }) => ({ vars: { k: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.h, say: (v) => L().right(v) }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    await ctx.say(ctx.shower(), L().hereTheyCome);
    for (const id of f.hidden) ctx.stage.show(id, true);
    await swimTo(ctx, f.hidden, spread(f.h, BAYS.right, f.n + 1));
    await confirmOrCount(ctx, result, f.hidden, L().wereHidden(f.h));
  },
};

events['feed-ducks.more'] = {
  async show(ctx) {
    const n = ctx.pond.ducks.length, few = Math.floor(n / 3);
    const bigLeft = ctx.random() < 0.5;
    return { n, few, many: n - few, more: bigLeft ? 'left' : 'right', fewer: bigLeft ? 'right' : 'left' };
  },
  questions: {
    'N1-more:recognize': (ctx) => sideSpec(ctx, 'more'),
    'N1-fewer:recognize': (ctx) => sideSpec(ctx, 'fewer'),
    'N1-more:predict': (ctx) => sideSpec(ctx, 'more', true),
    'N1-fewer:predict': (ctx) => sideSpec(ctx, 'fewer', true),
  },
  async reveal(ctx) {
    const f = ctx.facts, p = ctx.pond;
    if (f.flying) await settle(ctx);
    if (!f.settled) await bays(ctx);
    if (ctx.agreed) return;
    // "Here" and "there" with a pointing hand on each bay.
    const who = ctx.shower();
    ctx.stage.point?.(p.ducks[0]);
    await ctx.say(who, L().here(f.many));
    ctx.stage.point?.(p.ducks[f.many]);
    await ctx.say(who, L().there(f.few));
  },
};

function sideSpec(ctx, which, predict = false) {
  const f = ctx.facts;
  if (f.n < 3) return null;
  return {
    answer: { kind: 'side', areas: BAYS }, correct: f[which],
    say: () => L().side(which),
    // Said with a pointing hand on the bay that was chosen.
    // The one who answers points into that bay (the first duck of the bigger group, or of the smaller one).
    pointAt: (side) => ctx.pond.ducks[side === f.more ? 0 : f.many],
    before: () => (predict ? bays(ctx, { flying: true }) : bays(ctx)),
  };
}

// Spreads the ducks over the two bays; flying: they hover above the bays first and land after the answer.
async function bays(ctx, { flying = false } = {}) {
  const f = ctx.facts, p = ctx.pond;
  const many = p.ducks.slice(0, f.many), few = p.ducks.slice(f.many);
  const at = (side, n) => spread(n, BAYS[side], n + 11);
  f.places = [...at(f.more, f.many), ...at(f.fewer, f.few)];
  f.settled = true;
  if (flying) {
    f.flying = true;
    for (const id of p.ducks) ctx.stage.change(id, PICTURES.flying());
    await swimTo(ctx, [...many, ...few], f.places.map((q) => ({ x: q.x, y: q.y - 190 })), FLY);
  } else await swimTo(ctx, [...many, ...few], f.places);
}

async function settle(ctx) {
  const f = ctx.facts, p = ctx.pond;
  await swimTo(ctx, p.ducks, f.places, 700);
  for (const id of p.ducks) ctx.stage.change(id, PICTURES.duck());
  f.flying = false;
}

events['feed-ducks.split'] = {
  async show(ctx) {
    const n = ctx.pond.ducks.length;
    if (n >= 2 && n <= 10) await swimTo(ctx, ctx.pond.ducks, spread(n, BAYS.left, n + 5));
    return { n };
  },
  questions: {
    'N14:apply': (ctx) => (ctx.facts.n >= 2 && ctx.facts.n <= 10
      ? { vars: { n: ctx.facts.n }, answer: { kind: 'split', ids: [...ctx.pond.ducks], areas: BAYS, start: 'left' }, check: (v) => v.left > 0 && v.right > 0 }
      : null),
  },
  async reveal(ctx, result) {
    const p = ctx.pond, n = ctx.facts.n;
    let left = result?.value?.left;
    if (!(left > 0 && left < n)) {
      left = Math.max(1, Math.floor(n / 2));
      const who = ctx.friend();
      await ctx.say(who, L().someSwimOver);
      await swimTo(ctx, p.ducks.slice(left), spread(n - left, BAYS.right, n + 7));
    }
    ctx.stage.point?.(p.ducks.find((id) => inside(ctx.stage.where(id), BAYS.left)) ?? p.ducks[0]);
    await ctx.anyone(L().split(left, n - left, n));
  },
};

events['feed-ducks.ducklings'] = {
  async show(ctx) {
    const k = 3 + Math.floor(ctx.random() * 2);
    const mother = newId(ctx, 'mother');
    await ctx.stage.add(mother, PICTURES.mother(), { x: 1500, y: 680 }, { size: SIZE.mother });
    const ids = [];
    for (let i = 0; i < k; i++) {
      const id = newId(ctx, 'duckling');
      await ctx.stage.add(id, PICTURES.duckling(), { x: 1600 + i * 70, y: 690 }, { size: SIZE.duckling });
      ids.push(id);
    }
    await ctx.anyone(L().ducklings);
    const places = row(k, { x: 640, y: 690, gap: 80 });
    await Promise.all([ctx.stage.move(mother, { x: 540, y: 680 }, 1600), ...ids.map((id, i) => ctx.stage.move(id, places[i], 1600))]);
    return { mother, ids };
  },
  questions: {
    'N11:recognize': ({ facts: f }) => ({ answer: { kind: 'pick', ids: f.ids }, correct: f.ids[0], say: () => L().behindMother, pointAt: (id) => id }),
  },
  async reveal(ctx) {
    const f = ctx.facts;
    if (!ctx.agreed) {
      ctx.stage.point?.(f.ids[0]);
      await ctx.say(ctx.shower(), L().firstOne);
    }
    await Promise.all([f.mother, ...f.ids].map((id, i) => ctx.stage.move(id, { x: -150 - i * 70, y: 690 }, 2200)));
    for (const id of [f.mother, ...f.ids]) ctx.stage.remove(id);
  },
};

events['feed-ducks.apart'] = {
  async show(ctx) {
    return { n: ctx.pond.ducks.length };
  },
  async prepare(ctx, type) {
    const p = ctx.pond, n = ctx.facts.n;
    // The number is counted first (N7 is about keeping it), then the ducks move.
    if (type === 'N7:predict') await swimTo(ctx, p.ducks, water(n, n + 9));
    else await swimTo(ctx, p.ducks, cluster(n));
    const who = ctx.friend();
    await ctx.say(who, L().countThem);
    await ctx.count(who, p.ducks);
    ctx.facts.counted = true;
    // Then they swim apart, before the question says they are far apart.
    if (type !== 'N7:predict') await swimTo(ctx, p.ducks, water(n, n + 9), 1400);
  },
  questions: {
    'N7:recognize': (ctx) => (ctx.facts.n <= 10
      ? { answer: { kind: 'words', options: ['more', 'fewer', 'same'].map((value) => ({ value, label: L().moreFewerSame[value] })) }, correct: 'same', say: (v) => ({ same: L().sameNumber, more: L().moreNow, fewer: L().fewerNow })[v] }
      : null),
    'N7:predict': (ctx) => (ctx.facts.n <= 10
      ? { answer: { kind: 'number', options: numberCards(ctx.facts.n, 1, { min: 1 }) }, correct: ctx.facts.n, say: pluralDucks }
      : null),
  },
  async reveal(ctx) {
    const n = ctx.facts.n;
    await swimTo(ctx, ctx.pond.ducks, cluster(n), 1200);
    if (!ctx.agreed) await ctx.say(ctx.shower(), L().still(n));
  },
};

events['feed-ducks.flock'] = {
  async show(ctx) {
    await ctx.anyone(L().flockComing);
    const before = ctx.pond.ducks.length;
    await ducksOnPond(ctx, 20);
    return { before };
  },
  questions: {
    'N21:do': (ctx) => ({ answer: { kind: 'tapEach', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.doubles === 0 && v.missed === 0 }),
  },
  async reveal(ctx) {
    await ctx.anyone(L().twenty);
    await flyAway(ctx, ctx.pond.ducks.splice(ctx.facts.before));
  },
};

events['feed-ducks.estimate'] = {
  async show(ctx) {
    const flock = ctx.random() < 0.5 ? 10 : 20, half = flock / 2;
    const claim = [5, 10, 20][Math.floor(ctx.random() * 3)];
    return { flock, half, claim, ids: [] };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    await ctx.anyone(L().flockFar);
    await addFar(ctx, type === 'N22:predict' ? f.half : f.flock);
  },
  questions: {
    'N22:recognize': ({ facts: f }) => ({ answer: { kind: 'number', options: [5, 10, 20] }, correct: f.flock, say: (v) => L().about(v) }),
    'N22:predict': (ctx) => ({ answer: { kind: 'number', options: [5, 10, 20] }, correct: ctx.facts.flock, say: (v) => L().about(v) }),
    'N22:check': ({ facts: f }) => ({ vars: { n: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.flock, say: (v) => L().aboutRight(v) }),
  },
  async reveal(ctx) {
    const f = ctx.facts;
    if (f.ids.length < f.flock) await addFar(ctx, f.flock - f.ids.length);
    if (!ctx.agreed) {
      const who = ctx.shower();
      if (!ctx.checking) await ctx.say(who, L().letUsCount);
      await ctx.count(who, f.ids);
      await ctx.say(who, L().flockCount(f.flock));
    }
    await flyAway(ctx, f.ids);
  },
};

async function addFar(ctx, n) {
  const f = ctx.facts, all = spread(f.flock, { x: 900, y: 450, w: 560, h: 90 }, 31);
  const places = all.slice(f.ids.length, f.ids.length + n);
  f.ids.push(...(await Promise.all(places.map((at) => landDuck(ctx, at)))));
  for (const id of f.ids) ctx.stage.scale?.(id, 0.6);
}

// ---------- Arriving and leaving

export default {
  activity: 'feed-ducks',
  // The words the questions fill in, per language: things, singular, figure (src/play/visit.js).
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  // The pond's own wording of the questions whose shared wording fits another scene (phrasings.js).
  phrasings: PHRASINGS,
  // Question types the activity lists that this script does not stage, and why. The tests hold every other
  // type to a staging.
  unstaged: { 'N15:apply': 'needs empty places that get filled; the pond has none (the picnic will)' },
  async begin(ctx) {
    const { stage } = ctx;
    ctx.pond = { ducks: [], board: [], fed: new Set(), next: 0 };
    stage.backdrop();
    const where = { player: STAND[0], piko: STAND[1], guest: STAND[2] };
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFFSTAGE, r);
    await stage.add('board', PICTURES.board(), BOARD, { size: SIZE.board, layer: 'back' });
    await stage.add('bag', PICTURES.bag(), BAG, { size: SIZE.bag, layer: 'back' });
    stage.show('board', false);
    stage.show('bag', false);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), where[r], 1400 + i * 250)));
    const occasion = ctx.pick(L().occasions ?? ctx.model.activity['feed-ducks'].occasions);
    const brings = ctx.friend();
    ctx.pond.broughtBag = brings;
    await ctx.say(brings, occasion);
    stage.show('board', true);
    stage.show('bag', true);
    await ctx.anyone(L().hereTheyCome, ctx.roles.filter((r) => r !== brings));
    await ducksOnPond(ctx, ctx.world.ducks);
  },
  async end(ctx) {
    const { stage } = ctx;
    await ctx.anyone(L().bye);
    await swimTo(ctx, ctx.pond.ducks, spread(ctx.pond.ducks.length, { x: 300, y: 440, w: 1000, h: 60 }, 3), 1500);
    stage.show('board', false);
    stage.show('bag', false);
    await ctx.anyone(L().whereNext);
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: 1800 + i * 120, y: STAND[0].y }, 1400)));
  },
  events,
};
