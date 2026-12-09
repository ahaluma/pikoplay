// On the meadow (content/model/activities.js): the meadow right by the crossroads (docs/station-plans.md, the
// meadow). Before they set off, the friends stop at the fence and watch: today there are sheep, cows or
// blackbirds, one kind per visit. Animals come and go in two steps: first always one (one more, one fewer), later
// several (add to, take away). A few blackbirds fly past into the tree; some animals hide behind the shed or in the
// tree; and while the friends go over to the signpost, more animals come.
//
// Nobody judges an answer. Every answer plays out: an animal announced comes whatever the child said, and
// somebody counts what is there now; animals the child brings onto the meadow stay until somebody sees one too
// many and it goes back, or one still waiting at the door comes too; hidden animals come out and are counted
// (docs/concept.md, "Every answer counts").
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { Word } from '../../play/visit.js';
import { linesFor, fillLine, numberCards } from '../story.js';
import { LINES } from './meadow-lines.js';
import PHRASINGS from './meadow-phrasings.js';
import { OFF, STAND, SPOTS, BRANCHES, BEHIND, SKY, WAITING, MARKS, ON_FENCE, BY_SIGNPOST, PICTURES as P, SIZE } from './meadow-scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };

// A line of the meadow: a string, a list (one is picked), a table by age group, or a table by kind of animal
// holding any of these. Placeholders: {things}, {Look|Look}, and `vars`.
function lineOf(ctx, key, vars = {}) {
  let v = L()[key];
  if (v && typeof v === 'object' && !Array.isArray(v) && v[ctx.v.kind] !== undefined) v = v[ctx.v.kind];
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  if (Array.isArray(v)) v = ctx.pick(v);
  if (typeof v !== 'string') throw new Error(`No meadow line ${key}`);
  return fillLine(ctx, v, { things: things(ctx), ...vars });
}
const tell = (ctx, key, who = null, vars = {}) => {
  const t = lineOf(ctx, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
// A conversation of the meadow, by kind of animal: turns [slot, line] as in story.js ('a', 'b', 'b?', 'p').
async function talk(ctx, key, a = ctx.friend()) {
  let list = L()[key];
  if (!Array.isArray(list)) list = list[ctx.v.kind];
  const b = ctx.roles.filter((r) => r !== 'player' && r !== a)[0] ?? null;
  for (const [slot, line] of ctx.pick(list)) {
    if (slot === 'b?' && !b) continue;
    const who = slot === 'p' ? 'player' : slot === 'a' ? a : b ?? a;
    await ctx.say(who, fillLine(ctx, line, { things: things(ctx) }));
  }
}
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const things = (ctx) => L().things[ctx.v.kind];
const say = {
  are: (ctx) => (n) => L().are(n, ctx.v.kind),
  now: (ctx) => (n) => L().now(n, ctx.v.kind),
  left: (ctx) => (n) => L().left(n, ctx.v.kind),
  hidden: (ctx) => (n) => L().hidden(n, ctx.v.kind),
  came: (ctx) => (n) => L().came(n, ctx.v.kind),
  // What somebody expects before it happens.
  then: (ctx) => (n) => L().then(n, ctx.v.kind),
  thenLeft: (ctx) => (n) => L().thenLeft(n, ctx.v.kind),
};
const cards = (ctx, n, max = 10) => numberCards(n, ctx.facts.shift ?? 1, { min: 1, max });

// After an answer by doing (bringing animals) nobody says the answer aloud, so the script says "Let's check."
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

// ---------- The animals

// Every animal has an id and a spot on the meadow. ctx.v.on: the ids on the meadow, in the order they came.
const flies = (ctx) => ctx.v.kind === 'blackbirds';
const picture = (ctx, opts) => P.animal(ctx.v.kind, opts);
const freeSpots = (ctx) => SPOTS.map((_, i) => i).filter((i) => !Object.values(ctx.v.spot).includes(i));
// The animals on the meadow from left to right, as one counts them.
const row = (ctx, ids = ctx.v.on) => [...ids].sort((a, b) => SPOTS[ctx.v.spot[a]].x - SPOTS[ctx.v.spot[b]].x);

async function newAnimal(ctx, at, opts = {}) {
  const id = `animal-${ctx.v.made++}`;
  await ctx.stage.add(id, picture(ctx, opts), at, { size: SIZE.animal(ctx.v.kind), layer: 'things' });
  return id;
}
// A spot for a newcomer: free, and near `near` when given (where the child let it go).
function spotFor(ctx, near = null) {
  const free = freeSpots(ctx);
  if (!near) return free[Math.floor(ctx.random() * free.length)];
  return free.sort((a, b) => Math.hypot(SPOTS[a].x - near.x, SPOTS[a].y - near.y) - Math.hypot(SPOTS[b].x - near.x, SPOTS[b].y - near.y))[0];
}

// Animals that are about to come wait in sight: in the shed's door, or flying in the sky.
async function waitInSight(ctx, k) {
  const ids = [];
  const from = ctx.v.coming.length;
  for (let i = 0; i < k; i++) ids.push(await newAnimal(ctx, WAITING(ctx.v.kind, from + i), { flying: flies(ctx) }));
  ctx.v.coming.push(...ids);
  return ids;
}
// The waiting ones step (or fly down) onto the meadow, each to a free spot.
async function comeIn(ctx, ids = ctx.v.coming, near = null) {
  for (const id of ids) {
    const s = spotFor(ctx, near);
    ctx.v.spot[id] = s;
    await ctx.stage.move(id, SPOTS[s], flies(ctx) ? 700 : 900);
    if (flies(ctx)) ctx.stage.change(id, picture(ctx));
    ctx.v.on.push(id);
  }
  ctx.v.coming = ctx.v.coming.filter((id) => !ids.includes(id));
}
// Animals leave: into the shed, or up and away.
async function goAway(ctx, ids) {
  for (const id of ids) {
    if (flies(ctx)) {
      ctx.stage.change(id, picture(ctx, { flying: true, right: true }));
      await ctx.stage.move(id, SKY.right, 700);
    } else {
      ctx.stage.change(id, picture(ctx, { right: true }));
      await ctx.stage.move(id, WAITING(ctx.v.kind), 900);
    }
    ctx.stage.remove(id);
    ctx.v.on = ctx.v.on.filter((x) => x !== id);
    delete ctx.v.spot[id];
  }
  ctx.v.going = [];
}
// Some animals get ready to go: they turn to the shed, or flap their wings.
function readyToGo(ctx, k) {
  const ids = row(ctx).slice(-k);
  for (const id of ids) ctx.stage.change(id, picture(ctx, { right: true, flying: flies(ctx) }));
  ctx.v.going = ids;
  return ids;
}

// Somebody counts the animals on the meadow aloud (by hand after "Let's check.").
const countThem = (ctx, who, ids = row(ctx), from = 1) => ctx.count(who, ids, { from });

// After an answer, how it is: nothing more when a friend agreed with the child, or after a friend's answer that
// nobody doubted; otherwise somebody counts them.
async function confirmOrCount(ctx, result, n, sayIt) {
  if (ctx.agreed) return;
  if (!result) { await ctx.anyone(sayIt(n)); return; }
  if (!result.mine && !ctx.checking) return;
  const who = ctx.shower();
  if (result.mine && result.correct) {
    await ctx.say(who, sayIt(n));
    return;
  }
  await countThem(ctx, who);
  await ctx.say(who, sayIt(n));
}

// A claim: right, or one off (never below one).
function claimed(ctx, n) {
  if (ctx.random() < 0.5) return n;
  return n <= 1 || ctx.random() < 0.5 ? n + 1 : n - 1;
}

// A check question about a claim: the claimant says it, somebody asks, and the answer is yes or no.
const checkSpec = (ctx, vars, claim, right) => ({
  who: ctx.facts.claimant, vars, claim, answer: { kind: 'yesno' }, correct: right, say: (yes) => L().rightSay(yes),
});

// ---------- The events

const events = {};

// How many are there (N6 recognize)? Count each once (N4 do). Somebody counts and may skip one (N6 check).
events['meadow.how-many'] = {
  async show(ctx) {
    await tell(ctx, 'whyCount');
    const n = ctx.v.on.length;
    const skip = n >= 3 && ctx.random() < 0.5 ? 1 + Math.floor(ctx.random() * (n - 2)) : -1;
    return { n, skip, claimant: ctx.friend(), shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx) } };
  },
  questions: {
    'N6:recognize': (ctx) => ({ answer: { kind: 'number', options: cards(ctx, ctx.facts.n) }, correct: ctx.facts.n, say: say.are(ctx) }),
    // Counting along (docs/concept.md, "Counting by hand"): every tap anywhere is the next animal.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: row(ctx), countAloud: true }, check: (v) => v.counted === ctx.facts.n }),
    'N6:check': (ctx) => {
      const { n, skip, claimant } = ctx.facts, said = skip >= 0 ? n - 1 : n;
      return {
        ...checkSpec(ctx, { n: said }, L().are(said, ctx.v.kind), skip < 0),
        before: async () => {
          let k = 1;
          for (const [j, id] of row(ctx).entries()) {
            if (j === skip) continue;
            ctx.stage.point?.(id);
            await ctx.say(claimant, `${Word(k++)}.`);
          }
        },
      };
    },
  },
  async reveal(ctx, result) {
    const { n, skip, claimant } = ctx.facts;
    if (result?.type === 'N4:do') {
      if (result.mine && result.correct) await ctx.say(ctx.shower(), L().are(n, ctx.v.kind));
      return;
    }
    if (result?.type === 'N6:check') {
      // Counted right: everybody saw it, nothing more to show.
      if (skip < 0 && (ctx.agreed || result.correct)) return;
      if (!ctx.agreed && !result.mine && !ctx.checking) return;
      // The one who counted notices it when somebody agreed that one was skipped; otherwise after the count.
      if (ctx.agreed) await ctx.say(claimant, ctx.pick(L().skipped));
      const who = ctx.shower(claimant);
      await countThem(ctx, who);
      await ctx.say(who, L().are(n, ctx.v.kind));
      if (!ctx.agreed && skip >= 0) await ctx.say(claimant, ctx.pick(L().skipped));
      return;
    }
    await confirmOrCount(ctx, result, n, say.are(ctx));
  },
};

