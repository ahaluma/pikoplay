// The frog pond (content/model/activities.js): the pond at the edge of the playground from Eulentour S3, kept
// small (docs/station-plans.md, the playground). "Do you hear that? Somebody is croaking." A very small frog,
// Pip, sits on a lily pad and cannot find home. On every lily pad there is a number; Pip lives on the biggest
// one, where his mum waits, but he does not know the numbers yet. The friends help him hop there, and flies land
// on the pads on the way. At home Pip and his mum dive into the water: "Three, two, one! Splash!"
//
// The pads are a number track from 0 to 5 (younger children) or 0 to 10. There are no plus or minus signs:
// "two pads forward". Nobody judges an answer. Every answer plays out: Pip hops to the pad the child taps, or as
// many hops as the child says, and lands there; afterwards somebody reads the pad ("This is the five.") or
// counts the hops, and Pip hops on to the right one (docs/concept.md, "Every answer counts").
//
// The baby frog's name changes from visit to visit in a pattern (src/core/frog-name.js): "Pip" in the lines is
// written {baby}, and everything said here gets today's name (begin wraps ctx.say). Before he hops, the friends
// talk about his name; once the pattern is suspected, the guest says what he is called today: is that right?
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { HAND_WAIT_MS, byHandVoice } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, lineOf, numberCards, oneOrMore } from '../story.js';
import { frogName, planName, rememberName } from '../../core/frog-name.js';
import { LINES } from './pond-lines.js';
import PHRASINGS from './pond-phrasings.js';
import { STAND, OFF, PAD, PIP_AT, MUM_AT, FLY_AT, NUMBER_AT, BUZZ, WIND, UNDER, POND_PICTURES as P, POND_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
const HOP = 420;

const tell = (ctx, key, who = null, vars = {}) => (who ? ctx.say(who, storyText(ctx, LINES, key, vars)) : ctx.anyone(storyText(ctx, LINES, key, vars)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const between = (ctx, a, b) => a + Math.floor(ctx.random() * (b - a + 1));
const padId = (i) => `pad:${i}`;
// Who calls to Pip: the guest, otherwise Piko (Eulentour: the guest, otherwise the owl).
const caller = (ctx) => (ctx.roles.includes('guest') ? 'guest' : 'piko');
const home = (ctx) => ctx.v.home;

// ---------- Pip hops

// Pip hops pad by pad to the pad `to`. say: 'numbers' (somebody names the number of each pad), 'hops'
// (somebody counts the hops; after the child's answer the child counts by hand), or null (quietly). counted: the
// hops made before, when the counting goes on instead of starting at one again.
async function hop(ctx, to, say = null, who = ctx.friend(), counted = 0) {
  const v = ctx.v, step = to > v.pip ? 1 : -1, pads = [];
  for (let i = v.pip + step; step > 0 ? i <= to : i >= to; i += step) pads.push(i);
  if (!pads.length) return;
  const one = async (i) => { v.pip = i; await ctx.stage.move('pip', PIP_AT(i, home(ctx)), HOP); };
  if (say === 'hops' && ctx.byHand) {
    // The child taps for each hop; Piko says the number. After a while without a tap she goes on.
    who = byHandVoice(ctx) ?? who;
    let done = 0;
    if (!ctx.countAlongSaid) { ctx.countAlongSaid = true; await ctx.say(who, (ctx.invited ? talkLines().countAlong : `${talkLines().countTogether} ${talkLines().countAlong}`)); }
    await ctx.stage.answer({ kind: 'countAlong', ids: pads.map(padId), wait: HAND_WAIT_MS, onCount: async (n) => { if (n > done) { done = n; await one(pads[n - 1]); await ctx.stage.say(ctx.character(who), L().numberSay(counted + n)); } } });
    for (let n = done + 1; n <= pads.length; n++) { await one(pads[n - 1]); await ctx.say(who, L().numberSay(counted + n)); }
    return;
  }
  for (const [n, i] of pads.entries()) {
    await one(i);
    if (say === 'numbers') await ctx.say(who, L().numberSay(i));
    else if (say === 'hops') await ctx.say(who, L().numberSay(counted + n + 1));
  }
}

// A fly comes and lands on a pad (or only buzzes above it).
async function flyTo(ctx, i, { high = false } = {}) {
  if (!ctx.v.fly) { await ctx.stage.add('fly', P.fly(), BUZZ, { size: SIZE.fly, layer: 'front' }); ctx.v.fly = true; }
  await ctx.stage.move('fly', FLY_AT(i, home(ctx), high), 1100);
}
// Pip snaps the fly, if it sits where he is.
async function snap(ctx) {
  const v = ctx.v;
  if (!v.fly) return;
  ctx.stage.change('pip', P.frog(true));
  await ctx.stage.move('fly', PIP_AT(v.pip, home(ctx)), 300);
  ctx.stage.remove('fly');
  v.fly = false;
  ctx.stage.change('pip', P.frog(false));
  await tell(ctx, 'snap');
}

// Somebody calls Pip to a pad, or a fly lures him there; Pip hops, somebody names the numbers. Used to bring him
// to where the next scene can be played, forwards or back.
async function callTo(ctx, to) {
  const v = ctx.v;
  if (to === v.pip) return;
  if (to > v.pip && ctx.random() < 0.5) {
    await tell(ctx, 'aFly');
    await flyTo(ctx, to);
    ctx.stage.point?.(padId(to));
    await hop(ctx, to, 'numbers');
    await snap(ctx);
  } else {
    await ctx.say(caller(ctx), to > v.pip ? L().hopOnto(to) : L().comeBack(to));
    ctx.stage.point?.(padId(to));
    await hop(ctx, to, 'numbers');
  }
}

// Where Pip must sit for a scene, by how far the pads go: [from, to] for 0 to 10, and for 0 to 5.
const RANGE = {
  count: [[0, 4], [0, 2]], further: [[0, 4], [0, 2]], find: [[0, 6], [0, 3]], read: [[0, 7], [0, 3]], leaf: [[0, 7], [0, 3]],
  bigger: [[2, 6], [1, 3]], forward: [[0, 6], [0, 2]], fly: [[1, 6], [0, 2]], back: [[4, 9], [3, 4]], tired: [[3, 8], [1, 4]],
};
async function bringInto(ctx, scene) {
  const [lo, hi] = RANGE[scene][home(ctx) > 5 ? 0 : 1], p = ctx.v.pip;
  if (p < lo) await callTo(ctx, between(ctx, lo, Math.min(hi, lo + 1)));
  else if (p > hi) await callTo(ctx, hi);
}
// How far Pip hops when called: two to four pads among 0 to 10, one or two among 0 to 5; never past `most`.
const hopsUpTo = (ctx, most) => Math.max(1, Math.min(most, home(ctx) > 5 ? between(ctx, 2, 4) : between(ctx, 1, 2)));

// Pads to tap: from a to b, inside the pond.
const padsFrom = (ctx, a, b) => { const out = []; for (let i = Math.max(0, a); i <= Math.min(home(ctx), b); i++) out.push(padId(i)); return out; };
const padOf = (id) => Number(String(id).split(':')[1]);
const cards = (ctx, n) => numberCards(n, ctx.facts.shift, { min: 0, max: home(ctx) });

// ---------- The events

const events = {};

// A friend counts along while Pip hops, and sometimes skips a number. Did they count right? (Eulentour
// f.ichZaehle, f.nochmalZaehlen)
events['frog-pond.count'] = {
  async show(ctx) {
    await bringInto(ctx, 'count');
    const counter = ctx.pick(ctx.rested(ctx.roles.filter((r) => r !== 'player'), 1));
    const from = ctx.v.pip, to = from + (home(ctx) > 5 ? 3 : 2), skips = ctx.random() < 0.5;
    await ctx.say(counter, L().iCount);
    // Pip hops; the counter names each pad, and skips one if they slip.
    for (let i = from + 1; i <= to; i++) {
      ctx.v.pip = i;
      await ctx.stage.move('pip', PIP_AT(i, home(ctx)), HOP);
      await ctx.say(counter, L().numberSay(skips && i >= from + 2 ? i + 1 : i));
    }
    return { counter, from, to, skips, vars: { things: L().things.pads } };
  },
  questions: {
    'N3:check': (ctx) => ({
      who: ctx.facts.counter, claim: L().landedOn(ctx.facts.skips ? ctx.facts.to + 1 : ctx.facts.to),
      answer: { kind: 'yesno' }, correct: !ctx.facts.skips, say: (v) => L().right(v),
    }),
  },
  async reveal(ctx, result) {
    const { from, to, skips, counter } = ctx.facts;
    if (!skips && (ctx.agreed || !result || !ctx.checking)) return;
    // Somebody counts again, pointing at each pad.
    const who = skips ? ctx.shower(counter) : ctx.shower();
    await ctx.say(who, L().countAgain);
    for (let i = from + 1; i <= to; i++) { ctx.stage.point?.(padId(i)); await ctx.say(who, L().numberSay(i)); }
    await ctx.say(who, L().sitsOn(to));
  },
};

// Pip hops one pad further each time; we count along, then stop. Where does he hop now? (Eulentour
// f.zaehlenMit, f.weiterZ, f.dann)
events['frog-pond.further'] = {
  async show(ctx) {
    await bringInto(ctx, 'further');
    await tell(ctx, 'weCountAlong');
    await hop(ctx, ctx.v.pip + (home(ctx) > 5 ? 2 : 1), 'numbers');
    const q = ctx.v.pip + 1;
    return { q, vars: { things: L().things.pads } };
  },
  questions: {
    'N10:predict': (ctx) => ({
      answer: { kind: 'pick', ids: padsFrom(ctx, ctx.v.pip - 1, ctx.v.pip + 3).filter((id) => padOf(id) !== ctx.v.pip) },
      correct: padId(ctx.facts.q), say: (v) => L().hopsOnto(padOf(v)), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { q } = ctx.facts;
    // Pip hops where the child tapped; then, if it is not the next one, somebody says what comes next.
    const tapped = result?.value ? padOf(result.value) : q;
    await hop(ctx, tapped);
    if (tapped !== q) {
      ctx.stage.point?.(padId(q));
      await ctx.say(ctx.shower(), L().after(q - 1, q));
      await hop(ctx, q, 'numbers', ctx.shower());
    }
  },
};

// Pip does not know where to go. Where is the lily pad with the four? (Eulentour f.wohin, f.suche, f.hier)
events['frog-pond.find'] = {
  async show(ctx) {
    await bringInto(ctx, 'find');
    const p = ctx.v.pip, q = between(ctx, p + 1, Math.min(p + 4, home(ctx) - 1));
    await tell(ctx, 'whereTo');
    return { q, vars: { n: q, things: L().things.pads } };
  },
  questions: {
    'N20:do': (ctx) => ({
      vars: { n: ctx.facts.q },
      answer: { kind: 'pick', ids: padsFrom(ctx, ctx.v.pip - 2, ctx.v.pip + 5).filter((id) => padOf(id) !== ctx.v.pip && padOf(id) < home(ctx)) },
      correct: padId(ctx.facts.q), say: (v) => L().thereIs(padOf(v)), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { q } = ctx.facts;
    const tapped = result?.value ? padOf(result.value) : q;
    await hop(ctx, tapped, 'numbers');
    if (tapped !== q) {
      const who = ctx.shower();
      await ctx.say(who, L().thisIs(tapped));
      ctx.stage.point?.(padId(q));
      await ctx.say(who, L().hereIs(q));
      await hop(ctx, q, 'numbers', who);
    }
  },
};

// A fly lures Pip a little further. Which pad is he on now? (Eulentour f.fliege, f.lesen, f.sitzt)
events['frog-pond.read'] = {
  async show(ctx) {
    await bringInto(ctx, 'read');
    const p = ctx.v.pip, q = between(ctx, p + 1, Math.min(p + 3, home(ctx) - 1));
    await tell(ctx, 'aFly');
    await flyTo(ctx, q);
    await hop(ctx, q);
    await snap(ctx);
    return { q, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.pads } };
  },
  questions: {
    'N20:recognize': (ctx) => ({
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().sitsOn(v), pointAt: () => 'pip',
    }),
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed || !ctx.checking) return;
    const who = ctx.shower();
    ctx.stage.point?.(padId(ctx.facts.q));
    await ctx.say(who, L().sitsOn(ctx.facts.q));
  },
};

// The wind blows a leaf onto a pad in front of Pip. Which number is under the leaf? (Eulentour f.wind, f.laub,
// f.unter, f.unterIst)
events['frog-pond.leaf'] = {
  async show(ctx) {
    await bringInto(ctx, 'leaf');
    const p = ctx.v.pip, q = between(ctx, p + 1, Math.min(p + 4, home(ctx) - 1));
    await tell(ctx, 'wind');
    await ctx.stage.add('leaf', P.leaf(), WIND[0], { size: SIZE.leaf, layer: 'front' });
    await ctx.stage.move('leaf', NUMBER_AT(q, home(ctx)), 1300);
    ctx.v.leaf = true;
    await tell(ctx, 'onANumber');
    return { q, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.pads } };
  },
  questions: {
    'N10:recognize': (ctx) => ({
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().underIs(v), pointAt: () => 'leaf',
    }),
  },
  async reveal(ctx, result) {
    // The leaf blows away; whatever was said, everybody sees the number now.
    await ctx.stage.move('leaf', WIND[1], 900);
    ctx.stage.remove('leaf');
    ctx.v.leaf = false;
    if (result && !ctx.agreed && ctx.checking) {
      ctx.stage.point?.(padId(ctx.facts.q));
      await ctx.say(ctx.shower(), L().underIs(ctx.facts.q));
    }
  },
};

// Flies buzz at the front, Pip wants to go forward. Where is a number bigger than three? (Eulentour f.vorne,
// f.groesser, f.istGroesser)
events['frog-pond.bigger'] = {
  async show(ctx) {
    await bringInto(ctx, 'bigger');
    // The fly buzzes above the pads in front of Pip, so everybody sees where "ahead" is.
    await flyTo(ctx, Math.min(home(ctx) - 1, ctx.v.pip + 2), { high: true });
    await tell(ctx, 'fliesAhead');
    ctx.stage.point?.(padId(ctx.v.pip));
    return { p: ctx.v.pip, vars: { n: ctx.v.pip, things: L().things.pads } };
  },
  questions: {
    'N10:do': (ctx) => {
      const p = ctx.facts.p, top = Math.min(home(ctx) - 1, p + 3);
      return {
        vars: { n: p },
        answer: { kind: 'pick', ids: padsFrom(ctx, p - 3, top).filter((id) => padOf(id) !== p) },
        correct: padId(p + 1), check: (v) => padOf(v) > p, say: (v) => L().thereIs(padOf(v)), pointAt: (v) => v,
      };
    },
  },
  async reveal(ctx, result) {
    const { p } = ctx.facts;
    const tapped = result?.value ? padOf(result.value) : p + 1;
    // Pip hops where the child tapped. Ahead of him the fly lands there and he snaps it; behind him there is
    // no fly: it is still buzzing ahead.
    if (tapped > p) await flyTo(ctx, tapped);
    await hop(ctx, tapped, 'numbers');
    if (tapped > p) await snap(ctx);
    else {
      const who = ctx.shower();
      await tell(ctx, 'noFlyHere', who);
      await ctx.say(who, L().isSmaller(tapped, p));
      await ctx.say(who, L().isBigger(p + 1, p));
      await flyTo(ctx, p + 1);
      await hop(ctx, p + 1, 'numbers', who);
      await snap(ctx);
    }
  },
};

// "Pip, hop two pads forward!" Where will he land? (Eulentour f.blaetterVor, f.landet, f.sitzt)
events['frog-pond.forward'] = {
  async show(ctx) {
    await bringInto(ctx, 'forward');
    // One pad first, later more (decided 9 December 2026): one for a child who practises one more.
    const p = ctx.v.pip, most = home(ctx) - 1 - p;
    const k = oneOrMore(ctx, 'frog-pond.forward', ['N9-more'], ['N16'], Math.max(2, hopsUpTo(ctx, most)), most);
    ctx.stage.point?.(padId(p));
    await ctx.say(caller(ctx), L().padsForward(k));
    return { p, k, q: p + k, shift: Math.floor(ctx.random() * 3), vars: { m: p, k, things: L().things.pads } };
  },
  questions: {
    'N9-more:predict': (ctx) => (ctx.facts.k === 1 ? {
      vars: { m: ctx.facts.p },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().landsOn(v),
    } : null),
    'N16:predict': (ctx) => (ctx.facts.k < 2 ? null : {
      vars: { m: ctx.facts.p, k: ctx.facts.k },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().landsOn(v),
    }),
  },
  async reveal(ctx, result) {
    // Pip hops as he was told; somebody counts the hops, and says where he sits.
    const who = ctx.shower();
    await hop(ctx, ctx.facts.q, 'hops', who);
    if (!ctx.agreed) await ctx.say(who, L().sitsOn(ctx.facts.q));
  },
};

// A fly sits further along. How many hops does Pip need to the fly? Pip hops as many as the child says.
// (Eulentour f.fliegeSitzt, f.bisFliege, f.waren)
events['frog-pond.fly'] = {
  async show(ctx) {
    await bringInto(ctx, 'fly');
    const p = ctx.v.pip, k = Math.max(1, Math.min(home(ctx) > 5 ? between(ctx, 2, 4) : between(ctx, 1, 3), home(ctx) - 1 - p));
    await flyTo(ctx, p + k);
    await ctx.anyone(L().flySits(p + k));
    return { p, k, q: p + k, shift: Math.floor(ctx.random() * 3), vars: { n: p + k, m: p, things: L().things.hops } };
  },
  questions: {
    'N15:recognize': (ctx) => ({
      vars: { n: ctx.facts.q, m: ctx.facts.p },
      answer: { kind: 'number', options: numberCards(ctx.facts.k, ctx.facts.shift, { min: 1, max: 5 }) },
      correct: ctx.facts.k, say: (v) => L().needsHops(v),
    }),
  },
  async reveal(ctx, result) {
    const { p, k, q } = ctx.facts, v = ctx.v;
    // Pip hops the number of hops the child said; somebody counts them.
    const said = typeof result?.value === 'number' ? result.value : k;
    const who = ctx.shower();
    await hop(ctx, Math.min(home(ctx) - 1, p + said), 'hops', who);
    if (v.pip < q) {
      // The counting goes on where it stopped, so the last number is the number of hops.
      await ctx.say(who, L().notThereYet);
      await hop(ctx, q, 'hops', who, v.pip - p);
    } else if (v.pip > q) {
      await ctx.say(who, L().tooFar);
      await hop(ctx, q, null, who);
    }
    await snap(ctx);
    if (said !== k || ctx.checking) await ctx.say(who, L().thatWere(k));
  },
};

// A fly buzzes behind Pip. "Pip, hop two pads back!" Where will he land? (Eulentour f.hintenFliege,
// f.blaetterZurueck, f.landet)
events['frog-pond.back'] = {
  async show(ctx) {
    await bringInto(ctx, 'back');
    const p = ctx.v.pip, k = oneOrMore(ctx, 'frog-pond.back', ['N9-fewer'], ['N17'], Math.max(2, hopsUpTo(ctx, p)), p);
    await tell(ctx, 'flyBehind', ctx.other(caller(ctx)));
    await flyTo(ctx, Math.max(0, p - 1), { high: true });
    await ctx.say(caller(ctx), L().padsBack(k));
    return { p, k, q: p - k, shift: Math.floor(ctx.random() * 3), vars: { n: p, k, things: L().things.pads } };
  },
  questions: {
    'N9-fewer:predict': (ctx) => (ctx.facts.k === 1 ? {
      vars: { n: ctx.facts.p },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().landsOn(v),
    } : null),
    'N17:predict': (ctx) => (ctx.facts.k < 2 ? null : {
      vars: { n: ctx.facts.p, k: ctx.facts.k },
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().landsOn(v),
    }),
  },
  async reveal(ctx) {
    const who = ctx.shower();
    await flyTo(ctx, ctx.facts.q);
    await hop(ctx, ctx.facts.q, 'hops', who);
    await snap(ctx);
    if (!ctx.agreed) await ctx.say(who, L().sitsOn(ctx.facts.q));
  },
};

// Pip is tired. How many hops are still missing to get home? Then he hops home, and somebody counts the hops.
// (Eulentour f.muede, f.bisHause, f.fehlt)
events['frog-pond.tired'] = {
  async show(ctx) {
    await bringInto(ctx, 'tired');
    await tell(ctx, 'tired');
    ctx.stage.point?.('frog-mum');
    const p = ctx.v.pip;
    return { p, k: home(ctx) - p, shift: Math.floor(ctx.random() * 3), vars: { n: home(ctx), m: p, things: L().things.hops } };
  },
  questions: {
    'N15:apply': (ctx) => ({
      vars: { n: home(ctx), m: ctx.facts.p },
      answer: { kind: 'number', options: numberCards(ctx.facts.k, ctx.facts.shift, { min: 1, max: home(ctx) }) },
      correct: ctx.facts.k, say: (v) => L().missingHops(v),
    }),
  },
  async reveal(ctx) {
    const who = ctx.shower();
    await ctx.say(caller(ctx), L().hopHome);
    await hop(ctx, home(ctx), 'hops', who);
    if (!ctx.agreed) await ctx.say(who, L().thatWere(ctx.facts.k));
  },
};

// ---------- What is he called today?

// What is the baby frog called today (Eulentour wieHeisstEr)? Piko calls him by a name as if she knew it for sure.
// What the others say depends on the phase: first nothing, then doubt, then a name comes back, then the
// suspicion of a pattern. Only then, with a guest, the guest says what he is called today: is that right (P3 or
// P5 check)? Piko names him, which shows it. The baby only croaks. Without a guest the player's character says
// the guest's lines, but only those that are questions; the claim needs the guest.
const named = (ctx, key, who, vars = {}) => ctx.say(who, storyText(ctx, LINES, key, { baby: ctx.v.baby, ...vars }));
// The guest says it; without a guest the player's character asks its own question (key: the player's line).
const guestOr = (ctx, key, playerKey, vars) => (ctx.roles.includes('guest') ? named(ctx, key, 'guest', vars) : playerKey ? named(ctx, playerKey, 'player', vars) : null);
async function readOut(ctx, history) {
  await named(ctx, 'nameLast', 'piko');
  for (const name of history) { ctx.stage.point?.('pip'); await ctx.sayRaw('piko', L().nameOne(name)); }
}
events['frog-pond.name'] = {
  async show(ctx) {
    const plan = ctx.v.name, { phase } = plan;
    await ctx.stage.look('piko', 'player');
    ctx.stage.point?.('pip');
    if (phase === 'guess' && ctx.roles.includes('guest')) {
      await named(ctx, 'nameSeeIf', 'guest');
      await readOut(ctx, plan.history);
    }
    return { vars: {} };
  },
  questions: {
    // The skill of the pattern: AB is P3, the longer ones P5. The other type stages nothing.
    'P3:check': (ctx) => claimFor(ctx, 'P3'),
    'P5:check': (ctx) => claimFor(ctx, 'P5'),
  },
  async reveal(ctx, result) {
    const plan = ctx.v.name, { phase } = plan, guest = ctx.roles.includes('guest');
    let right = false;
    if (phase === 'guess' && result?.mine) {
      right = result.correct;
      await named(ctx, 'nameToday', 'piko');
      // After the child's answer Piko says how she calls him; she still says he simply has several names.
      if (ctx.checking) {
        const [a, b, c] = plan.names;
        await ctx.say('piko', lineOf(ctx, L().namePattern[plan.pattern], { a, b: b ?? a, c: c ?? a }));
      }
      await named(ctx, 'nameMany', 'piko');
    } else if (phase === 'guess' || phase === 'suspicion') {
      // The names keep coming back. Piko reads out what she called him last.
      await guestOr(ctx, 'nameAgain', 'playerAgain');
      await readOut(ctx, plan.history);
      await named(ctx, 'nameIs', 'piko');
      await guestOr(ctx, 'nameSuspect', 'playerSuspect');
      await named(ctx, 'nameSure', 'piko');
      await named(ctx, 'nameWatch', guest ? 'guest' : 'piko');
    } else {
      await named(ctx, 'nameIs', 'piko');
      if (phase === 'sure') {
        if (guest) await named(ctx, 'nameHello', 'guest');
      } else if (phase === 'doubt') {
        // Does Piko really know his name?
        if (plan.before && plan.before !== plan.today) {
          await guestOr(ctx, 'nameDoubt', 'playerDoubt', { before: plan.before });
          await named(ctx, 'nameSure', 'piko');
        } else {
          await named(ctx, 'nameHow', guest ? 'guest' : 'player');
          await named(ctx, 'nameSees', 'piko');
        }
        if (guest) await named(ctx, 'nameAsk', 'player');
      } else {
        // The name is not new. Nobody thinks of a pattern yet.
        await guestOr(ctx, 'nameHunch', 'playerHunch');
        await named(ctx, 'nameSure', 'piko');
      }
    }
    await ctx.stage.gesture?.(ctx.character('piko'), 'wonder');
    await named(ctx, 'nameCroak', 'piko');
    const { state, cracked } = rememberName(ctx.v.nameState, { today: plan.today, right, phase }, ctx.plan.group === 'little' ? 3 : 5, ctx.random);
    ctx.plan.frogName = state;
    if (cracked && guest) {
      await named(ctx, 'nameCracked', 'guest');
      await named(ctx, 'nameNew', 'piko');
    }
    // Then the story goes on: where he lives, the numbers, and that he does not know them yet.
    await intro(ctx);
  },
};
// The guest's claim, in the guess phase, when the pattern trains this skill. Right about half the time.
function claimFor(ctx, skill) {
  const plan = ctx.v.name;
  if (plan.phase !== 'guess' || plan.guess?.skill !== skill || !ctx.roles.includes('guest')) return null;
  const { candidate } = plan.guess;
  return {
    childOnly: true, who: 'guest', claim: L().nameClaim(candidate),
    answer: { kind: 'yesno' }, correct: candidate === plan.today, say: (v) => L().right(v),
  };
}
async function intro(ctx) {
  const H = ctx.v.home;
  ctx.stage.point?.('frog-mum');
  await tell(ctx, 'livesThere', 'piko');
  await ctx.say('piko', L().numbers(H));
  ctx.stage.point?.('pip');
  await tell(ctx, 'small', 'piko');
  await tell(ctx, 'help', ctx.roles.includes('guest') ? 'guest' : 'piko');
}

// The questions name the frog by the station's figure; it is today's name, set when the visit begins (one visit
// at a time plays).
let babyToday = 'Pip';
const withFigure = (words) => Object.defineProperty({ ...words }, 'figure', { get: () => babyToday, enumerable: true });

// ---------- Arriving, going home, diving and going on

export default {
  activity: 'frog-pond',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, withFigure(l.words)])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx, H = ctx.world.home;
    // Today's name: from what the pond remembers (ctx.plan.frogName), counted on after the name scene.
    const nameState = frogName(ctx.plan.frogName ?? null, ctx.plan.group === 'little' ? 3 : 5, ctx.random);
    const name = planName(nameState, ctx.random);
    ctx.v = { home: H, pip: 0, fly: false, leaf: false, nameState, name, baby: name.today };
    babyToday = name.today;
    // Every line says {baby} for the frog; it gets today's name here. sayRaw: a name as it is (the names read out).
    const say = ctx.say.bind(ctx);
    ctx.sayRaw = say;
    ctx.say = (who, t) => say(who, String(t).replaceAll('{baby}', ctx.v.baby));
    stage.backdrop();
    for (let i = 0; i <= H; i++) await stage.add(padId(i), P.pad(i), PAD(i, H), { size: SIZE.pad, layer: 'front' });
    await stage.add('frog-mum', P.mum(), MUM_AT(H), { size: SIZE.mum, layer: 'front' });
    await stage.add('pip', P.frog(), PIP_AT(0, H), { size: SIZE.frog, layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Somebody croaks: a very small frog who cannot find home (Eulentour f.ankommen.*).
    await talk(ctx, 'arrive');
    // The name scene (frog-pond.name) comes first in every order and goes on with the story.
  },
  async end(ctx) {
    const { stage, v } = ctx;
    if (v.leaf) { stage.remove('leaf'); v.leaf = false; }
    if (v.pip !== v.home) {
      await ctx.say(caller(ctx), L().hopHome);
      ctx.stage.point?.('frog-mum');
      await hop(ctx, v.home, 'numbers');
    }
    if (v.fly) { stage.remove('fly'); v.fly = false; }
    // At home: his mum is glad; they dive (Eulentour f.daheim, f.danke, f.abtauchen, f.dreiZweiEins, f.platsch).
    await tell(ctx, 'home', 'piko');
    await tell(ctx, 'thanks');
    await tell(ctx, 'dive', 'piko');
    await ctx.say(caller(ctx), L().countdown);
    await Promise.all([stage.move('pip', UNDER(v.home), 500), stage.move('frog-mum', UNDER(v.home), 500)]);
    stage.remove('pip');
    stage.remove('frog-mum');
    v.dived = true;
    await tell(ctx, 'splash', 'piko');
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};

