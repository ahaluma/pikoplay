// Who comes along? (content/model/activities.js): the morning at the signpost, from Eulentour K1, kept simple
// (docs/station-plans.md). Piko and the player's character meet at the signpost, the guest waits on the bench.
// Somebody passing by joins us, asks the way and goes on. The questions: how many are we, one more when
// somebody joins, did the one who counted us count each of us once, which way is left or right, and how many
// are we when they go on. Everybody present is counted, so the numbers stay between 2 and 4.
//
// Nobody judges an answer. Every answer plays out, and afterwards somebody shows how it is (docs/concept.md,
// "Every answer counts").
import { PICKABLE } from '../../../content/characters.js';
import { characterName } from '../../play/visit.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, ROW, BENCH, OFF, MARKS, SIDE, WAYS } from './scene.js';

const L = () => linesFor(LINES);
const text = (ctx, key) => storyText(ctx, LINES, key, names(ctx));
// A story line said by `who`, or by the least talkative of the group (not the one passing by).
const tell = (ctx, key, who = null) => (who ? ctx.say(who, text(ctx, key)) : ctx.anyone(text(ctx, key), ctx.roles.filter((r) => r !== 'visitor')));
// A conversation; 'b' is never the visitor, who has a slot of their own.
const talk = (ctx, key, a = ctx.friend('visitor'), except = ['visitor']) => storyTalk(ctx, LINES, key, { a, vars: names(ctx), except });

// How the friends call the guest and the visitor ("Good morning, Bear.").
const callName = (ctx, role) => {
  const c = ctx.character(role);
  return c && c !== role ? L().call(String(characterName(c)), c) : '';
};
const names = (ctx) => ({ guest: callName(ctx, 'guest'), visitor: callName(ctx, 'visitor'), to: ctx.cross?.dest ? L().to[ctx.cross.dest] : '' });

// Everybody present, from left to right as they stand (by drawing, for pointing and counting).
const row = (ctx) => ROW.filter((r) => ctx.roles.includes(r)).map((r) => ctx.character(r));

// Somebody counts us aloud. forgets: they leave themselves out.
const countUs = (ctx, who, forgets = false) => ctx.count(who, row(ctx).filter((c) => !(forgets && c === ctx.character(who))));

const weAre = (n) => L().weAre(n);
const cards = (ctx, n) => numberCards(n, ctx.facts.shift ?? 1, { min: 1, max: 6 });

// After an answer, how it is: nothing more when a friend already agreed with the child; otherwise the one whose
// turn it is to check counts us. Nobody says right or wrong.
async function confirmOrCount(ctx, result, n) {
  if (ctx.agreed) return;
  const who = ctx.shower();
  if (result?.mine && result.correct) {
    ctx.stage.nod?.(ctx.character(who));
    await ctx.say(who, weAre(n));
    return;
  }
  if (!ctx.checking) await ctx.say(who, L().letUsCount);
  await countUs(ctx, who);
  await ctx.say(who, weAre(n));
}

// The one passing by says goodbye and goes the way the signpost showed.
async function leave(ctx) {
  const x = ctx.cross;
  if (x.left || !x.visitor) return;
  x.left = true;
  await ctx.say('visitor', ctx.pick(L().bye));
  await ctx.anyone(L().byeVisitor(callName(ctx, 'visitor')), ctx.roles.filter((r) => r !== 'visitor'));
  ctx.leave('visitor');
  await ctx.stage.walk(x.visitor, OFF[SIDE[x.dest]]);
}

// ---------- The events

const events = {};

