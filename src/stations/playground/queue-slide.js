// The slide on the playground (stations 8a to 8c of the flow of 10 December 2026, plans/grober-verlauf-stationen.md
// in the project files): two small visits around one line of children waiting on the steps. Everybody slides on
// a mat from the box at the foot of the ladder, and at the end everybody slides, one after the other.
//   8 "When is it my turn?" (slide-turn, 8a and 8b merged): we queue up at the back first (you always join at
//      the back), then the places: who is first (the guest calls them); then who slides as the second (or the
//      child's own place), or the guest's place in the line: everybody slides in order and the child
//      taps along. After a tap that does not fit the help comes in levels (plans/hauptaufgabe-stufen-konzept.md):
//      1. the guest asks who is right at the front, 2. Piko points at the first and the child counts on.
//      The hat the wind blows off is struck.
//   8c "One more for the slide" (slide-mats, since 10 December 2026): everybody in the line has a mat, and one more
//      child is coming. How many mats will we need then (N9)? Above it, from 5: one goes home.
// The shoe, the block tower, the fallen block, the hat higher up and several coming at once are struck.
//
// Nobody judges an answer. Every answer is tried out in the world: the guest calls, carries, builds and brings
// what the child says, the child's character goes where the child taps. If it does not fit, the guest notices,
// the child counts with Piko (first, second, third; one, two, three), and Piko says the result after every
// answer (docs/concept.md).
import { PICKABLE } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { characterName, HAND_WAIT_MS, byHandVoice, plannedTask, takeUp, Word } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS, { EVENT_PHRASINGS } from './phrasings.js';
import {
  STAND, OFF, TOP, BOTTOM, AWAY, KIDS, MARK_SIZE, lineSpots, footSpots, stepOfPlace, besideSpot, markOver, BLOCK_AT, TOWER_AT,
  STEP_PICTURES, STEP_SIZE, BOX, HELD,
} from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
// The places in the line the questions name: up to the fifth (docs/station-plans.md).
const MOST_PLACE = 4;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const shuffle = (ctx, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Piko asks, counts along and says the result; the guest fetches, tries first and notices (docs/concept.md, Piko
// as teacher). Without a guest Piko does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
// After the child's answer the child counts and Piko counts along.
async function countTogether(ctx, ids, { from = 1 } = {}) {
  ctx.byHand = true;
  ctx.checker = piko(ctx);
  await ctx.count(piko(ctx), ids, { from });
}

// ---------- Who is who

const me = (ctx) => ctx.character('player');
// The role behind a drawing in the line: 'player', 'piko', 'guest', or null for a child of the playground.
const roleOf = (ctx, c) => ctx.roles.find((r) => ctx.character(r) === c) ?? null;
const isKid = (ctx, c) => ctx.q.kids.includes(c);
// How a sentence names somebody in the line ("the fox", "Piko"), in the case the sentence needs.
const nameOf = (c) => characterName(c);
const kidsWaiting = (ctx) => ctx.q.line.filter((c) => isKid(ctx, c));
// Children of the playground on the steps; those on a step from 2 up with a step above them (the next step
// has one block more: from two blocks on, so that it never says "1 blocks").
const kidsOnSteps = (ctx) => kidsWaiting(ctx).filter((c) => stepOf(ctx, c) !== null);

// A child of the playground comes along: a drawing nobody of us has, on a seat of its own.
async function newKid(ctx, at) {
  const q = ctx.q;
  const c = q.pool.shift();
  const role = `kid${q.kids.length % KIDS}`;
  q.kids.push(c);
  await ctx.stage.addCharacter(c, at, role, { standing: true });
  return c;
}

// Where somebody in the line stands: on the steps, the first at the top; who does not fit waits below. At the
// mats (q.climb) nobody goes up without a mat: whoever holds one stands on the steps, whoever has none yet waits
// on the path at the foot of the steps, behind them (the line keeps those with a mat in front, see settle()).
function spotFor(ctx, c) {
  const q = ctx.q, i = q.line.indexOf(c);
  if (!q.climb) return q.spot[i];
  const up = q.line.filter((x) => q.mats.has(x)).length;
  return i < up ? q.spot[i] : q.foot[Math.max(0, up - q.n) + (i - up)];
}
// Everybody in the line goes to their place.
const lineUp = (ctx, ms = 900) => Promise.all(ctx.q.line.map((c) => walkWith(ctx, c, spotFor(ctx, c), ms)));
// At the mats: whoever just got a mat climbs up behind the others with a mat; whoever gave theirs back climbs
// down to the foot of the steps.
async function settle(ctx, ms = 700) {
  const q = ctx.q;
  if (!q.climb) return;
  q.line = [...q.line.filter((c) => q.mats.has(c)), ...q.line.filter((c) => !q.mats.has(c))];
  await lineUp(ctx, ms);
}

// ---------- The mats to slide on (plans/playground-teacher-report.md, A5)

// Somebody walks, and the mat they hold goes along, at the walking pace of the stage (src/stage/stage.js, move:
// at least 700 ms, 1.6 ms per unit), so that it stays in their hands and does not run ahead.
function walkWith(ctx, c, to, ms) {
  const mat = ctx.q.mats.get(c), from = mat && ctx.stage.where?.(mat), held = HELD(to);
  const matMs = from ? Math.max(700, Math.hypot(held.x - from.x, held.y - from.y) * 1.6) : ms;
  return Promise.all([ctx.stage.walk(c, to, ms), mat ? ctx.stage.move(mat, held, matMs) : null]);
}
// A new mat out of the box.
async function newMat(ctx, at) {
  const q = ctx.q, id = `mat-${(q.next += 1)}`;
  await ctx.stage.add(id, STEP_PICTURES.mat(q.next % 4), BOX, { size: STEP_SIZE.mat, layer: 'front' });
  await ctx.stage.move(id, at, 350);
  return id;
}
// Somebody in the line gets a mat from the box (at the mats, they then climb up).
async function giveMat(ctx, c) {
  const id = await newMat(ctx, HELD(spotFor(ctx, c)));
  ctx.q.mats.set(c, id);
  await settle(ctx);
}
// One of us takes a mat from the box before joining the line, where they stand (nobody goes up without one).
async function armUp(ctx, c) {
  const q = ctx.q, role = roleOf(ctx, c);
  if (!q.climb || q.mats.has(c)) return;
  q.mats.set(c, await newMat(ctx, HELD(STAND[role] ?? BOX)));
}
// Somebody leaves with their mat, or slid down on it: the mat goes too.
function dropMat(ctx, c) {
  const mat = ctx.q.mats.get(c);
  if (mat) ctx.stage.remove(mat);
  ctx.q.mats.delete(c);
}
// The step somebody in the line stands on (1 at the bottom), or null below the steps.
const stepOf = (ctx, c) => { const p = ctx.q.line.indexOf(c); return p < 0 ? null : stepOfPlace(ctx.q.n, p); };
const onSteps = (ctx) => ctx.q.line.filter((c) => stepOf(ctx, c) !== null);

// Whoever is at the front steps onto the platform and slides down. A child of the playground runs off.
async function slideDown(ctx, c, { again = false } = {}) {
  const { stage, q } = ctx;
  q.line = q.line.filter((x) => x !== c);
  await walkWith(ctx, c, TOP, 600);
  await walkWith(ctx, c, BOTTOM, 500);
  if (isKid(ctx, c) && again) {
    // A child of the playground runs round (with its mat, if it has one) and queues up again at the back (before we all slide
    // at the end).
    await stage.say(c, ctx.pick(L().again));
    q.line.push(c);
    await walkWith(ctx, c, spotFor(ctx, c), 1600);
    return;
  }
  dropMat(ctx, c);
  if (isKid(ctx, c)) await stage.walk(c, OFF.right, 1200);
  else await stage.walk(c, { x: AWAY.x - q.down.length * 70, y: AWAY.y }, 600);
  if (!isKid(ctx, c)) q.down.push(c);
}

// Somebody counts the places from the top of the steps down to place k: "First. Second. Third." After an
// answer that did not fit, the child counts along: every tap lights up the next place (docs/concept.md,
// "Counting by hand").
async function countPlaces(ctx, who, k) {
  await addMarks(ctx, k + 1);
  await countOrdinals(ctx, who, Array.from({ length: k + 1 }, (_, i) => markId(i)));
}

// Somebody counts the steps from the bottom up to step k: "First. Second. Third."
async function countSteps(ctx, who, k) {
  await addStepMarks(ctx);
  await countOrdinals(ctx, who, Array.from({ length: k }, (_, i) => stepMark(i + 1)));
}

async function countOrdinals(ctx, who, ids) {
  // After the child's answer the child counts and Piko counts along.
  if (ctx.byHand) who = byHandVoice(ctx) ?? who;
  if (ctx.byHand) {
    if (!ctx.countAlongSaid) {
      ctx.countAlongSaid = true;
      await ctx.say(who, (ctx.invited ? talkLines().countAlong : `${talkLines().countTogether} ${talkLines().countAlong}`));
    }
    const got = await ctx.stage.answer({ kind: 'countAlong', ids, wait: HAND_WAIT_MS, onCount: (i) => ctx.stage.say(ctx.character(who), L().ordinalSay(i - 1)) });
    if (got !== null) return;
  }
  for (const [i, id] of ids.entries()) {
    ctx.stage.point?.(id);
    await ctx.say(who, L().ordinalSay(i));
  }
}

// Invisible marks on the places of the line, one for each standing figure and one for a gap: the child taps
// a place, and somebody points at the places while counting.
const markId = (i) => `place:${i}`;
async function addMarks(ctx, n) {
  for (let i = ctx.q.marks; i < n; i++) await ctx.stage.add(markId(i), '', markOver(ctx.q.spot[i]), { size: MARK_SIZE, layer: 'front' });
  ctx.q.marks = Math.max(ctx.q.marks, n);
}

// Invisible marks over the whole steps, each as high as its full tower: somebody points at a step, and the
// child puts a block onto one.
const stepMark = (i) => `stepmark:${i}`;
async function addStepMarks(ctx) {
  const q = ctx.q;
  if (q.stepMarks) return;
  q.stepMarks = true;
  for (let i = 1; i <= q.n; i++) await ctx.stage.add(stepMark(i), '', TOWER_AT(q.n, i), { size: STEP_SIZE.tower(q.n, i), layer: 'front' });
}

// The blocks of the steps: q.stacks[i] holds the ids of the blocks on step i, from the bottom.
const blockId = (i, j) => `blk:${i}:${j}`;
async function buildSteps(ctx) {
  const q = ctx.q, n = q.n;
  q.stacks = [[]];
  for (let i = 1; i <= n; i++) {
    q.stacks[i] = [];
    for (let j = 0; j < i; j++) {
      await ctx.stage.add(blockId(i, j), STEP_PICTURES.block(n, (i - 1) % 5), BLOCK_AT(n, i, j), { size: STEP_SIZE.block(n), layer: 'things' });
      q.stacks[i].push(blockId(i, j));
    }
  }
}
// A block goes on top of step i.
async function putBlock(ctx, id, i, ms = 600) {
  const q = ctx.q;
  for (const s of q.stacks) { const k = s.indexOf(id); if (k >= 0) s.splice(k, 1); }
  await ctx.stage.move(id, BLOCK_AT(q.n, i, q.stacks[i].length), ms);
  q.stacks[i].push(id);
}

// How the player's character says whom it tapped: "Me." for itself, otherwise the name ("The fox.").
const sayWho = (ctx, c) => (c === me(ctx) ? L().meSay : L().nameSay(nameOf(c)));

// ---------- The events

const events = {};

// Who is first in the line? The first one may slide now, and the guest calls them (plans/playground-teacher-
// report.md, A1). The guest calls whoever the child tapped; somebody further down only points up to the top.
// Then the one at the top is found from the top, and slides.
events['slide-turn.front'] = {
  async show(ctx) {
    await tell(ctx, 'lineThere');
    await guestSays(ctx, L().callFirst);
    return { first: ctx.q.line[0] };
  },
  questions: {
    'N11:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: kidsWaiting(ctx) },
      correct: ctx.facts.first, say: (v) => L().nameSay(nameOf(v)), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const first = ctx.facts.first, tapped = result?.value ?? first;
    ctx.stage.point?.(tapped);
    await guestSays(ctx, L().yourTurnName(nameOf(tapped)));
    if (tapped !== first) {
      // The one called looks up to the top, where somebody still stands. Counted from the top together.
      ctx.stage.point?.(first);
      await guestSays(ctx, L().stillAbove(nameOf(tapped)));
      await countPlaces(ctx, piko(ctx), 0);
      await guestSays(ctx, L().yourTurnName(nameOf(first)));
    }
    await pikoSays(ctx, L().firstWas(nameOf(first)));
    await slideDown(ctx, first, { again: true });
    await lineUp(ctx);
  },
};

// One more child is coming (station 8c, the main task since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md).
// The children in the line took their mats from the box, without a question, and climbed up. Then a child calls
// from the edge of the playground: it is coming too. How many mats will we need then (or the guest says how many
// and asks)? The guest makes the mats match the number: it puts more by the box, or takes some back. The child
// arrives and takes one: somebody without a mat or a mat left over shows how it fits, and the guest notices.
// Levels down: the child is there, how many are waiting now; counting them together; at last Piko counts.
// "Three, and one more comes. Four children, four mats."
//   ctx.q.pile   the mats lying ready by the box
const PILE = { x: BOX.x + 78, y: BOX.y + 6 };
const pileAt = (k) => ({ x: PILE.x, y: PILE.y - 6 * k });
const withoutMat = (ctx) => kidsWaiting(ctx).filter((c) => !ctx.q.mats.has(c));
// Where the child who calls stands: at the left edge of the playground, far from the slide.
const CALLING = { x: OFF.left.x + 9 * 60 + 60, y: STAND.player.y };

// Puts mats out of the box by it, or back into the box, until k lie there.
async function pileReady(ctx, k, from = null) {
  const q = ctx.q;
  while (q.pile.length > k) { const id = q.pile.pop(); await ctx.stage.move(id, BOX, 300); ctx.stage.remove(id); }
  while (q.pile.length < k) {
    const id = `mat-${(q.next += 1)}`;
    await ctx.stage.add(id, STEP_PICTURES.mat(q.next % 4), from ?? BOX, { size: STEP_SIZE.mat, layer: 'front' });
    await ctx.stage.move(id, pileAt(q.pile.length), 300);
    q.pile.push(id);
    from = null;
  }
}
// A child in the line takes a mat from the pile (the given one, else the top one).
async function takeMat(ctx, c, id = null) {
  const q = ctx.q;
  if (!c || q.mats.has(c) || !q.pile.length) return false;
  const take = q.pile.includes(id) ? id : q.pile.at(-1);
  q.pile.splice(q.pile.indexOf(take), 1);
  await ctx.stage.move(take, HELD(spotFor(ctx, c)), 380);
  q.mats.set(c, take);
  await settle(ctx);
  return true;
}
const oneMore = () => L().oneMore;

// The child who called arrives and joins the line at the back.
async function arrive(ctx) {
  const f = ctx.facts, q = ctx.q;
  if (f.arrived) return;
  f.arrived = true;
  q.line.push(f.kid);
  await ctx.stage.walk(f.kid, spotFor(ctx, f.kid), 1500);
  await ctx.stage.say(f.kid, ctx.pick(oneMore().arrives));
}
// The guest makes the mats match the number said: more by the box, or some taken back from the back of the line.
// Then whoever has none takes one. true when it fits; otherwise the guest notices what does not.
async function tryMats(ctx, said) {
  const q = ctx.q, kids = kidsWaiting(ctx), have = kids.filter((c) => q.mats.has(c)).length;
  await guestSays(ctx, L().matsAll(said));
  if (said > have) await pileReady(ctx, said - have);
  else if (said < have) {
    await guestSays(ctx, L().takeBack(have - said));
    for (const c of kids.filter((x) => q.mats.has(x)).slice(said)) { await ctx.stage.move(q.mats.get(c), BOX, 300); dropMat(ctx, c); }
    await settle(ctx);
  }
  await arrive(ctx);
  for (const c of withoutMat(ctx)) if (!(await takeMat(ctx, c))) break;
  const w = withoutMat(ctx);
  if (w.length) {
    for (const c of w) ctx.stage.point?.(c);
    await guestSays(ctx, w.length === 1 ? L().noMat(nameOf(w[0])) : oneMore().noticeSeveral(w.length));
    return false;
  }
  if (q.pile.length) {
    for (const id of q.pile) ctx.stage.point?.(id);
    await guestSays(ctx, L().matsLeft(q.pile.length));
    return false;
  }
  return true;
}
// After the count: the mats left over go back into the box, and whoever has none gets one.
async function fixMats(ctx) {
  const q = ctx.q;
  if (q.pile.length) { await guestSays(ctx, L().matsBack(q.pile.length)); await pileReady(ctx, 0); }
  const w = withoutMat(ctx);
  if (w.length) {
    await guestSays(ctx, L().fetchMat(w.length));
    for (const c of w) await giveMat(ctx, c);
  }
}

events['slide-mats.come'] = {
  ladder: true,
  async show(ctx) {
    return { set: false, shown: false, doubted: false, arrived: false, shift: Math.floor(ctx.random() * 3), vars: {} };
  },

  async level(ctx, level, { first }) {
    const f = ctx.facts, q = ctx.q;
    if (!f.set) {
      f.set = true;
      // Everybody in the line takes a mat and climbs up, without a question.
      ctx.stage.point?.('mat-box');
      await pikoSays(ctx, oneMore().takeYours);
      for (const c of withoutMat(ctx)) await giveMat(ctx, c);
      const m = kidsWaiting(ctx).length, n = m + 1;
      // The guest's number: right about half the time; else it forgot the new child, or added two.
      const right = ctx.roles.includes('guest') && ctx.guestRight();
      const mistake = right ? null : ctx.random() < 0.6 ? 'forgot' : 'tooMany';
      const claim = !ctx.roles.includes('guest') ? null : right ? n : mistake === 'forgot' ? m : n + 1;
      // The child who calls, at the edge of the playground.
      const kid = q.pool.shift();
      q.kids.push(kid);
      await ctx.stage.addCharacter(kid, CALLING, `kid${(q.kids.length - 1) % KIDS}`, { standing: true });
      await ctx.stage.say(kid, ctx.pick(oneMore().kidCalls));
      Object.assign(f, { m, n, kid, claim, mistake });
    }
    // Below the main task the child is already there.
    if (level >= 1) await arrive(ctx);
    if (first || f.shown || f.doubted) return;
    if (level === 1) await guestSays(ctx, oneMore().hintNow);
    if (level === 2) await guestSays(ctx, oneMore().hintCount);
  },

  questions: {
    'N9-more:predict': (ctx, f = ctx.facts) => ({
      vars: { n: f.m }, answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1, max: 9 }) }, correct: f.n, say: (v) => L().numberSay(v),
    }),
    'N9-more:check': (ctx, f = ctx.facts) => (f.claim == null ? null : {
      who: 'guest', vars: { n: f.m, m: f.claim }, claim: ctx.pick(oneMore().claimNeed(f.claim)), answer: { kind: 'yesno' }, correct: f.claim === f.n, say: (yes) => oneMore().right(yes),
    }),
    'N6:recognize': (ctx, f = ctx.facts) => ({
      answer: { kind: 'number', options: numberCards(f.n, f.shift, { min: 1, max: 9 }) }, correct: f.n, say: (v) => L().numberSay(v),
    }),
    // Counting the children in the line together: every tap anywhere is the next child, Piko counts along.
    'N4:do': (ctx) => ({ answer: { kind: 'countAlong', ids: kidsWaiting(ctx), countAloud: true }, check: (v) => v?.counted === ctx.facts.n }),
  },

  async reveal(ctx, result) {
    const f = ctx.facts, level = ctx.level, v = result && !result.none ? result.value : null;
    if (level === 0 && result?.type === 'N9-more:check') {
      if (v === false) { f.doubted = true; await arrive(ctx); return 2; }
      if (await tryMats(ctx, f.claim)) return true;
      await guestSays(ctx, oneMore().mistake[f.mistake ?? 'forgot']);
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level <= 1) {
      if (typeof v !== 'number') return false;
      if (await tryMats(ctx, v)) return true;
      f.shown = true;
      await ctx.lookTogether();
      return 2;
    }
    if (level === 2) {
      if (result?.value?.counted !== f.n) return false;
      await pikoSays(ctx, L().nowWaiting(f.n));
      await fixMats(ctx);
      return true;
    }
    // The lowest level: Piko counts the children in the line aloud, pointing at each.
    for (const [i, c] of kidsWaiting(ctx).entries()) await ctx.say(piko(ctx), `${Word(i + 1)}.`, { keep: true, at: c });
    await pikoSays(ctx, L().nowWaiting(f.n));
    await fixMats(ctx);
    return true;
  },

  // A rightly doubted claim of the guest is the main task solved, even though we counted afterwards.
  solvedOn: (ctx, level) => (ctx.facts.doubted && ctx.facts.claim !== ctx.facts.n ? 0 : level),

  async solved(ctx) {
    await arrive(ctx);
    await fixMats(ctx);
    await pikoSays(ctx, oneMore().result(ctx.facts.m, ctx.facts.n));
  },
};