// A few blackbirds fly past and vanish into the crown of the tree. How many were there (N2 recognize)?
events['meadow.fly-past'] = {
  async show(ctx) {
    const k = 1 + Math.floor(ctx.random() * 3);
    await tell(ctx, 'lookUp');
    const ids = [];
    for (let i = 0; i < k; i++) {
      const id = `past-${i}`;
      await ctx.stage.add(id, P.animal('blackbirds', { flying: true, right: true }), { x: SKY.left.x - i * 50, y: SKY.left.y + i * 30 }, { size: SIZE.animal('blackbirds'), layer: 'front' });
      ids.push(id);
    }
    await Promise.all(ids.map((id, i) => ctx.stage.move(id, BRANCHES[i], 900)));
    for (const id of ids) ctx.stage.show(id, false);
    await tell(ctx, k === 1 ? 'inTheTreeOne' : 'inTheTree');
    return { k, ids, shift: 0 };
  },
  questions: {
    'N2:recognize': (ctx) => ({ answer: { kind: 'number', options: [1, 2, 3], dots: true }, correct: ctx.facts.k, say: (n) => L().are(n, 'blackbirds') }),
  },
  async reveal(ctx, result) {
    const { k, ids } = ctx.facts;
    // They hop out onto the branches, and somebody counts them.
    for (const id of ids) { ctx.stage.change(id, P.animal('blackbirds')); ctx.stage.show(id, true); }
    if (result && !(ctx.agreed || (!result.mine && !ctx.checking))) {
      const who = ctx.shower();
      await ctx.count(who, ids);
      await ctx.say(who, L().are(k, 'blackbirds'));
    } else if (!result) await ctx.anyone(L().are(k, 'blackbirds'));
    await tell(ctx, k === 1 ? 'flyOnOne' : 'flyOn');
    for (const id of ids) ctx.stage.change(id, P.animal('blackbirds', { flying: true, right: true }));
    await Promise.all(ids.map((id) => ctx.stage.move(id, SKY.right, 900)));
    for (const id of ids) ctx.stage.remove(id);
  },
};

