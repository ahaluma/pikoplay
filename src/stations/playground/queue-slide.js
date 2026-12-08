// Queueing at the slide (content/model/activities.js): the slide on the playground from Eulentour S1, kept
// small (docs/station-plans.md, the playground). Some children of the playground already wait at the ladder.
// Who is at the front? They stand far apart and move closer: still as many? More come, some go home. Then the
// friends join the line: somebody makes room (can you stand in the third place, between the fox and the
// hedgehog?), or somebody says which place they are in. Who stands in front of you? The line moves up: which
// place are you in now? At the end everybody slides, the player's character too.
//
// Nobody judges an answer. Every answer plays out: the child's character goes to the place the child taps;
// afterwards somebody counts from the ladder, "first, second, third", and it moves on (docs/concept.md,
// "Every answer counts").
import { PICKABLE } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { characterName, HAND_WAIT_MS } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS, { EVENT_PHRASINGS } from './phrasings.js';
import { STAND, OFF, SPOT, WIDE, LADDER, TOP, BOTTOM, AWAY, KIDS, beside, markAt, MARK_SIZE } from './scene.js';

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

// A child of the playground comes along: a drawing nobody of us has, on a seat of its own.
async function newKid(ctx, at) {
  const q = ctx.q;
  const c = q.pool.shift();
  const role = `kid${q.kids.length % KIDS}`;
  q.kids.push(c);
  await ctx.stage.addCharacter(c, at, role, { standing: true });
  return c;
}

// Everybody in the line goes to their place: close together, or far apart.
const lineUp = (ctx, ms = 900) => Promise.all(ctx.q.line.map((c, i) => ctx.stage.walk(c, (ctx.q.wide ? WIDE : SPOT)[i], ms)));
async function closeUp(ctx) {
  if (!ctx.q.wide) return;
  ctx.q.wide = false;
  await lineUp(ctx);
}

// Whoever is at the front climbs the ladder and slides down. A child of the playground runs off.
async function slideDown(ctx, c) {
  const { stage, q } = ctx;
  q.line = q.line.filter((x) => x !== c);
  await stage.walk(c, LADDER, 500);
  await stage.walk(c, TOP, 700);
  await stage.walk(c, BOTTOM, 500);
  if (isKid(ctx, c)) await stage.walk(c, OFF.right, 1200);
  else await stage.walk(c, { x: AWAY.x - q.down.length * 70, y: AWAY.y }, 600);
  if (!isKid(ctx, c)) q.down.push(c);
}

// Somebody counts the places from the ladder up to place k: "First. Second. Third." After an answer that did
// not fit, the child counts along: every tap lights up the next place (docs/concept.md, "Counting by hand").
async function countPlaces(ctx, who, k) {
  const ids = Array.from({ length: k + 1 }, (_, i) => markId(i));
  await addMarks(ctx, k + 1);
  if (ctx.byHand) {
    if (!ctx.countAlongSaid) {
      ctx.countAlongSaid = true;
      await ctx.say(who, talkLines().countAlong);
    }
    const got = await ctx.stage.answer({ kind: 'countAlong', ids, wait: HAND_WAIT_MS, onCount: (i) => ctx.stage.say(ctx.character(who), L().ordinalSay(i - 1)) });
    if (got !== null) return;
  }
  for (let i = 0; i <= k; i++) {
    ctx.stage.point?.(ids[i]);
    await ctx.say(who, L().ordinalSay(i));
  }
}

// Invisible marks on the places of the line, one for each standing figure and one for a gap: the child taps
// a place, and somebody points at the places while counting.
const markId = (i) => `place:${i}`;
async function addMarks(ctx, n) {
  for (let i = ctx.q.marks; i < n; i++) await ctx.stage.add(markId(i), '', markAt(i), { size: MARK_SIZE, layer: 'front' });
  ctx.q.marks = Math.max(ctx.q.marks, n);
}

// How the friends say a place: "the third place".
const ordinalCards = (k, shift) => {
  const from = Math.max(0, Math.min(k - shift, MOST_PLACE - 2));
  return [from, from + 1, from + 2].map((i) => ({ value: i, label: L().ordinalLabel(i) }));
};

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
    await ctx.say(who, L().frontIsLadder);
    ctx.stage.point?.(first);
    await ctx.say(who, L().frontIs(nameOf(first)));
  },
};

// They stand far apart and move closer together. Are there more, fewer or the same number now? Somebody counts
// before and after (Eulentour r.eng, r.gleich, r.immer).
events['queue-slide.closer'] = {
  async show(ctx) {
    const who = ctx.friend(), n = kidsWaiting(ctx).length;
    await tell(ctx, 'farApart', who);
    await ctx.count(who, kidsWaiting(ctx));
    await ctx.say(who, L().waitingSay(n));
    await ctx.stage.say(ctx.q.line[0], ctx.pick(L().moveCloser));
    await closeUp(ctx);
    return { n };
  },
  questions: {
    'N7:recognize': (ctx) => ({
      answer: { kind: 'words', options: ['more', 'fewer', 'same'].map((v) => ({ value: v, label: L().amountLabel[v] })) },
      correct: 'same', say: (v) => L().amountSay[v],
    }),
  },
  async reveal(ctx, result) {
    const n = ctx.facts.n;
    if (ctx.agreed) return;
    if (result && ctx.checking) {
      const who = ctx.shower();
      await ctx.count(who, kidsWaiting(ctx));
    }
    await ctx.anyone(L().stillN(n));
  },
};

