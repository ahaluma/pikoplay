// Queueing at the slide (content/model/activities.js): the slide on the playground from Eulentour S1, kept
// small (docs/station-plans.md, the playground). The steps up to the slide are made of soft blocks: step 1 has
// one block, step 2 two, up to 3, 5 or 10 steps by the range. Some children of the playground already wait on
// the steps, the first one at the top. Who is first? Which step does the rabbit stand on, and how many blocks
// does that step have? The next step has one block more: how many? More children come, some go home. A block
// falls off: which step is missing it? Then the friends join the line: somebody makes room (can you stand in the
// third place, between the fox and the hedgehog?), or somebody says which place they are in. Who stands in front
// of you? How many steps higher is the fox than the mouse? The line moves up: which place are you in now? At the
// end everybody slides, the player's character too.
//
// Nobody judges an answer. Every answer plays out: the child's character goes to the place the child taps, the
// block goes onto the step the child puts it on; afterwards somebody counts, "first, second, third", and it
// moves on (docs/concept.md, "Every answer counts").
import { PICKABLE } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { characterName, HAND_WAIT_MS, byHandVoice } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards, oneOrMore } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS, { EVENT_PHRASINGS } from './phrasings.js';
import {
  STAND, OFF, TOP, BOTTOM, AWAY, KIDS, MARK_SIZE, stepsFor, lineSpots, stepOfPlace, besideSpot, markOver, BLOCK_AT, TOWER_AT, FALLEN_AT,
  STEP_PICTURES, STEP_SIZE,
} from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
// The places in the line the questions name: up to the fifth (docs/station-plans.md).
const MOST_PLACE = 4;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const shuffle = (ctx, list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(ctx.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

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
const lineUp = (ctx, ms = 900) => Promise.all(ctx.q.line.map((c, i) => ctx.stage.walk(c, ctx.q.spot[i], ms)));
// The step somebody in the line stands on (1 at the bottom), or null below the steps.
const stepOf = (ctx, c) => { const p = ctx.q.line.indexOf(c); return p < 0 ? null : stepOfPlace(ctx.q.n, p); };
const onSteps = (ctx) => ctx.q.line.filter((c) => stepOf(ctx, c) !== null);

// Whoever is at the front steps onto the platform and slides down. A child of the playground runs off.
async function slideDown(ctx, c) {
  const { stage, q } = ctx;
  q.line = q.line.filter((x) => x !== c);
  await stage.walk(c, TOP, 600);
  await stage.walk(c, BOTTOM, 500);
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

// Who is at the front of the line? The child taps a child of the playground. Afterwards: the front is at the
// ladder (Eulentour r.vorne, r.vorneIst).
events['queue-slide.front'] = {
  async show(ctx) {
    await tell(ctx, 'lineThere');
    return { first: ctx.q.line[0] };
  },
  questions: {
    'N11:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: kidsWaiting(ctx) },
      correct: ctx.facts.first, say: (v) => L().nameSay(nameOf(v)), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    const first = ctx.facts.first;
    if (ctx.agreed) return;
    if (!result) { await ctx.anyone(L().frontIs(nameOf(first))); return; }
    if (!ctx.checking) return;
    const who = ctx.shower();
    await ctx.say(who, L().frontIsTop);
    ctx.stage.point?.(first);
    await ctx.say(who, L().frontIs(nameOf(first)));
  },
};

// Who stands on the third step, counted from the bottom? The child taps somebody on the steps. Afterwards,
// if it did not fit, the one tapped is where they are, and somebody counts the steps from the bottom: "First.
// Second. Third." (new in PikoPlay: the steps of blocks; asked by name so the child answers by tapping)
events['queue-slide.which-step'] = {
  async show(ctx) {
    await tell(ctx, 'stepsLook');
    const who = ctx.pick(kidsOnSteps(ctx)), k = stepOf(ctx, who);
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
    if (ctx.agreed) return;
    const tapped = result?.value;
    if (tapped && tapped !== who && ctx.checking) {
      const shower = ctx.shower();
      ctx.stage.point?.(tapped);
      await ctx.say(shower, L().onStep(nameOf(tapped), stepOf(ctx, tapped)));
      await countSteps(ctx, shower, k);
    }
    ctx.stage.point?.(who);
    await ctx.anyone(L().onStep(nameOf(who), k));
  },
};

// How many blocks does the step under a child of the playground have? The step's number and its blocks are the
// same. Somebody counts the blocks, from the bottom up.
events['queue-slide.blocks'] = {
  async show(ctx) {
    const who = ctx.pick(kidsOnSteps(ctx));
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
    const { k } = ctx.facts;
    if (ctx.agreed) return;
    if (result && ctx.checking) await ctx.count(ctx.shower(), ctx.q.stacks[k]);
    await ctx.anyone(L().stepHas(k));
  },
};

// Climbing up, one step after the other: the next step has one block more. How many? Somebody counts the
// blocks of the next step.
events['queue-slide.next-step'] = {
  async show(ctx) {
    await tell(ctx, 'climbSoon');
    const who = ctx.pick(nextStepCandidates(ctx));
    return { who, k: stepOf(ctx, who), shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-more:predict': (ctx) => ({
      vars: { place: nameOf(ctx.facts.who), n: ctx.facts.k },
      answer: { kind: 'number', options: numberCards(ctx.facts.k + 1, ctx.facts.shift, { min: 1, max: 10 }) },
      correct: ctx.facts.k + 1, say: (v) => L().blocksSay(v),
    }),
  },
  async reveal(ctx, result) {
    const { k } = ctx.facts;
    if (ctx.agreed) return;
    if (result && ctx.checking) await ctx.count(ctx.shower(), ctx.q.stacks[k + 1]);
    await ctx.anyone(L().nextHas(k + 1));
  },
};

// More children come and join the back of the line. How many are waiting now? (Eulentour r.kommen*, r.wieJetzt)
events['queue-slide.come'] = {
  async show(ctx) {
    const m = kidsWaiting(ctx).length, k = oneOrMore(ctx, 'queue-slide.come', ['N9-more'], ['N16'], 2, Math.min(2, 5 - m));
    await tell(ctx, k === 1 ? 'moreComeOne' : 'moreCome');
    for (let i = 0; i < k; i++) {
      const c = await newKid(ctx, OFF.left);
      ctx.q.line.push(c);
      await ctx.stage.walk(c, ctx.q.spot[ctx.q.line.length - 1], 1300);
    }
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
    const n = ctx.facts.n;
    if (ctx.agreed) return;
    if (result && ctx.checking) await ctx.count(ctx.shower(), kidsWaiting(ctx));
    await ctx.anyone(L().nowWaiting(n));
  },
};

// Some children are called home and go. How many are still waiting? (Eulentour r.gehen*, r.wieNoch)
events['queue-slide.go'] = {
  async show(ctx) {
    const kids = kidsWaiting(ctx), n = kids.length;
    const k = oneOrMore(ctx, 'queue-slide.go', ['N9-fewer'], ['N17'], 2, Math.min(2, n - 1));
    // Those at the back go: the front ones are nearly there.
    const going = kids.slice(-k);
    await tell(ctx, k === 1 ? 'calledHomeOne' : 'calledHome');
    for (const c of going) await ctx.stage.say(c, ctx.pick(L().bye));
    ctx.q.line = ctx.q.line.filter((c) => !going.includes(c));
    await Promise.all(going.map((c, i) => ctx.stage.walk(c, { x: OFF.left.x - i * 90, y: OFF.left.y }, 1500)));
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
    const left = ctx.facts.left;
    await lineUp(ctx);
    if (ctx.agreed) return;
    if (result && ctx.checking) await ctx.count(ctx.shower(), kidsWaiting(ctx));
    await ctx.anyone(L().stillWaiting(left));
  },
};

// A block falls off a step nobody stands on. Which step is missing it? The child puts the block onto a step,
// by tap or by drag; it stays where the child put it. Afterwards somebody looks along the steps, and a block
// that sits on the wrong step goes to the step that is missing it (new in PikoPlay: the steps of blocks).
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
    return { m, id };
  },
  questions: {
    'P4:recognize': (ctx) => ({
      childOnly: true,
      answer: {
        kind: 'feed', things: () => (ctx.q.fallen ? [ctx.q.fallen] : []), targets: () => Array.from({ length: ctx.q.n }, (_, i) => stepMark(i + 1)),
        until: () => !ctx.q.fallen,
        onFeed: async (thing, target) => {
          const i = Number(String(target).split(':')[1]);
          ctx.q.fallen = null;
          ctx.q.putOn = i;
          await putBlock(ctx, thing, i, 400);
        },
      },
      check: () => ctx.q.putOn === ctx.facts.m,
    }),
  },
  async reveal(ctx) {
    const q = ctx.q, { m, id } = ctx.facts;
    const who = ctx.shower();
    // Nobody put it back: a friend knows where it belongs.
    if (q.fallen) {
      ctx.stage.point?.(stepMark(m));
      await ctx.say(who, L().belongsTo(m));
      q.fallen = null;
      await putBlock(ctx, id, m);
      return;
    }
    if (q.putOn === m) { await ctx.anyone(L().allRight); return; }
    // On the wrong step: one too many there, one missing here.
    const k = q.putOn;
    ctx.stage.point?.(stepMark(k));
    await ctx.say(who, L().tooMany(k));
    ctx.stage.point?.(stepMark(m));
    await ctx.say(who, L().oneMissing(m));
    await putBlock(ctx, id, m);
    q.putOn = m;
    await ctx.anyone(L().allRight);
  },
};

