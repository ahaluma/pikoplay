// The frog pond (content/model/activities.js): the pond at the edge of the playground from Eulentour S3, kept
// small (docs/station-plans.md, the playground). "Do you hear that? Somebody is croaking." A very small frog,
// Pip, sits on a lily pad and cannot find home. On every lily pad there is a number; Pip lives on the biggest
// one, where his mum waits, but he does not know the numbers yet. The friends help him hop there, and flies land
// on the pads on the way. At home Pip and his mum dive into the water: "Three, two, one! Splash!"
//
// The pads are a number track from 0 to 5 (younger children) or 0 to 10. There are no plus or minus signs:
// "two pads forward". Piko is the teacher (plans/playground-teacher-report.md, section C, agreed 10 December 2026).
// Nobody judges an answer. Every answer is tried out: Pip hops onto the pad the child taps, or the child's number
// of hops; his mum looks to the pad we call; the fly lands where the child says Pip will land; the guest calls him
// by the name it claims. If it does not fit, the guest notices, we read the numbers or count the hops together
// (every tap the next pad), Pip hops on to the right one, and Piko says the result after every answer.
//
// The baby frog's name changes from visit to visit in a pattern (src/core/frog-name.js): "Pip" in the lines is
// written {baby}, and everything said here gets today's name (begin wraps ctx.say). Before he hops, the friends
// talk about his name; once the pattern is suspected, the guest says what he is called today: is that right?
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { HAND_WAIT_MS, byHandVoice } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, lineOf, numberCards, oneOrMore } from '../story.js';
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

// ---------- Piko as teacher (plans/playground-teacher-report.md, section C)

// Piko asks, says the numbers along and says the result; the guest calls, counts first and notices. Without a
// guest Piko does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
// The pads from a to b, in the order Pip goes (forward or back).
const padsBetween = (ctx, a, b) => (a <= b ? padsFrom(ctx, a, b) : padsFrom(ctx, b, a).reverse());

// Saying the numbers together (plans/playground-teacher-report.md, "Saying the numbers together"): every tap
// anywhere makes the next pad blink and Piko reads its number. After a while without a tap she goes on alone.
// word: what she says for the i-th pad (its number, or the hop count).
async function sayAlong(ctx, ids, invite, word = (id) => L().numberSay(padOf(id))) {
  const who = piko(ctx);
  ctx.byHand = true;
  ctx.checker = who;
  await pikoSays(ctx, invite);
  ctx.invited = true;
  ctx.countAlongSaid = true;
  const sayAt = (i) => ctx.stage.say(ctx.character(who), word(ids[i], i));
  const got = await ctx.stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (i) => sayAt(i - 1) });
  if (got !== null) return;
  for (const i of ids.keys()) {
    ctx.stage.point?.(ids[i]);
    await sayAt(i);
  }
}
const readTogether = (ctx, a, b) => sayAlong(ctx, padsBetween(ctx, a, b), L().readTogether);

// Pip's mum looks where we call. If Pip is not there, he croaks from his pad and she turns to him.
async function mumLooks(ctx, at) {
  ctx.stage.point?.(padId(at));
  await pikoSays(ctx, L().mumLooks(at));
  if (at === ctx.v.pip) return true;
  ctx.stage.point?.('pip');
  await tell(ctx, 'croakHere', piko(ctx));
  return false;
}

// ---------- The events

const events = {};

