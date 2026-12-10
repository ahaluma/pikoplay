// The seesaw and the sandpit (content/model/activities.js): the last part of the playground from Eulentour S4,
// kept small (docs/station-plans.md, the playground). "The seesaw is free." The guest and the player's character
// sit on it (a child of the playground joins when there is no guest). One side goes down, and it does not go up
// and down; Piko sits on the light side, and now it seesaws. At the measuring stick by the big slide: "Am I big
// enough for the big slide?" In the sandpit, whoever's turn it is fetches the buckets and the mould. Buckets and
// mould are see-through: the mould has a line for each part, the small bucket fills one part, the big one more.
// The full mould makes sand cakes, which are shared.
//
// Piko is the teacher (plans/playground-teacher-report.md, section D, agreed 10 December 2026). Nobody judges an
// answer; every answer is tried out. The old tyre goes under the side the child says will go down; Piko sits on the
// other side from the one the child or the guest names heavier; Piko's wing on the head shows whether it reaches
// the line; the guest fills the mould with the bucket the child picks and Piko a second one with the other; the
// small bucket pours as often as the child says; the cakes stay where the child puts them. If it does not fit, the
// guest notices, we look or count together, the child moves a cake where it can, and Piko says the result after
// every answer.
import { CHARACTERS, PICKABLE } from '../../../content/characters.js';
import { characterName, HAND_WAIT_MS } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './seesaw-lines.js';
import PHRASINGS from './seesaw-phrasings.js';
import { STAND, OFF, RIDE, SEESAW_AT, BY, STICK_AT, STICK_FOOT, SAND, HEAP, MOULD, MOULD2, TYRE, BUCKET, OVER, CAKE, SHARE, SEESAW_PICTURES as P, SEESAW_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const MOVE = 450;

const tell = (ctx, key, who = null) => (who ? ctx.say(who, storyText(ctx, LINES, key)) : ctx.anyone(storyText(ctx, LINES, key)));
const talk = (ctx, key, a = ctx.friend()) => storyTalk(ctx, LINES, key, { a });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');
const me = (ctx) => ctx.character('player');
const nameOf = (c) => characterName(c);
const heightOf = (c) => CHARACTERS[c]?.height ?? 200;

// The partner on the seesaw: the guest, or a child of the playground. A child of the playground is not one of
// us, so it speaks through the stage.
const partner = (ctx) => ctx.v.partner;
const partnerSay = (ctx, text) => (partner(ctx).role ? ctx.say(partner(ctx).role, text) : ctx.stage.say(partner(ctx).c, fillLine(ctx, text)));

// ---------- Piko as teacher (plans/playground-teacher-report.md, section D)

// Piko asks, counts along and says the result; the guest tries first and notices. Without a guest Piko does both.
const piko = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
const guest = (ctx) => (ctx.roles.includes('guest') ? 'guest' : piko(ctx));
const one = (ctx, v) => (Array.isArray(v) ? ctx.pick(v) : v);
const guestSays = (ctx, v) => ctx.say(guest(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), fillLine(ctx, one(ctx, v)), { keep: true });
// Who notices on the seesaw: the partner, the guest or a child of the playground.
const partnerNotices = (ctx, v) => partnerSay(ctx, fillLine(ctx, one(ctx, v)));
// Said or counted together, one by one: every tap anywhere makes the next one blink and Piko says its word.
// After a while without a tap she goes on alone. onEach: what happens at each one (a bucket pours).
async function sayAlong(ctx, ids, invite, word, onEach = null) {
  const who = piko(ctx);
  ctx.byHand = true;
  ctx.checker = who;
  if (invite) await pikoSays(ctx, invite);
  ctx.invited = true;
  ctx.countAlongSaid = true;
  let done = 0;
  const at = async (i) => { if (i < done) return; done = i + 1; await onEach?.(i); await ctx.stage.say(ctx.character(who), word(ids[i], i)); };
  const got = await ctx.stage.answer({ kind: 'countAlong', ids: [...ids], wait: HAND_WAIT_MS, onCount: (n) => at(n - 1) });
  if (got !== null) return;
  for (let i = done; i < ids.length; i++) {
    ctx.stage.point?.(ids[i]);
    await at(i);
  }
}
const numberWord = (id, i) => L().numberSay(i + 1);
// How a result names a rider: "the bear", or the player's character as "you" (null).
const riderName = (ctx, c) => (c === me(ctx) ? null : nameOf(c));
const sideOfC = (ctx, c) => (c === partner(ctx).c ? 0 : 1);
const riderOn = (ctx, side) => (side === 0 ? partner(ctx).c : me(ctx));

// ---------- The seesaw

// The seesaw tips: side 0 (left) or 1 (right) goes down, or it stands level (null). Whoever sits on it goes along.
async function tip(ctx, down) {
  const v = ctx.v, how = (side) => (down === null ? 'level' : side === down ? 'down' : 'up');
  v.down = down;
  ctx.stage.change('seesaw', P.seesaw(down));
  await Promise.all(v.riders.map(([c, side, inner]) => ctx.stage.walk(c, RIDE(side, how(side), inner), 500)));
}

// The old tyre goes under one end of the seesaw (plans/playground-teacher-report.md, D1).
async function tyreUnder(ctx, side) {
  if (!ctx.v.tyre) { await ctx.stage.add('tyre', P.tyre(), BY[side], { size: SIZE.tyre, layer: 'things' }); ctx.v.tyre = true; }
  ctx.v.tyreSide = side;
  await ctx.stage.move('tyre', TYRE[side], MOVE);
}

// The partner sits on the left, the player's character on the right: the heavier side goes down.
async function sitDown(ctx) {
  const v = ctx.v;
  if (v.seated) return;
  v.seated = true;
  await ctx.stage.walk(partner(ctx).c, RIDE(0, 'level'), 900);
  v.riders.push([partner(ctx).c, 0, false]);
  await tip(ctx, 0);
  await ctx.stage.walk(me(ctx), RIDE(1, 'up'), 900);
  v.riders.push([me(ctx), 1, false]);
  await tip(ctx, v.heavy);
}

// It does not go up and down: the partner says so (once).
async function stuckSaid(ctx) {
  const v = ctx.v;
  if (v.stuckSaid) return;
  v.stuckSaid = true;
  await partnerSay(ctx, ctx.random() < 0.5 ? L().notLikeThis : L().stuck(v.heavy === 0));
}

// Piko sits on a side, behind whoever sits there. On the light side it goes up and down; on the heavy side it
// stays down even more.
async function pikoSits(ctx, side) {
  const v = ctx.v;
  v.riders = v.riders.filter(([c]) => c !== 'piko');
  v.pikoOn = side;
  await ctx.stage.walk('piko', RIDE(side, side === v.heavy ? 'down' : 'up', true), 900);
  v.riders.push(['piko', side, true]);
  await tip(ctx, v.heavy);
}

// Piko sits with the lighter one (unless she sits there already), and now it seesaws. Then everybody gets off.
async function rideTogether(ctx) {
  const v = ctx.v;
  if (v.rode) return;
  await sitDown(ctx);
  const light = 1 - v.heavy;
  if (v.pikoOn !== light) {
    await stuckSaid(ctx);
    await ctx.say('piko', ctx.pick(L().iJoin));
    await pikoSits(ctx, light);
  }
  v.rode = true;
  for (let i = 0; i < 3; i++) {
    await tip(ctx, i % 2 ? v.heavy : light);
    if (i === 0) await partnerSay(ctx, ctx.pick(L().nowItGoes));
  }
  await tip(ctx, null);
  v.riders = [];
  await Promise.all([
    ctx.stage.walk(partner(ctx).c, BY[0], 800), ctx.stage.walk(me(ctx), BY[1], 800),
    ctx.stage.walk('piko', { x: BY[1].x + 70, y: BY[1].y }, 800),
  ]);
}

// ---------- The sandpit

// Everybody goes to the sandpit. A child of the playground who rode with us says goodbye first. Whoever's turn
// it is fetches the buckets and the mould (the player's character too: it asks).
async function toSandpit(ctx) {
  const v = ctx.v;
  if (v.inSand) return;
  await rideTogether(ctx);
  v.inSand = true;
  if (!partner(ctx).role) {
    await ctx.stage.say(partner(ctx).c, L().byeKid);
    await ctx.stage.walk(partner(ctx).c, OFF.right, 1500);
  }
  await Promise.all(ctx.roles.map((r, j) => ctx.stage.walk(ctx.character(r), SAND[j], 1500 + j * 200)));
  // The camera comes close to the sandpit, so buckets, mould and cakes are big enough to move with a finger.
  await ctx.stage.view('sandpit');
  await tell(ctx, 'bake');
  const getter = ctx.brings('buckets');
  if (getter === 'player') await talk(ctx, 'getBucketsMine');
  else await tell(ctx, 'getBuckets', getter);
  await ctx.stage.walk(ctx.character(getter), HEAP, 700);
  await ctx.stage.walk(ctx.character(getter), SAND[ctx.roles.indexOf(getter)], 700);
}

const BY_AGE = { little: 'which', middle: 'which', big: 'more', school: 'fit' };
const MODE = { 'M5:predict': 'which', 'M5:apply': 'more', 'M5:recognize': 'fit' };
const bucketId = (e) => `bucket-${e}`;

// The buckets and the mould for this way of filling: the small bucket fills one part; the big one two (or, when
// the child finds how often the small one fits in, two to four, and the mould has as many parts).
async function setUpSand(ctx, mode) {
  const v = ctx.v;
  if (v.sand) return;
  const big = mode === 'fit' ? 2 + Math.floor(ctx.random() * 3) : 2;
  const parts = mode === 'fit' ? big : mode === 'more' && ctx.random() < 0.5 ? 3 : 4;
  v.sand = { mode, cap: [1, big], parts, full: 0, inBig: 0, second: null };
  await ctx.stage.add('mould', P.mould(parts, 0), MOULD, { size: SIZE.mould, layer: 'front' });
  for (const e of [0, 1]) await ctx.stage.add(bucketId(e), P.bucket(v.sand.cap[e], 0), BUCKET[e], { size: SIZE.bucket, layer: 'front' });
}

// Bucket e scoops sand from the heap and pours it into a mould ('mould' or the second one, 'mould-2'): that mould
// is that many parts fuller.
async function pour(ctx, e, mould = 'mould') {
  const s = ctx.v.sand, id = bucketId(e), second = mould !== 'mould';
  await ctx.stage.move(id, HEAP, 350);
  ctx.stage.change(id, P.bucket(s.cap[e], s.cap[e]));
  await ctx.stage.move(id, second ? { x: MOULD2.x, y: MOULD2.y - (MOULD.y - OVER.mould.y) } : OVER.mould, MOVE);
  ctx.stage.change(id, P.bucket(s.cap[e], 0));
  if (second) {
    s.second = Math.min(s.parts, s.second + s.cap[e]);
    ctx.stage.change(mould, P.mould(s.parts, s.second));
  } else {
    s.full = Math.min(s.parts, s.full + s.cap[e]);
    ctx.stage.change('mould', P.mould(s.parts, s.full));
  }
  if (e === 1) s.inBig = 0;
}
// The small bucket scoops and pours into the big one.
async function pourIntoBig(ctx) {
  const s = ctx.v.sand;
  await ctx.stage.move(bucketId(0), HEAP, 350);
  ctx.stage.change(bucketId(0), P.bucket(1, 1));
  await ctx.stage.move(bucketId(0), OVER.bucket, MOVE);
  ctx.stage.change(bucketId(0), P.bucket(1, 0));
  s.inBig = Math.min(s.cap[1], s.inBig + 1);
  ctx.stage.change(bucketId(1), P.bucket(s.cap[1], s.inBig));
}
const putBack = (ctx, e) => ctx.stage.move(bucketId(e), BUCKET[e], MOVE);

// Bucket e pours until the mould is full; who counts each pour (or nobody). Returns how many pours it took.
async function fillWith(ctx, e, who = null, mould = 'mould') {
  const s = ctx.v.sand, level = () => (mould === 'mould' ? s.full : s.second);
  let n = 0;
  while (level() < s.parts) {
    await pour(ctx, e, mould);
    n += 1;
    if (who) await ctx.say(who, L().numberSay(n));
  }
  await putBack(ctx, e);
  return n;
}

// Whatever happened before, the mould is full before the cakes: quietly, with the big bucket.
async function ensureFull(ctx) {
  await toSandpit(ctx);
  await setUpSand(ctx, 'which');
  const s = ctx.v.sand;
  if (s.inBig) { ctx.stage.change(bucketId(1), P.bucket(s.cap[1], s.inBig)); await pour(ctx, 1); await putBack(ctx, 1); }
  if (s.full < s.parts) await fillWith(ctx, 1);
}

// The full mould makes the sand cakes: two for each of us. A second full mould is turned out first.
async function makeCakes(ctx) {
  const v = ctx.v;
  if (v.cakes) return;
  await ensureFull(ctx);
  await tell(ctx, 'turnOut');
  v.cakes = [];
  v.pile = Object.fromEntries(ctx.roles.map((r) => [r, []]));
  const n = 2 * ctx.roles.length;
  for (let i = 0; i < n; i++) {
    const from = v.sand.second !== null && i === 0 ? 'mould-2' : 'mould';
    await ctx.stage.move(from, CAKE[i], 300);
    const id = `cake-${i}`;
    await ctx.stage.add(id, P.cake(), CAKE[i], { size: SIZE.cake, layer: 'front' });
    v.cakes.push(id);
    if (from === 'mould-2') { ctx.stage.remove('mould-2'); v.sand.second = null; } else ctx.stage.change('mould', P.mould(v.sand.parts, i < n - 1 ? v.sand.parts : 0));
  }
  v.sand.full = 0;
  await ctx.stage.move('mould', MOULD, 400);
  v.loose = [...v.cakes];
}
const spotId = (r) => `spot-${r}`;
async function giveCake(ctx, id, role) {
  const v = ctx.v;
  v.loose = v.loose.filter((x) => x !== id);
  for (const pile of Object.values(v.pile)) { const k = pile.indexOf(id); if (k >= 0) pile.splice(k, 1); }
  v.pile[role].push(id);
  await ctx.stage.move(id, SHARE(ctx.roles.indexOf(role), v.pile[role].length - 1), 300);
}
const even = (ctx) => { const sizes = Object.values(ctx.v.pile).map((p) => p.length); return !ctx.v.loose.length && sizes.every((n) => n === sizes[0]); };
const fewest = (ctx) => ctx.roles.reduce((a, b) => (ctx.v.pile[b].length < ctx.v.pile[a].length ? b : a));
const most = (ctx) => ctx.roles.reduce((a, b) => (ctx.v.pile[b].length > ctx.v.pile[a].length ? b : a));
const roleOfSpot = (ctx, target) => ctx.roles.find((r) => spotId(r) === target);
// The child shares by hand: drags a cake onto a place, or taps a cake and then a place. Again: only the cakes of
// the piles with more than the smallest move.
// A cake moved again goes onto a smaller pile; after as many moves as there are cakes the guest helps.
const shareSpec = (ctx, { wait, again = false } = {}) => {
  let moves = 0;
  const top = () => ctx.v.pile[most(ctx)].length;
  return {
    kind: 'feed', wait,
    things: () => (again ? ctx.roles.filter((r) => ctx.v.pile[r].length > ctx.v.pile[fewest(ctx)].length).flatMap((r) => ctx.v.pile[r]) : [...ctx.v.loose]),
    targets: () => ctx.roles.filter((r) => ctx.v.pile[r].length < (again ? top() : 4)).map(spotId),
    onFeed: async (id, target) => { moves += 1; const r = roleOfSpot(ctx, target); if (!ctx.v.pile[r].includes(id)) await giveCake(ctx, id, r); },
    until: () => (again ? even(ctx) || moves >= ctx.v.cakes.length : !ctx.v.loose.length),
  };
};

// ---------- The events

const events = {};

// Before sitting down: which side will go down? The guest puts the old tyre under that side, so that nobody bumps.
// (Eulentour w.welche, w.unten, w.istSchwerer)
events['seesaw-sandpit.guess'] = {
  async show(ctx) {
    await Promise.all([ctx.stage.walk(partner(ctx).c, BY[0], 900), ctx.stage.walk(me(ctx), BY[1], 900)]);
    await partnerNotices(ctx, L().hardGround);
    return { vars: { things: L().things.sides } };
  },
  questions: {
    'M3:predict': (ctx) => ({
      answer: { kind: 'pick', ids: [partner(ctx).c, me(ctx)] },
      correct: ctx.v.heavy === 0 ? partner(ctx).c : me(ctx), say: (c) => (c === me(ctx) ? L().mySide : L().sideOf(nameOf(c))), pointAt: (c) => c,
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    const said = result && !result.none ? sideOfC(ctx, result.value) : v.heavy;
    if (result) await tyreUnder(ctx, said);
    // They sit down; the heavier side goes down.
    await sitDown(ctx);
    if (!result) return;
    if (said !== v.heavy) {
      await partnerNotices(ctx, L().bump);
      await pikoSays(ctx, L().lookWhoDown);
      ctx.stage.point?.(riderOn(ctx, v.heavy));
      await tyreUnder(ctx, v.heavy);
    }
    const heavy = riderName(ctx, riderOn(ctx, v.heavy));
    await pikoSays(ctx, L().downResult(heavy));
  },
};

// On the seesaw it does not go up and down. Piko sits with the lighter one: who is heavier? Or the guest says who
// is heavier, right about half the time. Piko sits on the other side. (Eulentour w.wer, w.ichSchwerer, w.soNicht,
// w.dazu, w.jetzt)
events['seesaw-sandpit.ride'] = {
  async show(ctx) {
    await sitDown(ctx);
    await stuckSaid(ctx);
    // The guest's claim, if it comes, fits about half the time: "I'm heavier than you." or "You're heavier."
    const guestHeavy = ctx.v.heavy === 0, right = partner(ctx).role ? ctx.guestRight() : true;
    return { claimsHeavy: right ? guestHeavy : !guestHeavy, right, vars: { things: L().things.sides } };
  },
  async prepare(ctx, type) {
    if (type !== 'M3:check') await pikoSays(ctx, L().sitWithLighter);
  },
  questions: {
    'M3:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: [partner(ctx).c, me(ctx)] },
      correct: ctx.v.heavy === 0 ? partner(ctx).c : me(ctx), say: (c) => (c === me(ctx) ? L().meHeavier : L().isHeavier(nameOf(c))), pointAt: (c) => c,
    }),
    // Only the guest can claim it: a child of the playground is not one of us.
    'M3:check': (ctx) => (partner(ctx).role ? {
      who: partner(ctx).role, claim: ctx.facts.claimsHeavy ? L().heavierThanYou : L().youHeavierThanMe,
      answer: { kind: 'yesno' }, correct: ctx.facts.right, say: (v) => L().right(v),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v, light = 1 - v.heavy;
    if (result) {
      // Piko sits on the other side from the one named heavier: the child's pick, or the guest's claim on yes.
      let side = light;
      if (result.type === 'M3:recognize' && !result.none) side = 1 - sideOfC(ctx, result.value);
      else if (result.type === 'M3:check' && result.value === true) side = ctx.facts.claimsHeavy ? 1 : 0;
      await pikoSays(ctx, L().iSitWith(riderName(ctx, riderOn(ctx, side))));
      await pikoSits(ctx, side);
      if (side !== light) {
        await partnerNotices(ctx, result.type === 'M3:check' ? (ctx.facts.claimsHeavy ? L().thoughtIWas : L().thoughtYouWere) : L().stuckMore);
        await pikoSays(ctx, L().lookWhoDown);
        ctx.stage.point?.(riderOn(ctx, v.heavy));
        await pikoSits(ctx, light);
      }
    }
    await rideTogether(ctx);
    if (result) await pikoSays(ctx, L().rideResult(riderName(ctx, riderOn(ctx, v.heavy)), riderName(ctx, riderOn(ctx, light))));
  },
};

// At the measuring stick by the big slide: whoever reaches the line may go up alone, the others go with Piko. Does
// the head reach the line? Piko lays her wing flat on the head, across to the stick. (Eulentour w.gross, w.strich,
// w.reicht, w.reichtNicht)
events['seesaw-sandpit.measure'] = {
  async show(ctx) {
    await rideTogether(ctx);
    await ctx.stage.walk(partner(ctx).c, STICK_AT, 1200);
    await pikoSays(ctx, L().slideRule);
    await partnerSay(ctx, L().bigEnough);
    ctx.stage.point?.('stick-line');
    return { reaches: ctx.v.reaches, vars: { things: L().things.sides } };
  },
  questions: {
    'M1:recognize': (ctx) => ({
      answer: { kind: 'yesno' }, correct: ctx.v.reaches, say: (v) => L().reachSay(v), pointAt: () => 'stick-line',
    }),
  },
  async reveal(ctx, result) {
    const { reaches } = ctx.facts, c = partner(ctx).c;
    if (result) {
      const yes = result.none ? reaches : result.value === true;
      // The answer first: the partner gets ready to go alone, or Piko comes along.
      if (yes) await partnerSay(ctx, L().thenAlone);
      else await pikoSays(ctx, L().thenWithMe);
      // Piko's wing flat on the head, across to the stick: it touches the line, or there is a gap.
      await ctx.stage.walk('piko', { x: STICK_AT.x - 50, y: STICK_AT.y }, 900);
      await ctx.stage.add('wing', P.wing(heightOf(c)), STICK_FOOT, { size: SIZE.wing, layer: 'front' });
      await pikoSays(ctx, L().wingOn);
      ctx.stage.point?.('wing');
      if (yes !== reaches) await partnerSay(ctx, reaches ? L().itDoesReach : L().aGap);
      await pikoSays(ctx, reaches ? L().reachResult(nameOf(c)) : L().missingResult(nameOf(c)));
      ctx.stage.remove('wing');
    }
    // Everybody may slide: whoever does not reach the line yet slides together with Piko.
    await partnerSay(ctx, ctx.pick(reaches ? L().hooray : L().together));
    if (!reaches) await ctx.say('piko', ctx.pick(L().comeTogether));
    await ctx.stage.walk(partner(ctx).c, BY[0], 1000);
  },
};

// In the sandpit: the mould must be full. Which bucket is faster (both are tried)? How many more times must the
// small one pour? How many times does the small one fit into the big one? (Eulentour w.backen, w.voll, w.eimer,
// w.mal, w.einTeil, w.wieOft, w.noch, w.einKleiner, w.passt, w.grossVoll, w.formVoll)
events['seesaw-sandpit.fill'] = {
  async show(ctx) {
    await toSandpit(ctx);
    return { vars: { things: L().things.buckets } };
  },
  async prepare(ctx, type) {
    const mode = MODE[type] ?? BY_AGE[ctx.plan.group] ?? 'which';
    await setUpSand(ctx, mode);
    const s = ctx.v.sand;
    await tell(ctx, 'mustBeFull', piko(ctx));
    if (mode === 'more') {
      await pour(ctx, 0);
      await putBack(ctx, 0);
      await pikoSays(ctx, L().onePart);
    } else if (mode === 'fit') {
      await pourIntoBig(ctx);
      await putBack(ctx, 0);
      await pikoSays(ctx, L().oneInBig);
    }
    ctx.facts.shift = Math.floor(ctx.random() * 3);
    ctx.facts.left = s.parts - s.full;
  },
  questions: Object.fromEntries(Object.keys(MODE).map((type) => [type, (ctx) => {
    const s = ctx.v.sand;
    // Before the buckets are there every type is possible; afterwards only the one this way of filling asks.
    if (!s || !('left' in ctx.facts)) return { answer: { kind: 'pick', ids: [] }, correct: null, say: () => '' };
    if (s.mode !== MODE[type]) return null;
    if (type === 'M5:predict') {
      return { answer: { kind: 'pick', ids: [bucketId(0), bucketId(1)] }, correct: bucketId(1), say: (id) => (id === bucketId(1) ? L().theBig : L().theSmall), pointAt: (id) => id };
    }
    if (type === 'M5:apply') {
      return { answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift, { min: 1, max: 6 }) }, correct: ctx.facts.left, say: (n) => L().timesMore(n) };
    }
    return { answer: { kind: 'number', options: numberCards(s.cap[1], ctx.facts.shift, { min: 1, max: 6 }) }, correct: s.cap[1], say: (n) => L().timesSay(n) };
  }])),
  async reveal(ctx, result) {
    const s = ctx.v.sand, g = guest(ctx);
    if (s.mode === 'which') {
      // The guest fills the mould with the bucket the child picked, the pours counted; then Piko fills a second
      // mould with the other bucket. Both are tried.
      const e = result?.value === bucketId(0) ? 0 : 1;
      await guestSays(ctx, e ? L().iTakeBig : L().iTakeSmall);
      const n = await fillWith(ctx, e, g);
      await pikoSays(ctx, L().secondMould);
      await ctx.stage.add('mould-2', P.mould(s.parts, 0), MOULD2, { size: SIZE.mould, layer: 'front' });
      s.second = 0;
      const m = await fillWith(ctx, 1 - e, piko(ctx), 'mould-2');
      const small = e ? m : n, big = e ? n : m;
      if (result) await pikoSays(ctx, L().fasterResult(small, big));
    } else if (s.mode === 'more') {
      // The small bucket pours as often as the child said. A part still empty, or the mould full already, shows it.
      const said = typeof result?.value === 'number' ? result.value : ctx.facts.left, left = ctx.facts.left;
      let n = 0;
      while (n < said && s.full < s.parts) { await pour(ctx, 0); n += 1; await ctx.say(g, L().numberSay(n)); }
      if (s.full < s.parts) {
        await guestSays(ctx, L().stillEmpty);
        const ids = Array.from({ length: left - n }, () => bucketId(0));
        await sayAlong(ctx, ids, L().pourOnTogether, (id, i) => L().numberSay(n + i + 1), () => pour(ctx, 0));
      } else if (said > left) {
        await guestSays(ctx, L().alreadyFull);
        await sayAlong(ctx, Array.from({ length: left }, () => 'mould'), L().countPartsTogether, numberWord);
      }
      await putBack(ctx, 0);
      if (result) await pikoSays(ctx, L().morePours(left));
    } else {
      // The small bucket pours into the big one as often as the child said, until the big one is full.
      const said = typeof result?.value === 'number' ? result.value : s.cap[1], cap = s.cap[1];
      let n = 1;
      while (n < said && s.inBig < cap) { await pourIntoBig(ctx); n += 1; await ctx.say(g, L().numberSay(n)); }
      if (s.inBig < cap) {
        await guestSays(ctx, L().bigNotFull);
        const ids = Array.from({ length: cap - n }, () => bucketId(0));
        await sayAlong(ctx, ids, L().pourOnTogether, (id, i) => L().numberSay(n + i + 1), () => pourIntoBig(ctx));
      } else if (said > cap) {
        await guestSays(ctx, L().bigAlreadyFull);
        await sayAlong(ctx, Array.from({ length: cap }, () => bucketId(1)), L().countPartsTogether, numberWord);
      }
      await putBack(ctx, 0);
      if (result) await pikoSays(ctx, L().smallInBig(cap));
      await pour(ctx, 1);
      await putBack(ctx, 1);
      await tell(ctx, 'oneBigFull', piko(ctx));
    }
  },
};

// The sand cakes: share them out so that we all get the same number. Every cake stays where the child put it; if
// the piles differ, they are counted together and the child moves a cake. (Eulentour w.jederGleich, w.schiebe,
// w.fuerDich)
events['seesaw-sandpit.cakes'] = {
  async show(ctx) {
    await makeCakes(ctx);
    for (const [j, r] of ctx.roles.entries()) await ctx.stage.add(spotId(r), '', SHARE(j, 1), { size: SIZE.spot, layer: 'front' });
    return { vars: { things: L().things.cakes } };
  },
  questions: {
    'N12:do': (ctx) => ({ answer: shareSpec(ctx), check: () => even(ctx) }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    if (result?.mine) {
      // What the child left on the rim stays there until the piles are looked at.
      if (!even(ctx)) {
        const g = guest(ctx);
        await guestSays(ctx, v.pile[g] && v.pile[g].length === v.pile[most(ctx)].length && !v.loose.length ? L().gaveMeMore : L().notSame);
        await sayAlong(ctx, ctx.roles.map(spotId), L().countPiles, (id) => L().numberSay(v.pile[roleOfSpot(ctx, id)].length));
        if (v.loose.length) {
          // The cakes left on the rim go to whoever has fewest first.
          while (v.loose.length) await giveCake(ctx, v.loose[0], fewest(ctx));
        }
        if (!even(ctx)) {
          await pikoSays(ctx, L().moveOne);
          await ctx.stage.answer(shareSpec(ctx, { wait: HAND_WAIT_MS, again: true }));
          if (!even(ctx)) {
            await guestSays(ctx, L().iHelp);
            while (!even(ctx)) await giveCake(ctx, v.pile[most(ctx)].at(-1), fewest(ctx));
          }
        }
      }
      await pikoSays(ctx, L().everyHas(v.pile[ctx.roles[0]].length));
    } else {
      await dealCakes(ctx);
    }
    for (const r of ctx.roles) ctx.stage.remove(spotId(r));
  },
};

// The guest hands the cakes out, one for each, round by round.
async function dealCakes(ctx) {
  const v = ctx.v;
  if (!v.loose?.length) return;
  await ctx.say(guest(ctx), L().oneForYou);
  let j = 0;
  while (v.loose.length) { await giveCake(ctx, v.loose[0], ctx.roles[j % ctx.roles.length]); j += 1; }
}

// ---------- Arriving and going on

export default {
  activity: 'seesaw-sandpit',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx, player = me(ctx);
    // The partner on the seesaw: the guest, or a child of the playground clearly heavier or lighter than us.
    let p = ctx.roles.includes('guest') ? { c: ctx.character('guest'), role: 'guest' } : null;
    if (!p) {
      const others = PICKABLE.filter((c) => c !== player);
      const clear = others.filter((c) => Math.abs(heightOf(c) - heightOf(player)) >= 25);
      p = { c: ctx.pick(clear.length ? clear : others), role: null };
    }
    // Heavier is whoever stands taller (content/characters.js, height); never the same.
    const heavy = heightOf(p.c) > heightOf(player) || (heightOf(p.c) === heightOf(player) && p.c < player) ? 0 : 1;
    // The line on the measuring stick sits low, so that most heads reach it: clearly below or above the partner's
    // head for the youngest, nearly later. Whoever does not reach it slides together with Piko.
    const near = ['big', 'school'].includes(ctx.plan.group), reaches = ctx.random() < 0.7;
    const line = heightOf(p.c) + (reaches ? -(near ? 18 : 45) : (near ? 12 : 30));
    ctx.v = { partner: p, heavy, reaches, line, down: null, riders: [], seated: false, rode: false, tyre: false, tyreSide: null, pikoOn: null, stuckSaid: false, inSand: false, sand: null, cakes: null, loose: [], pile: {} };
    stage.backdrop();
    await stage.add('seesaw', P.seesaw(null), SEESAW_AT, { size: SIZE.seesaw, layer: 'front' });
    await stage.add('stick-line', P.line(line), STICK_FOOT, { size: SIZE.line, layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // The seesaw is free (Eulentour w.ankommen.*).
    await talk(ctx, 'arrive');
    if (!p.role) {
      // A child of the playground wants to seesaw too.
      await stage.addCharacter(p.c, OFF.right, 'kid0', { standing: true });
      await stage.walk(p.c, BY[0], 1600);
      await stage.say(p.c, L().canIJoin);
      await ctx.say('piko', L().yesJoin);
    }
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await rideTogether(ctx);
    if (v.cakes) await dealCakes(ctx);
    if (!v.inSand && !partner(ctx).role) {
      await stage.say(partner(ctx).c, L().byeKid);
      await stage.walk(partner(ctx).c, OFF.right, 1500);
    }
    // Sand in the shoes; the cakes stay (Eulentour w.weiter.*).
    await talk(ctx, v.cakes ? 'moveOnCakes' : v.inSand ? 'moveOnSand' : 'moveOn');
    if (v.inSand) await stage.view('wide');
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
  },
  events,
};

