// The frog pond (content/model/activities.js; station 10 of the flow of 10 December 2026): "Do you hear that?
// Somebody is croaking." A very small frog, Pip, sits on a lily pad and cannot find home. On every lily pad there
// is a number; Pip lives on the biggest one, where his mum waits. The friends help him hop there pad by pad. At
// home Pip and his mum dive into the water: "Three, two, one! Splash!"
//
// The main task (plans/hauptaufgabe-stufen-konzept.md): "Pip is tired. How many hops are still missing to get
// home?" Pip hops the child's number; short of home he stops, past it he lands in the water and climbs back. Then
// the help comes in levels: 1. the guest asks how far it still is, and the child says again; 2. we count pad by
// pad together. On the way: where does he hop now (one pad further each time). Up, from 5: the numbers on the
// pads, where is the pad with the four (N20). Struck (approved 10 December 2026): his changing name, whether the
// guest counted right, the leaf on a number, hopping forward and back, and the flies.
//
// The pads are a number track from 0 to 5 (younger children) or 0 to 10. Piko is the teacher. Nobody judges an
// answer. Every answer is tried out: Pip hops onto the pad the child taps, or the child's number of hops. If it
// does not fit, the guest notices, we read the numbers or count the hops together (every tap the next pad), and
// Piko says the result after every answer.
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { HAND_WAIT_MS, byHandVoice, takeUp } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './pond-lines.js';
import PHRASINGS from './pond-phrasings.js';
import { STAND, OFF, PAD, PIP_AT, MUM_AT, UNDER, POND_PICTURES as P, POND_SIZE as SIZE } from './scene.js';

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

// Somebody calls Pip to a pad; Pip hops, somebody names the numbers. Used to bring him to where the next scene can
// be played, forwards or back.
async function callTo(ctx, to) {
  const v = ctx.v;
  if (to === v.pip) return;
  await ctx.say(caller(ctx), to > v.pip ? L().hopOnto(to) : L().comeBack(to));
  ctx.stage.point?.(padId(to));
  await hop(ctx, to, 'numbers');
}

// Where Pip must sit for a scene, by how far the pads go: [from, to] for 0 to 10, and for 0 to 5.
const RANGE = { further: [[0, 4], [0, 2]], find: [[0, 6], [0, 3]], flower: [[5, 8], [2, 3]], tired: [[3, 8], [1, 4]] };
async function bringInto(ctx, scene) {
  const [lo, hi] = RANGE[scene][home(ctx) > 5 ? 0 : 1], p = ctx.v.pip;
  if (p < lo) await callTo(ctx, between(ctx, lo, Math.min(hi, lo + 1)));
  else if (p > hi) await callTo(ctx, hi);
}

// Pads to tap: from a to b, inside the pond.
const padsFrom = (ctx, a, b) => { const out = []; for (let i = Math.max(0, a); i <= Math.min(home(ctx), b); i++) out.push(padId(i)); return out; };
const padOf = (id) => Number(String(id).split(':')[1]);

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

// ---------- The events

const events = {};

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

