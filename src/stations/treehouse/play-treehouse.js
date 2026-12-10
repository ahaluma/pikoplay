// Playing in the treehouse (content/model/activities.js): Piko's treehouse, from Eulentour B2 (docs/station-plans.md,
// the treehouse). Piko and the player's character climb up the ladder; the boxes stand on the shelf. Which game
// shall we play? The child taps a box (open, not scored). The ball machine: during the game, how many balls do you
// still need? Afterwards the balls go back into the track: put this many in, Piko adds hers, how many are still
// missing? Memory: afterwards the pairs lie in two rows: who has more pairs, how many more? Hiding beads: Piko
// covers the string and hides some: how many did she hide? (beads-game.js) Guessing the colour: before a guess,
// which colour is there most of, can this colour come out at all; afterwards the balls kept lie in two rows: who
// kept more, how many more? (colour-game.js)
//
// Nobody judges an answer. Every answer plays out: the game goes on whatever the child says, and Piko shows the
// empty places in the tray; the balls the child puts into the track stay there until Piko says how many there are
// and evens it out; the empty places in the track are shown one by one (docs/concept.md, "Every answer counts").
// The guest of the day comes up too (exactly one guest). Memory is played by all three; after it the child and the
// guest compare their pairs, and the guest's claim that it has more is right only when it has.
import { talk as storyTalk, numberCards } from '../story.js';
import { takeUp, HAND_WAIT_MS } from '../../play/visit.js';
import { LINES as HOUSE } from './tidy-lines.js';
import { LINES } from './game-lines.js';
import PHRASINGS, { EVENT_PHRASINGS } from './play-phrasings.js';
import { L, piko, guest, hasGuest, claimed, addBoards, chooseGame } from './games.js';
import * as balls from './ball-machine.js';
import * as cards from './memory-game.js';
import * as beads from './beads-game.js';
import * as colours from './colour-game.js';
import * as dice from './dice-game.js';
import { STAND, BELOW, HATCH, SLOT, NEST, TRACK_HIGH, HOLLOW, BOX, IN_TRAY, ROW, DIE, PICTURES as P, SIZE } from './scene.js';

// Arriving and the goodbye are the same as when tidying (tidy-lines/).
const talk = (ctx, key) => storyTalk(ctx, HOUSE, key, { a: 'piko' });

const events = {};