// The guest counts the pads aloud while Pip hops and calls the number over to his mum, and sometimes skips one
// (right about half the time, ctx.guestRight()). Is that right? (Eulentour f.ichZaehle)
events['frog-pond.count'] = {
  async show(ctx) {
    await bringInto(ctx, 'count');
    await tell(ctx, 'mumCalls', piko(ctx));
    const from = ctx.v.pip, to = from + (home(ctx) > 5 ? 3 : 2), skips = ctx.roles.includes('guest') && !ctx.guestRight();
    await guestSays(ctx, L().iCount);
    // Pip hops; the guest names each pad, and skips one if the claim is not to fit.
    for (let i = from + 1; i <= to; i++) {
      ctx.v.pip = i;
      await ctx.stage.move('pip', PIP_AT(i, home(ctx)), HOP);
      await ctx.say(guest(ctx), L().numberSay(skips && i >= from + 2 ? i + 1 : i));
    }
    return { from, to, skips, called: skips ? to + 1 : to, vars: { things: L().things.pads } };
  },
  questions: {
    'N3:check': (ctx) => ({
      who: guest(ctx), claim: L().landedOn(ctx.facts.called),
      answer: { kind: 'yesno' }, correct: !ctx.facts.skips, say: (v) => L().right(v),
    }),
  },
  async reveal(ctx, result) {
    const { from, to, skips, called } = ctx.facts;
    if (!result) return;
    // On yes his mum looks to the pad the guest called; on no we say the numbers together first.
    const doubt = result.value === false;
    if (!doubt) {
      if (!(await mumLooks(ctx, called))) await guestSays(ctx, L().iSkipped);
    }
    if (doubt || skips) {
      await sayAlong(ctx, padsFrom(ctx, from + 1, to), doubt ? L().thenTogether : L().readTogether);
      if (doubt && skips) await guestSays(ctx, L().iSkipped);
    }
    await pikoSays(ctx, L().pipOn(to));
  },
};

// Pip hops one pad further each time; we count along, then stop. Where does he hop now? Pip hops onto the pad the
// child taps. (Eulentour f.zaehlenMit, f.weiterZ, f.dann)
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
    const { q } = ctx.facts, from = q - 1;
    const tapped = result?.value ? padOf(result.value) : q;
    await hop(ctx, tapped);
    if (tapped !== q) {
      await guestSays(ctx, L().notNext);
      await readTogether(ctx, from, q);
      await hop(ctx, q);
    }
    if (result) await pikoSays(ctx, L().after(from, q));
  },
};

// Pip does not know where to go. Where is the lily pad with the four? Pip hops onto the pad the child taps.
// (Eulentour f.wohin, f.suche, f.hier)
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
    await hop(ctx, tapped);
    if (tapped !== q) {
      await guestSays(ctx, L().isThis(q));
      await readTogether(ctx, tapped, q);
      await hop(ctx, q);
    }
    if (result) await pikoSays(ctx, L().foundResult(q));
  },
};

// A fly lures Pip a little further. His mum cannot see him: which pad is he on? We call it to her, and she looks
// there. (Eulentour f.fliege, f.lesen, f.sitzt)
events['frog-pond.read'] = {
  async show(ctx) {
    await bringInto(ctx, 'read');
    const p = ctx.v.pip, q = between(ctx, p + 1, Math.min(p + 3, home(ctx) - 1));
    await tell(ctx, 'aFly');
    await flyTo(ctx, q);
    await hop(ctx, q);
    await snap(ctx);
    await tell(ctx, 'mumCantSee', piko(ctx));
    return { p, q, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.pads } };
  },
  questions: {
    'N20:recognize': (ctx) => ({
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().onThe(v), pointAt: () => 'pip',
    }),
  },
  async reveal(ctx, result) {
    const { p, q } = ctx.facts;
    if (!result) return;
    const said = typeof result.value === 'number' ? result.value : q;
    if (!(await mumLooks(ctx, said))) {
      await guestSays(ctx, L().wrongPad);
      await readTogether(ctx, p, q);
    }
    await pikoSays(ctx, L().pipOn(q));
  },
};