events['slide-mats.go'] = {
  async show(ctx) {
    const kids = kidsWaiting(ctx), n = kids.length;
    const k = 1;
    // Those at the back go: the front ones are nearly there.
    const going = kids.slice(-k);
    await tell(ctx, k === 1 ? 'calledHomeOne' : 'calledHome');
    for (const c of going) await ctx.stage.say(c, ctx.pick(L().bye));
    ctx.q.line = ctx.q.line.filter((c) => !going.includes(c));
    // At the mats, whoever goes home puts their mat back in the box first.
    for (const c of going) if (ctx.q.climb && ctx.q.mats.has(c)) { await ctx.stage.move(ctx.q.mats.get(c), BOX, 400); dropMat(ctx, c); }
    await Promise.all(going.map((c, i) => walkWith(ctx, c, { x: OFF.left.x - i * 90, y: OFF.left.y }, 1500)));
    for (const c of going) dropMat(ctx, c);
    await lineUp(ctx);
    return { n, k, left: n - k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-fewer:recognize': (ctx) => (ctx.facts.k === 1 ? {
      vars: { n: ctx.facts.n },
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift, { min: 0, max: 9 }) },
      correct: ctx.facts.left, say: (v) => L().numberSay(v),
    } : null),
  },
  async reveal(ctx, result) {
    await matsFor(ctx, result, ctx.facts.left, () => countTogether(ctx, kidsWaiting(ctx)));
  },
};