// The game the child chose. The ball machine: how many balls do you still need (N15 apply)? The game stops once,
// when the child's tray has a few balls; afterwards it goes on to the end. Memory: played to the end, then the
// pairs lie in two rows: who has more pairs (N8 recognize)? (Eulentour heute.*, ku.*, me.*, ta.*, d.neben, d.wer)
async function playBalls(ctx, target) {
  await balls.setUp(ctx, target);
  ctx.stage.point?.('machine');
  await piko(ctx, L().rules);
  if (hasGuest(ctx)) await guest(ctx, L().rulesGuest);
  await piko(ctx, L().first, { n: target });
  // Stop when the child has a few balls (two of five, three or four of ten) and still needs some.
  const at = target === 10 ? 3 + Math.floor(ctx.random() * 2) : 2;
  const g = ctx.v.game;
  await balls.play(ctx, () => g.me.length >= at);
  const need = g.winner ? null : target - g.me.length;
  return { need, vars: { n: target, m: g.me.length, things: L().things.balls } };
}
// Memory for three (17b, "Who has won?"): played to the end with the real rules, then the pairs of the child and
// the guest lie in two rows, not yet one to one, and the guest says it has more (right whenever it has).
async function playCards(ctx, target) {
  await cards.setUp(ctx, target === 10 ? 6 : 3);
  await cards.play(ctx);
  await cards.spread(ctx);
  const g = ctx.v.game;
  for (const side of [g.other, 'me']) await ctx.stage.add(`row-${side}`, '', ROW[side], { size: [180, 30], layer: 'front' });
  if (g.other === 'guest') {
    await ctx.say('guest', ctx.pick(L().claimMore));
    g.claimed = true;
  }
  return { more: g.more, vars: { things: L().things.pairs, who: ctx.name(g.other) } };
}
// After the child's pick: when it does not fit, we look together. Always: Piko lays the pairs one to one, and when
// the pick did not fit the child picks again. Then the result, the guest names its mistake if it made one, and the
// stars.
async function compareCards(ctx, result) {
  const g = ctx.v.game, { more } = ctx.facts;
  const off = result?.mine && !result.none && result.value !== `row-${more}`;
  if (more && off) await ctx.lookTogether();
  await cards.sideBySide(ctx);
  if (more && off) {
    await piko(ctx, L().pickAgain);
    const tap = await ctx.stage.answer({ kind: 'pick', ids: [`row-${g.other}`, 'row-me'], wait: HAND_WAIT_MS });
    if (typeof tap === 'string' && tap.startsWith('row-')) {
      ctx.stage.point?.(tap);
      await ctx.say('player', L().whoMoreSay(tap.split('-')[1], ctx.name(g.other)));
      await ctx.say('piko', takeUp(ctx, tap));
    }
  }
  await cards.result(ctx);
  // The guest said it has more: with fewer it looked wrong, with the same as many it says so.
  if (g.claimed && more !== 'guest') await ctx.say('guest', ctx.pick(more ? L().claimOops : L().claimSame));
  await cards.finish(ctx);
}
// Hiding beads: Piko covers the string and hides some in her bag. How many did she hide (N15 recognize)? Afterwards
// the game goes on to the end of the second round. (Eulentour pe.*)
async function playBeads(ctx, target) {
  await beads.setUp(ctx, target);
  const hidden = await beads.pikoHides(ctx);
  const g = ctx.v.game;
  return { hidden, vars: { n: g.n, things: L().things.beads } };
}
// Guessing the colour: the first rounds are played, and the game stops before one of the child's guesses, with the
// machine filled (the questions come in play-treehouse.colour).
async function playColours(ctx, target) {
  await colours.setUp(ctx, target);
  const g = ctx.v.game, at = 1 + Math.floor(ctx.random() * 4);
  await colours.play(ctx, () => g.round >= at);
  return { vars: {} };
}
// The dice game (17d): the first rolls are played, and the game stops at one of the child's rolls, before the
// piece moves: how many dots does the die show (N2 recognize)?
async function playDice(ctx, target) {
  await dice.setUp(ctx, target);
  const g = ctx.v.game, at = 1 + Math.floor(ctx.random() * 2);
  let mine = 0;
  await dice.play(ctx, () => { mine += 1; return mine >= at; });
  return { dots: g.rolled, from: g.at.me, vars: {} };
}
// Dots on the die, to count one by one (they are drawn on it).
async function addDots(ctx, n) {
  const at = ctx.stage.where?.('die') ?? DIE;
  const ids = Array.from({ length: n }, (_, k) => `ddot-${k}`);
  for (const [k, id] of ids.entries()) await ctx.stage.add(id, '', { x: at.x - 8 + (k % 3) * 8, y: at.y - 6 + Math.floor(k / 3) * 12 }, { size: [4, 4], layer: 'front' });
  return ids;
}
// After the child's answer: the piece moves as many fields as the child said. When that is not what the die shows,
// the guest wonders; 1. we count the dots together; 2. the piece goes back and moves field by field, counted.
// Every time the result: "Three dots, three fields."
async function revealDots(ctx, result) {
  const g = ctx.v.game, { dots, from } = ctx.facts;
  if (!dots) return;
  // Not asked: the piece simply moves.
  if (!result) { await dice.move(ctx, 'me', dots); return; }
  const said = result?.mine && typeof result.value === 'number' ? result.value : null;
  if (said !== null) await dice.move(ctx, 'me', said);
  if (said !== dots) {
    if (said !== null) await ctx.say(ctx.roles.includes('guest') ? 'guest' : 'piko', ctx.pick(L().guestWonders));
    await ctx.lookTogether();
    await piko(ctx, L().countDots);
    const ids = await addDots(ctx, dots);
    await dice.countAlong(ctx, ids, (i) => L().countWord(i + 1));
    for (const id of ids) ctx.stage.remove(id);
    await ctx.say('piko', L().dots(dots));
    if (g.at.me !== from) { await piko(ctx, L().fieldByField); await dice.jump(ctx, 'me', from); }
    g.winner = g.winner === 'me' ? null : g.winner;
    const steps = Array.from({ length: Math.min(dots, g.fields - from) }, (_, k) => dice.fieldId(from + 1 + k));
    await dice.countAlong(ctx, steps, (i) => L().countWord(i + 1), (i) => dice.hop(ctx, 'me', from + 1 + i));
    if (g.at.me >= g.fields && !g.winner) g.winner = 'me';
  }
  await ctx.say('piko', L().dotsFields(dots));
}
events['play-treehouse.game'] = {
  async show(ctx) {
    const target = ctx.world?.target ?? 5, game = ctx.v.choice;
    if (game === 'dice') return playDice(ctx, target);
    if (game === 'colours') return playColours(ctx, target);
    return game === 'cards' ? playCards(ctx, target) : game === 'beads' ? playBeads(ctx, target) : playBalls(ctx, target);
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N2:recognize': (ctx) => (ctx.v.choice === 'dice' && ctx.facts.dots ? {
      childOnly: true,
      answer: { kind: 'number', options: numberCards(ctx.facts.dots, ctx.facts.shift ?? 1, { min: 1, max: ctx.v.game.faces }) },
      correct: ctx.facts.dots, say: (n) => L().dotsSay(n), pointAt: () => 'die',
    } : null),
    'N15:apply': (ctx) => (ctx.v.choice === 'balls' && ctx.facts.need ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.need, ctx.facts.shift ?? 1, { min: 1, max: ctx.v.game.target }) },
      correct: ctx.facts.need, say: (n) => L().needSay(n), pointAt: () => 'tray-me',
    } : null),
    'N8-more:recognize': (ctx) => (ctx.v.choice === 'cards' && ctx.facts.more ? {
      childOnly: true, who: ctx.v.game.other,
      answer: { kind: 'pick', ids: [`row-${ctx.v.game.other}`, 'row-me'] },
      correct: `row-${ctx.facts.more}`, say: (id) => L().whoMoreSay(id.split('-')[1], ctx.name(ctx.v.game.other)), pointAt: (id) => id,
    } : null),
    'N15:recognize': (ctx) => (ctx.v.choice === 'beads' && ctx.facts.hidden ? {
      childOnly: true,
      answer: { kind: 'number', options: beads.cardsFor(ctx, ctx.facts.shift ?? 1) },
      correct: ctx.facts.hidden, say: (n) => L().hiddenSay(n), pointAt: () => 'bag-piko',
    } : null),
  },
  async reveal(ctx, result) {
    if (ctx.v.choice === 'colours') return;
    if (ctx.v.choice === 'dice') return revealDots(ctx, result);
    if (ctx.v.choice === 'beads') {
      // Piko puts the beads back and counts them; without an answer to the question she asks it herself.
      await beads.pikoShows(ctx, result ? result.value : await beads.askHidden(ctx));
      await beads.play(ctx);
      await beads.finish(ctx);
      return;
    }
    if (ctx.v.choice === 'cards') return compareCards(ctx, result);
    const { need } = ctx.facts;
    if (need && !(result && ctx.agreed)) {
      ctx.stage.point?.('tray-me');
      await ctx.say('piko', L().empty(need));
    }
    await balls.play(ctx);
    await balls.finish(ctx);
  },
};

