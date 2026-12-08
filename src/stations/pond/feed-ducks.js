// Feeding the ducks (content/model/activities.js): the script that stages every event of the activity.
// The friends arrive at the bank, somebody brought bread, the ducks swim over. What happens next follows the
// state model; the controller decides which questions go to the child (src/play/visit.js).
//
// Nobody judges an answer. Afterwards somebody shows how it is: counts, uncovers, lets the ducks come back.
import { Word, word } from '../../play/visit.js';
import { PICTURES, SIZE, BAYS, BAG, BOARD, STAND, OFFSTAGE, spread, water, row, cluster, behindReeds, boardPlace } from './scene.js';

const SWIM = 900, FLY = 1100;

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

const hungry = (ctx) => ctx.pond.ducks.filter((d) => !ctx.pond.fed.has(d));

// "That is right" or counting it out, without judging the child.
async function confirmOrCount(ctx, result, ids, text) {
  const who = ctx.friend();
  if (result?.mine && result.correct) {
    ctx.stage.nod?.(ctx.character(who));
    await ctx.say(who, text);
    return;
  }
  await ctx.say(who, 'Let us count.');
  await ctx.count(who, ids);
  await ctx.say(who, text);
}

const pluralDucks = (n) => `${Word(n)} ${n === 1 ? 'duck' : 'ducks'}.`;

// ---------- The events

const events = {};

events['feed-ducks.how-many'] = {
  async show(ctx) {
    await ducksOnPond(ctx, ctx.world.ducks);
    return { n: ctx.world.ducks, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': ({ facts: f }) => ({ vars: { place: 'on the pond' }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }) }, correct: f.n, say: pluralDucks }),
    'N6:apply': ({ facts: f }) => ({ answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1 }), dots: true }, correct: f.n, say: pluralDucks }),
    'N4:do': (ctx) => ({ answer: { kind: 'tapEach', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.doubles === 0 && v.missed === 0 }),
  },
  async reveal(ctx, result) {
    if (result?.mine && result.type === 'N4:do') {
      const who = ctx.friend();
      await ctx.say(who, `${pluralDucks(ctx.facts.n)} Each one tapped once.`);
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
      await ctx.say(f.bringer, `I put out ${word(f.n)} ${f.n === 1 ? 'piece' : 'pieces'}, one for each duck.`);
    } else await ctx.say(f.bringer, 'I put out some bread.');
    await breadOnBoard(ctx, f.bread);
  },
  questions: {
    'N5:apply': (ctx) => ({ vars: { n: ctx.facts.n }, answer: { kind: 'putOut', from: 'bag', to: 'board', picture: PICTURES.bread(), max: 10, onPut: (at) => breadOnBoard(ctx, ctx.pond.board.length + 1, at ?? BAG) }, check: (v) => v === ctx.facts.n }),
    'N8-same:apply': ({ facts: f }) => ({ answer: { kind: 'yesno' }, correct: f.bread >= f.n, say: (v) => (v ? 'Yes, there is enough.' : 'No, that is not enough.') }),
    'N19:apply': ({ facts: f }) => (f.bread < f.n
      ? { vars: { n: f.n, m: f.bread }, answer: { kind: 'number', options: numberCards(f.n - f.bread, 1, { min: 1 }) }, correct: f.n - f.bread, say: (k) => `${Word(k)} ${k === 1 ? 'piece is' : 'pieces are'} missing.` }
      : null),
    'N5:check': ({ facts: f }) => (Math.abs(f.bread - f.n) <= 1
      ? { who: f.bringer, vars: { n: f.n, things: f.n === 1 ? 'piece of bread' : 'pieces of bread', figure: 'the ducks' }, answer: { kind: 'yesno' }, correct: f.bread === f.n, say: (v) => (v ? 'Yes, that is right.' : 'Hmm, I do not think so.') }
      : null),
  },
  async reveal(ctx, result) {
    const p = ctx.pond;
    // After putting out: the board holds what the child put there.
    if (result?.type === 'N5:apply') ctx.facts.bread = p.board.length;
    if (!p.board.length) await breadOnBoard(ctx, ctx.facts.bread);
    // Somebody claimed how many pieces there are: now they are counted.
    if (result?.type === 'N5:check' && !(result.mine && result.correct)) {
      const who = ctx.friend(ctx.facts.bringer);
      await ctx.say(who, 'Let us count the bread.');
      await ctx.count(who, p.board);
      await ctx.say(who, `${Word(p.board.length)} ${p.board.length === 1 ? 'piece' : 'pieces'}, and ${pluralDucks(ctx.facts.n).toLowerCase()}`);
    }
    const feeder = ctx.friend();
    await ctx.say(feeder, 'Now we feed them.');
    await ctx.stage.answer({ kind: 'tapEach', ids: [...p.ducks], free: true, wait: 15000, onTap: (d) => feed(ctx, d), until: () => !p.board.length || !hungry(ctx).length });
    // Nobody tapped for a while: the friends feed the ducks that are still waiting.
    for (const d of hungry(ctx)) if (p.board.length) await feed(ctx, d);
    if (p.board.length) {
      const left = p.board.length;
      await ctx.say('player', `${Word(left)} ${left === 1 ? 'piece is' : 'pieces are'} left over.`);
      await ctx.say(ctx.friend('player'), 'We keep it for later.');
      await breadOnBoard(ctx, 0);
    } else if (!hungry(ctx).length) {
      await ctx.anyone('Every duck got one piece. It was just enough!');
    }
  },
  // The follow-up comes exactly when ducks are still waiting.
  next: (ctx, options) => options.find((o) => (o.state.part === 'follow-up') === (hungry(ctx).length > 0)),
};