// The mats in the line are made to match the child's number: the first time the guest gets that many from the
// box and hands them along the line, from the front; later (one came, one went home) the guest brings more or
// takes some back until the line holds the child's number of mats. A child without a mat or a mat left over
// shows how it fits; only then are the children counted together (count()), and the guest fetches what is
// missing or puts back what is left over.
async function matsFor(ctx, result, n, count) {
  const q = ctx.q;
  const said = typeof result?.value === 'number' ? result.value : n;
  const kids = kidsWaiting(ctx), have = kids.filter((c) => q.mats.has(c)).length;
  await guestSays(ctx, have ? L().matsAll(said) : L().matsN(said));
  const extra = [];
  if (said > have) {
    const need = kids.filter((c) => !q.mats.has(c));
    for (let i = 0; i < said - have; i++) {
      if (i < need.length) await giveMat(ctx, need[i]);
      else extra.push(await newMat(ctx, { x: BOX.x - 40 - extra.length * 30, y: BOX.y - 30 }));
    }
  } else if (said < have) {
    // Too few for everybody: the guest takes the mats back from the back of the line.
    await guestSays(ctx, L().takeBack(have - said));
    for (const c of kids.filter((x) => q.mats.has(x)).slice(said)) { const id = q.mats.get(c); await ctx.stage.move(id, BOX, 300); dropMat(ctx, c); }
    await settle(ctx);
  }
  const without = kids.filter((c) => !q.mats.has(c));
  if (without.length || extra.length) {
    if (without.length) { ctx.stage.point?.(without[0]); await guestSays(ctx, L().noMat(nameOf(without[0]))); } else await guestSays(ctx, L().matsLeft(extra.length));
    await count();
    await pikoSays(ctx, L().nowWaiting(n));
    if (without.length) {
      await guestSays(ctx, L().fetchMat(without.length));
      for (const c of without) await giveMat(ctx, c);
    } else {
      await guestSays(ctx, L().matsBack(extra.length));
      for (const id of extra) { await ctx.stage.move(id, BOX, 300); ctx.stage.remove(id); }
    }
  }
  await pikoSays(ctx, L().matsResult(n));
}

