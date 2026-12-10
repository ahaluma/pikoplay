// The seesaw and the sandpit (content/model/activities.js; station 11 of the flow of 10 December 2026, split into
// two activities): the last part of the playground from Eulentour S4, kept small.
//   11a "The seesaw" (seesaw): "The seesaw is free." The guest and the player's character sit on it (a child of
//       the playground joins when there is no guest). One side goes down, and it does not go up and down. The main
//       task: the seesaw should go up and down, who sits where? Piko sits on the side the child says is lighter.
//       Levels down (plans/hauptaufgabe-stufen-konzept.md): 1. the guest says its side always stays down (or the
//       child's), and the child says again; 2. Piko sits down on the other side too, and it shows.
//   11b "The bucket" (sandpit): whoever's turn it is fetches the buckets and the mould. Buckets and mould are
//       see-through: the mould has a line for each part, the small bucket fills one part, the big one more. The
//       main task: how often must the small one still pour until the mould is full? Levels down: 1. the guest asks
//       whether it is full yet, and the child says again; 2. we pour on together, pour by pour.
// The measuring stick by the big slide and the sand cakes are struck (approved 10 December 2026).
//
// Piko is the teacher. Nobody judges an answer; every answer is tried out. The old tyre goes under the side the
// child says will go down; Piko sits on the other side from the one the child or the guest names heavier; the
// guest fills the mould with the bucket the child picks and Piko a second one with the other; the small bucket
// pours as often as the child says. If it does not fit, the guest notices, we look or count together, and Piko
// says the result after every answer.
import { CHARACTERS, PICKABLE } from '../../../content/characters.js';
import { characterName, HAND_WAIT_MS, takeUp } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './seesaw-lines.js';
import PHRASINGS from './seesaw-phrasings.js';
import { STAND, OFF, RIDE, SEESAW_AT, BY, SAND, HEAP, MOULD, MOULD2, TYRE, BUCKET, OVER, SEESAW_PICTURES as P, SEESAW_SIZE as SIZE } from './scene.js';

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
  if (!partner(ctx).role && partner(ctx).c) {
    await ctx.stage.say(partner(ctx).c, L().byeKid);
    await ctx.stage.walk(partner(ctx).c, OFF.right, 1500);
  }
  await Promise.all(ctx.roles.map((r, j) => ctx.stage.walk(ctx.character(r), SAND[j], 1500 + j * 200)));
  // The camera comes close to the sandpit, so buckets and mould are big enough to move with a finger.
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

// ---------- The events

const events = {};

// Before sitting down: which side will go down? The guest puts the old tyre under that side, so that nobody bumps.
// (Eulentour w.welche, w.unten, w.istSchwerer)
events['seesaw.guess'] = {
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
events['seesaw.ride'] = {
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
        // 1. The partner says whose side always stays down, Piko gets off, and the child says again who is heavier.
        await partnerNotices(ctx, L().alwaysDown(v.heavy === 0));
        await ctx.stage.walk('piko', BY[1], 700);
        v.riders = v.riders.filter(([c]) => c !== 'piko');
        v.pikoOn = null;
        await tip(ctx, v.heavy);
        const ids = [partner(ctx).c, me(ctx)];
        const again = await ctx.stage.answer({ kind: 'pick', ids, wait: HAND_WAIT_MS });
        if (again && ids.includes(again)) {
          await ctx.say('player', again === me(ctx) ? L().meHeavier : L().isHeavier(nameOf(again)));
          await pikoSays(ctx, takeUp(ctx, again));
          side = 1 - sideOfC(ctx, again);
          await pikoSits(ctx, side);
        }
        if (side !== light) {
          // 2. We look together: Piko sits down on the other side too, and it shows.
          await ctx.lookTogether();
          ctx.stage.point?.(riderOn(ctx, v.heavy));
          await pikoSays(ctx, L().otherSide);
          await pikoSits(ctx, light);
        }
      }
    }
    await rideTogether(ctx);
    if (result) await pikoSays(ctx, L().rideResult(riderName(ctx, riderOn(ctx, v.heavy)), riderName(ctx, riderOn(ctx, light))));
  },
};