// The step of one or several coming: they wait in sight, and come onto the meadow before the question, or after
// it when the question asks what will be (predict) or asks the child to bring them (do).
function coming(step) {
  const types = step === 'one'
    ? { recognize: 'N9-more:recognize', predict: 'N9-more:predict', check: 'N9-more:check', do: 'N9-more:do' }
    : { recognize: 'N16:apply', predict: 'N16:predict', check: 'N16:check', do: 'N16:do' };
  const total = (ctx) => ctx.facts.m + ctx.facts.k;
  return {
    async show(ctx) {
      const m = ctx.v.on.length, k = (ctx.next?.animals ?? m + 1) - m;
      ctx.v.later = false;
      await waitInSight(ctx, k);
      await tell(ctx, step === 'one' ? 'oneComing' : 'severalComing');
      return { m, k, claimant: ctx.friend(), claim: claimed(ctx, m + k), shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx) } };
    },
    async prepare(ctx, type) {
      if (type === types.predict || type === types.do) return;
      // A group question may be any of them: sometimes they come only afterwards, and then the group asks what
      // will be.
      if (type === null && ctx.random() < 0.4) { ctx.v.later = true; return; }
      await comeIn(ctx);
    },
    questions: {
      // Asked once they are here (the visit decides what fits before prepare, so only "later" rules them out).
      [types.recognize]: (ctx) => (ctx.v.later ? null : {
        vars: step === 'one' ? { n: ctx.facts.m, k: 1 } : { m: ctx.facts.m, k: ctx.facts.k },
        answer: { kind: 'number', options: cards(ctx, total(ctx)) }, correct: total(ctx), say: say.now(ctx),
      }),
      [types.predict]: (ctx) => (ctx.v.coming.length ? {
        vars: step === 'one' ? { n: ctx.facts.m, k: 1 } : { m: ctx.facts.m, k: ctx.facts.k },
        answer: { kind: 'number', options: cards(ctx, total(ctx)) }, correct: total(ctx), say: say.then(ctx),
      } : null),
      [types.check]: (ctx) => (ctx.v.later ? null : checkSpec(ctx,
        step === 'one' ? { n: ctx.facts.m, k: 1, m: ctx.facts.claim } : { m: ctx.facts.m, k: ctx.facts.k, n: ctx.facts.claim },
        L().claimNow(ctx.facts.claim, ctx.v.kind), ctx.facts.claim === total(ctx))),
      // The child brings them onto the meadow, by tap or drag, then says it is done.
      [types.do]: (ctx) => (ctx.v.coming.length ? {
        vars: step === 'one' ? { n: ctx.facts.m, k: 1 } : { m: ctx.facts.m, n: total(ctx) },
        answer: {
          kind: 'putOut', from: flies(ctx) ? 'waiting' : 'door', to: 'meadow', picture: picture(ctx), max: Math.min(freeSpots(ctx).length, 6),
          onPut: async (at) => {
            const id = ctx.v.coming[0] ?? await newAnimal(ctx, WAITING(ctx.v.kind), { flying: flies(ctx) });
            await comeIn(ctx, [id], at);
          },
        },
        check: (v) => v === ctx.facts.k,
      } : null),
    },
    async reveal(ctx, result) {
      const n = total(ctx);
      if (result?.type === types.do) {
        await sortOut(ctx, result, n);
        return;
      }
      if (ctx.v.coming.length) {
        ctx.v.later = false;
        await tell(ctx, 'hereTheyCome');
        await comeIn(ctx);
      }
      if (result?.type === types.check) {
        if (!(ctx.agreed && ctx.facts.claim === n)) {
          if (!ctx.agreed) await countThem(ctx, ctx.shower());
          await ctx.say(ctx.shower(), L().now(n, ctx.v.kind));
        }
        return;
      }
      await confirmOrCount(ctx, result, n, say.now(ctx));
    },
  };
}