events['feed-ducks.missing'] = {
  async show(ctx) {
    const waiting = hungry(ctx);
    for (const d of waiting) ctx.stage.point?.(d);
    await ctx.anyone(waiting.length === 1 ? 'Oh, one duck got nothing.' : 'Oh, some ducks got nothing.');
    return { n: ctx.pond.ducks.length, m: ctx.pond.ducks.length - waiting.length, k: waiting.length };
  },
  questions: {
    'N19:apply': ({ facts: f }) => ({ vars: { n: f.n, m: f.m }, answer: { kind: 'number', options: numberCards(f.k, 1, { min: 1 }) }, correct: f.k, say: (k) => `${Word(k)} ${k === 1 ? 'piece is' : 'pieces are'} missing.` }),
  },
  async reveal(ctx) {
    const k = ctx.facts.k, who = ctx.friend();
    await ctx.say(who, `I get ${word(k)} more from the bag.`);
    await breadOnBoard(ctx, k);
    for (const d of hungry(ctx)) await feed(ctx, d);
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
        answer: { kind: 'number', options: [1, 2, 3], dots: true, digits: false }, correct: f.k, say: (v) => `${Word(v)}!`,
        // The ducks are only there for a moment, then they dive.
        before: async () => {
          await swimTo(ctx, f.ids, cluster(f.k, { x: 520, y: 620 }), 600);
          for (const id of ctx.pond.ducks) if (!f.ids.includes(id)) ctx.stage.show(id, false);
          await ctx.stage.wait(1400);
          for (const id of f.ids) ctx.stage.change(id, PICTURES.diving());
          await ctx.stage.wait(500);
          for (const id of f.ids) ctx.stage.show(id, false);
        },
      };
    },
  },
  async reveal(ctx) {
    const f = ctx.facts;
    for (const id of ctx.pond.ducks) { ctx.stage.change(id, PICTURES.duck()); ctx.stage.show(id, true); }
    await ctx.anyone(`There they are again. ${pluralDucks(f.ids.length)}`);
  },
};

events['feed-ducks.land'] = {
  async show(ctx) {
    const n = ctx.world.ducks, delta = ctx.next.ducks - n, k = Math.abs(delta);
    const off = [0, 1, -1][Math.floor(ctx.random() * 3)];
    return { n, k, up: delta > 0, total: ctx.next.ducks, claim: Math.max(0, ctx.next.ducks + off), done: false };
  },
  questions: {
    'N16:apply': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, ctx.facts.k % 3, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx) } : null),
    'N16:predict': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k, hideout: 'the reeds' }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx, { hidden: true }) } : null),
    'N16:check': (ctx) => (ctx.facts.up ? { vars: { m: ctx.facts.n, k: ctx.facts.k, n: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => (v ? 'Yes, that is right.' : 'Hmm, I do not think so.'), before: () => change(ctx) } : null),
    'N17:apply': (ctx) => (!ctx.facts.up ? { vars: { n: ctx.facts.n, k: ctx.facts.k }, answer: { kind: 'number', options: numberCards(ctx.facts.total, 1, { min: 1 }) }, correct: ctx.facts.total, say: pluralDucks, before: () => change(ctx) } : null),
    'N17:check': (ctx) => (!ctx.facts.up ? { vars: { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim }, answer: { kind: 'yesno' }, correct: ctx.facts.claim === ctx.facts.total, say: (v) => (v ? 'Yes, that is right.' : 'Hmm, I do not think so.'), before: () => change(ctx) } : null),
  },
  async reveal(ctx, result) {
    if (!ctx.facts.done) await change(ctx);
    if (ctx.facts.hidden) {
      await ctx.anyone('Come out, ducks!');
      await ducksOnPond(ctx, ctx.facts.total);
    }
    await confirmOrCount(ctx, result, ctx.pond.ducks, pluralDucks(ctx.facts.total));
  },
};

