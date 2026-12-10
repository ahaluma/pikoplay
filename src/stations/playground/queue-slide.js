// Queueing at the slide (content/model/activities.js): the slide on the playground from Eulentour S1, kept
// small, with Piko as teacher (plans/playground-teacher-report.md, section A, agreed 10 December 2026). The steps
// up to the slide are made of soft blocks: step 1 has one block, step 2 two, up to 3, 5 or 10 steps by the range.
// Some children of the playground already wait on the steps, the first one at the top, and today everybody slides
// on a mat from the box at the foot of the ladder. Who is first (the guest calls them)? Who is on the third step
// (a shoe fell from there)? How many blocks does a step have, and the next one (the guest builds a tower to stand
// as high)? Some come or some go: how many wait now (the guest brings a mat for each)? A block falls off: which
// step is missing it? Then we join the line where somebody makes room. The wind blows off a hat: who stands in
// front of you, and how many steps higher is its owner? At the end everybody slides in order: who slides second
// (the red mat), or the guest says its place and so when it slides.
//
// Nobody judges an answer. Every answer is tried out in the world: the guest calls, carries, builds and brings
// what the child says, the child's character goes where the child taps. If it does not fit, the guest notices,
// the child counts with Piko (first, second, third; one, two, three), and Piko says the result after every
// answer (docs/concept.md).
import { PICKABLE } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { characterName, HAND_WAIT_MS, byHandVoice } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards, oneOrMore } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS, { EVENT_PHRASINGS } from './phrasings.js';
import {
  STAND, OFF, TOP, BOTTOM, AWAY, KIDS, MARK_SIZE, stepsFor, lineSpots, stepOfPlace, besideSpot, markOver, BLOCK_AT, TOWER_AT, FALLEN_AT,
  STEP_PICTURES, STEP_SIZE, PILE_AT, ONPILE_AT, BOX, HELD, HAT_AT, WIND_FROM,
} from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
// The places in the line the questions name: up to the fifth (docs/station-plans.md).
const MOST_PLACE = 4;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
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
const nextStepCandidates = (ctx) => onSteps(ctx).filter((c) => { const k = stepOf(ctx, c); return k >= 2 && k < ctx.q.n; });

// A child of the playground comes along: a drawing nobody of us has, on a seat of its own.
async function newKid(ctx, at) {
  const q = ctx.q;
  const c = q.pool.shift();
  const role = `kid${q.kids.length % KIDS}`;
  q.kids.push(c);
  await ctx.stage.addCharacter(c, at, role, { standing: true });
  return c;
}

// Everybody in the line goes to their place: on the steps, the first at the top; who does not fit waits below.
const lineUp = (ctx, ms = 900) => Promise.all(ctx.q.line.map((c, i) => walkWith(ctx, c, ctx.q.spot[i], ms)));

// ---------- The mats to slide on (plans/playground-teacher-report.md, A5)