// The dice game, from about 5 and a half (N18 apply): the game goes on to one of the child's rolls with the piece
// a few fields on. "You are on the four. You rolled two. Where do you land?" The child taps a field, and the piece
// goes there. When it is not the field: the guest wonders, the piece goes back, and we count on from the field it
// stood on, field by field. Every time the result: "Four and two, six."
events['play-treehouse.on'] = {
  async show(ctx) {
    const g = ctx.v.game;
    await dice.play(ctx, () => g.at.me >= 2 && g.at.me + g.die < g.fields);
    if (g.rolled == null || g.winner) return { vars: {} };
    const from = g.at.me, m = g.rolled;
    return { from, m, to: from + m, vars: { k: from, m } };
  },
  questions: {
    'N18:apply': (ctx) => (ctx.v.choice === 'dice' && ctx.facts.to ? {
      childOnly: true,
      answer: { kind: 'pick', ids: [ctx.facts.to - 1, ctx.facts.to, ctx.facts.to + 1].filter((i) => i > ctx.facts.from && i <= ctx.v.game.fields).map(dice.fieldId) },
      correct: dice.fieldId(ctx.facts.to), say: (id) => L().landSay(Number(id.split('-')[1])), pointAt: (id) => id,
    } : null),
  },
  async reveal(ctx, result) {
    const g = ctx.v.game, { from, m, to } = ctx.facts;
    if (!to) return;
    if (!result) { await dice.move(ctx, 'me', m); return; }
    const tapped = result?.mine && typeof result.value === 'string' ? Number(result.value.split('-')[1]) : null;
    if (tapped !== null) await dice.jump(ctx, 'me', tapped);
    if (tapped !== to) {
      if (tapped !== null) {
        await ctx.say(ctx.roles.includes('guest') ? 'guest' : 'piko', ctx.pick(L().guestWondersOn));
        await ctx.lookTogether();
        await dice.jump(ctx, 'me', from);
      }
      await ctx.say('piko', L().countOnFrom(from));
      const steps = Array.from({ length: m }, (_, k) => dice.fieldId(from + 1 + k));
      await dice.countAlong(ctx, steps, (i) => L().countWord(from + 1 + i), (i) => dice.hop(ctx, 'me', from + 1 + i));
    }
    ctx.stage.point?.(dice.fieldId(to));
    await ctx.say('piko', L().countOn(from, m, to));
  },
};

