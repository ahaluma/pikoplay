// Playing in the treehouse (content/model/activities.js): Piko's treehouse, from Eulentour B2 (docs/station-plans.md,
// the treehouse). Piko and the player's character climb up the ladder; the boxes stand on the shelf. Today's game
// is the ball machine (memory and hiding beads come later): during the game, how many balls do you still need?
// Afterwards the balls go back into the track: put this many in, Piko adds hers, how many are still missing?
//
// Nobody judges an answer. Every answer plays out: the game goes on whatever the child says, and Piko shows the
// empty places in the tray; the balls the child puts into the track stay there until Piko says how many there are
// and evens it out; the empty places in the track are shown one by one (docs/concept.md, "Every answer counts").
// Only Piko and the player's character are in the treehouse, so after an answer that does not fit the player's
// character says "Let's check." and Piko checks.
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { talk as storyTalk, numberCards } from '../story.js';
import { LINES as HOUSE } from './tidy-lines.js';
import { LINES } from './game-lines.js';
import PHRASINGS, { EVENT_PHRASINGS } from './play-phrasings.js';
import { L, piko, setUp, play, finish, putAway, addBoards } from './ball-machine.js';
import { STAND, BELOW, HATCH, SLOT, NEST, TRACK_HIGH, HOLLOW, BOX, IN_TRAY, PICTURES as P, SIZE } from './scene.js';

const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
// Arriving and the goodbye are the same as when tidying (tidy-lines/).
const talk = (ctx, key) => storyTalk(ctx, HOUSE, key, { a: 'piko' });

// After an answer by doing (balls into the track) nobody says the answer aloud, so the script says "Let's check."
// itself: the player's character says it, and Piko checks.
async function letsCheck(ctx) {
  if (ctx.checking) return;
  ctx.checker = 'piko';
  ctx.checkSaidBy = 'player';
  await ctx.say('player', talkLines().letsCheck);
  ctx.checking = true;
}

const events = {};

// The ball machine: how many balls do you still need (N15 apply)? The game stops once, when the child's tray has a
// few balls; afterwards it goes on to the end. (Eulentour heute.0, ku.*, ta.*)
events['play-treehouse.machine'] = {
  async show(ctx) {
    const target = ctx.world?.target ?? 5;
    await piko(ctx, L().today.balls);
    await setUp(ctx, target);
    ctx.stage.point?.('machine');
    await piko(ctx, L().rules);
    await piko(ctx, L().first, { n: target });
    // Stop when the child has a few balls (two of five, three or four of ten) and still needs some.
    const at = target === 10 ? 3 + Math.floor(ctx.random() * 2) : 2;
    const g = ctx.v.game;
    await play(ctx, () => g.me.length >= at);
    const need = g.winner ? null : target - g.me.length;
    return { need, vars: { n: target, m: g.me.length, things: L().things.balls } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N15:apply': (ctx) => (ctx.facts.need ? {
      answer: { kind: 'number', options: numberCards(ctx.facts.need, ctx.facts.shift ?? 1, { min: 1, max: ctx.v.game.target }) },
      correct: ctx.facts.need, say: (n) => L().needSay(n), pointAt: () => 'tray-me',
    } : null),
  },
  async reveal(ctx, result) {
    const { need } = ctx.facts;
    if (need && !(result && ctx.agreed)) {
      ctx.stage.point?.('tray-me');
      await ctx.say('piko', L().empty(need));
    }
    await play(ctx);
    await finish(ctx);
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
    // Two or three of the child's balls, or four on the way to ten; never more than the child has.
    const n = Math.min(g.target === 10 ? 4 : 2 + Math.floor(ctx.random() * 2), g.me.length);
    return { n, vars: { n, things: L().things.balls } };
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
  },
  async reveal(ctx, result) {
    const g = ctx.v.game, { n } = ctx.facts;
    const c = g.track.length;
    if (result?.mine && !result.none) {
      if (c !== n) await letsCheck(ctx);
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

// ---------- Arriving and going

export default {
  activity: 'play-treehouse',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  eventPhrasings: EVENT_PHRASINGS,
  unstaged: {},
  // How many are still missing in the track comes only after the balls went back.
  leaveOut: (ctx, event) => event === 'play-treehouse.left' && !(ctx.v.game?.track?.length),
  async begin(ctx) {
    const { stage } = ctx;
    ctx.v = { boxes: [0, 1, 2].map((j) => ({ where: `slot:${j}`, at: SLOT[j] })), game: null };
    stage.backdrop();
    for (const j of [0, 1, 2]) await stage.add(`box-${j}`, P.box(j), SLOT[j], { size: SIZE.box, layer: 'front' });
    await addBoards(ctx);
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), BELOW, r, { standing: true });
    for (const r of ['piko', 'player']) {
      await stage.walk(ctx.character(r), HATCH, 700);
      await stage.walk(ctx.character(r), STAND[r], 700);
    }
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage } = ctx;
    if (ctx.v.game && !ctx.v.game.winner) { await play(ctx); await finish(ctx); }
    await putAway(ctx);
    await talk(ctx, 'bye');
    await stage.gesture(ctx.character('player'), 'wave');
    await stage.walk(ctx.character('player'), HATCH, 700);
    await stage.walk(ctx.character('player'), BELOW, 700);
    await stage.walk(ctx.character('piko'), NEST.on, 900);
    await stage.gesture(ctx.character('piko'), 'yawn');
  },
  events,
};