// The steps nobody stands on: those below the last in the line.
const freeSteps = (ctx) => Array.from({ length: Math.max(0, ctx.q.n - ctx.q.line.length) }, (_, i) => i + 1);

// The friends join the line. Somebody makes room in it: can you stand in the third place, or between the fox
// and the hedgehog? Or everybody joins at the back, and somebody says which place they are in.
// (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.zaehle)
events['queue-slide.join'] = {
  async show(ctx) {
    const { q } = ctx;
    await tell(ctx, 'weJoin');
    if (ctx.roles.includes('guest')) {
      q.line.push(ctx.character('guest'));
      await ctx.stage.walk(ctx.character('guest'), q.spot[q.line.length - 1], 1400);
    }
    // Where somebody would make room: a place with somebody in front, up to the fifth. The youngest are asked
    // to stand in front of somebody, at the front of the line; so is everybody when only one waits.
    const n = q.line.length;
    const front = ctx.plan.group === 'little' || n < 2;
    const gap = front ? 0 : 1 + Math.floor(ctx.random() * Math.min(MOST_PLACE, n - 1));
    // Without a gap: the player's character and Piko join at the back. Who could say their place?
    const after = [...q.line, me(ctx), ctx.character('piko')];
    const claimants = ['piko', 'guest'].filter((r) => ctx.roles.includes(r) && after.indexOf(ctx.character(r)) <= MOST_PLACE);
    const claimant = claimants.length ? ctx.pick(claimants) : null;
    const place = claimant ? after.indexOf(ctx.character(claimant)) : null;
    const off = ctx.random() < 0.5 ? 0 : place === 0 ? 1 : ctx.random() < 0.5 ? -1 : 1;
    return { gap, front, claimant, place, claimed: place === null ? null : place + off };
  },
  async prepare(ctx, type) {
    ctx.q.joinType = type;
    if (type === 'N11:do' || type === 'S2:do') await makeRoom(ctx);
  },
  questions: {
    'N11:do': (ctx) => ({
      childOnly: true, vars: { place: L().placeName(ctx.facts.gap) },
      answer: { kind: 'pick', ids: placesToTap(ctx) },
      correct: markId(ctx.facts.gap), say: () => L().standHere, pointAt: (v) => v,
    }),
    'S2:do': (ctx) => {
      const { gap, front } = ctx.facts, line = ctx.q.line;
      return {
        childOnly: true, vars: { place: front ? L().inFrontOf(nameOf(line[0])) : L().between(nameOf(line[gap - 1]), nameOf(line[gap])) },
        answer: { kind: 'pick', ids: placesToTap(ctx) },
        correct: markId(gap), say: () => L().standHere, pointAt: (v) => v,
      };
    },
    'N11:check': (ctx) => {
      const { claimant, claimed, place } = ctx.facts;
      if (!claimant) return null;
      return {
        who: claimant, claim: L().claimPlace(claimed),
        before: () => joinBack(ctx),
        answer: { kind: 'yesno' }, correct: claimed === place, say: (v) => L().right(v),
      };
    },
  },
  async reveal(ctx, result) {
    const { q } = ctx, f = ctx.facts, type = q.joinType;
    if (type === 'N11:do' || type === 'S2:do') {
      // The child's character goes where the child tapped. A place somebody stands in: it stands beside it,
      // and somebody counts from the ladder to the room.
      const tapped = result?.value ? Number(String(result.value).split(':')[1]) : f.gap;
      if (tapped !== f.gap) {
        await ctx.stage.walk(me(ctx), besideSpot(q.spot[Math.min(tapped, q.spot.length - 1)]), 1300);
        const who = ctx.shower();
        if (type === 'N11:do') await countPlaces(ctx, who, f.gap);
        ctx.stage.point?.(markId(f.gap));
        const line = q.line;
        await ctx.say(who, type === 'N11:do' ? L().hereIs(f.gap) : f.front ? L().roomInFront(nameOf(line[0])) : L().roomBetween(nameOf(line[f.gap - 1]), nameOf(line[f.gap])));
      }
      q.line.splice(f.gap, 0, me(ctx));
      await ctx.stage.walk(me(ctx), q.spot[f.gap], 1300);
      q.gapOpen = false;
      await joinPiko(ctx);
      return;
    }
    // Everybody joined at the back. After the child's answer somebody counts from the ladder to whoever claimed.
    await joinBack(ctx);
    if (f.claimant && result && ctx.checking) {
      const who = ctx.shower(f.claimant);
      await countPlaces(ctx, who, f.place);
      await ctx.say(who, L().isInPlace(nameOf(ctx.character(f.claimant)), f.place));
    }
  },
};