// The balls go back into the track: put this many in (N5 do). Piko says how many lie there and evens it out.
// (Eulentour d.zurueck, d.legst, d.liegen, d.dazu)
const hollow = (j) => `hollow-${j}`;
async function intoTrack(ctx, id) {
  const g = ctx.v.game;
  g.track.push(id);
  await ctx.stage.move(id, HOLLOW(g.track.length - 1, g.target, true), 250);
}
async function backToTray(ctx) {
  const g = ctx.v.game, id = g.track.pop();
  await ctx.stage.move(id, IN_TRAY('me', g.me.length, g.target), 250);
  g.me.push(id);
}
// The guest puts some of the child's balls into the track for N5:check: as many as asked, or one more or fewer.
async function guestPuts(ctx) {
  const g = ctx.v.game;
  await guest(ctx, L().guestPuts);
  while (g.track.length < ctx.facts.put && g.me.length) await intoTrack(ctx, g.me.pop());
}
events['play-treehouse.back'] = {
  async show(ctx) {
    const g = ctx.v.game;
    await piko(ctx, L().back);
    // The machine goes back into its box; the track lies where it stood.
    await ctx.stage.move('machine', BOX[0], 400);
    ctx.stage.remove('machine');
    await ctx.stage.add('track', P.track(g.target), TRACK_HIGH, { size: SIZE.track(g.target), layer: 'front' });
    g.hollows = [];
    for (let j = 0; j < g.target; j++) { await ctx.stage.add(hollow(j), '', HOLLOW(j, g.target, true), { size: [14, 14], layer: 'front' }); g.hollows.push(hollow(j)); }
    g.track = [];
    // Two or three of the child's balls, or four on the way to ten; never more than the child has, and at least one
    // place stays empty (two in a track of three).
    const n = Math.min(g.target === 10 ? 4 : 2 + Math.floor(ctx.random() * 2), g.target - 1, g.me.length);
    // What the guest puts in, if it helps (N5:check): right about half the time.
    const put = n >= 1 ? claimed(ctx, n, Math.min(g.me.length, g.target - 1)) : 0;
    return { n, put, vars: { n, things: L().things.balls } };
  },
  questions: {
    'N5:do': (ctx) => (ctx.facts.n >= 1 ? {
      childOnly: true,
      answer: {
        kind: 'putOut', from: 'tray-me', to: 'track', picture: P.ball(0), max: ctx.v.game.me.length,
        onPut: async () => { const g = ctx.v.game; if (g.me.length && g.track.length < g.target - 1) await intoTrack(ctx, g.me.pop()); },
      },
      check: (v) => v === ctx.facts.n,
    } : null),
    // The guest helps and puts some of the child's balls in: "That's exactly three." Right about half the time
    // (one too many or too few otherwise); the child says whether it fits.
    'N5:check': (ctx) => (ctx.facts.n >= 1 && hasGuest(ctx) ? {
      claim: L().guestPutClaim(ctx.facts.n), claimAt: 'track',
      answer: { kind: 'yesno' }, correct: ctx.facts.put === ctx.facts.n, say: (v) => (v ? L().yes : L().no),
      before: () => guestPuts(ctx),
    } : null),
  },
  async reveal(ctx, result) {
    const g = ctx.v.game, { n } = ctx.facts;
    const c = g.track.length;
    if (result?.type === 'N5:check') {
      // The balls in the track are counted when the claim does not fit or the child doubts it; otherwise Piko
      // points and says how many lie there. Then the track is evened out, and the guest names its mistake.
      ctx.stage.point?.('track');
      if (c !== n || result.value === false) await ctx.count('piko', [...g.track]);
      else await ctx.say('piko', L().lie(c));
      if (c !== n) await guest(ctx, L().guestOops);
    } else if (result?.mine && !result.none) {
      if (c !== n) await ctx.lookTogether();
      ctx.stage.point?.('track');
      await ctx.say('piko', L().lie(c));
    }
    while (g.track.length < n && g.me.length) await intoTrack(ctx, g.me.pop());
    while (g.track.length > n) await backToTray(ctx);
    if (result?.mine && !result.none && c !== n) await ctx.say('piko', L().lie(n));
    // Piko adds hers, and at least one place stays empty.
    const add = Math.min(g.piko.length, g.target - 1 - g.track.length);
    if (add > 0) {
      await piko(ctx, L().mine);
      for (let k = 0; k < add; k++) await intoTrack(ctx, g.piko.pop());
    }
    g.left = g.target - g.track.length;
  },
};