// The player's character joins at the back, then Piko right behind it.
async function joinBack(ctx) {
  const { q } = ctx;
  if (q.line.includes(me(ctx))) return;
  await armUp(ctx, me(ctx));
  q.line.push(me(ctx));
  await walkWith(ctx, me(ctx), q.spot[q.line.length - 1], 1400);
  await joinPiko(ctx);
}

// Everybody of us who is not in the line yet joins at the back: the guest, the player's character, Piko.
async function joinAll(ctx) {
  const { q } = ctx;
  if (ctx.roles.includes('guest') && !q.line.includes(ctx.character('guest')) && !q.down.includes(ctx.character('guest'))) {
    await armUp(ctx, ctx.character('guest'));
    q.line.push(ctx.character('guest'));
    await walkWith(ctx, ctx.character('guest'), q.spot[q.line.length - 1], 1400);
  }
  await joinBack(ctx);
}

async function joinPiko(ctx) {
  const { q } = ctx, piko = ctx.character('piko');
  if (q.line.includes(piko)) return;
  await armUp(ctx, piko);
  q.line.push(piko);
  await walkWith(ctx, piko, q.spot[q.line.length - 1], 1400);
}

// The last scene: everybody slides, one after the other from the top. Whoever slides second can get ready:
// who will slide second? Or the guest says which place it is in, and so when it slides (plans/playground-teacher-
// report.md, A10, decided 10 December 2026; Eulentour r.wievielte, r.ichStelle). Then everybody slides in order
// and Piko says the places as they go, the child tapping along.
events['slide-turn.move-up'] = {
  async show(ctx) {
    const { q } = ctx;
    // Whoever has not joined yet joins at the back now.
    await joinAll(ctx);
    await tell(ctx, 'movesUp');
    // The place asked about: the child's own in half of the visits, otherwise another, second to fifth.
    const k = q.line.indexOf(me(ctx));
    const places = Array.from({ length: Math.min(q.line.length, MOST_PLACE + 1) }, (_, i) => i).filter((i) => i >= 1);
    const t = k >= 1 && k <= MOST_PLACE && ctx.random() < 0.5 ? k : ctx.pick(places);
    // The guest's own place, and the place it says (right about half the time, otherwise one off).
    const g = ctx.roles.includes('guest') ? q.line.indexOf(ctx.character('guest')) : -1;
    const right = ctx.guestRight();
    const claimed = g < 0 ? null : right ? g : g === 0 ? 1 : ctx.random() < 0.5 ? g - 1 : g + 1;
    return { t, g, claimed, vars: { place: L().slideAs(t) } };
  },
  async prepare(ctx, type) {
    // Whoever slides in the place asked about can get ready (the practical problem of the question).
    if (type === 'N11:recognize') await pikoSays(ctx, L().getReady(ctx.facts.t));
  },
  questions: {
    'N11:recognize': (ctx) => (ctx.facts.t >= 1 ? {
      childOnly: true,
      answer: { kind: 'pick', ids: [...ctx.q.line] },
      correct: ctx.q.line[ctx.facts.t], say: (v) => sayWho(ctx, v), pointAt: (v) => v,
    } : null),
    'N11:check': (ctx) => {
      const { g, claimed } = ctx.facts;
      if (g < 0 || g > MOST_PLACE || claimed > MOST_PLACE) return null;
      return { childOnly: true, who: 'guest', claim: L().claimSlide(claimed), answer: { kind: 'yesno' }, correct: claimed === g, say: (v) => L().right(v) };
    },
  },
  async reveal(ctx, result) {
    const { q } = ctx, { t, g, claimed } = ctx.facts;
    const guestC = g >= 0 ? q.line[g] : null;
    if (result?.type === 'N11:check') {
      if (result.value === false) {
        // The child doubts it: the places are counted from the top first, up to the guest.
        await pikoSays(ctx, L().thenCount);
        await countPlaces(ctx, piko(ctx), g);
        await pikoSays(ctx, L().isInPlace(nameOf(guestC), g));
        await slideInOrder(ctx, { byHand: false });
      } else {
        // The guest gets up when the place it said is called, and finds out whether it is its turn.
        await slideInOrder(ctx, {
          at: async (i, c) => {
            if (i === claimed && claimed < g) await guestSays(ctx, L().notYet);
            if (c === guestC && claimed > g) await guestSays(ctx, L().already);
            if (c === guestC && claimed === g) await guestSays(ctx, L().myTurn);
          },
        });
      }
      await pikoSays(ctx, L().guestSlid(nameOf(guestC), g));
      return;
    }
    // Whoever the child tapped gets ready to slide (the child's own character only nods). When it is not the one
    // in that place, the child taps again, with more help each time: 1. the guest asks who is right at the front;
    // 2. Piko points at the first, and the child counts on from there. Then everybody slides in order.
    let tapped = result?.value && q.line.includes(result.value) ? result.value : q.line[t];
    const second = q.line[t];
    const getsReady = async (c) => {
      if (c === me(ctx)) return;
      if (isKid(ctx, c)) await ctx.stage.say(c, ctx.pick(L().imReady));
      else await ctx.say(roleOf(ctx, c), ctx.pick(L().imReady));
    };
    if (result?.type === 'N11:recognize') await getsReady(tapped);
    if (result?.type === 'N11:recognize' && tapped !== second) {
      ctx.stage.point?.(q.line[0]);
      await guestSays(ctx, L().whoFront);
      const again = await ctx.stage.answer({ kind: 'pick', ids: [...q.line], wait: HAND_WAIT_MS });
      if (again && q.line.includes(again)) {
        tapped = again;
        await ctx.say('player', sayWho(ctx, again));
        await pikoSays(ctx, takeUp(ctx, again));
        await getsReady(tapped);
      }
      if (tapped !== second) {
        await ctx.lookTogether();
        ctx.stage.point?.(q.line[0]);
        await pikoSays(ctx, L().hereFirst(nameOf(q.line[0])));
        ctx.invited = true;
        await countPlaces(ctx, piko(ctx), t);
        await pikoSays(ctx, second === me(ctx) ? L().youAre(t) : L().isInPlace(nameOf(second), t));
      }
    }
    await slideInOrder(ctx);
    await pikoSays(ctx, second === me(ctx) ? L().youSlid(t) : L().slidAs(nameOf(second), t));
  },
};