// In the sandpit: the mould must be full. Which bucket is faster (both are tried)? How many more times must the
// small one pour? How many times does the small one fit into the big one? (Eulentour w.backen, w.voll, w.eimer,
// w.mal, w.einTeil, w.wieOft, w.noch, w.einKleiner, w.passt, w.grossVoll, w.formVoll)
events['sandpit.fill'] = {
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
        // 1. Not full yet: the guest asks, and the child says again how often; the small one pours that often.
        await guestSays(ctx, L().stillEmpty);
        await guestSays(ctx, L().fullYet);
        const again = await ctx.stage.answer({ kind: 'number', options: numberCards(s.parts - s.full, Math.floor(ctx.random() * 3), { min: 1, max: 6 }), wait: HAND_WAIT_MS });
        if (typeof again === 'number') {
          await ctx.say('player', L().timesMore(again));
          await pikoSays(ctx, takeUp(ctx, again));
          for (let k = 0; k < again && s.full < s.parts; k++) { await pour(ctx, 0); n += 1; await ctx.say(g, L().numberSay(n)); }
        }
      }
      if (s.full < s.parts) {
        // 2. Still not full: we look together and pour on, pour by pour, counting on.
        await ctx.lookTogether();
        const ids = Array.from({ length: s.parts - s.full }, () => bucketId(0));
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

// ---------- Arriving and going on

// The two activities share the playground corner and the helpers; each plays its own scenes.
const STATIONS = {
  seesaw: ['seesaw.guess', 'seesaw.ride'],
  sandpit: ['sandpit.fill'],
};

// The partner on the seesaw: the guest, or a child of the playground clearly heavier or lighter than us. Heavier is
// whoever stands taller (content/characters.js, height); never the same.
function choosePartner(ctx) {
  const player = me(ctx);
  let p = ctx.roles.includes('guest') ? { c: ctx.character('guest'), role: 'guest' } : null;
  if (!p) {
    const others = PICKABLE.filter((c) => c !== player);
    const clear = others.filter((c) => Math.abs(heightOf(c) - heightOf(player)) >= 25);
    p = { c: ctx.pick(clear.length ? clear : others), role: null };
  }
  const heavy = heightOf(p.c) > heightOf(player) || (heightOf(p.c) === heightOf(player) && p.c < player) ? 0 : 1;
  return { p, heavy };
}

function seesawScript(activity) {
  const own = Object.fromEntries(STATIONS[activity].map((id) => [id, events[id]]));
  const sand = activity === 'sandpit';
  return {
    activity,
    words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
    phrasings: PHRASINGS,
    unstaged: {},
    async begin(ctx) {
      const { stage } = ctx;
      const { p, heavy } = sand ? { p: { c: ctx.roles.includes('guest') ? ctx.character('guest') : null, role: ctx.roles.includes('guest') ? 'guest' : null }, heavy: 0 } : choosePartner(ctx);
      // In the sandpit nobody rides first.
      ctx.v = { partner: p, heavy, down: null, riders: [], seated: false, rode: sand, tyre: false, tyreSide: null, pikoOn: null, stuckSaid: false, inSand: false, sand: null };
      stage.backdrop();
      if (!sand) await stage.add('seesaw', P.seesaw(null), SEESAW_AT, { size: SIZE.seesaw, layer: 'front' });
      for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
      await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
      // The seesaw is free, or the sandpit is (Eulentour w.ankommen.*).
      await talk(ctx, sand ? 'arriveSand' : 'arrive');
      if (!sand && !p.role) {
        // A child of the playground wants to seesaw too.
        await stage.addCharacter(p.c, OFF.right, 'kid0', { standing: true });
        await stage.walk(p.c, BY[0], 1600);
        await stage.say(p.c, L().canIJoin);
        await ctx.say('piko', L().yesJoin);
      }
    },
    async end(ctx) {
      const { stage, v } = ctx;
      if (sand) await toSandpit(ctx);
      else {
        await rideTogether(ctx);
        if (!partner(ctx).role) {
          await stage.say(partner(ctx).c, L().byeKid);
          await stage.walk(partner(ctx).c, OFF.right, 1500);
        }
      }
      // Sand in the shoes (Eulentour w.weiter.*).
      await talk(ctx, v.inSand ? 'moveOnSand' : 'moveOn');
      if (v.inSand) await stage.view('wide');
      await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), { x: OFF.left.x - i * 120, y: OFF.left.y }, 2600)));
    },
    events: own,
  };
}

export const SEESAW_SCRIPTS = Object.fromEntries(Object.keys(STATIONS).map((a) => [a, seesawScript(a)]));
export default SEESAW_SCRIPTS.seesaw;