// How many balls are still missing in the track (N15 apply)? Piko shows the empty places one by one.
// (Eulentour d.fehlen, k.leer)
events['play-treehouse.left'] = {
  async show(ctx) {
    const g = ctx.v.game;
    ctx.stage.point?.('track');
    return { left: g.left, vars: { n: g.target, m: g.track.length, things: L().things.balls } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N15:apply': (ctx) => (ctx.facts.left >= 1 ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.left, ctx.facts.shift ?? 1, { min: 1, max: ctx.v.game.target }) },
      correct: ctx.facts.left, say: (n) => L().missingSay(n), pointAt: () => 'track',
    } : null),
  },
  async reveal(ctx, result) {
    const g = ctx.v.game;
    if (result && ctx.agreed) return;
    for (let j = g.track.length; j < g.target; j++) ctx.stage.point?.(hollow(j));
    await ctx.say('piko', L().empty(g.left));
  },
};

// After memory, when the child or the guest has more: how many more pairs is that (N19 recognize)? Piko shows the
// pairs past the end of the shorter row. (Eulentour d.wieviele, d.mehr)
const moreSay = (ctx, n) => L().morePairs(n);
events['play-treehouse.more'] = {
  async show(ctx) {
    const g = ctx.v.game, other = g.other;
    const long = g.me.length > g[other].length ? 'me' : other, short = long === 'me' ? other : 'me';
    return { long, diff: g[long].length - g[short].length, extra: g[long].slice(g[short].length), vars: { things: L().things.pairs, who: ctx.name(other) } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N19:recognize': (ctx) => (ctx.facts.diff >= 1 ? {
      childOnly: true,
      answer: { kind: 'number', options: numberCards(ctx.facts.diff, ctx.facts.shift ?? 1, { min: 1, max: 6 }) },
      correct: ctx.facts.diff, say: (n) => moreSay(ctx, n),
    } : null),
  },
  async reveal(ctx, result) {
    if (result && ctx.agreed) return;
    for (const id of ctx.facts.extra) ctx.stage.point?.(id);
    await ctx.say('piko', moreSay(ctx, ctx.facts.diff));
  },
};

