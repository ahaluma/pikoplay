// Who comes along? (content/model/activities.js): the morning at the signpost, from Eulentour K1, kept simple
// (docs/station-plans.md). Piko and the player's character meet at the signpost, the guest waits on the bench.
// Somebody passing by joins us, asks the way and goes on. The questions: how will the guest say hello today, how
// many are we, one more when somebody joins, did the guest count each of us once, which way is left or right,
// and how many are we when the one passing by goes on. Everybody present is counted, so the numbers stay
// between 2 and 4.
//
// Piko as teacher (plans/crossroads-teacher-report.md, A): every question is a practical problem tried out in
// the world. A bag of pretzels for the way, one for each of us; sun stickers from the guest, one for each of us;
// the bench wet with dew, one place wiped dry for each of us; the one passing by walks the way the child showed.
// Piko asks, takes up every answer without a verdict, invites to count together and says the result after every
// answer ("There are three of us, three pretzels."). The guest hands things out, makes the one claim (right
// about half the time, ctx.guestRight()), notices what does not fit and names its own mistake. The one passing
// by is the further character the task needs: counted, but never claims, counts or answers (ctx.join, maths:
// false).
import { PICKABLE } from '../../../content/characters.js';
import { TEACHER, PARTNER } from '../../core/cast.js';
import { characterName, greetingWords } from '../../play/visit.js';
import { greetingsNow, stepFor, nextWord, noticed, planRiddle, recent, wordsOf, crack, PATTERNS, ROUNDS_BEFORE } from '../../core/greeting-pattern.js';
import { stamp } from '../../stage/figures.js';
import { linesFor, lineOf, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { LINES } from './lines.js';
import { LINES as GREET } from './greet-lines.js';
import PHRASINGS from './phrasings.js';
import { STAND, ROW, BENCH, OFF, MARKS, SIDE, WAYS, MORNING, MORNING_SIZE, HAND, CHEST, BENCH_PLACES, ASIDE, ON_PLACE } from './scene.js';
import { SIGNS } from '../../stage/backdrops/crossroads.js';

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
const rowRoles = (ctx) => ROW.filter((r) => ctx.roles.includes(r));

// Somebody counts us aloud. forgets: they leave themselves out.
const countUs = (ctx, who, forgets = false) => ctx.count(who, row(ctx).filter((c) => !(forgets && c === ctx.character(who))));

const weAre = (n) => L().weAre(n);
const cards = (ctx, n) => numberCards(n, ctx.facts.shift ?? 1, { min: 1, max: 6 });

// ---------- Who does what (docs/concept.md, "Who says what")

// Piko asks, takes up, invites to count, counts along and says the result. The guest hands things out, claims,
// notices and names its own mistake. Without a guest (never at the crossroads by the setup), another friend.
const piko = (ctx) => (ctx.roles.includes(TEACHER) ? TEACHER : ctx.friend());
const guest = (ctx) => (ctx.roles.includes(PARTNER) ? PARTNER : ctx.friend());
const one = (ctx, v) => lineOf(ctx, v, names(ctx));
// The guest notices something or speaks of itself, Piko says the result: those sentences stay with them.
const guestSays = (ctx, v) => ctx.say(guest(ctx), one(ctx, v), { keep: true });
const pikoSays = (ctx, v) => ctx.say(piko(ctx), one(ctx, v), { keep: true });
// What was answered: the child's answer, or the friend's in a group question; null when nothing was asked.
const said = (result) => (result && !result.none ? result.value : null);

// The child counts us, Piko counts along (every tap anywhere is the next one), and Piko says the total next.
async function countTogether(ctx) {
  ctx.byHand = true;
  if (!ctx.checker || !ctx.roles.includes(ctx.checker)) ctx.checker = piko(ctx);
  await countUs(ctx, piko(ctx));
  await pikoSays(ctx, weAre(ctx.roles.length));
}

// ---------- Pretzels and stickers: one for each of us
//
// ctx.cross.has[item]: { role: id } of whoever holds one; ctx.cross.spare[item]: ids left over in the guest's
// hand. The guest gives to everybody else first and to itself last, so whoever goes without is the guest, or the
// one who just joined us.

const newId = (ctx, item) => `${item}-${(ctx.cross.made += 1)}`;
const wherefor = (ctx, item, role) => (item === 'sticker' ? CHEST(STAND[role], ctx.character(role)) : HAND(STAND[role], ctx.character(role)));
const order = (ctx) => [...rowRoles(ctx).filter((r) => r !== PARTNER && r !== 'visitor'), ...rowRoles(ctx).filter((r) => r === 'visitor'), ...rowRoles(ctx).filter((r) => r === PARTNER)];
const without = (ctx, item) => order(ctx).filter((r) => !ctx.cross.has[item][r]);
const handed = (ctx, item) => Object.keys(ctx.cross.has[item]).filter((r) => ctx.roles.includes(r)).length;
// Where the things come from: the bag of pretzels in the guest's hand, or the sheet of stickers.
const SOURCE_OF = { pretzel: 'pretzel-bag', sticker: 'sticker-sheet' };

// The guest gives out more until n are handed out (those not handed out stay in the guest's hand, as spares).
// Nothing is taken back from anybody.
async function giveOut(ctx, item, n) {
  const x = ctx.cross, from = ctx.stage.where?.(SOURCE_OF[item]) ?? HAND(STAND.guest, ctx.character(PARTNER) ?? 'piko');
  let k = Math.max(0, n - handed(ctx, item) - x.spare[item].length);
  for (const role of without(ctx, item)) {
    if (!k && !x.spare[item].length) break;
    let id = x.spare[item].shift();
    if (!id) {
      id = newId(ctx, item);
      await ctx.stage.add(id, MORNING[item], from, { size: MORNING_SIZE[item], layer: 'front' });
      k -= 1;
    }
    await ctx.stage.move(id, wherefor(ctx, item, role), 380);
    x.has[item][role] = id;
  }
  while (k > 0) {
    const id = newId(ctx, item);
    await ctx.stage.add(id, MORNING[item], from, { size: MORNING_SIZE[item], layer: 'front' });
    await ctx.stage.move(id, HAND(STAND.guest, ctx.character(guest(ctx)), x.spare[item].length + 1), 380);
    x.spare[item].push(id);
    k -= 1;
  }
}

// The ending of every pretzel or sticker question: the world shows how it fits. Somebody has none: the guest
// notices, the child counts us with Piko, and the guest gets the rest. One is left over: the guest notices, we are
// counted, and it goes back. Then Piko says the result, the same sentence whatever was answered. mistake: the
// guest's own claim did not fit (it forgot itself), and the guest says so after the count.
async function ending(ctx, item, { mistake = null } = {}) {
  const x = ctx.cross, n = ctx.roles.length;
  let counted = false;
  const lacking = without(ctx, item);
  if (lacking.length) {
    for (const r of lacking) ctx.stage.point?.(ctx.character(r));
    const v = lacking.length > 1 ? L().noticeSeveral[item](lacking.length)
      : lacking[0] === PARTNER ? L().noticeMine[item] : L().noticeOther[item](callName(ctx, lacking[0]) || ctx.name(lacking[0]));
    await guestSays(ctx, v);
    await ctx.lookTogether();
    await countTogether(ctx);
    counted = true;
    if (mistake) await guestSays(ctx, L()[mistake]);
    await guestSays(ctx, L().oneMore[item](lacking.length));
    await giveOut(ctx, item, n);
  }
  if (x.spare[item].length) {
    const k = x.spare[item].length;
    for (const id of x.spare[item]) ctx.stage.point?.(id);
    await guestSays(ctx, L().noticeLeft[item](k));
    if (!counted) {
      await ctx.lookTogether();
      await countTogether(ctx);
    }
    await guestSays(ctx, L().putBack[item](k));
    const to = ctx.stage.where?.(SOURCE_OF[item]) ?? STAND.guest;
    for (const id of x.spare[item].splice(0)) { await ctx.stage.move(id, to, 300); ctx.stage.remove(id); }
  }
  await pikoSays(ctx, L().result[item](n));
}

// Takes the things away at the end of the morning (they are eaten, or stuck on for good).
function clearThings(ctx) {
  for (const item of ['pretzel', 'sticker']) {
    for (const id of [...Object.values(ctx.cross.has[item]), ...ctx.cross.spare[item]]) ctx.stage.remove(id);
    ctx.cross.has[item] = {};
    ctx.cross.spare[item] = [];
  }
  ctx.stage.remove('pretzel-bag');
  ctx.stage.remove('sticker-sheet');
}

// The one passing by takes their things along when they go.
function takeAlong(ctx, role) {
  for (const item of ['pretzel', 'sticker']) {
    const id = ctx.cross.has[item][role];
    if (id) ctx.stage.remove(id);
    delete ctx.cross.has[item][role];
  }
}

// The one passing by says goodbye and goes the way the signpost showed.
async function leave(ctx) {
  const x = ctx.cross;
  if (x.left || !x.visitor) return;
  x.left = true;
  await ctx.say('visitor', ctx.pick(L().bye));
  await ctx.anyone(L().byeVisitor(callName(ctx, 'visitor')), ctx.roles.filter((r) => r !== 'visitor'));
  takeAlong(ctx, 'visitor');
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
    // The face the child chose goes into the empty place; then the guest really greets, and its own face takes
    // the place. Piko says how it is after every answer (plans/crossroads-teacher-report.md, A1).
    if (asked) ctx.stage.change?.('said-next', stamp(String(result.value).replace(/^card-/, '')));
    else await say(ctx, 'piko', G().soon);
    const today = await greets(ctx);
    ctx.stage.change?.('said-next', stamp(today));
    await say(ctx, 'piko', G().soToday(c, bare(today)));
    // The guest explains the pattern and where the borrowed word comes from.
    const [a, b, d] = wordsOf(g, c);
    await say(ctx, 'guest', G().explain[r.pattern](bare(a), bare(b), bare(d ?? a)));
    await say(ctx, 'guest', G().from(bare(b), b));
    // After the guest has explained its pattern a few times, it thinks up a new one, whatever was answered.
    if (asked && crack(g, c, ctx.random)) {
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

// What everybody holds or wears, shown or not (not while they stand with their backs to us).
function showHeld(ctx, visible) {
  for (const item of ['pretzel', 'sticker']) for (const id of Object.values(ctx.cross.has[item])) ctx.stage.show(id, visible);
  for (const id of ['pretzel-bag', 'sticker-sheet']) ctx.stage.show(id, visible);
}

// Where the guest holds the bag of pretzels, standing at `at`.
const bagAt = (ctx, at) => ({ x: at.x - 46, y: HAND(at, ctx.character(guest(ctx))).y });

// Somebody walks: whatever they hold or wear goes along.
async function walkWith(ctx, role, at) {
  const c = ctx.character(role);
  await Promise.all([
    ctx.stage.walk(c, at),
    ...['pretzel', 'sticker'].map((item) => {
      const id = ctx.cross.has[item][role];
      return id ? ctx.stage.move(id, item === 'sticker' ? CHEST(at, c) : HAND(at, c), 700) : null;
    }),
    // The guest keeps the bag of pretzels.
    role === PARTNER && ctx.stage.where?.('pretzel-bag') ? ctx.stage.move('pretzel-bag', bagAt(ctx, at), 700) : null,
  ]);
}

// How many are we today? Everybody gets a pretzel for the way: the child's number is how many the guest takes
// out of the bag (plans/crossroads-teacher-report.md, A2).
events['who-comes-along.how-many'] = {
  async show(ctx) {
    const x = ctx.cross;
    // Whoever brings the pretzels today (bringing rotates, the player's character too) shows the bag; the
    // guest hands them out.
    const who = ctx.brings('pretzels');
    const at = STAND[who] ?? STAND.piko;
    await ctx.stage.add('pretzel-bag', MORNING.bag, HAND(at, ctx.character(who)), { size: MORNING_SIZE.bag, layer: 'front' });
    if (who === 'player') await talk(ctx, 'pretzelsMine', piko(ctx));
    else await tell(ctx, 'pretzels', who);
    if (who !== PARTNER) await ctx.stage.move('pretzel-bag', bagAt(ctx, STAND.guest), 600);
    await guestSays(ctx, L().handOut);
    x.pretzels = true;
    return { n: ctx.roles.length, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N6:recognize': (ctx) => ({ answer: { kind: 'number', options: cards(ctx, ctx.facts.n) }, correct: ctx.facts.n, say: weAre }),
  },
  async reveal(ctx, result) {
    const v = said(result) ?? ctx.facts.n;
    await guestSays(ctx, L().takeOut(v));
    await giveOut(ctx, 'pretzel', v);
    await ending(ctx, 'pretzel');
  },
};

// Somebody passing by joins us and should get a pretzel too. How many are we now? The child's number is how many
// pretzels are handed out now in all (A3).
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
    // Counted like everybody, but the one passing by never claims, counts or answers (exactly one guest).
    ctx.join('visitor', x.visitor, { maths: false });
    await talk(ctx, 'joins');
    // Why we ask: the group is bigger now, and the new one would like a pretzel too.
    await tell(ctx, 'biggerGroup');
    if (x.pretzels) await guestSays(ctx, L().visitorToo);
    return { m, total: m + 1, shift: Math.floor(ctx.random() * 3) };
  },
  questions: {
    'N9-more:recognize': (ctx) => ({ vars: { n: ctx.facts.m }, answer: { kind: 'number', options: cards(ctx, ctx.facts.total) }, correct: ctx.facts.total, say: weAre }),
  },
  async reveal(ctx, result) {
    const v = said(result) ?? ctx.facts.total;
    if (!ctx.cross.pretzels) return;
    if (v > handed(ctx, 'pretzel')) await guestSays(ctx, L().takeOut(v - handed(ctx, 'pretzel')));
    await giveOut(ctx, 'pretzel', v);
    await ending(ctx, 'pretzel');
  },
};

// The guest brought sun stickers, one for each of us, and counts us to know how many to take off the sheet:
// right about half the time; otherwise it forgets itself, as children do. Did the guest count each of us once
// (A4)? Whatever is answered, the stickers show it.
events['who-comes-along.miscount'] = {
  async show(ctx) {
    const n = ctx.roles.length;
    // Only the guest claims; without a guest there is nothing to check here, and the stickers are just handed out.
    const claims = ctx.roles.includes(PARTNER);
    const right = claims ? ctx.guestRight() : true;
    await ctx.stage.add('sticker-sheet', MORNING.sheet, { x: STAND.guest.x - 46, y: HAND(STAND.guest, ctx.character(guest(ctx))).y - 40 }, { size: MORNING_SIZE.sheet, layer: 'front' });
    await guestSays(ctx, L().stickers);
    if (claims) await guestSays(ctx, L().countFirst);
    return { n, claims, forgets: !right, said: right ? n : n - 1 };
  },
  questions: {
    'N4:check': (ctx) => {
      const f = ctx.facts;
      if (!f.claims) return null;
      return {
        who: PARTNER, claim: L().claimUs(f.said), before: () => countUs(ctx, PARTNER, f.forgets),
        answer: { kind: 'yesno' }, correct: !f.forgets, say: (v) => L().right(v),
      };
    },
  },
  async reveal(ctx, result) {
    const f = ctx.facts, v = said(result);
    if (v === true) {
      // As the guest said: its number of stickers, to everybody else first and to itself last.
      await guestSays(ctx, L().stickOn(f.said));
      await giveOut(ctx, 'sticker', f.said);
      await ending(ctx, 'sticker', { mistake: f.forgets ? 'forgotMe' : null });
      ctx.stage.remove('sticker-sheet');
      return;
    }
    if (v === false) {
      // A doubt: Piko has gone on with it ("Then let's look together."); we count us, and the guest puts it right.
      await countTogether(ctx);
      if (f.forgets) await guestSays(ctx, L().forgotMe);
    }
    await guestSays(ctx, L().stickOn(f.n));
    await giveOut(ctx, 'sticker', f.n);
    await ending(ctx, 'sticker');
    ctx.stage.remove('sticker-sheet');
  },
};

// The one passing by asks the way. The signpost shows the side, and a friend says it; which way is it (A5)?
// The one passing by walks the way the child showed; the other way, the signs say it goes elsewhere.
events['who-comes-along.way'] = {
  async show(ctx) {
    const x = ctx.cross, side = SIDE[x.dest], to = L().to[x.dest];
    await ctx.say('visitor', L().lookingFor(to));
    const reader = ctx.friend('visitor');
    await ctx.say(ctx.other(reader), ctx.pick(L().signShows));
    // Everybody turns round and looks the way the child looks: now their left is the child's left. What they
    // hold or wear is in front of them, out of sight, until they turn back.
    for (const c of row(ctx)) await ctx.stage.turn(c, true);
    showHeld(ctx, false);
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
  async reveal(ctx, result) {
    const f = ctx.facts, x = ctx.cross, to = L().to[x.dest];
    const went = ['left', 'right'].includes(said(result)) ? said(result) : f.side;
    // A few steps the way that was shown.
    const end = MARKS[`way:${went}`].at, there = { x: (STAND.visitor.x + end.x) / 2, y: STAND.visitor.y };
    await ctx.say('visitor', ctx.pick(L().goThatWay));
    await walkWith(ctx, 'visitor', there);
    if (went !== f.side) {
      // The signs on that side show other places: the guest notices.
      const other = ctx.pick(Object.keys(SIGNS).filter((id) => SIGNS[id].points === went));
      ctx.stage.point(`sign:${other}`);
      await guestSays(ctx, L().otherWay(L().signTo[other]));
      ctx.stage.point(`sign:${x.dest}`);
      await pikoSays(ctx, L().lookAtSign);
    }
    // The result, after every answer: the way and the side, said while pointing at both.
    ctx.stage.point(`way:${f.side}`);
    await pikoSays(ctx, L().wayGoes(to, L().side[f.side]));
    await ctx.say('visitor', ctx.pick(L().thanks));
    await ctx.say('visitor', ctx.pick(L().stayLittle));
    await walkWith(ctx, 'visitor', STAND.visitor);
    for (const c of row(ctx)) await ctx.stage.turn(c, false);
    showHeld(ctx, true);
  },
};

// Before we set off we sit on the bench, still wet with dew, and the guest wipes one place dry for each of us.
// The one passing by goes on. Before: how many will we be then? After: how many are we now? The child's number
// is how many places are wiped dry (A6).
const PLACES = BENCH_PLACES.length;
const benchCards = (ctx) => numberCards(ctx.facts.total, ctx.facts.shift ?? 1, { min: 1, max: PLACES });
events['who-comes-along.leaves'] = {
  async show(ctx) {
    const n = ctx.roles.length;
    await ctx.say('visitor', L().mustGo(L().to[ctx.cross.dest]));
    for (let i = 0; i < PLACES; i++) await ctx.stage.add(`place-${i}`, MORNING.wet, BENCH_PLACES[i], { size: MORNING_SIZE.place, layer: 'back' });
    ctx.cross.bench = true;
    await guestSays(ctx, L().wetBench);
    // Everybody steps aside, so the whole bench can be seen.
    await Promise.all(rowRoles(ctx).map((r) => walkWith(ctx, r, ASIDE[r] ?? STAND[r])));
    ctx.cross.aside = true;
    return { n, total: n - 1, shift: Math.floor(ctx.random() * 3) };
  },
  // Only "how many will we be then?" is asked before they go; everything else after.
  async prepare(ctx, type) {
    if (type !== 'N9-fewer:predict') await leave(ctx);
  },
  questions: {
    // At most as many as there are places on the bench, so that every answer can be wiped dry.
    'N9-fewer:predict': (ctx) => (ctx.cross.left ? null
      : { vars: { n: ctx.facts.n }, answer: { kind: 'number', options: benchCards(ctx) }, correct: ctx.facts.total, say: (v) => L().areLeft(v) }),
    'N9-fewer:recognize': (ctx) => ({ vars: { n: ctx.facts.n }, answer: { kind: 'number', options: benchCards(ctx) }, correct: ctx.facts.total, say: weAre }),
  },
  async reveal(ctx, result) {
    const total = ctx.facts.total, v = said(result) ?? total;
    await leave(ctx);
    await guestSays(ctx, L().wipe(Math.min(v, PLACES)));
    await wipeDry(ctx, Math.min(v, PLACES));
    await tell(ctx, 'sitDown', piko(ctx));
    await sitDown(ctx);
    const x = ctx.cross, wet = x.seated.filter((s) => !x.dry.has(s.place)), free = [...x.dry].filter((i) => !x.seated.some((s) => s.place === i));
    let counted = false;
    if (wet.length) {
      for (const s of wet) await ctx.stage.add(`drips-${s.role}`, MORNING.drips, { x: ON_PLACE(s.place).x + 26, y: ON_PLACE(s.place).y + 4 }, { size: MORNING_SIZE.drips, layer: 'front' });
      await guestSays(ctx, wet.length === 1 && wet[0].role === PARTNER ? L().noticeWetMine : L().noticeWet(wet.length));
      await ctx.lookTogether();
      await countTogether(ctx);
      counted = true;
      await guestSays(ctx, L().wipeMore(wet.length));
      // The guest wipes the wet ones dry, and whoever sat there stays.
      for (const s of wet) { ctx.stage.remove(`drips-${s.role}`); await dry(ctx, s.place); }
    }
    if (free.length) {
      for (const i of free) ctx.stage.point?.(`place-${i}`);
      await guestSays(ctx, L().noticeDryLeft(free.length));
      if (!counted) {
        await ctx.lookTogether();
        await countTogether(ctx);
      }
    }
    await pikoSays(ctx, L().result.place(total));
    // One came, one went: as many as before (Eulentour geht.kamGing, geht.wieVorher).
    await ctx.anyone(L().asBefore(total), ctx.roles.filter((r) => r !== 'visitor'));
  },
};

// The guest wipes places dry, from the left.
async function dry(ctx, i) {
  ctx.cross.dry.add(i);
  ctx.stage.change(`place-${i}`, MORNING.dry);
}
async function wipeDry(ctx, k) {
  for (let i = 0; i < k; i++) await dry(ctx, i);
}
// Everybody takes a place on the bench, from the left, the dry places first; the guest takes one last. Whoever
// finds no dry place takes a wet one. Each one's face on the place shows who sits there.
async function sitDown(ctx) {
  const x = ctx.cross;
  const roles = order(ctx), dryOnes = [...x.dry].sort((a, b) => a - b), wetOnes = [...Array(PLACES).keys()].filter((i) => !x.dry.has(i));
  x.seated = roles.map((role, j) => ({ role, place: j < dryOnes.length ? dryOnes[j] : wetOnes[j - dryOnes.length] ?? wetOnes.at(-1) }));
  for (const s of x.seated) {
    await ctx.stage.add(`face-${s.role}`, stamp(ctx.character(s.role)), ASIDE[s.role] ?? STAND[s.role], { size: [27, 27], layer: 'front' });
    await ctx.stage.move(`face-${s.role}`, ON_PLACE(s.place), 450);
  }
}

// ---------- Arriving and setting off

export default {
  activity: 'who-comes-along',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    ctx.cross = { visitor: null, dest: null, left: false, aside: false, made: 0, pretzels: false, has: { pretzel: {}, sticker: {} }, spare: { pretzel: [], sticker: [] }, bench: false, dry: new Set(), seated: [] };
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
    // Up from the bench; the pretzels are put away for the way, the stickers stay on.
    const x = ctx.cross;
    for (const s of x.seated) { ctx.stage.remove(`face-${s.role}`); ctx.stage.remove(`drips-${s.role}`); }
    if (x.aside) await Promise.all(rowRoles(ctx).map((r) => walkWith(ctx, r, STAND[r])));
    clearThings(ctx);
    if (x.bench) for (let i = 0; i < PLACES; i++) ctx.stage.remove(`place-${i}`);
  },
  events,
};