// More children come and join the back of the line. How many are waiting now? (Eulentour r.kommen*, r.wieJetzt)
events['queue-slide.come'] = {
  async show(ctx) {
    await closeUp(ctx);
    const m = kidsWaiting(ctx).length, k = Math.max(1, ctx.next.waiting - ctx.world.waiting);
    await tell(ctx, 'moreCome');
    for (let i = 0; i < k; i++) {
      const c = await newKid(ctx, OFF.left);
      ctx.q.line.push(c);
      await ctx.stage.walk(c, SPOT[ctx.q.line.length - 1], 1300);
    }
    return { m, k, n: m + k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N16:apply': (ctx) => ({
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
    await closeUp(ctx);
    const kids = kidsWaiting(ctx), n = kids.length;
    const k = Math.min(n - 1, Math.max(1, ctx.world.waiting - ctx.next.waiting));
    // Those at the back go: the front ones are nearly there.
    const going = kids.slice(-k);
    await tell(ctx, 'calledHome');
    for (const c of going) await ctx.stage.say(c, ctx.pick(L().bye));
    ctx.q.line = ctx.q.line.filter((c) => !going.includes(c));
    await Promise.all(going.map((c, i) => ctx.stage.walk(c, { x: OFF.left.x - i * 90, y: OFF.left.y }, 1500)));
    return { n, k, left: n - k, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N17:apply': (ctx) => ({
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

// The friends join the line. Somebody makes room in it: can you stand in the third place, or between the fox
// and the hedgehog? Or everybody joins at the back, and somebody says which place they are in.
// (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.zaehle)
events['queue-slide.join'] = {
  async show(ctx) {
    const { q } = ctx;
    await closeUp(ctx);
    await tell(ctx, 'weJoin');
    if (ctx.roles.includes('guest')) {
      q.line.push(ctx.character('guest'));
      await ctx.stage.walk(ctx.character('guest'), SPOT[q.line.length - 1], 1400);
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
        await ctx.stage.walk(me(ctx), beside(Math.min(tapped, SPOT.length - 1)), 1300);
        const who = ctx.shower();
        if (type === 'N11:do') await countPlaces(ctx, who, f.gap);
        ctx.stage.point?.(markId(f.gap));
        const line = q.line;
        await ctx.say(who, type === 'N11:do' ? L().hereIs(f.gap) : f.front ? L().roomInFront(nameOf(line[0])) : L().roomBetween(nameOf(line[f.gap - 1]), nameOf(line[f.gap])));
      }
      q.line.splice(f.gap, 0, me(ctx));
      await ctx.stage.walk(me(ctx), SPOT[f.gap], 1300);
      q.gapOpen = false;
      await joinPiko(ctx);
      return;
    }
    // Everybody joined at the back. After "Let's check." somebody counts from the ladder to whoever claimed.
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
  await Promise.all(q.line.slice(gap).map((c, i) => ctx.stage.walk(c, SPOT[gap + 1 + i], 700)));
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
  await ctx.stage.walk(me(ctx), SPOT[q.line.length - 1], 1400);
  await joinPiko(ctx);
}

async function joinPiko(ctx) {
  const { q } = ctx, piko = ctx.character('piko');
  if (q.line.includes(piko)) return;
  q.line.push(piko);
  await ctx.stage.walk(piko, SPOT[q.line.length - 1], 1400);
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

// The line moves up: the front ones slide, one after another. Which place are you in now? (Eulentour
// r.wievielte, r.duJetzt)
events['queue-slide.move-up'] = {
  async show(ctx) {
    const { q } = ctx, i = q.line.indexOf(me(ctx));
    const most = Math.min(i, 2), least = Math.max(1, i - MOST_PLACE);
    const s = Math.max(least, Math.min(most, 1 + Math.floor(ctx.random() * 2)));
    await tell(ctx, 'movesUp');
    for (let k = 0; k < s && q.line[0] !== me(ctx); k++) await slideDown(ctx, q.line[0]);
    await lineUp(ctx);
    return { k: q.line.indexOf(me(ctx)), shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N11:recognize': (ctx) => ({
      childOnly: true,
      answer: { kind: 'words', options: ordinalCards(ctx.facts.k, ctx.facts.shift) },
      correct: ctx.facts.k, say: (v) => L().placeSay(v),
    }),
  },
  async reveal(ctx, result) {
    if (!result || ctx.agreed || !ctx.checking) return;
    const who = ctx.shower();
    await countPlaces(ctx, who, ctx.facts.k);
    await ctx.say(who, L().youAreIn(ctx.facts.k));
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
  leaveOut: (ctx, event) => event === 'queue-slide.move-up' && !(ctx.q.line.indexOf(me(ctx)) > 0),
  async begin(ctx) {
    const { stage } = ctx, w = ctx.world;
    const ours = ctx.roles.map((r) => ctx.character(r));
    ctx.q = { line: [], kids: [], pool: shuffle(ctx, PICKABLE.filter((c) => !ours.includes(c))), wide: true, marks: 0, down: [], gapOpen: false, joinType: null };
    stage.backdrop();
    // The children of the playground already wait, far apart.
    for (let i = 0; i < w.waiting; i++) ctx.q.line.push(await newKid(ctx, WIDE[i]));
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // Everybody wants to slide (Eulentour r.ankommen.*).
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, q } = ctx;
    // Whoever has not joined yet joins at the back; then everybody slides, one after the other.
    await closeUp(ctx);
    for (const r of ['guest', 'player', 'piko']) {
      const c = ctx.character(r);
      if (ctx.roles.includes(r) && !q.line.includes(c) && !q.down.includes(c)) { q.line.push(c); await stage.walk(c, SPOT[q.line.length - 1], 1200); }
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