// Guessing the colour, from about 6 and a half (17c), before the child's guess: which colour will come out? Can a
// ball of this colour come out at all (G13 predict)? After the answer, when it does not fit (or nothing was said),
// the guest wonders what is inside and the bag is emptied: we count the balls of that colour together, and Piko
// says what can come out. Then the game goes on to the seventh round.
const finishColours = async (ctx) => {
  const g = ctx.v.game;
  if (!g.winner) { await colours.play(ctx); await colours.finish(ctx); }
};
// Which colour is asked about: a missing one more often than not.
function colourFacts(ctx) {
  const g = ctx.v.game;
  if (!g?.mix) return { vars: {} };
  const live = colours.COLOURS.slice(0, g.colours), none = live.filter((c) => !g.mix[c]);
  const ask = none.length && ctx.random() < 0.6 ? none[0] : live[Math.floor(ctx.random() * live.length)];
  return { ask, vars: { things: L().colourBalls[ask] } };
}
events['play-treehouse.colour'] = {
  async show(ctx) {
    ctx.stage.point?.('colour-bag');
    return colourFacts(ctx);
  },
  async prepare(ctx) {
    // Often a colour is missing.
    if (ctx.v.game.colours === 3 && ctx.random() < 0.5) {
      await colours.fill(ctx, { missing: true });
      Object.assign(ctx.facts, colourFacts(ctx));
    }
  },
  questions: {
    'G13:predict': (ctx) => (ctx.v.choice === 'colours' && ctx.v.game?.mix && ctx.facts.ask ? {
      childOnly: true,
      answer: { kind: 'yesno' }, correct: ctx.v.game.mix[ctx.facts.ask] > 0, say: (v) => L().canSay(v), pointAt: () => 'colour-bag',
    } : null),
  },
  async reveal(ctx, result) {
    const g = ctx.v.game, { ask } = ctx.facts;
    if (result?.mine && ask) {
      const all = colours.COLOURS.reduce((n, c) => n + g.mix[c], 0), n = g.mix[ask];
      if (result.none || result.value !== n > 0) {
        if (ctx.roles.includes('guest') && !result.none) await ctx.say('guest', ctx.pick(L().whatInside));
        await ctx.lookTogether();
        await piko(ctx, L().emptyBag);
        const bag = await colours.emptyBag(ctx);
        if (n > 0) { await ctx.count('piko', bag.ids[ask]); }
        await ctx.say('piko', L().countColour(ask, n));
        await ctx.say('piko', L().canShow(ask, n, all));
        await piko(ctx, L().backInBag);
        await bag.back();
      } else {
        await ctx.say('piko', L().canShow(ask, n, all));
      }
    }
    await finishColours(ctx);
  },
};

// ---------- Arriving and going

export default {
  activity: 'play-treehouse',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  eventPhrasings: EVENT_PHRASINGS,
  unstaged: {},
  // After the ball machine the balls go back (and then how many are missing); after memory with a winner, how many
  // more pairs.
  leaveOut(ctx, event) {
    if (event === 'play-treehouse.back') return ctx.v.choice !== 'balls';
    if (event === 'play-treehouse.left') return ctx.v.choice !== 'balls' || !ctx.v.game?.track?.length;
    if (event === 'play-treehouse.colour') return ctx.v.choice !== 'colours' || ctx.v.game?.winner || !ctx.v.game?.mix;
    if (event === 'play-treehouse.on') return ctx.v.choice !== 'dice' || Boolean(ctx.v.game?.winner);
    if (event === 'play-treehouse.more') return ctx.v.choice !== 'cards' || !ctx.v.game?.more;
    return false;
  },
  async begin(ctx) {
    const { stage } = ctx;
    ctx.v = { boxes: [0, 1, 2].map((j) => ({ where: `slot:${j}`, at: SLOT[j] })), game: null, choice: null };
    stage.backdrop();
    for (const j of [0, 1, 2]) await stage.add(`box-${j}`, P.box(j), SLOT[j], { size: SIZE.box, layer: 'front' });
    await addBoards(ctx);
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), BELOW, r, { standing: true });
    for (const r of ctx.roles) {
      await stage.walk(ctx.character(r), HATCH, 700);
      await stage.walk(ctx.character(r), STAND[r] ?? STAND.player, 700);
    }
    await talk(ctx, 'arrive');
    ctx.v.choice = await chooseGame(ctx);
  },
  async end(ctx) {
    const { stage } = ctx;
    const game = { cards, beads, colours, dice }[ctx.v.choice] ?? balls;
    if (ctx.v.choice === 'dice' && ctx.v.game) await dice.finish(ctx);
    else if (ctx.v.game && !ctx.v.game.winner) { await game.play(ctx); await game.finish(ctx); }
    for (const side of ['piko', 'me', 'guest']) stage.remove(`row-${side}`);
    await game.putAway(ctx);
    await talk(ctx, 'bye');
    await stage.gesture(ctx.character('player'), 'wave');
    for (const r of ctx.roles.filter((x) => x !== 'piko')) {
      await stage.walk(ctx.character(r), HATCH, 700);
      await stage.walk(ctx.character(r), BELOW, 700);
    }
    await stage.walk(ctx.character('piko'), NEST.on, 900);
    await stage.gesture(ctx.character('piko'), 'yawn');
  },
  events,
};