// Everybody in the line slides, one after the other from the top. Piko says the places as they go ("First.
// Second."): after the child's answer the child taps and each tap sends the next one down; after a while without
// a tap Piko goes on alone. at(i, c): what happens before the one in place i slides.
async function slideInOrder(ctx, { at = async () => {}, byHand = ctx.byHand } = {}) {
  const q = ctx.q, who = piko(ctx), all = [...q.line];
  let done = 0;
  const next = async () => {
    const c = q.line[0];
    await at(done, c);
    await ctx.stage.say(ctx.character(who), L().ordinalSay(done));
    done += 1;
    await slideDown(ctx, c);
    await lineUp(ctx, 400);
  };
  if (byHand && all.length) {
    if (!ctx.countAlongSaid) {
      ctx.countAlongSaid = true;
      await ctx.say(who, ctx.invited ? talkLines().countAlong : `${talkLines().countTogether} ${talkLines().countAlong}`);
    }
    await ctx.stage.answer({ kind: 'countAlong', ids: all, wait: HAND_WAIT_MS, onCount: async (n) => { while (done < n && q.line.length) await next(); } });
  }
  while (q.line.length) await next();
  q.allSlid = true;
}

// ---------- Arriving and sliding

// Every scene notes that it was played (leaveOut keeps room for the scenes that must come).
for (const [id, scene] of Object.entries(events)) {
  const show = scene.show;
  scene.show = async (ctx) => { ctx.q.played.push(id); return show(ctx); };
}