// After the child brought animals onto the meadow: one too many goes back in, or one still waiting comes too.
// Then somebody counts. Nobody says right or wrong.
async function sortOut(ctx, result, n) {
  const have = ctx.v.on.length;
  if (have !== n && result?.mine) await letsCheck(ctx);
  const who = ctx.shower();
  if (have > n) {
    await ctx.say(who, L().now(have, ctx.v.kind));
    await ctx.say(who, L().tooMany(have - n, ctx.v.kind));
    await goAway(ctx, row(ctx).slice(n));
  } else if (have < n) {
    // The ones the child did not bring are still waiting in sight, or come now.
    while (ctx.v.coming.length + ctx.v.on.length < n) await waitInSight(ctx, n - ctx.v.on.length);
    await ctx.say(who, L().stillWaiting(n - have, ctx.v.kind));
    await comeIn(ctx, ctx.v.coming.slice(0, n - have));
  }
  for (const id of ctx.v.coming) ctx.stage.remove(id);
  ctx.v.coming = [];
  if (!(result?.mine && result.correct)) await countThem(ctx, who);
  await ctx.say(who, L().now(n, ctx.v.kind));
}

events['meadow.one-comes'] = coming('one');
events['meadow.several-come'] = coming('several');

// The step of one or several going: they get ready (turn to the shed, flap their wings), and go before the
// question, or after it when the question asks how many will be left (predict).
function going(step) {
  const types = step === 'one'
    ? { recognize: 'N9-fewer:recognize', predict: 'N9-fewer:predict', check: 'N9-fewer:check' }
    : { recognize: 'N17:apply', predict: 'N17:predict', check: 'N17:check' };
  const sayIt = (ctx) => (step === 'one' ? say.now(ctx) : say.left(ctx));
  return {
    async show(ctx) {
      const n = ctx.v.on.length, k = n - (ctx.next?.animals ?? n - 1);
      ctx.v.later = false;
      readyToGo(ctx, k);
      await tell(ctx, step === 'one' ? 'oneGoing' : 'severalGoing');
      return { n, k, claimant: ctx.friend(), claim: claimed(ctx, n - k), shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx) } };
    },
    async prepare(ctx, type) {
      if (type === types.predict) return;
      if (type === null && ctx.random() < 0.4) { ctx.v.later = true; return; }
      await tell(ctx, 'bye');
      await goAway(ctx, ctx.v.going);
    },
    questions: {
      [types.recognize]: (ctx) => (ctx.v.later ? null : {
        vars: step === 'one' ? { n: ctx.facts.n, k: 1 } : { n: ctx.facts.n, k: ctx.facts.k },
        answer: { kind: 'number', options: cards(ctx, ctx.facts.n - ctx.facts.k) }, correct: ctx.facts.n - ctx.facts.k, say: sayIt(ctx),
      }),
      [types.predict]: (ctx) => (ctx.v.going.length ? {
        vars: { n: ctx.facts.n, k: ctx.facts.k },
        answer: { kind: 'number', options: cards(ctx, ctx.facts.n - ctx.facts.k) }, correct: ctx.facts.n - ctx.facts.k, say: step === 'one' ? say.then(ctx) : say.thenLeft(ctx),
      } : null),
      [types.check]: (ctx) => (ctx.v.later ? null : checkSpec(ctx,
        step === 'one' ? { n: ctx.facts.n, k: 1, m: ctx.facts.claim } : { n: ctx.facts.n, k: ctx.facts.k, m: ctx.facts.claim },
        step === 'one' ? L().claimNow(ctx.facts.claim, ctx.v.kind) : L().claimLeft(ctx.facts.claim, ctx.v.kind), ctx.facts.claim === ctx.facts.n - ctx.facts.k)),
    },
    async reveal(ctx, result) {
      const left = ctx.facts.n - ctx.facts.k;
      if (ctx.v.going.length) {
        await tell(ctx, 'bye');
        await goAway(ctx, ctx.v.going);
      }
      if (result?.type === types.check) {
        if (!(ctx.agreed && ctx.facts.claim === left)) {
          if (!ctx.agreed) await countThem(ctx, ctx.shower());
          await ctx.say(ctx.shower(), sayIt(ctx)(left));
        }
        return;
      }
      await confirmOrCount(ctx, result, left, sayIt(ctx));
    },
  };
}