// Ducks land or fly away. hidden: all of them swim behind the reeds first, the new ones land there too.
async function change(ctx, { hidden = false } = {}) {
  const f = ctx.facts, p = ctx.pond;
  f.done = true;
  f.hidden = hidden;
  if (hidden) {
    await swimTo(ctx, p.ducks, behindReeds(p.ducks.length));
    for (const id of p.ducks) ctx.stage.show(id, false);
  }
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
    await ctx.anyone('Look, some ducks swim behind the reeds.');
    await swimTo(ctx, hidden, behindReeds(h));
    for (const id of hidden) ctx.stage.show(id, false);
    return { n, h, m: n - h, hidden, seen, claim: Math.max(1, h + off) };
  },
  questions: {
    'N15:predict': ({ facts: f }) => ({ vars: { n: f.n, m: f.m, hideout: 'the reeds' }, answer: { kind: 'number', options: numberCards(f.h, 1, { min: 1 }) }, correct: f.h, say: (v) => `${Word(v)} ${v === 1 ? 'is' : 'are'} hidden.` }),
    'N15:check': ({ facts: f }) => ({ vars: { k: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.h, say: (v) => (v ? 'Yes, that is right.' : 'Hmm, I do not think so.') }),
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    await ctx.anyone('Here they come!');
    for (const id of f.hidden) ctx.stage.show(id, true);
    await swimTo(ctx, f.hidden, spread(f.h, BAYS.right, f.n + 1));
    await confirmOrCount(ctx, result, f.hidden, `${Word(f.h)} ${f.h === 1 ? 'was' : 'were'} hidden.`);
  },
};

events['feed-ducks.bays'] = {
  async show(ctx) {
    const at = [{ x: 1040, y: 360 }, { x: 1200, y: 360 }, { x: 1360, y: 360 }];
    const sizes = [3, 4, 5].sort(() => ctx.random() - 0.5);
    const ids = [];
    for (const [i, s] of sizes.entries()) {
      const id = newId(ctx, 'heap');
      await ctx.stage.add(id, PICTURES[`heap${s}`](), at[i], { size: SIZE[`heap${s}`], layer: 'front' });
      ids.push(id);
    }
    await ctx.anyone('There is bread for the ducks in both bays.');
    return { ids, fair: ids[sizes.indexOf(4)] };
  },
  questions: {
    'N12:apply': ({ facts: f }) => ({ answer: { kind: 'pick', ids: f.ids }, correct: f.fair, say: () => 'That heap, with four pieces.' }),
  },
  async reveal(ctx) {
    const f = ctx.facts, who = ctx.friend();
    ctx.stage.point?.(f.fair);
    await ctx.say(who, 'Four pieces: two for this bay and two for that bay.');
    for (const id of f.ids) ctx.stage.remove(id);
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
    const f = ctx.facts;
    if (f.flying) await settle(ctx);
    if (!f.settled) await bays(ctx);
    const who = ctx.friend();
    await ctx.say(who, `${Word(f.many)} in this bay, ${word(f.few)} in that one.`);
  },
};