// The wind blows a leaf onto a pad in front of Pip. He wants onto it, but only hops where somebody calls a
// number: which number is under the leaf? The guest calls it, and Pip hops there. (Eulentour f.wind, f.laub,
// f.unter, f.huepfAuf, f.unterIst)
events['frog-pond.leaf'] = {
  async show(ctx) {
    await bringInto(ctx, 'leaf');
    const p = ctx.v.pip, q = between(ctx, p + 1, Math.min(p + 4, home(ctx) - 1));
    await tell(ctx, 'wind');
    await ctx.stage.add('leaf', P.leaf(), WIND[0], { size: SIZE.leaf, layer: 'front' });
    await ctx.stage.move('leaf', NUMBER_AT(q, home(ctx)), 1300);
    ctx.v.leaf = true;
    await tell(ctx, 'onANumber');
    await tell(ctx, 'onlyIfCalled', piko(ctx));
    return { p, q, shift: Math.floor(ctx.random() * 3), vars: { things: L().things.pads } };
  },
  questions: {
    'N10:recognize': (ctx) => ({
      answer: { kind: 'number', options: cards(ctx, ctx.facts.q) },
      correct: ctx.facts.q, say: (v) => L().underIs(v), pointAt: () => 'leaf',
    }),
  },
  async reveal(ctx, result) {
    const { q } = ctx.facts;
    if (result) {
      const said = typeof result.value === 'number' ? result.value : q;
      await guestSays(ctx, L().hopOnto(said));
      await hop(ctx, said);
      if (said !== q) {
        await guestSays(ctx, L().notOnLeaf);
        await readTogether(ctx, said, q);
        await hop(ctx, q);
      }
    }
    // The wind blows the leaf away; everybody sees the number now.
    await ctx.stage.move('leaf', WIND[1], 900);
    ctx.stage.remove('leaf');
    ctx.v.leaf = false;
    if (result) await pikoSays(ctx, L().underWas(q));
  },
};

// Flies buzz at the front, Pip wants to go forward. Where is a number bigger than three? Pip hops onto the pad
// the child taps. (Eulentour f.vorne, f.groesser, f.istGroesser)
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
    // Ahead of him the fly lands there and he snaps it; behind him there is no fly: it is still buzzing ahead.
    let to = tapped;
    if (tapped > p) await flyTo(ctx, tapped);
    await hop(ctx, tapped);
    if (tapped <= p) {
      await guestSays(ctx, L().noFlyHere);
      to = p + 1;
      await readTogether(ctx, tapped, to);
      await flyTo(ctx, to);
      await hop(ctx, to);
    }
    await snap(ctx);
    if (result) await pikoSays(ctx, L().isBigger(to, p));
  },
};

// "Pip, hop two pads forward!" or back. Where will he land? The fly lands on the pad the child says; Pip hops as
// he was told while the hops are counted, and catches the fly if it sits there. (Eulentour f.blaetterVor,
// f.blaetterZurueck, f.landet, f.sitzt)
async function hopAsTold(ctx, result) {
  const { p, k, q } = ctx.facts;
  const said = typeof result?.value === 'number' ? result.value : q;
  if (result) await flyTo(ctx, said);
  await hop(ctx, q, 'hops', piko(ctx));
  if (said !== q) {
    await guestSays(ctx, L().flyOverThere);
    await tell(ctx, 'flyComes', piko(ctx));
    await flyTo(ctx, q);
  }
  await snap(ctx);
  if (result) await pikoSays(ctx, q > p ? L().forwardResult(p, k, q) : L().backResult(p, k, q));
}