// Somebody walks, and the mat they hold goes along.
function walkWith(ctx, c, to, ms) {
  const mat = ctx.q.mats.get(c);
  return Promise.all([ctx.stage.walk(c, to, ms), mat ? ctx.stage.move(mat, HELD(to), ms) : null]);
}
// A new mat out of the box (the red one is colour 9).
async function newMat(ctx, at, colour = null) {
  const q = ctx.q, id = `mat-${(q.next += 1)}`;
  await ctx.stage.add(id, STEP_PICTURES.mat(colour ?? q.next % 4), BOX, { size: STEP_SIZE.mat, layer: 'front' });
  await ctx.stage.move(id, at, 350);
  return id;
}
// Somebody in the line gets a mat from the box.
async function giveMat(ctx, c) {
  const id = await newMat(ctx, HELD(ctx.q.spot[ctx.q.line.indexOf(c)]));
  ctx.q.mats.set(c, id);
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
  dropMat(ctx, c);
  if (isKid(ctx, c) && again) {
    // A child of the playground runs round and queues up again at the back (before we all slide at the end).
    await stage.say(c, ctx.pick(L().again));
    q.line.push(c);
    await stage.walk(c, q.spot[q.line.length - 1], 1600);
    return;
  }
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
events['queue-slide.front'] = {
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

// A shoe fell from the third step, counted from the bottom; the guest takes it up to whoever stands there
// (plans/playground-teacher-report.md, A2). The guest holds it up to the one the child tapped; if it is not
// theirs, the steps are counted together from the bottom and the guest takes it to the right one.
events['queue-slide.which-step'] = {
  async show(ctx) {
    const who = ctx.pick(kidsOnSteps(ctx)), k = stepOf(ctx, who);
    const at = FALLEN_AT(ctx.q.n);
    await ctx.stage.add('shoe', STEP_PICTURES.shoe(), { x: at.x + 70, y: at.y + 10 }, { size: STEP_SIZE.shoe, layer: 'front' });
    await pikoSays(ctx, L().shoeFell(k));
    await guestSays(ctx, L().takeItUp);
    return { who, k, vars: { place: L().stepWord(k) } };
  },
  questions: {
    'N11:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: onSteps(ctx) },
      correct: ctx.facts.who, say: (v) => sayWho(ctx, v), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { who, k } = ctx.facts;
    const tapped = result?.value && ctx.q.line.includes(result.value) ? result.value : who;
    await holdShoeTo(ctx, tapped);
    if (tapped !== who) {
      if (isKid(ctx, tapped)) await ctx.stage.say(tapped, ctx.pick(L().notMyShoe));
      else if (tapped !== me(ctx)) await ctx.say(roleOf(ctx, tapped), ctx.pick(L().notMyShoe));
      await guestSays(ctx, L().notTheirs(nameOf(tapped)));
      await countSteps(ctx, piko(ctx), k);
      await holdShoeTo(ctx, who);
    }
    if (isKid(ctx, who)) await ctx.stage.say(who, ctx.pick(L().thanks));
    ctx.stage.remove('shoe');
    await pikoSays(ctx, L().shoeResult(nameOf(who), k));
    await ctx.stage.walk(ctx.character(guest(ctx)), STAND[guest(ctx)] ?? STAND.guest, 900);
  },
};

// The guest takes the shoe to somebody in the line and holds it up to them.
async function holdShoeTo(ctx, c) {
  const spot = ctx.q.spot[ctx.q.line.indexOf(c)], g = ctx.character(guest(ctx));
  const by = besideSpot(spot);
  await Promise.all([ctx.stage.walk(g, by, 900), ctx.stage.move('shoe', { x: by.x + 10, y: by.y - 50 }, 900)]);
  ctx.stage.point?.(c);
  await ctx.stage.move('shoe', { x: spot.x, y: spot.y - 40 }, 400);
}

// The guest wants to stand as high as a child of the playground on the steps: it builds a tower of spare blocks
// left of the line, as many as that child's step has (plans/playground-teacher-report.md, A3). How many blocks
// does that step have? The guest builds the child's number, climbs on and sees whether it is as high.
events['queue-slide.blocks'] = {
  async show(ctx) {
    const who = ctx.pick(kidsOnSteps(ctx));
    await guestSays(ctx, L().towerIntro(nameOf(who)));
    return { who, k: stepOf(ctx, who), shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': (ctx) => ({
      vars: { place: nameOf(ctx.facts.who) },
      answer: { kind: 'number', options: numberCards(ctx.facts.k, ctx.facts.shift, { min: 1, max: 10 }) },
      correct: ctx.facts.k, say: (v) => L().blocksSay(v), pointAt: () => ctx.facts.who,
    }),
  },
  async reveal(ctx, result) {
    const { who, k } = ctx.facts;
    const said = typeof result?.value === 'number' ? result.value : k;
    await guestSays(ctx, L().buildN(said));
    await buildTower(ctx, said);
    await climbTower(ctx);
    if (said !== k) {
      await guestSays(ctx, said < k ? L().iAmLower(nameOf(who)) : L().iAmHigher(nameOf(who)));
      await countTogether(ctx, ctx.q.stacks[k]);
      await pikoSays(ctx, L().stepHas(k));
      await guestSays(ctx, said < k ? L().putOn(k - said) : L().takeOff(said - k));
      await buildTower(ctx, k);
      await climbTower(ctx);
    }
    await guestSays(ctx, L().iAmLevel(nameOf(who)));
    await pikoSays(ctx, L().towerResult(nameOf(who), k));
    ctx.q.towerFor = who;
    await stepOffTower(ctx);
  },
};

// The rabbit will soon climb one step up: when the first one slides, everybody climbs a step. The guest wants to
// be as high again. The next step has one block more: how many? (plans/playground-teacher-report.md, A4)
events['queue-slide.next-step'] = {
  async show(ctx) {
    const q = ctx.q, may = nextStepCandidates(ctx);
    const who = may.includes(q.towerFor) ? q.towerFor : ctx.pick(may), k = stepOf(ctx, who);
    // The guest's tower is as high as the rabbit's step: built and counted now if it is not yet.
    if (q.pile.length !== k) {
      await guestSays(ctx, L().likeStep(nameOf(who)));
      await buildTower(ctx, k);
      await ctx.count(guest(ctx), [...q.pile]);
    }
    await guestSays(ctx, L().climbIntro(nameOf(who)));
    q.towerFor = who;
    return { who, k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-more:predict': (ctx) => ({
      vars: { place: nameOf(ctx.facts.who), n: ctx.facts.k },
      answer: { kind: 'number', options: numberCards(ctx.facts.k + 1, ctx.facts.shift, { min: 1, max: 10 }) },
      correct: ctx.facts.k + 1, say: (v) => L().blocksSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { who, k } = ctx.facts, q = ctx.q;
    const said = typeof result?.value === 'number' ? result.value : k + 1;
    await guestSays(ctx, L().towerTo(said));
    await buildTower(ctx, said);
    // The first one slides, and everybody climbs one step up.
    await tell(ctx, 'climbUp');
    await slideDown(ctx, q.line[0], { again: true });
    await lineUp(ctx);
    await climbTower(ctx);
    if (said !== k + 1) {
      await guestSays(ctx, said < k + 1 ? L().iAmLower(nameOf(who)) : L().iAmHigher(nameOf(who)));
      await countTogether(ctx, q.stacks[k + 1]);
      await pikoSays(ctx, L().nextHas(k + 1));
      await guestSays(ctx, said < k + 1 ? L().putOn(k + 1 - said) : L().takeOff(said - k - 1));
      await buildTower(ctx, k + 1);
      await climbTower(ctx);
    }
    await guestSays(ctx, L().iAmLevel(nameOf(who)));
    await pikoSays(ctx, L().nextResult(k));
    await stepOffTower(ctx);
  },
};

// The guest's tower of spare blocks: as many blocks as k, taken from the box or put back into it.
async function buildTower(ctx, k) {
  const q = ctx.q, n = q.n;
  while (q.pile.length > k) {
    const id = q.pile.pop();
    await ctx.stage.move(id, BOX, 300);
    ctx.stage.remove(id);
  }
  while (q.pile.length < k) {
    const j = q.pile.length, id = `pile-${(q.next += 1)}`;
    await ctx.stage.add(id, STEP_PICTURES.block(n, j % 5), BOX, { size: STEP_SIZE.block(n), layer: 'things' });
    await ctx.stage.move(id, PILE_AT(n, j), 350);
    q.pile.push(id);
  }
}
const climbTower = (ctx) => ctx.stage.walk(ctx.character(guest(ctx)), ONPILE_AT(ctx.q.n, ctx.q.pile.length), 700);
const stepOffTower = (ctx) => { const p = ONPILE_AT(ctx.q.n, 0); return ctx.stage.walk(ctx.character(guest(ctx)), { x: p.x + 60, y: p.y }, 700); };

// Some children come and join the line, or some go home. How many are waiting now? Everybody waiting needs a mat,
// and the guest brings the child's number (plans/playground-teacher-report.md, A5). (Eulentour r.kommen*,
// r.gehen*, r.wieJetzt, r.wieNoch)
events['queue-slide.come'] = {
  async show(ctx) {
    const m = kidsWaiting(ctx).length, k = oneOrMore(ctx, 'queue-slide.come', ['N9-more'], ['N16'], 2, Math.min(2, 5 - m));
    await tell(ctx, k === 1 ? 'moreComeOne' : 'moreCome');
    for (let i = 0; i < k; i++) {
      const c = await newKid(ctx, OFF.left);
      ctx.q.line.push(c);
      await ctx.stage.walk(c, ctx.q.spot[ctx.q.line.length - 1], 1300);
    }
    await guestSays(ctx, L().getMats);
    return { m, k, n: m + k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-more:recognize': (ctx) => (ctx.facts.k === 1 ? {
      vars: { m: ctx.facts.m },
      answer: { kind: 'number', options: numberCards(ctx.facts.n, ctx.facts.shift, { min: 1, max: 9 }) },
      correct: ctx.facts.n, say: (v) => L().numberSay(v),
    } : null),
    'N16:apply': (ctx) => (ctx.facts.k < 2 ? null : {
      vars: { m: ctx.facts.m, k: ctx.facts.k },
      answer: { kind: 'number', options: numberCards(ctx.facts.n, ctx.facts.shift, { min: 1, max: 9 }) },
      correct: ctx.facts.n, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    await matsFor(ctx, result, ctx.facts.n, async () => {
      // Counted on over the newcomers: the ones who were waiting already, then every newcomer by hand.
      const kids = kidsWaiting(ctx), { m } = ctx.facts;
      ctx.stage.point?.(kids[m - 1]);
      await pikoSays(ctx, L().countOnFrom(m));
      ctx.invited = true;
      await countTogether(ctx, kids.slice(m), { from: m + 1 });
    });
  },
};

events['queue-slide.go'] = {
  async show(ctx) {
    const kids = kidsWaiting(ctx), n = kids.length;
    const k = oneOrMore(ctx, 'queue-slide.go', ['N9-fewer'], ['N17'], 2, Math.min(2, n - 1));
    // Those at the back go: the front ones are nearly there.
    const going = kids.slice(-k);
    await tell(ctx, k === 1 ? 'calledHomeOne' : 'calledHome');
    for (const c of going) await ctx.stage.say(c, ctx.pick(L().bye));
    ctx.q.line = ctx.q.line.filter((c) => !going.includes(c));
    await Promise.all(going.map((c, i) => walkWith(ctx, c, { x: OFF.left.x - i * 90, y: OFF.left.y }, 1500)));
    for (const c of going) dropMat(ctx, c);
    await lineUp(ctx);
    await guestSays(ctx, L().getMats);
    return { n, k, left: n - k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-fewer:recognize': (ctx) => (ctx.facts.k === 1 ? {
      vars: { n: ctx.facts.n },
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift, { min: 0, max: 9 }) },
      correct: ctx.facts.left, say: (v) => L().numberSay(v),
    } : null),
    'N17:apply': (ctx) => (ctx.facts.k < 2 ? null : {
      vars: { n: ctx.facts.n, k: ctx.facts.k },
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift, { min: 0, max: 9 }) },
      correct: ctx.facts.left, say: (v) => L().numberSay(v),
    }),
  },
  async reveal(ctx, result) {
    await matsFor(ctx, result, ctx.facts.left, () => countTogether(ctx, kidsWaiting(ctx)));
  },
};

