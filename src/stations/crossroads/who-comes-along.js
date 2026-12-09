// Who comes along? (content/model/activities.js): the morning at the signpost, from Eulentour K1, kept simple
// (docs/station-plans.md). Piko and the player's character meet at the signpost, the guest waits on the bench.
// Somebody passing by joins us, asks the way and goes on. The questions: how many are we, one more when
// somebody joins, did the one who counted us count each of us once, which way is left or right, and how many
// are we when they go on. Everybody present is counted, so the numbers stay between 2 and 4.
//
// Nobody judges an answer. Every answer plays out, and afterwards somebody shows how it is (docs/concept.md,
// "Every answer counts").
import { PICKABLE } from '../../../content/characters.js';
import { characterName, greetingWords } from '../../play/visit.js';
import { greetingsNow, stepFor, nextWord, noticed, planRiddle, recent, wordsOf, crack, PATTERNS, ROUNDS_BEFORE } from '../../core/greeting-pattern.js';
import { stamp } from '../../stage/figures.js';
import { linesFor, lineOf, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import { LINES as GREET } from './greet-lines.js';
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

// ---------- The guest's greeting (src/core/greeting-pattern.js)
//
// Every character but Piko greets with words borrowed from others, in a pattern of its own. When the guest on
// the bench greets, at most one step a morning: a friend notices a borrowed word (hunch); Piko reads the last
// greetings and the player's character asks about a pattern (suspicion); then the riddle: how will the guest
// say hello today? The faces of the last greetings stand in a row at the top, the child taps one of the faces
// below, and then the guest really greets.

const G = () => linesFor(GREET);
const say = (ctx, who, v) => ctx.say(who, lineOf(ctx, v, names(ctx)));
// A greeting without its full stop, to go into a sentence ("Howdy").
const bare = (c) => greetingWords(c, 'hello').replace(/[.!?]+$/u, '');
const FACE = (i, n) => ({ x: 620 + (i - (n - 1) / 2) * 92, y: 105 });
const CARD = (i, n) => ({ x: 640 + (i - (n - 1) / 2) * 150, y: 270 });
const SLOT = '<circle r="27" fill="#fffaf0" fill-opacity=".8" stroke="#8a6248" stroke-width="3" stroke-dasharray="7 5"/><text y="11" text-anchor="middle" font-size="30" font-weight="700" fill="#8a6248">?</text>';

// The row of the last greetings at the top, with an empty place for today's.
async function showRow(ctx, history, slot) {
  const n = history.length + (slot ? 1 : 0);
  for (const [i, c] of history.entries()) await ctx.stage.add(`said-${i}`, stamp(c), FACE(i, n), { size: [54, 54], layer: 'front' });
  if (slot) await ctx.stage.add('said-next', SLOT, FACE(history.length, n), { size: [54, 54], layer: 'front' });
  return n;
}
async function readRow(ctx, history) {
  for (const [i, c] of history.entries()) {
    ctx.stage.point?.(`said-${i}`);
    // Piko reads the row out, greeting after greeting: that belongs together and stays with her.
    await ctx.say('piko', greetingWords(c, 'hello'), { keep: true });
  }
}
function clearRow(ctx, n) {
  for (let i = 0; i < n; i++) ctx.stage.remove(`said-${i}`);
  ctx.stage.remove('said-next');
}
// The guest stands up, comes over and greets: whose words, and counts on.
async function greets(ctx) {
  const g = greetingsNow(), c = ctx.character('guest');
  const today = g ? nextWord(g, c) : c;
  await ctx.stage.walk(c, STAND.guest);
  await ctx.say('guest', '{hello}');
  return today;
}
async function welcome(ctx) {
  await say(ctx, 'piko', G().welcome);
}

// ---------- The events

const events = {};

events['who-comes-along.greet'] = {
  async show(ctx) {
    const step = ctx.cross.greet;
    if (!step) return {};
    const g = greetingsNow(), c = ctx.character('guest');
    await say(ctx, 'piko', G().sees);
    if (step !== 'riddle') return { step, c };
    const riddle = planRiddle(g, c, { easy: ctx.plan.group === 'little' }, ctx.random);
    await say(ctx, 'piko', G().various(c));
    ctx.cross.row = await showRow(ctx, riddle.history, true);
    await say(ctx, 'piko', G().lastTime(c));
    await readRow(ctx, riddle.history);
    await say(ctx, 'piko', G().joke(c));
    return { step, c, riddle };
  },
  // The faces to choose from, when the riddle is asked.
  async prepare(ctx, type) {
    const r = ctx.facts.riddle;
    if (!r || !type?.endsWith(':predict')) return;
    for (const [i, w] of r.cards.entries()) await ctx.stage.add(`card-${w}`, `<g transform="scale(1.3)">${stamp(w)}</g>`, CARD(i, r.cards.length), { size: [70, 70], layer: 'front' });
    ctx.cross.cards = true;
  },
  questions: {
    'P3:predict': (ctx) => riddleSpec(ctx, 'P3'),
    'P5:predict': (ctx) => riddleSpec(ctx, 'P5'),
  },
  async reveal(ctx, result) {
    const f = ctx.facts, g = greetingsNow();
    if (!f.step) return;
    const c = f.c;
    if (f.step === 'hunch') {
      const today = await greets(ctx);
      if (today !== c) {
        // Piko notices the borrowed word (the player's character only asks).
        await say(ctx, 'piko', G().hunch(bare(today), today));
        await say(ctx, 'guest', G().hunchAnswer);
        noticed(g, 'hunch');
      }
      await welcome(ctx);
      return;
    }
    if (f.step === 'suspicion') {
      await greets(ctx);
      const history = recent(g, c, ROUNDS_BEFORE * PATTERNS[g.animals[c].pattern].row.length);
      await say(ctx, 'piko', G().various(c));
      const n = await showRow(ctx, history, false);
      await say(ctx, 'piko', G().lastTime(c));
      await readRow(ctx, history);
      await say(ctx, 'player', G().askPattern);
      await say(ctx, 'guest', G().secret);
      await say(ctx, 'piko', G().listen);
      clearRow(ctx, n);
      noticed(g, 'suspicion');
      await welcome(ctx);
      return;
    }
    // The riddle: the guest really greets, with today's words.
    const r = f.riddle;
    if (ctx.cross.cards) for (const w of r.cards) ctx.stage.remove(`card-${w}`);
    const asked = result && !result.none && result.mine;
    if (!asked) await say(ctx, 'piko', G().soon);
    const today = await greets(ctx);
    ctx.stage.change?.('said-next', stamp(today));
    const right = asked && result.value === `card-${today}`;
    if (right) {
      if (!ctx.agreed) await say(ctx, 'piko', G().predicted);
    } else await say(ctx, 'piko', G().soToday(c, bare(today)));
    // The guest explains the pattern and where the borrowed word comes from.
    const [a, b, d] = wordsOf(g, c);
    await say(ctx, 'guest', G().explain[r.pattern](bare(a), bare(b), bare(d ?? a)));
    await say(ctx, 'guest', G().from(bare(b), b));
    if (right && crack(g, c, ctx.random)) {
      await say(ctx, 'guest', G().cracked);
      await say(ctx, 'guest', G().newOne);
      await say(ctx, 'piko', G().again);
    } else await say(ctx, 'piko', G().nextTime(c, bare(r.after)));
    clearRow(ctx, ctx.cross.row ?? 0);
    await welcome(ctx);
  },
};
// How will the guest say hello today? Only in the riddle, and only for the skill the guest's pattern trains.
function riddleSpec(ctx, skill) {
  const r = ctx.facts.riddle;
  if (!r || r.skill !== skill) return null;
  return {
    // {who} in the question is the guest, who does not ask about themselves.
    childOnly: true, who: 'guest',
    answer: { kind: 'pick', ids: r.cards.map((w) => `card-${w}`) },
    correct: `card-${r.today}`, pointAt: (id) => id,
    say: (id) => G().guess(ctx.facts.c, bare(String(id).replace(/^card-/, ''))),
  };
}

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
    await ctx.say(ctx.other(reader), ctx.pick(L().signShows));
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
    if (type !== 'N9-fewer:predict') await leave(ctx);
  },
  questions: {
    'N9-fewer:predict': (ctx) => (ctx.cross.left ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: (v) => L().areLeft(v) }),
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
    // Once the greetings show their pattern, the guest's greeting is a scene of its own (who-comes-along.greet).
    const g = greetingsNow();
    ctx.cross.greet = ctx.roles.includes('guest') && g ? stepFor(g, ctx.character('guest')) : null;
    if (ctx.roles.includes('guest') && !ctx.cross.greet) {
      await talk(ctx, 'guestWaiting', 'piko', ['guest']);
      await stage.walk(ctx.character('guest'), STAND.guest);
    }
  },
  // Everybody stays in front of the signpost: where we go next is chosen there (src/stations/crossroads/signpost.js).
  async end(ctx) {
    await leave(ctx);
  },
  events,
};