// The places the child can tap when somebody made room: every place in the line and the room.
const placesToTap = (ctx) => Array.from({ length: ctx.q.line.length + 1 }, (_, i) => markId(i));

// Somebody in the line steps back and makes room at the gap; whoever is now behind it waves.
async function makeRoom(ctx) {
  const { q } = ctx, gap = ctx.facts.gap;
  if (q.gapOpen) return;
  q.gapOpen = true;
  await Promise.all(q.line.slice(gap).map((c, i) => ctx.stage.walk(c, q.spot[gap + 1 + i], 700)));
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
  await ctx.stage.walk(me(ctx), q.spot[q.line.length - 1], 1400);
  await joinPiko(ctx);
}

async function joinPiko(ctx) {
  const { q } = ctx, piko = ctx.character('piko');
  if (q.line.includes(piko)) return;
  q.line.push(piko);
  await ctx.stage.walk(piko, q.spot[q.line.length - 1], 1400);
}

// Waiting in the line: who stands in front of you, who behind you? Or a friend says it, and the child checks.
// (Eulentour r.werVor, r.werHinter, r.stehtVor, r.ichVor)
events['queue-slide.neighbours'] = {
  async show(ctx) {
    const { q } = ctx, i = q.line.indexOf(me(ctx));
    const front = q.line[i - 1] ?? null, back = q.line[i + 1] ?? null;
    const dirs = [front && 'front', back && 'back'].filter(Boolean);
    const dir = ctx.pick(dirs);
    const truth = ctx.random() < 0.5;
    // A wrong claim names the one on the other side, if there is one; otherwise the other side.
    const other = dir === 'front' ? back : front;
    const subject = dir === 'front' ? front : back;
    const claimant = ctx.pick(ctx.roles.filter((r) => r !== 'player'));
    const flip = dir === 'front' ? 'back' : 'front';
    const claim = truth ? { who: subject, dir } : other ? { who: other, dir } : { who: subject, dir: flip };
    await tell(ctx, 'waiting');
    return { dir, subject, claimant, claim, truth: (claim.dir === 'front' ? front : back) === claim.who };
  },
  questions: {
    'S2:recognize': (ctx) => ({
      childOnly: true, vars: { place: L().relPlace(ctx.facts.dir) },
      answer: { kind: 'pick', ids: ctx.q.line.filter((c) => c !== me(ctx)) },
      correct: ctx.facts.subject, say: (v) => L().nameSay(nameOf(v)), pointAt: (v) => v,
    }),
    'S2:check': (ctx) => {
      const { claim, claimant, truth } = ctx.facts;
      const self = claim.who === ctx.character(claimant);
      return {
        childOnly: true, who: claimant, claim: self ? L().iAm(claim.dir) : L().isRel(nameOf(claim.who), claim.dir),
        answer: { kind: 'yesno' }, correct: truth, say: (v) => L().right(v),
      };
    },
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed || !ctx.checking) return;
    // The one who really stands there says it, if it is a friend; otherwise somebody points.
    const { dir, subject } = ctx.facts;
    const role = roleOf(ctx, subject);
    if (role && role !== 'player') { await ctx.say(role, L().iAm(dir)); return; }
    const who = ctx.shower();
    ctx.stage.point?.(subject);
    await ctx.say(who, L().isRel(nameOf(subject), dir));
  },
};

