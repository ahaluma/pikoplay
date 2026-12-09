// The seesaw and the sandpit (content/model/activities.js): the last part of the playground from Eulentour S4,
// kept small (docs/station-plans.md, the playground). "The seesaw is free." The guest and the player's character
// sit on it (a child of the playground joins when there is no guest). One side goes down, and it does not go up
// and down; Piko sits on the light side, and now it seesaws. At the measuring stick by the big slide: "Am I big
// enough for the big slide?" In the sandpit, whoever's turn it is fetches the buckets and the mould. Buckets and
// mould are see-through: the mould has a line for each part, the small bucket fills one part, the big one more.
// The full mould makes sand cakes, which are shared.
//
// Nobody judges an answer. Every answer plays out: the bucket the child picks fills the mould and a friend
// counts each pour; the small bucket pours as often as the child says; the cakes stay where the child puts them
// until a friend pushes one across. The seesaw tips to the heavier side whatever was said (docs/concept.md,
// "Every answer counts").
import { CHARACTERS, PICKABLE } from '../../../content/characters.js';
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { characterName } from '../../play/visit.js';
import { linesFor, fillLine, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './seesaw-lines.js';
import PHRASINGS from './seesaw-phrasings.js';
import { STAND, OFF, RIDE, SEESAW_AT, BY, STICK_AT, STICK_FOOT, SAND, HEAP, MOULD, BUCKET, OVER, CAKE, SHARE, SEESAW_PICTURES as P, SEESAW_SIZE as SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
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

// After an answer by doing (sharing the cakes) nobody says the answer aloud, so the script says "Let's check."
// itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

// ---------- The seesaw

// The seesaw tips: side 0 (left) or 1 (right) goes down, or it stands level (null). Whoever sits on it goes along.
async function tip(ctx, down) {
  const v = ctx.v, how = (side) => (down === null ? 'level' : side === down ? 'down' : 'up');
  v.down = down;
  ctx.stage.change('seesaw', P.seesaw(down));
  await Promise.all(v.riders.map(([c, side, inner]) => ctx.stage.walk(c, RIDE(side, how(side), inner), 500)));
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

// It does not go up and down; Piko sits on the light side, and now it seesaws. Then everybody gets off.
async function rideTogether(ctx) {
  const v = ctx.v;
  if (v.rode) return;
  await sitDown(ctx);
  v.rode = true;
  // The partner sits on the left: down there when heavier, up in the air when lighter.
  await partnerSay(ctx, ctx.random() < 0.5 ? L().notLikeThis : L().stuck(v.heavy === 0));
  await ctx.say('piko', ctx.pick(L().iJoin));
  const light = 1 - v.heavy;
  await ctx.stage.walk('piko', RIDE(light, 'up', true), 900);
  v.riders.push(['piko', light, true]);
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
  v.sand = { mode, cap: [1, big], parts, full: 0, inBig: 0 };
  await ctx.stage.add('mould', P.mould(parts, 0), MOULD, { size: SIZE.mould, layer: 'front' });
  for (const e of [0, 1]) await ctx.stage.add(bucketId(e), P.bucket(v.sand.cap[e], 0), BUCKET[e], { size: SIZE.bucket, layer: 'front' });
}

// Bucket e scoops sand from the heap and pours it into the mould: the mould is that many parts fuller.
async function pour(ctx, e) {
  const s = ctx.v.sand, id = bucketId(e);
  await ctx.stage.move(id, HEAP, 350);
  ctx.stage.change(id, P.bucket(s.cap[e], s.cap[e]));
  await ctx.stage.move(id, OVER.mould, MOVE);
  ctx.stage.change(id, P.bucket(s.cap[e], 0));
  s.full = Math.min(s.parts, s.full + s.cap[e]);
  ctx.stage.change('mould', P.mould(s.parts, s.full));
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
async function fillWith(ctx, e, who = null) {
  const s = ctx.v.sand;
  let n = 0;
  while (s.full < s.parts) {
    await pour(ctx, e);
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

// The full mould makes the sand cakes: two for each of us.
async function makeCakes(ctx) {
  const v = ctx.v;
  if (v.cakes) return;
  await ensureFull(ctx);
  await tell(ctx, 'turnOut');
  v.cakes = [];
  v.pile = Object.fromEntries(ctx.roles.map((r) => [r, []]));
  const n = 2 * ctx.roles.length;
  for (let i = 0; i < n; i++) {
    await ctx.stage.move('mould', CAKE[i], 300);
    const id = `cake-${i}`;
    await ctx.stage.add(id, P.cake(), CAKE[i], { size: SIZE.cake, layer: 'front' });
    v.cakes.push(id);
    ctx.stage.change('mould', P.mould(v.sand.parts, i < n - 1 ? v.sand.parts : 0));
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

// ---------- The events

const events = {};

// Before sitting down: which side will go down? (Eulentour w.welche)
events['seesaw-sandpit.guess'] = {
  async show(ctx) {
    await Promise.all([ctx.stage.walk(partner(ctx).c, BY[0], 900), ctx.stage.walk(me(ctx), BY[1], 900)]);
    return { vars: { things: L().things.sides } };
  },
  questions: {
    'M3:predict': (ctx) => ({
      answer: { kind: 'pick', ids: [partner(ctx).c, me(ctx)] },
      correct: ctx.v.heavy === 0 ? partner(ctx).c : me(ctx), say: (c) => (c === me(ctx) ? L().mySide : L().sideOf(nameOf(c))), pointAt: (c) => c,
    }),
  },
  async reveal(ctx, result) {
    // They sit down; the seesaw tips to the heavier side whatever was said.
    await sitDown(ctx);
    if (result && !ctx.agreed && ctx.checking) {
      const who = ctx.shower(partner(ctx).role);
      ctx.stage.point?.(ctx.v.riders.find(([, side]) => side === ctx.v.heavy)[0]);
      await ctx.say(who, L().downIsHeavier);
    }
  },
};

// On the seesaw: who is heavier? Or the guest says: "I am heavier than you." (Eulentour w.wer, w.ichSchwerer,
// w.unten, w.soNicht, w.dazu, w.jetzt)
events['seesaw-sandpit.ride'] = {
  async show(ctx) {
    await sitDown(ctx);
    return { vars: { things: L().things.sides } };
  },
  questions: {
    'M3:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: [partner(ctx).c, me(ctx)] },
      correct: ctx.v.heavy === 0 ? partner(ctx).c : me(ctx), say: (c) => (c === me(ctx) ? L().meHeavier : L().isHeavier(nameOf(c))), pointAt: (c) => c,
    }),
    // Only the guest can claim it: a child of the playground is not one of us.
    'M3:check': (ctx) => (partner(ctx).role ? {
      who: partner(ctx).role, claim: L().heavierThanYou,
      answer: { kind: 'yesno' }, correct: ctx.v.heavy === 0, say: (v) => L().right(v),
    } : null),
  },
  async reveal(ctx, result) {
    if (result && !ctx.agreed && ctx.checking) {
      const who = ctx.shower(partner(ctx).role);
      const heavy = ctx.v.riders.find(([, side]) => side === ctx.v.heavy)[0];
      ctx.stage.point?.(heavy);
      await ctx.say(who, L().downIsHeavier);
      await ctx.say(who, heavy === me(ctx) ? L().youAreHeavier : L().isHeavier(nameOf(heavy)));
    }
    await rideTogether(ctx);
  },
};

// At the measuring stick by the big slide: does the head reach the line? (Eulentour w.gross, w.strich,
// w.reicht, w.reichtNicht)
events['seesaw-sandpit.measure'] = {
  async show(ctx) {
    await rideTogether(ctx);
    await ctx.stage.walk(partner(ctx).c, STICK_AT, 1200);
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
    const { reaches } = ctx.facts;
    if (!result || !ctx.agreed) {
      ctx.stage.point?.('stick-line');
      await ctx.say(ctx.shower(partner(ctx).role), reaches ? L().reaches : L().notQuite);
    }
    // Everybody may slide: whoever does not reach the line yet slides together with Piko.
    await partnerSay(ctx, ctx.pick(reaches ? L().hooray : L().together));
    if (!reaches) await ctx.say('piko', ctx.pick(L().comeTogether));
    await ctx.stage.walk(partner(ctx).c, BY[0], 1000);
  },
};

// In the sandpit: the mould must be full. Which bucket is faster? How many more times must the small one pour?
// How many times does the small one fit into the big one? (Eulentour w.backen, w.voll, w.eimer, w.mal,
// w.einTeil, w.wieOft, w.noch, w.einKleiner, w.passt, w.grossVoll, w.formVoll)
events['seesaw-sandpit.fill'] = {
  async show(ctx) {
    await toSandpit(ctx);
    return { vars: { things: L().things.buckets } };
  },
  async prepare(ctx, type) {
    const mode = MODE[type] ?? BY_AGE[ctx.plan.group] ?? 'which';
    await setUpSand(ctx, mode);
    const s = ctx.v.sand;
    await tell(ctx, 'mustBeFull');
    if (mode === 'more') {
      await pour(ctx, 0);
      await putBack(ctx, 0);
      await ctx.anyone(L().onePart);
    } else if (mode === 'fit') {
      await pourIntoBig(ctx);
      await putBack(ctx, 0);
      await ctx.anyone(L().oneInBig);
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
    const s = ctx.v.sand, who = ctx.shower();
    if (s.mode === 'which') {
      // The bucket the child picked fills the mould; somebody counts each pour.
      const e = result?.value === bucketId(0) ? 0 : 1;
      const n = await fillWith(ctx, e, who);
      await ctx.say(who, L().pours(n));
      if (e === 0) await ctx.say(who, L().bigIsFaster(s.parts / s.cap[1]));
    } else if (s.mode === 'more') {
      // The small bucket pours as often as the child said; then, if a part is still empty, more.
      const said = typeof result?.value === 'number' ? result.value : ctx.facts.left;
      let n = 0;
      while (n < said && s.full < s.parts) { await pour(ctx, 0); n += 1; await ctx.say(who, L().numberSay(n)); }
      if (s.full < s.parts) {
        await ctx.say(who, L().stillEmpty);
        while (s.full < s.parts) { await pour(ctx, 0); n += 1; await ctx.say(who, L().numberSay(n)); }
      } else if (n < said) await ctx.say(who, L().alreadyFull);
      await putBack(ctx, 0);
      await ctx.say(who, L().morePours(ctx.facts.left));
    } else {
      // The small bucket pours into the big one as often as the child said, until the big one is full.
      const said = typeof result?.value === 'number' ? result.value : s.cap[1];
      let n = 1;
      while (n < said && s.inBig < s.cap[1]) { await pourIntoBig(ctx); n += 1; await ctx.say(who, L().numberSay(n)); }
      if (s.inBig < s.cap[1]) {
        await ctx.say(who, L().bigNotFull);
        while (s.inBig < s.cap[1]) { await pourIntoBig(ctx); n += 1; await ctx.say(who, L().numberSay(n)); }
      } else if (n < said) await ctx.say(who, L().bigAlreadyFull);
      await putBack(ctx, 0);
      await ctx.say(who, L().smallInBig(s.cap[1]));
      await pour(ctx, 1);
      await putBack(ctx, 1);
      await ctx.say(who, L().oneBigFull);
    }
  },
};

// The sand cakes: share them out so that we all get the same number. (Eulentour w.jederGleich, w.duHast,
// w.ichHabe, w.schiebe, w.fuerDich)
events['seesaw-sandpit.cakes'] = {
  async show(ctx) {
    await makeCakes(ctx);
    for (const [j, r] of ctx.roles.entries()) await ctx.stage.add(spotId(r), '', SHARE(j, 1), { size: SIZE.spot, layer: 'front' });
    return { vars: { things: L().things.cakes } };
  },
  questions: {
    'N12:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => [...ctx.v.loose], targets: () => ctx.roles.filter((r) => ctx.v.pile[r].length < 4).map(spotId),
        onFeed: (id, target) => giveCake(ctx, id, ctx.roles.find((r) => spotId(r) === target)), until: () => !ctx.v.loose.length,
      },
      check: () => even(ctx),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    if (result?.mine) {
      // What the child left on the rim is handed out to whoever has fewest; then, if one has more, a friend pushes
      // one across.
      while (v.loose.length) {
        const r = ctx.roles.reduce((a, b) => (v.pile[b].length < v.pile[a].length ? b : a));
        await giveCake(ctx, v.loose[0], r);
      }
      if (!even(ctx)) {
        if (!ctx.checking) await letsCheck(ctx);
        const who = ctx.shower();
        let talked = false;
        while (!even(ctx)) {
          const most = ctx.roles.reduce((a, b) => (v.pile[b].length > v.pile[a].length ? b : a));
          const least = ctx.roles.reduce((a, b) => (v.pile[b].length < v.pile[a].length ? b : a));
          if (!talked) { await ctx.count(who, [...v.pile[most]]); await ctx.say(who, L().pushAcross); talked = true; }
          await giveCake(ctx, v.pile[most].at(-1), least);
        }
      }
      await ctx.anyone(L().sameNow);
    } else {
      await dealCakes(ctx);
    }
    for (const r of ctx.roles) ctx.stage.remove(spotId(r));
  },
};

// A friend hands the cakes out, one for each, round by round.
async function dealCakes(ctx) {
  const v = ctx.v;
  if (!v.loose?.length) return;
  await ctx.anyone(L().oneForYou);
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
    ctx.v = { partner: p, heavy, reaches, line, down: null, riders: [], seated: false, rode: false, inSand: false, sand: null, cakes: null, loose: [], pile: {} };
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