// The guest brings the child's number of mats from the box and hands them along the line, one to each child of the
// playground who has none yet. A child without a mat or a mat left over shows how it fits; then the children are
// counted together (count()), and the guest fetches what is missing or puts back what is left over.
async function matsFor(ctx, result, n, count) {
  const q = ctx.q;
  const said = typeof result?.value === 'number' ? result.value : n;
  await guestSays(ctx, L().matsN(said));
  const need = kidsWaiting(ctx).filter((c) => !q.mats.has(c));
  const extra = [];
  for (let i = 0; i < said; i++) {
    if (i < need.length) await giveMat(ctx, need[i]);
    else extra.push(await newMat(ctx, { x: BOX.x - 40 - (i - need.length) * 30, y: BOX.y - 30 }));
  }
  const without = need.slice(said);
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

// A block falls off a step nobody stands on. Which step is missing it? The child puts the block onto a step, by
// tap or by drag; it stays where the child put it (plans/playground-teacher-report.md, A6). On another step the
// guest notices one too many there, the blocks of that step are counted together, and the child moves the block;
// the guest helps after a pause.
events['queue-slide.fallen'] = {
  async show(ctx) {
    const q = ctx.q, free = freeSteps(ctx);
    const big = free.filter((i) => i >= 2);
    const m = ctx.pick(big.length ? big : free);
    const id = q.stacks[m].at(-1);
    q.stacks[m].pop();
    q.fallen = id;
    q.putOn = null;
    await tell(ctx, 'blockFell');
    await ctx.stage.move(id, FALLEN_AT(q.n), 700);
    await addStepMarks(ctx);
    await tell(ctx, 'everyStep', piko(ctx));
    return { m, id };
  },
  questions: {
    'P4:recognize': (ctx) => ({
      childOnly: true,
      answer: fallenSpec(ctx),
      check: () => ctx.q.putOn === ctx.facts.m,
    }),
  },
  async reveal(ctx) {
    const q = ctx.q, { m, id } = ctx.facts;
    if (q.fallen) {
      // Nobody put it back: the guest puts it where it is missing.
      await guestSays(ctx, L().guestPuts);
      q.fallen = null;
      await putBlock(ctx, id, m);
      q.putOn = m;
    } else if (q.putOn !== m) {
      // On the wrong step: one too many there. Its blocks are counted together, then the child moves the block.
      const k = q.putOn;
      ctx.stage.point?.(stepMark(k));
      await guestSays(ctx, L().oneTooManyHere);
      await ctx.lookTogether();
      await countTogether(ctx, [...q.stacks[k]]);
      await pikoSays(ctx, L().tooMany(k));
      ctx.stage.point?.(stepMark(m));
      await pikoSays(ctx, L().oneMissing(m));
      await pikoSays(ctx, L().moveIt);
      q.fallen = id;
      await ctx.stage.answer({ ...fallenSpec(ctx), wait: HAND_WAIT_MS });
      if (q.fallen || q.putOn !== m) {
        await guestSays(ctx, L().guestPuts);
        q.fallen = null;
        await putBlock(ctx, id, m);
        q.putOn = m;
      }
    }
    await pikoSays(ctx, L().fallenResult(m));
  },
};
// The child puts the fallen block onto a step.
const fallenSpec = (ctx) => ({
  kind: 'feed', things: () => (ctx.q.fallen ? [ctx.q.fallen] : []), targets: () => Array.from({ length: ctx.q.n }, (_, i) => stepMark(i + 1)),
  until: () => !ctx.q.fallen,
  onFeed: async (thing, target) => {
    const i = Number(String(target).split(':')[1]);
    ctx.q.fallen = null;
    ctx.q.putOn = i;
    await putBlock(ctx, thing, i, 400);
  },
});

// The steps nobody stands on: those below the last in the line.
const freeSteps = (ctx) => Array.from({ length: Math.max(0, ctx.q.n - ctx.q.line.length) }, (_, i) => i + 1);

// The friends join the line. Somebody makes room in it: can you stand in the third place, or between the fox and
// the hedgehog? (plans/playground-teacher-report.md, A7; Eulentour r.komm, r.stell, r.zwischen, r.vor) The child's
// character goes where the child tapped. A place somebody stands in: it stands beside it, the guest notices, the
// places are counted from the top (or Piko shows who stands on each side), and the child taps the room again.
events['queue-slide.join'] = {
  async show(ctx) {
    const { q } = ctx;
    await tell(ctx, 'weJoin');
    if (ctx.roles.includes('guest')) {
      q.line.push(ctx.character('guest'));
      await walkWith(ctx, ctx.character('guest'), q.spot[q.line.length - 1], 1400);
    }
    // Where somebody makes room: a place with somebody in front, up to the fifth. The youngest are asked to stand
    // in front of somebody, at the front of the line; so is everybody when only one waits.
    const n = q.line.length;
    const front = ctx.plan.group === 'little' || n < 2;
    const gap = front ? 0 : 1 + Math.floor(ctx.random() * Math.min(MOST_PLACE, n - 1));
    return { gap, front };
  },
  async prepare(ctx, type) {
    ctx.q.joinType = type;
    await makeRoom(ctx);
  },
  questions: {
    'N11:do': (ctx) => ({
      childOnly: true, vars: { place: L().placeName(ctx.facts.gap) },
      answer: { kind: 'pick', ids: placesToTap(ctx) },
      correct: markId(ctx.facts.gap), say: () => L().standHere, pointAt: (v) => v,
    }),
    'S2:do': (ctx) => ({
      childOnly: true, vars: { place: roomWords(ctx, L().inFrontOf, L().between) },
      answer: { kind: 'pick', ids: placesToTap(ctx) },
      correct: markId(ctx.facts.gap), say: () => L().standHere, pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const { q } = ctx, f = ctx.facts, type = q.joinType ?? 'N11:do';
    const placeOf = (v) => (v ? Number(String(v).split(':')[1]) : f.gap);
    const tapped = placeOf(result?.value);
    if (tapped !== f.gap) {
      await walkWith(ctx, me(ctx), besideSpot(q.spot[Math.min(tapped, q.spot.length - 1)]), 1300);
      await guestSays(ctx, L().noRoom);
      if (type === 'N11:do') await countPlaces(ctx, piko(ctx), f.gap);
      else {
        if (f.gap > 0) ctx.stage.point?.(q.line[f.gap - 1]);
        ctx.stage.point?.(q.line[f.gap]);
      }
      ctx.stage.point?.(markId(f.gap));
      await pikoSays(ctx, type === 'N11:do' ? L().hereIs(f.gap) : roomWords(ctx, L().roomInFront, L().roomBetween));
      // The child taps the room again; after a while without a tap, the guest shows the way.
      const again = await ctx.stage.answer({ kind: 'pick', ids: placesToTap(ctx), wait: HAND_WAIT_MS });
      if (placeOf(again ?? markId(-1)) !== f.gap) await guestSays(ctx, L().comeHere);
    }
    q.line.splice(f.gap, 0, me(ctx));
    await walkWith(ctx, me(ctx), q.spot[f.gap], 1300);
    q.gapOpen = false;
    await pikoSays(ctx, type === 'N11:do' ? L().nowInPlace(f.gap) : roomWords(ctx, L().nowInFront, L().nowBetween));
    await joinPiko(ctx);
  },
};

// The words for the room, by the two who stand round it: "in front of the fox", "between the fox and the hedgehog".
function roomWords(ctx, inFront, between) {
  const { gap, front } = ctx.facts, line = ctx.q.line;
  const after = line[gap] === me(ctx) ? line[gap + 1] : line[gap];
  return front || gap === 0 ? inFront(nameOf(after)) : between(nameOf(line[gap - 1]), nameOf(after));
}

// The places the child can tap when somebody made room: every place in the line and the room.
const placesToTap = (ctx) => Array.from({ length: ctx.q.line.length + 1 }, (_, i) => markId(i));

// Somebody in the line steps back and makes room at the gap; whoever is now behind it waves.
async function makeRoom(ctx) {
  const { q } = ctx, gap = ctx.facts.gap;
  if (q.gapOpen) return;
  q.gapOpen = true;
  await Promise.all(q.line.slice(gap).map((c, i) => walkWith(ctx, c, q.spot[gap + 1 + i], 700)));
  await addMarks(ctx, q.line.length + 1);
  const waver = q.line[gap];
  if (isKid(ctx, waver)) await ctx.stage.say(waver, ctx.pick(L().comeHere));
  else await ctx.say(roleOf(ctx, waver), ctx.pick(L().comeHere));
}

// The player's character joins at the back, then Piko right behind it.
async function joinBack(ctx) {
  const { q } = ctx;
  if (q.line.includes(me(ctx))) return;
  q.line.push(me(ctx));
  await walkWith(ctx, me(ctx), q.spot[q.line.length - 1], 1400);
  await joinPiko(ctx);
}

async function joinPiko(ctx) {
  const { q } = ctx, piko = ctx.character('piko');
  if (q.line.includes(piko)) return;
  q.line.push(piko);
  await walkWith(ctx, piko, q.spot[q.line.length - 1], 1400);
}

// ---------- The sun hats (plans/playground-teacher-report.md, A8 and A9)

// A hat flies in on the wind and lands at `at`.
async function hatBlows(ctx, at) {
  if (ctx.q.hat) ctx.stage.remove('hat');
  ctx.q.hat = true;
  await ctx.stage.add('hat', STEP_PICTURES.hat(ctx.q.next % 3), WIND_FROM, { size: STEP_SIZE.hat, layer: 'front' });
  await ctx.stage.move('hat', at, 1200);
}
// The hat goes to somebody in the line (held up in front of them).
const hatTo = (ctx, c, ms = 600) => ctx.stage.move('hat', HAT_AT(ctx.q.spot[ctx.q.line.indexOf(c)]), ms);
// The owner puts it on: it is theirs again.
function hatOn(ctx) {
  ctx.stage.remove('hat');
  ctx.q.hat = false;
}
// The owner calls out when somebody else holds their hat.
const myHat = (ctx, c) => ctx.stage.say(c, ctx.pick(L().myHat));

// Waiting in the line, the wind blows off the hat of whoever stands in front of the child (or behind). It lands at
// the child's feet: who do you give it to? Or the guest says whose hat it is (Eulentour r.werVor, r.werHinter,
// r.stehtVor, r.stehtHinter). The child's character hands it to whoever the child tapped; the owner calls "My
// hat!" if it is somebody else's, and it goes to the owner.
events['queue-slide.neighbours'] = {
  async show(ctx) {
    const { q } = ctx, i = q.line.indexOf(me(ctx));
    const front = q.line[i - 1] ?? null, back = q.line[i + 1] ?? null;
    const dirs = [isKid(ctx, front) && 'front', isKid(ctx, back) && 'back'].filter(Boolean);
    const dir = ctx.pick(dirs);
    const subject = dir === 'front' ? front : back;
    // The guest's claim: right about half the time; a wrong one names the one on the other side, or another child.
    const right = ctx.guestRight();
    const others = [dir === 'front' ? back : front, ...kidsWaiting(ctx)].filter((c) => c && c !== subject && c !== me(ctx) && isKid(ctx, c));
    const named = right || !others.length ? subject : others[0];
    await tell(ctx, 'waiting');
    await hatBlows(ctx, HAT_AT(q.spot[i], 40));
    ctx.stage.point?.('hat');
    await pikoSays(ctx, L().hatBlew(dir));
    return { dir, subject, named };
  },
  questions: {
    'S2:recognize': (ctx) => ({
      childOnly: true, vars: { place: L().relPlace(ctx.facts.dir) },
      answer: { kind: 'pick', ids: ctx.q.line.filter((c) => c !== me(ctx)) },
      correct: ctx.facts.subject, say: (v) => L().nameSay(nameOf(v)), pointAt: (v) => v,
    }),
    'S2:check': (ctx) => (ctx.roles.includes('guest') ? {
      childOnly: true, who: 'guest', claim: L().hatClaim(nameOf(ctx.facts.named), ctx.facts.dir),
      answer: { kind: 'yesno' }, correct: ctx.facts.named === ctx.facts.subject, say: (v) => L().right(v),
    } : null),
  },
  async reveal(ctx, result) {
    const { dir, subject, named } = ctx.facts;
    const claimed = result?.type === 'S2:check';
    if (claimed && result.value === false) {
      // The child doubts the guest: look first, then the hat goes to whoever really stands there.
      await pikoSays(ctx, L().thenLook);
      ctx.stage.point?.(subject);
      await hatTo(ctx, subject);
    } else {
      const to = claimed ? named : (result?.value && ctx.q.line.includes(result.value) ? result.value : subject);
      if (claimed) await guestSays(ctx, L().guestHands);
      await hatTo(ctx, to);
      if (to !== subject) {
        await myHat(ctx, subject);
        await guestSays(ctx, claimed ? L().mixedUp : L().hatIs(nameOf(subject)));
        ctx.stage.point?.(subject);
        await hatTo(ctx, subject);
      }
    }
    hatOn(ctx);
    await pikoSays(ctx, L().hatResult(nameOf(subject), dir));
  },
};

// Two children of the playground wait on the steps. The higher one's hat fell down to the lower one, who passes it
// up, one step at a time: how many steps higher does the one stand than the other? The hat goes up the child's
// number of steps, hand to hand; short of the owner or past them, the steps are counted together from the lower
// one up, and the hat goes to its owner.
events['queue-slide.higher'] = {
  async show(ctx) {
    const up = kidsOnSteps(ctx);
    const d = 1 + Math.floor(ctx.random() * Math.min(3, up.length - 1));
    const p = Math.floor(ctx.random() * (up.length - d));
    const hi = up[p], lo = up[p + d];
    await tell(ctx, 'waitingHigh');
    await hatBlows(ctx, HAT_AT(ctx.q.spot[ctx.q.line.indexOf(hi)]));
    await ctx.stage.move('hat', HAT_AT(ctx.q.spot[ctx.q.line.indexOf(lo)]), 700);
    await pikoSays(ctx, L().hatFell(nameOf(hi), nameOf(lo)));
    return { hi, lo, d, from: stepOf(ctx, lo), shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N19:recognize': (ctx) => ({
      vars: { place: L().higherThan(nameOf(ctx.facts.hi), nameOf(ctx.facts.lo)) },
      answer: { kind: 'number', options: numberCards(ctx.facts.d, ctx.facts.shift, { min: 1, max: 9 }) },
      correct: ctx.facts.d, say: (v) => L().stepsSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { hi, lo, d, from } = ctx.facts, q = ctx.q;
    const said = typeof result?.value === 'number' ? result.value : d;
    // Up the steps, hand to hand, as many steps as the child said (no higher than the top).
    const to = Math.min(q.n, from + said);
    for (let j = from + 1; j <= to; j++) await ctx.stage.move('hat', HAT_AT(q.spot[q.n - j]), 300);
    if (said !== d) {
      await guestSays(ctx, said < d ? L().hatNotYet(nameOf(hi)) : L().hatTooFar);
      await addStepMarks(ctx);
      await countTogether(ctx, Array.from({ length: d }, (_, i) => stepMark(from + 1 + i)));
      await hatTo(ctx, hi, 500);
    }
    hatOn(ctx);
    await pikoSays(ctx, L().higherBy(nameOf(hi), nameOf(lo), d));
  },
};

// The last scene: everybody slides, one after the other from the top. Whoever slides second gets the red mat:
// who will slide second? Or the guest says which place it is in, and so when it slides (plans/playground-teacher-
// report.md, A10, decided 10 December 2026; Eulentour r.wievielte, r.ichStelle). Then everybody slides in order
// and Piko says the places as they go, the child tapping along.
events['queue-slide.move-up'] = {
  async show(ctx) {
    const { q } = ctx;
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
    if (type === 'N11:recognize') {
      await guestSays(ctx, L().redMat(ctx.facts.t));
      ctx.q.red = await newMat(ctx, { x: BOX.x - 40, y: BOX.y - 40 }, 9);
    }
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
    // The red mat goes to whoever the child tapped. When the second one's turn comes and somebody else holds it,
    // the guest notices and it is passed over before they slide.
    const tapped = result?.value && q.line.includes(result.value) ? result.value : q.line[t];
    const second = q.line[t];
    // How the guest names somebody: itself as "I", the child's character as "you", the others by name.
    const g0 = ctx.roles.includes('guest') ? ctx.character('guest') : null;
    const who = (c) => (c === g0 ? 'self' : c === me(ctx) ? 'you' : nameOf(c));
    if (q.red) await ctx.stage.move(q.red, HELD(q.spot[q.line.indexOf(tapped)]), 600);
    await slideInOrder(ctx, {
      at: async (i, c) => {
        if (i !== t || !q.red) return;
        if (tapped !== c) {
          await guestSays(ctx, L().redIsWith(who(c), who(tapped)));
          await ctx.stage.move(q.red, HELD(q.spot[0]), 500);
        }
        q.mats.has(c) && dropMat(ctx, c);
        q.mats.set(c, q.red);
        q.red = null;
      },
    });
    await pikoSays(ctx, second === me(ctx) ? L().youSlid(t) : L().slidAs(nameOf(second), t));
  },
};

// Everybody in the line slides, one after the other from the top. Piko says the places as they go ("First.
// Second."): after the child's answer the child taps and each tap sends the next one down; after a while without
// a tap Piko goes on alone. at(i, c): what happens before the one in place i slides.
async function slideInOrder(ctx, { at = async () => {}, byHand = ctx.byHand } = {}) {
  const q = ctx.q, who = piko(ctx), all = [...q.line];
  // Whoever has no mat yet takes one from the box.
  for (const c of all) if (!q.mats.has(c)) await giveMat(ctx, c);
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

export default {
  activity: 'queue-slide',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  eventPhrasings: EVENT_PHRASINGS,
  unstaged: {},
  // The line only moves up to the child's character when somebody stands in front of it.
  // Which step, how many blocks: a child of the playground on the steps. The next step: somebody on step 2 or
  // higher with a step above. A block falls off a step nobody stands on. How many steps higher: two on the steps.
  // Once everybody slid (the last scene), nothing more is played. Before it, the visit keeps room for joining the
  // line and the last scene: other scenes are left out when only those places are left.
  leaveOut: (ctx, event) => {
    const q = ctx.q;
    if (!(event in events)) return false;
    if (q.allSlid) return true;
    const must = ['queue-slide.join', 'queue-slide.move-up'].filter((e) => !q.played.includes(e));
    if (!must.includes(event) && q.played.length >= (ctx.plan.most ?? 5) - must.length) return true;
    return ({
      'queue-slide.move-up': () => !q.line.includes(me(ctx)) || q.line.length < 2,
      'queue-slide.neighbours': () => { const i = q.line.indexOf(me(ctx)); return i < 0 || !(isKid(ctx, q.line[i - 1]) || isKid(ctx, q.line[i + 1])); },
      'queue-slide.which-step': () => !kidsOnSteps(ctx).length,
      'queue-slide.blocks': () => !kidsOnSteps(ctx).length,
      'queue-slide.next-step': () => !nextStepCandidates(ctx).length || !isKid(ctx, q.line[0]),
      'queue-slide.front': () => !isKid(ctx, q.line[0]),
      'queue-slide.fallen': () => !freeSteps(ctx).length,
      'queue-slide.higher': () => kidsOnSteps(ctx).length < 2,
    }[event]?.() ?? false);
  },
  async begin(ctx) {
    const { stage } = ctx, w = ctx.world;
    const ours = ctx.roles.map((r) => ctx.character(r));
    const n = stepsFor(w.steps ?? ctx.plan.setup?.range ?? 3);
    ctx.q = {
      n, spot: lineSpots(n), line: [], kids: [], pool: shuffle(ctx, PICKABLE.filter((c) => !ours.includes(c))), marks: 0, down: [],
      gapOpen: false, joinType: null, stacks: [], stepMarks: false, fallen: null, putOn: null,
      mats: new Map(), pile: [], next: 0, towerFor: null, hat: false, red: null, allSlid: false, played: [],
    };
    stage.backdrop();
    await buildSteps(ctx);
    // The box at the foot of the ladder, with the mats and the spare blocks.
    await stage.add('mat-box', STEP_PICTURES.box(), BOX, { size: STEP_SIZE.box, layer: 'things' });
    // The children of the playground already wait on the steps, the first at the top.
    for (let i = 0; i < w.waiting; i++) ctx.q.line.push(await newKid(ctx, ctx.q.spot[i]));
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Everybody wants to slide (Eulentour r.ankommen.*).
    await talk(ctx, 'arrive');
    // Everybody slides on a mat today.
    ctx.stage.point?.('mat-box');
    // One of the two lines by the number of steps, not by chance: the visit's chances stay as they were.
    await pikoSays(ctx, L().matsWhy[ctx.q.n % L().matsWhy.length]);
  },
  async end(ctx) {
    const { stage, q } = ctx;
    // Whoever has not joined yet joins at the back; then everybody slides, one after the other.
    for (const r of ['guest', 'player', 'piko']) {
      const c = ctx.character(r);
      if (ctx.roles.includes(r) && !q.line.includes(c) && !q.down.includes(c)) { q.line.push(c); await stage.walk(c, q.spot[q.line.length - 1], 1200); }
    }
    // Whoever has no mat yet takes one from the box.
    for (const c of q.line) if (!q.mats.has(c)) await giveMat(ctx, c);
    while (q.line.length) {
      const c = q.line[0];
      if (c === me(ctx)) await ctx.anyone(L().yourTurn);
      else if (!isKid(ctx, c)) await ctx.say(roleOf(ctx, c), L().myTurn);
      await slideDown(ctx, c);
      await lineUp(ctx, 500);
    }
    await talk(ctx, 'moveOn');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};