// How many are we today?
events['who-comes-along.how-many'] = {
  async show(ctx) {
    await tell(ctx, 'whyCount');
    return { n: ctx.roles.length, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': (ctx) => ({ answer: { kind: 'number', options: cards(ctx, ctx.facts.n) }, correct: ctx.facts.n, say: weAre }),
  },
  async reveal(ctx, result) {
    await confirmOrCount(ctx, result, ctx.facts.n);
  },
};

// Somebody passing by joins us. How many are we now?
events['who-comes-along.arrives'] = {
  async show(ctx) {
    const x = ctx.cross, m = ctx.roles.length;
    const taken = ctx.roles.map((r) => ctx.character(r));
    const free = PICKABLE.filter((c) => !taken.includes(c));
    x.visitor = ctx.pick(free);
    x.dest = ctx.pick(Object.keys(L().to));
    await ctx.stage.addCharacter(x.visitor, OFF.right, 'visitor', { standing: true });
    await tell(ctx, 'someoneComing');
    await ctx.stage.walk(x.visitor, STAND.visitor);
    ctx.join('visitor', x.visitor);
    await talk(ctx, 'joins');
    // Why we ask: the group is bigger now (the question never comes from nowhere).
    await tell(ctx, 'biggerGroup');
    return { m, total: m + 1, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-more:recognize': (ctx) => ({ vars: { n: ctx.facts.m }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: weAre }),
    'N16:apply': (ctx) => ({ vars: { m: ctx.facts.m, k: 1 }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: weAre }),
  },
  async reveal(ctx, result) {
    await confirmOrCount(ctx, result, ctx.facts.total);
  },
};

// Somebody counts us and may forget themselves. Did they count each of us once?
events['who-comes-along.miscount'] = {
  async show(ctx) {
    const n = ctx.roles.length;
    const counter = ctx.friend();
    const forgets = ctx.random() < 0.5;
    await tell(ctx, 'letMeCount', counter);
    return { n, counter, forgets, said: forgets ? n - 1 : n };
  },
  questions: {
    'N4:check': (ctx) => {
      const f = ctx.facts;
      return {
        who: f.counter, claim: weAre(f.said), before: () => countUs(ctx, f.counter, f.forgets),
        answer: { kind: 'yesno' }, correct: !f.forgets, say: (v) => L().right(v),
      };
    },
  },
  async reveal(ctx, result) {
    const f = ctx.facts;
    if (!result) return;
    // The child (or a friend) said no, and somebody agreed: the one who counted notices it themselves.
    if (ctx.agreed && f.forgets) {
      await ctx.say(f.counter, ctx.pick(L().forgotMe));
      await ctx.say(f.counter, weAre(f.n));
      return;
    }
    if (ctx.agreed) return;
    const who = ctx.shower(f.counter);
    if (!ctx.checking) await ctx.say(who, L().letUsCount);
    await countUs(ctx, who);
    await ctx.say(who, weAre(f.n));
    if (f.forgets) await ctx.say(f.counter, ctx.pick(L().forgotMe));
  },
};

// The one passing by asks the way. The signpost shows the side; which way is it?
events['who-comes-along.way'] = {
  async show(ctx) {
    const x = ctx.cross, side = SIDE[x.dest], to = L().to[x.dest];
    await ctx.say('visitor', L().lookingFor(to));
    const reader = ctx.friend('visitor');
    await ctx.say(reader, ctx.pick(L().signShows));
    // Everybody turns round and looks the way the child looks: now their left is the child's left.
    for (const c of row(ctx)) await ctx.stage.turn(c, true);
    ctx.stage.point(`sign:${x.dest}`);
    await ctx.say(reader, L().wayGoes(to, L().side[side]));
    return { side, reader };
  },
  questions: {
    'S3:apply': (ctx) => ({
      vars: { place: L().side[ctx.facts.side] },
      answer: { kind: 'side', areas: WAYS }, correct: ctx.facts.side,
      say: (v) => L().toSide(L().side[v]), pointAt: (v) => `way:${v}`,
    }),
  },
  async reveal(ctx) {
    const f = ctx.facts;
    if (!ctx.agreed) {
      const who = ctx.shower('visitor');
      ctx.stage.point(`way:${f.side}`);
      await ctx.say(who, L().thereIs(L().side[f.side]));
    }
    await ctx.say('visitor', ctx.pick(L().thanks));
    for (const c of row(ctx)) await ctx.stage.turn(c, false);
  },
};

// The one passing by goes on. Before: how many will we be then? After: how many are we now?
events['who-comes-along.leaves'] = {
  async show(ctx) {
    const n = ctx.roles.length;
    await ctx.say('visitor', L().mustGo(L().to[ctx.cross.dest]));
    return { n, total: n - 1, shift: Math.floor(ctx.random() * 3) };
  },
  // Only "how many will we be then?" is asked before they go; everything else after.
  async prepare(ctx, type) {
    if (type !== 'N17:predict') await leave(ctx);
  },
  questions: {
    'N17:predict': (ctx) => (ctx.cross.left ? null
      : { vars: { n: ctx.facts.n, k: 1 }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: (v) => L().areLeft(v) }),
    'N17:apply': (ctx) => ({ vars: { n: ctx.facts.n, k: 1 }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: (v) => L().areLeft(v) }),
    'N9-fewer:recognize': (ctx) => ({ vars: { n: ctx.facts.n }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: weAre }),
  },
  async reveal(ctx, result) {
    await leave(ctx);
    await confirmOrCount(ctx, result, ctx.facts.total);
    // One came, one went: as many as before (Eulentour geht.kamGing, geht.wieVorher).
    await ctx.anyone(L().asBefore(ctx.facts.total));
  },
};

// ---------- Arriving and setting off

export default {
  activity: 'who-comes-along',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    ctx.cross = { visitor: null, dest: null, left: false };
    stage.backdrop();
    for (const [id, m] of Object.entries(MARKS)) await stage.add(id, '', m.at, { size: m.size, layer: 'front' });
    // The guest is already waiting on the bench; Piko and the player's character come along the path.
    if (ctx.roles.includes('guest')) await stage.addCharacter(ctx.character('guest'), BENCH, 'guest', { standing: true });
    for (const r of ['piko', 'player']) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(['piko', 'player'].map((r, i) => stage.walk(ctx.character(r), STAND[r], 1400 + i * 250)));
    // The guest still waits on the bench and joins in with their own conversation.
    await talk(ctx, 'morning', 'piko', ['guest']);
    if (ctx.roles.includes('guest')) {
      await talk(ctx, 'guestWaiting', 'piko', ['guest']);
      await stage.walk(ctx.character('guest'), STAND.guest);
    }
  },
  async end(ctx) {
    await leave(ctx);
    await talk(ctx, 'setOff');
    await Promise.all(ctx.roles.map((r, i) => ctx.stage.walk(ctx.character(r), { x: OFF.right.x + i * 120, y: STAND.player.y })));
  },
  events,
};