// Two in the line, both on the steps: how many steps higher does the one stand than the other? Somebody counts
// the steps from the lower one up: "One. Two." (new in PikoPlay: the steps of blocks)
events['queue-slide.higher'] = {
  async show(ctx) {
    const up = onSteps(ctx);
    const d = 1 + Math.floor(ctx.random() * Math.min(3, up.length - 1));
    const p = Math.floor(ctx.random() * (up.length - d));
    const hi = up[p], lo = up[p + d];
    await tell(ctx, 'waitingHigh');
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
    const { hi, lo, d, from } = ctx.facts;
    if (ctx.agreed) return;
    if (result && ctx.checking) {
      await addStepMarks(ctx);
      await ctx.count(ctx.shower(), Array.from({ length: d }, (_, i) => stepMark(from + 1 + i)));
    }
    await ctx.anyone(L().higherBy(nameOf(hi), nameOf(lo), d));
  },
};

// The line moves up: the front ones slide, one after another. Who is in the second place now? Often it is the
// child's own character, then the child taps itself (Eulentour r.wievielte, r.duJetzt; asked by name so the
// child answers by tapping, not reading).
events['queue-slide.move-up'] = {
  async show(ctx) {
    const { q } = ctx, i = q.line.indexOf(me(ctx));
    const most = Math.min(i, 2), least = Math.max(1, i - MOST_PLACE);
    const s = Math.max(least, Math.min(most, 1 + Math.floor(ctx.random() * 2)));
    await tell(ctx, 'movesUp');
    for (let k = 0; k < s && q.line[0] !== me(ctx); k++) await slideDown(ctx, q.line[0]);
    await lineUp(ctx);
    const k = q.line.indexOf(me(ctx));
    // The place asked about: the child's own in half of the visits, otherwise the one just in front or behind.
    const near = [k - 1, k + 1].filter((t) => t >= 0 && t < q.line.length && t <= MOST_PLACE);
    const t = !near.length || ctx.random() < 0.5 ? k : near[Math.floor(ctx.random() * near.length)];
    return { k, t, vars: { place: L().placeWord(t) } };
  },
  questions: {
    'N11:recognize': (ctx) => ({
      childOnly: true,
      answer: { kind: 'pick', ids: [...ctx.q.line] },
      correct: ctx.q.line[ctx.facts.t], say: (v) => sayWho(ctx, v), pointAt: (v) => v,
    }),
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed || !ctx.checking) return;
    const { t } = ctx.facts, who = ctx.shower();
    await countPlaces(ctx, who, t);
    const there = ctx.q.line[t];
    await ctx.say(who, there === me(ctx) ? L().youAreIn(t) : L().isInPlace(nameOf(there), t));
  },
};