events['meadow.one-goes'] = going('one');
events['meadow.several-go'] = going('several');

// Some animals go behind the shed, or the blackbirds hop into the tree. We know how many there are: how many are
// hidden (N15 predict)? Then they come out again and somebody counts them.
events['meadow.hide'] = {
  async show(ctx) {
    const n = ctx.v.on.length, h = 1 + Math.floor(ctx.random() * (n - 1));
    const ids = row(ctx).slice(-h), to = flies(ctx) ? BEHIND.tree : BEHIND.shed;
    await tell(ctx, h === 1 ? 'oneHides' : 'someHide');
    for (const id of ids) {
      if (flies(ctx)) ctx.stage.change(id, picture(ctx, { flying: true }));
      await ctx.stage.move(id, to, 700);
      ctx.stage.show(id, false);
    }
    await tell(ctx, 'whereAreThey');
    return { n, h, ids, shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx), hideout: L().hideout[ctx.v.kind] } };
  },
  questions: {
    'N15:predict': (ctx) => ({
      vars: { n: ctx.facts.n, m: ctx.facts.n - ctx.facts.h, hideout: L().hideout[ctx.v.kind] },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.h, 5) }, correct: ctx.facts.h, say: say.hidden(ctx),
    }),
  },
  async reveal(ctx, result) {
    const { h, ids } = ctx.facts;
    await tell(ctx, h === 1 ? 'comesOut' : 'comeOut');
    const who = result && !ctx.agreed && (result.mine || ctx.checking) ? ctx.shower() : null;
    for (const [i, id] of ids.entries()) {
      ctx.stage.show(id, true);
      await ctx.stage.move(id, SPOTS[ctx.v.spot[id]], 600);
      if (flies(ctx)) ctx.stage.change(id, picture(ctx));
      if (who) { ctx.stage.point?.(id); await ctx.say(who, `${Word(i + 1)}.`); }
    }
    if (who || !result) await ctx.anyone(L().hidden(h, ctx.v.kind));
  },
};