// One more, one fewer up to 10 (up, from 5 and a half, plans/fehlende-faehigkeiten-bericht.md): Pip has lost his
// little flower. It lies on the pad behind him (he hops one back) or floats onto the pad in front of him (one
// further). Pip sits on the seven and hops one back: where does he land? Pip hops onto the pad the child taps; when
// the flower is not there, the guest notices, we read the numbers together, and Pip hops on to it.
events['frog-pond.flower'] = {
  async show(ctx) {
    await bringInto(ctx, 'flower');
    const p = ctx.v.pip, wanted = new Set(ctx.plan.questions ?? []);
    const fewer = wanted.has('N9-fewer-10:predict'), more = wanted.has('N9-more-10:predict');
    const back = fewer === more ? ctx.random() < 0.5 : fewer;
    const q = back ? p - 1 : p + 1;
    await ctx.stage.add('flower', P.flower(), PIP_AT(q, home(ctx)), { size: SIZE.flower, layer: 'front' });
    ctx.stage.point?.('flower');
    await tell(ctx, back ? 'flowerBehind' : 'flowerAhead');
    return { p, q, back, vars: { n: p, things: L().things.pads } };
  },
  questions: {
    'N9-fewer:predict': (ctx, f = ctx.facts) => (f.back ? {
      vars: { n: f.p },
      answer: { kind: 'pick', ids: padsFrom(ctx, f.p - 3, f.p + 1).filter((id) => padOf(id) !== f.p) },
      correct: padId(f.q), say: (v) => L().hopsOnto(padOf(v)), pointAt: (v) => v,
    } : null),
    'N9-more:predict': (ctx, f = ctx.facts) => (f.back ? null : {
      vars: { n: f.p },
      answer: { kind: 'pick', ids: padsFrom(ctx, f.p - 1, f.p + 3).filter((id) => padOf(id) !== f.p && padOf(id) < home(ctx)) },
      correct: padId(f.q), say: (v) => L().hopsOnto(padOf(v)), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { p, q, back } = ctx.facts;
    const tapped = result?.value ? padOf(result.value) : q;
    await hop(ctx, tapped);
    if (tapped !== q) {
      await guestSays(ctx, L().noFlower);
      await readTogether(ctx, p, q);
      await hop(ctx, q);
    }
    ctx.stage.remove('flower');
    await tell(ctx, 'gotFlower');
    if (result) await pikoSays(ctx, back ? L().oneBack(p, q) : L().oneFurther(p, q));
  },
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
    const { k } = ctx.facts, H = home(ctx);
    // Pip hops n pads from where he is: short of home he stops there, one too many takes him into the water, and
    // he climbs back onto the pad he hopped from.
    const tryHops = async (n) => {
      const from = ctx.v.pip, left = H - from;
      await guestSays(ctx, L().padsForward(n));
      await hop(ctx, Math.min(H, from + n), 'hops', piko(ctx));
      if (n > left) {
        const at = PIP_AT(H, H);
        await ctx.stage.move('pip', { x: at.x + 70, y: at.y + 30 }, HOP);
        await ctx.say(piko(ctx), L().numberSay(left + 1));
        await tell(ctx, 'intoWater', piko(ctx));
        await guestSays(ctx, L().hoppedPast);
        await hop(ctx, from);
      } else if (n < left) await guestSays(ctx, L().notHomeYet);
    };
    await tryHops(typeof result?.value === 'number' ? result.value : k);
    // Not home yet: 1. the guest asks how far it still is, and the child says again; 2. we count pad by pad.
    if (ctx.v.pip !== H) {
      await guestSays(ctx, L().howFar);
      const left = H - ctx.v.pip;
      const again = await ctx.stage.answer({ kind: 'number', options: numberCards(left, Math.floor(ctx.random() * 3), { min: 1, max: H }), wait: HAND_WAIT_MS });
      if (typeof again === 'number') {
        await ctx.say('player', L().missingHops(again));
        await pikoSays(ctx, takeUp(ctx, again));
        await tryHops(again);
      }
    }
    if (ctx.v.pip !== H) {
      await ctx.lookTogether();
      ctx.stage.point?.('frog-mum');
      await pikoSays(ctx, L().padByPad);
      ctx.byHand = true;
      ctx.invited = true;
      ctx.countAlongSaid = true;
      // The hops since he got tired count: we count on from them, so the count ends with all the hops home.
      const done = ctx.v.pip - ctx.facts.p;
      if (done > 0) await pikoSays(ctx, L().hoppedAlready(done));
      await hop(ctx, H, 'hops', piko(ctx), done);
    }
    if (result) await pikoSays(ctx, L().homeResult(k));
  },
};

// The story after arriving: where he lives, the numbers, and that he does not know them yet.
async function intro(ctx) {
  const H = ctx.v.home;
  ctx.stage.point?.('frog-mum');
  await tell(ctx, 'livesThere', 'piko');
  await ctx.say('piko', L().numbers(H));
  ctx.stage.point?.('pip');
  await tell(ctx, 'small', 'piko');
  await tell(ctx, 'help', ctx.roles.includes('guest') ? 'guest' : 'piko');
}

// The questions name the frog by the station's figure: Pip.
const withFigure = (words) => ({ ...words, figure: 'Pip' });

// ---------- Arriving, going home, diving and going on

export default {
  activity: 'frog-pond',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, withFigure(l.words)])),
  phrasings: PHRASINGS,
  unstaged: {},
  // The numbers on the pads are the level up, from 5.
  // One more, one fewer on the pads up to 10 is a level up too, from 5 and only on the pads to 10.
  leaveOut: (ctx, event) => (['frog-pond.find', 'frog-pond.flower'].includes(event) && !['big', 'school'].includes(ctx.plan.group))
    || (event === 'frog-pond.flower' && ctx.v.home < 10),
  async begin(ctx) {
    const { stage } = ctx, H = ctx.world.home;
    ctx.v = { home: H, pip: 0, baby: 'Pip' };
    // Every line says {baby} for the frog: Pip.
    const say = ctx.say.bind(ctx);
    ctx.say = (who, t) => say(who, String(t).replaceAll('{baby}', ctx.v.baby));
    stage.backdrop();
    for (let i = 0; i <= H; i++) await stage.add(padId(i), P.pad(i), PAD(i, H), { size: SIZE.pad, layer: 'front' });
    await stage.add('frog-mum', P.mum(), MUM_AT(H), { size: SIZE.mum, layer: 'front' });
    await stage.add('pip', P.frog(), PIP_AT(0, H), { size: SIZE.frog, layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Somebody croaks: a very small frog who cannot find home (Eulentour f.ankommen.*).
    await talk(ctx, 'arrive');
    await intro(ctx);
  },
  async end(ctx) {
    const { stage, v } = ctx;
    if (v.pip !== v.home) {
      await ctx.say(caller(ctx), L().hopHome);
      ctx.stage.point?.('frog-mum');
      await hop(ctx, v.home, 'numbers');
    }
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