events['frog-pond.forward'] = {
  async show(ctx) {
    await bringInto(ctx, 'forward');
    // One pad first, later more (decided 9 December 2026): one for a child who practises one more.
    const p = ctx.v.pip, most = home(ctx) - 1 - p;
    const k = oneOrMore(ctx, 'frog-pond.forward', ['N9-more'], ['N16'], Math.max(2, hopsUpTo(ctx, most)), most);
    ctx.stage.point?.(padId(p));
    await guestSays(ctx, L().padsForward(k));
    await pikoSays(ctx, L().flyWillSit);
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
  reveal: hopAsTold,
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
    const said = typeof result?.value === 'number' ? result.value : k;
    // Pip hops the number of hops the child said, counted together.
    await hop(ctx, Math.min(home(ctx), p + said), 'hops', piko(ctx));
    if (v.pip < q) {
      // The counting goes on where it stopped, so the last number is the number of hops.
      await guestSays(ctx, L().notThereYet);
      await hop(ctx, q, 'hops', piko(ctx), v.pip - p);
    } else if (v.pip > q) {
      await guestSays(ctx, L().tooFar);
      await hop(ctx, q);
      await sayAlong(ctx, padsFrom(ctx, p + 1, q), L().countHopsTogether, (id, i) => L().numberSay(i + 1));
    }
    await snap(ctx);
    if (result) await pikoSays(ctx, L().toFly(k));
  },
};

// A fly buzzes behind Pip. "Pip, hop two pads back!" Where will he land? (Eulentour f.hintenFliege,
// f.blaetterZurueck, f.landet)
events['frog-pond.back'] = {
  async show(ctx) {
    await bringInto(ctx, 'back');
    const p = ctx.v.pip, k = oneOrMore(ctx, 'frog-pond.back', ['N9-fewer'], ['N17'], Math.max(2, hopsUpTo(ctx, p)), p);
    await tell(ctx, 'flyBehind', piko(ctx));
    await flyTo(ctx, Math.max(0, p - 1), { high: true });
    await guestSays(ctx, L().padsBack(k));
    await pikoSays(ctx, L().flyWillSit);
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
  reveal: hopAsTold,
};

// Pip is tired. How many hops are still missing to get home? Pip hops the child's number: short of home he hops on,
// past it he lands in the water and climbs back. The hops are counted together. (Eulentour f.muede, f.bisHause,
// f.fehlt)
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
  async reveal(ctx, result) {
    const { p, k } = ctx.facts, H = home(ctx);
    const said = typeof result?.value === 'number' ? result.value : k;
    await guestSays(ctx, L().padsForward(said));
    await hop(ctx, Math.min(H, p + said), 'hops', piko(ctx));
    if (said < k) {
      await guestSays(ctx, L().notHomeYet);
      await hop(ctx, H, 'hops', piko(ctx), said);
    } else if (said > k) {
      // One hop too many: past his home into the water, splash, and he climbs back onto his pad.
      const at = PIP_AT(H, H);
      await ctx.stage.move('pip', { x: at.x + 70, y: at.y + 30 }, HOP);
      await ctx.say(piko(ctx), L().numberSay(k + 1));
      await tell(ctx, 'intoWater', piko(ctx));
      await guestSays(ctx, L().hoppedPast);
      await ctx.stage.move('pip', at, HOP);
    }
    if (result) await pikoSays(ctx, L().homeResult(k));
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
      // The guest calls him by the name it said. Right: he turns and croaks. Wrong: he does not turn, the guest
      // names its slip, and Piko calls him by today's name. Then the result: today's name and the pattern.
      const { candidate } = plan.guess;
      await ctx.sayRaw('guest', L().callName(candidate));
      if (candidate !== plan.today) {
        await named(ctx, 'noTurn', 'piko');
        await named(ctx, 'mixedUp', 'guest');
        await named(ctx, 'callToday', 'piko');
      }
      await named(ctx, 'turns', 'piko');
      await named(ctx, 'nameToday', 'piko');
      const [a, b, c] = plan.names;
      await ctx.say('piko', lineOf(ctx, L().namePattern[plan.pattern], { a, b: b ?? a, c: c ?? a }));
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
  // Right about half the time over the days (ctx.guestRight()); a wrong claim takes another of his names.
  if (plan.guess.right === undefined) {
    const right = ctx.guestRight(), others = plan.names.filter((n) => n !== plan.today);
    plan.guess.right = right || !others.length;
    plan.guess.candidate = plan.guess.right ? plan.today : others[Math.floor(ctx.random() * others.length)];
  }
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