// While the friends go over to the signpost, more animals come. Before there were m, now there are n: how many
// came (N15 apply)? Somebody counts on from m.
events['meadow.changed'] = {
  async show(ctx) {
    const m = ctx.v.on.length, k = (ctx.next?.animals ?? m + 1) - m;
    await tell(ctx, 'lookAtSignpost');
    // The signpost stands at the left end of the path: the friends go over to it and turn round to look at it,
    // as the child sees it, with their backs to the meadow; then they come back and face the meadow again.
    await Promise.all(ctx.roles.map((r) => ctx.stage.walk(ctx.character(r), BY_SIGNPOST[r] ?? BY_SIGNPOST.guest, 900)));
    await Promise.all(ctx.roles.map((r) => ctx.stage.turn(ctx.character(r), true)));
    const ids = await waitInSight(ctx, k);
    await comeIn(ctx, ids);
    await Promise.all(ctx.roles.map((r) => ctx.stage.turn(ctx.character(r), false)));
    await Promise.all(ctx.roles.map((r) => ctx.stage.walk(ctx.character(r), STAND[r] ?? STAND.guest, 900)));
    await tell(ctx, 'moreNow');
    return { m, k, n: m + k, ids, shift: Math.floor(ctx.random() * 3), vars: { things: things(ctx) } };
  },
  questions: {
    'N15:apply': (ctx) => ({
      vars: { m: ctx.facts.m, n: ctx.facts.n },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.k, 5) }, correct: ctx.facts.k, say: say.came(ctx),
    }),
  },
  async reveal(ctx, result) {
    const { m, k, ids } = ctx.facts;
    if (ctx.agreed || (result && !result.mine && !ctx.checking)) return;
    if (!result) { await ctx.anyone(L().came(k, ctx.v.kind)); return; }
    // Counting on: the ones that were there are m; the new ones are counted from m + 1.
    const who = ctx.shower();
    await ctx.say(who, L().before(m, ctx.v.kind));
    await countThem(ctx, who, ids, m + 1);
    await ctx.say(who, L().came(k, ctx.v.kind));
  },
};

// ---------- Arriving and setting off

export default {
  activity: 'meadow',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    const kind = ctx.world?.kind ?? ctx.plan.setup?.kind ?? 'sheep';
    ctx.v = { kind, on: [], spot: {}, coming: [], going: [], made: 0, later: false };
    stage.backdrop();
    for (const [id, m] of Object.entries(MARKS)) await stage.add(id, '', m.at, { size: m.size, layer: 'front' });
    // The animals are on the meadow already, spread out with room between them.
    const n = ctx.world?.animals ?? 3;
    const spots = SPOTS.map((_, i) => i).sort(() => ctx.random() - 0.5).slice(0, n);
    for (const s of spots) {
      const id = await newAnimal(ctx, SPOTS[s]);
      ctx.v.spot[id] = s;
      ctx.v.on.push(id);
    }
    // The friends come along the path from the signpost and stop at the fence.
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    await talk(ctx, 'arrive');
    // Somebody brought something for the animals: an apple, or blueberries for the blackbirds. Bringing rotates,
    // the player's character too; then it only asks, and a friend says the rest.
    // Whoever brought the apple (or the blueberries) shows it and lays it on the fence, where the animals see it.
    const who = ctx.brings(flies(ctx) ? 'berries' : 'apple');
    const hand = STAND[who] ?? STAND.guest;
    await stage.add('gift', P.gift(kind), { x: hand.x + 34, y: hand.y - 70 }, { size: SIZE.gift(kind), layer: 'front' });
    if (who === 'player') await talk(ctx, 'broughtMine');
    else await tell(ctx, 'brought', who);
    await stage.move('gift', ON_FENCE, 700);
  },
  // The friends say goodbye and go back to the signpost, where they choose the next place
  // (src/stations/crossroads/signpost.js).
  async end(ctx) {
    for (const id of ctx.v.coming) ctx.stage.remove(id);
    for (const id of ctx.v.going) ctx.stage.change(id, picture(ctx));
    ctx.v.coming = [];
    ctx.v.going = [];
    await talk(ctx, 'goodbye');
    await Promise.all(ctx.roles.map((r, i) => ctx.stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2200)));
  },
  events,
};