// The three slide stations of the flow of 10 December 2026 share the slide, the line and the frame; each plays its
// own scenes. must: the scenes the visit keeps room for. joined: the friends are in the line from the start (at the
// back, without a question). why: Piko says that everybody slides on a mat (the problem of station 8c). climb: the
// children of the playground wait at the foot of the steps without a mat and climb up once they hold one; the
// other slide station has no mats at all.
const STATIONS = {
  // 8: when is it my turn? We queue up at the back first (you always join at the back), then: who slides first;
  // who slides as the second, or the guest's place in the line.
  'slide-turn': { scenes: ['slide-turn.front', 'slide-turn.move-up'], must: ['slide-turn.move-up'], joined: true },
  // 8c: one more child is coming: how many mats then? From 5, one goes home.
  'slide-mats': { scenes: ['slide-mats.come', 'slide-mats.go'], must: ['slide-mats.come'], joined: false, why: true, climb: true, ups: ['slide-mats.go'] },
};

function slideScript(activity) {
  const st = STATIONS[activity];
  const own = Object.fromEntries(st.scenes.map((id) => [id, events[id]]));
  return {
    activity,
    words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
    phrasings: PHRASINGS,
    eventPhrasings: EVENT_PHRASINGS,
    unstaged: {},
    // Once everybody slid, nothing more is played. Before it, the visit keeps room for the scenes it must play.
    leaveOut: (ctx, event) => {
      const q = ctx.q;
      if (!(event in own)) return false;
      if (q.allSlid) return true;
      // The levels up of the ladder (content/model/main-tasks.js, up by event) wait until the main task is secure.
      const task = plannedTask(ctx.plan, activity);
      if ((st.ups ?? []).includes(event) && (st.upFor ? !st.upFor(ctx) : task && !(task.up ?? []).includes(event))) return true;
      const must = st.must.filter((e) => !q.played.includes(e));
      if (!must.includes(event) && q.played.length >= (ctx.plan.most ?? 5) - must.length) return true;
      return ({
        'slide-turn.move-up': () => !q.line.includes(me(ctx)) || q.line.length < 2,
        'slide-turn.front': () => !isKid(ctx, q.line[0]),
        'slide-mats.go': () => kidsWaiting(ctx).length < 2,
        'slide-mats.come': () => kidsWaiting(ctx).length > 5,
      }[event]?.() ?? false);
    },
    async begin(ctx) {
      const { stage } = ctx, w = ctx.world;
      const ours = ctx.roles.map((r) => ctx.character(r));
      // The big slide always has ten steps (10 December 2026); the numbers asked stay small all the same.
      const n = 10;
      ctx.q = {
        n, spot: lineSpots(n), foot: footSpots(n), line: [], kids: [], pool: shuffle(ctx, PICKABLE.filter((c) => !ours.includes(c))), marks: 0, down: [],
        stacks: [], stepMarks: false,
        mats: new Map(), pile: [], next: 0, hat: false, allSlid: false, played: [], climb: Boolean(st.climb),
      };
      stage.backdrop();
      await buildSteps(ctx);
      // The box at the foot of the ladder, with the mats.
      await stage.add('mat-box', STEP_PICTURES.box(), BOX, { size: STEP_SIZE.box, layer: 'things' });
      // The children of the playground already wait on the steps, the first at the top, each with their mat. At
      // the mats nobody has one yet: they wait at the foot of the steps.
      for (let i = 0; i < w.waiting; i++) {
        const c = await newKid(ctx, ctx.q.climb ? ctx.q.foot[i] : ctx.q.spot[i]);
        ctx.q.line.push(c);
      }
      for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
      await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
      // The short frame: one line, and the line at the ladder is just there.
      await tell(ctx, 'arriveSlide', ctx.friend());
      if (st.why) {
        // Everybody slides on a mat today. One of the two lines by the number of steps, not by chance.
        ctx.stage.point?.('mat-box');
        await pikoSays(ctx, L().matsWhy[ctx.q.n % L().matsWhy.length]);
      }
      // When is it my turn: we queue up at the back first, and only then the places are talked about.
      if (st.joined) {
        await tell(ctx, 'weJoin');
        await joinAll(ctx);
      }
    },
    async end(ctx) {
      const { stage, q } = ctx;
      // Whoever has not joined yet joins at the back; then everybody slides, one after the other.
      for (const r of ['guest', 'player', 'piko']) {
        const c = ctx.character(r);
        if (ctx.roles.includes(r) && !q.line.includes(c) && !q.down.includes(c)) { await armUp(ctx, c); q.line.push(c); await walkWith(ctx, c, spotFor(ctx, c), 1200); }
      }
      // At the mats, whoever has no mat yet takes one from the box (and climbs up).
      if (q.climb) for (const c of [...q.line]) if (!q.mats.has(c)) await giveMat(ctx, c);
      while (q.line.length) {
        const c = q.line[0];
        if (c === me(ctx)) await ctx.anyone(L().yourTurn);
        else if (!isKid(ctx, c)) await ctx.say(roleOf(ctx, c), L().myTurn);
        await slideDown(ctx, c);
        await lineUp(ctx, 500);
      }
      await tell(ctx, 'goOn', ctx.friend());
      await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
    },
    events: own,
  };
}

export const SLIDE_SCRIPTS = Object.fromEntries(Object.keys(STATIONS).map((a) => [a, slideScript(a)]));
export default SLIDE_SCRIPTS['slide-turn'];