function sideSpec(ctx, which, predict = false) {
  const f = ctx.facts;
  if (f.n < 3) return null;
  return {
    answer: { kind: 'side', areas: BAYS }, correct: f[which],
    say: () => `${which === 'more' ? 'More' : 'Fewer'} in that bay.`,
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
      await ctx.say(who, 'Some swim over there.');
      await swimTo(ctx, p.ducks.slice(left), spread(n - left, BAYS.right, n + 7));
    }
    await ctx.anyone(`${Word(left)} here and ${word(n - left)} there. That makes ${word(n)}.`);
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
    await ctx.anyone('Look, a duck mother with her ducklings!');
    const places = row(k, { x: 640, y: 690, gap: 80 });
    await Promise.all([ctx.stage.move(mother, { x: 540, y: 680 }, 1600), ...ids.map((id, i) => ctx.stage.move(id, places[i], 1600))]);
    return { mother, ids };
  },
  questions: {
    'N11:recognize': ({ facts: f }) => ({ answer: { kind: 'pick', ids: f.ids }, correct: f.ids[0], say: () => 'The one right behind the mother.' }),
  },
  async reveal(ctx) {
    const f = ctx.facts;
    ctx.stage.point?.(f.ids[0]);
    await ctx.anyone('The first one swims right behind its mother.');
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
    await ctx.say(who, 'I count them.');
    await ctx.count(who, p.ducks);
    ctx.facts.counted = true;
  },
  questions: {
    'N7:recognize': (ctx) => (ctx.facts.n <= 10
      ? { answer: { kind: 'words', options: [{ value: 'more', label: 'more' }, { value: 'fewer', label: 'fewer' }, { value: 'same', label: 'the same' }] }, correct: 'same', say: () => 'The same number.',
        before: () => swimTo(ctx, ctx.pond.ducks, water(ctx.facts.n, ctx.facts.n + 9), 1400) }
      : null),
    'N7:predict': (ctx) => (ctx.facts.n <= 10
      ? { answer: { kind: 'number', options: numberCards(ctx.facts.n, 1, { min: 1 }) }, correct: ctx.facts.n, say: pluralDucks }
      : null),
  },
  async reveal(ctx) {
    const n = ctx.facts.n;
    await swimTo(ctx, ctx.pond.ducks, cluster(n), 1200);
    await ctx.anyone(`Close together or far apart: still ${word(n)} ${n === 1 ? 'duck' : 'ducks'}.`);
  },
};

events['feed-ducks.flock'] = {
  async show(ctx) {
    await ctx.anyone('Look up! A big flock is coming.');
    const before = ctx.pond.ducks.length;
    await ducksOnPond(ctx, 20);
    return { before };
  },
  questions: {
    'N21:do': (ctx) => ({ answer: { kind: 'tapEach', ids: [...ctx.pond.ducks], countAloud: true }, check: (v) => v.doubles === 0 && v.missed === 0 }),
  },
  async reveal(ctx) {
    await ctx.anyone('Twenty ducks on the pond!');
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
    await ctx.anyone('A flock lands far out on the water.');
    await addFar(ctx, type === 'N22:predict' ? f.half : f.flock);
  },
  questions: {
    'N22:recognize': ({ facts: f }) => ({ answer: { kind: 'number', options: [5, 10, 20] }, correct: f.flock, say: (v) => `About ${word(v)}.` }),
    'N22:predict': (ctx) => ({ answer: { kind: 'number', options: [5, 10, 20] }, correct: ctx.facts.flock, say: (v) => `About ${word(v)}.` }),
    'N22:check': ({ facts: f }) => ({ vars: { n: f.claim }, answer: { kind: 'yesno' }, correct: f.claim === f.flock, say: (v) => (v ? 'Yes, about that many.' : 'Hmm, I think it is a different number.') }),
  },
  async reveal(ctx) {
    const f = ctx.facts;
    if (f.ids.length < f.flock) await addFar(ctx, f.flock - f.ids.length);
    const who = ctx.friend();
    await ctx.say(who, 'Let us count.');
    await ctx.count(who, f.ids);
    await ctx.say(who, `${Word(f.flock)} ducks.`);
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
  things: 'ducks',
  singular: { ducks: 'duck', 'pieces of bread': 'piece of bread', pieces: 'piece' },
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
    const occasion = ctx.pick(ctx.model.activity['feed-ducks'].occasions);
    const brings = ctx.friend();
    ctx.pond.broughtBag = brings;
    await ctx.say(brings, occasion);
    stage.show('board', true);
    stage.show('bag', true);
    await ctx.anyone('Here they come!', ctx.roles.filter((r) => r !== brings));
    await ducksOnPond(ctx, ctx.world.ducks);
  },
  async end(ctx) {
    const { stage } = ctx;
    await ctx.anyone('Bye, ducks! See you soon.');
    await swimTo(ctx, ctx.pond.ducks, spread(ctx.pond.ducks.length, { x: 300, y: 440, w: 1000, h: 60 }, 3), 1500);
    stage.show('board', false);
    stage.show('bag', false);
    await ctx.anyone('Where shall we go next?');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: 1800 + i * 120, y: STAND[0].y }, 1400)));
  },
  events,
};