// ---------- Arriving and sliding

export default {
  activity: 'queue-slide',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  eventPhrasings: EVENT_PHRASINGS,
  unstaged: {},
  // The line only moves up to the child's character when somebody stands in front of it.
  // Which step, how many blocks: a child of the playground on the steps. The next step: somebody on step 2 or
  // higher with a step above. A block falls off a step nobody stands on. How many steps higher: two on the steps.
  leaveOut: (ctx, event) => ({
    'queue-slide.move-up': () => !(ctx.q.line.indexOf(me(ctx)) > 0),
    'queue-slide.which-step': () => !kidsOnSteps(ctx).length,
    'queue-slide.blocks': () => !kidsOnSteps(ctx).length,
    'queue-slide.next-step': () => !nextStepCandidates(ctx).length,
    'queue-slide.fallen': () => !freeSteps(ctx).length,
    'queue-slide.higher': () => onSteps(ctx).length < 2,
  }[event]?.() ?? false),
  async begin(ctx) {
    const { stage } = ctx, w = ctx.world;
    const ours = ctx.roles.map((r) => ctx.character(r));
    const n = stepsFor(w.steps ?? ctx.plan.setup?.range ?? 3);
    ctx.q = {
      n, spot: lineSpots(n), line: [], kids: [], pool: shuffle(ctx, PICKABLE.filter((c) => !ours.includes(c))), marks: 0, down: [],
      gapOpen: false, joinType: null, stacks: [], stepMarks: false, fallen: null, putOn: null,
    };
    stage.backdrop();
    await buildSteps(ctx);
    // The children of the playground already wait on the steps, the first at the top.
    for (let i = 0; i < w.waiting; i++) ctx.q.line.push(await newKid(ctx, ctx.q.spot[i]));
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Everybody wants to slide (Eulentour r.ankommen.*).
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, q } = ctx;
    // Whoever has not joined yet joins at the back; then everybody slides, one after the other.
    for (const r of ['guest', 'player', 'piko']) {
      const c = ctx.character(r);
      if (ctx.roles.includes(r) && !q.line.includes(c) && !q.down.includes(c)) { q.line.push(c); await stage.walk(c, q.spot[q.line.length - 1], 1200); }
    }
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
