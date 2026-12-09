// Tidying the treehouse first (content/model/activities.js): Piko's treehouse, from Eulentour B1 (docs/station-plans.md,
// the treehouse). Piko and the player's character climb up the ladder. Balls, cards and beads lie all over the
// rug: they go into their boxes by kind, the boxes go onto the shelf (one under the nest, or between the other two),
// and the balls go into the ball track to see whether they are all there. They are not: some lie under the nest.
// Then there is room, and the game of the day is played (games.js: the ball machine or memory).
//
// Nobody judges an answer. Every answer plays out: a thing the child puts into the wrong box lies there until
// Piko looks ("It rolls. So it goes with the balls.") and moves it; a box stands where the child put it until Piko
// moves it; the number of missing balls the child says is looked at on the track (docs/concept.md, "Every answer
// counts"). Only Piko and the player's character are in the treehouse, so after a wrong answer Piko
// says "Let's check." and the child counts along (never the player's character after its own answer).
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { linesFor, text as storyText, talk as storyTalk, numberCards } from '../story.js';
import { KINDS } from '../../stage/backdrops/treehouse.js';
import { LINES } from './tidy-lines.js';
import PHRASINGS from './tidy-phrasings.js';
import { L as GAME, piko, addBoards, nextGame } from './games.js';
import * as balls from './ball-machine.js';
import * as cards from './memory-game.js';
import * as beads from './beads-game.js';
import * as colours from './colour-game.js';
import { STAND, BELOW, HATCH, SPOT, BOX, SLOT, BOX_AT, NEST, TRACK, HOLLOW, PICTURES as P, SIZE } from './scene.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };

const tell = (ctx, key, who = 'piko', vars = {}) => ctx.say(who, storyText(ctx, LINES, key, vars));
const talk = (ctx, key, vars = {}) => storyTalk(ctx, LINES, key, { a: 'piko', vars });
// A line from a table by age group that is not a top-level key (belongs.ball).
function byGroup(ctx, t) {
  let g = ctx.plan.group ?? 'middle';
  while (g && !t[g]) g = SIMPLER[g];
  return ctx.pick(t[g] ?? t.middle);
}

// After an answer by doing (into the boxes, a box to its place) nobody says the answer aloud, so the script says
// "Let's check." itself: Piko says it (never the player's character after its own doing) and checks with the child.
async function letsCheck(ctx) {
  if (ctx.checking) return;
  ctx.checker = 'piko';
  ctx.checkSaidBy = 'piko';
  await ctx.say('piko', talkLines().letsCheck);
  ctx.checking = true;
}

// ---------- The things and their boxes

const thingId = (i) => `thing-${i}`;
const boxId = (j) => `box-${j}`;
const indexOf = (id) => Number(String(id).split('-').at(-1));
const onFloor = (ctx) => ctx.v.things.filter((t) => t.box === null);
// Box j holds kind j (0 balls, 1 cards, 2 beads); the picture on its front says so.
const kindOf = (t) => KINDS[t.kind];
const boxAt = (ctx, j) => ctx.v.boxes[j].at;

// A thing goes into box j: it moves there and disappears inside.
async function intoBox(ctx, t, j, ms = 300) {
  t.box = j;
  await ctx.stage.move(thingId(t.i), boxAt(ctx, j), ms);
  ctx.stage.show(thingId(t.i), false);
}
// Piko looks into the boxes: a thing in the wrong box comes out and goes with its kind. The first two are said.
async function checkBoxes(ctx) {
  const wrong = ctx.v.things.filter((t) => t.box !== null && t.box !== t.kind);
  for (const [k, t] of wrong.entries()) {
    ctx.stage.show(thingId(t.i), true);
    if (k < 2) {
      ctx.stage.point?.(thingId(t.i));
      await ctx.say('piko', k === 0 ? byGroup(ctx, L().belongs[kindOf(t)]) : L().goesWith[kindOf(t)]);
    }
    await intoBox(ctx, t, t.kind, k < 2 ? 300 : 200);
  }
  return wrong.length;
}
async function putAway(ctx) {
  for (const t of onFloor(ctx)) await intoBox(ctx, t, t.kind, 200);
}

// ---------- The boxes in their places

// Where box j stands: 'floor', 'slot:k', or a place of BOX_AT.
async function boxTo(ctx, j, where, ms = 600) {
  const b = ctx.v.boxes[j];
  b.where = where;
  b.at = where.startsWith('slot:') ? SLOT[Number(where.split(':')[1])] : where === 'floor' ? BOX[j] : BOX_AT[where];
  await ctx.stage.move(boxId(j), b.at, ms);
}
const placeId = (where) => `place-${where.replace(':', '-')}`;
// The places a box can be put, as invisible targets (added once).
async function addPlaces(ctx, wheres) {
  for (const w of wheres) {
    if (ctx.v.places.includes(w)) continue;
    const at = w.startsWith('slot:') ? SLOT[Number(w.split(':')[1])] : BOX_AT[w];
    await ctx.stage.add(placeId(w), '', at, { size: SIZE.place, layer: 'front' });
    ctx.v.places.push(w);
  }
}
const fromPlace = (id) => String(id).replace(/^place-/, '').replace('-', ':');
async function shelveAll(ctx) {
  const v = ctx.v;
  for (const [j, b] of v.boxes.entries()) if (b.where === 'floor') await boxTo(ctx, j, `slot:${j}`, 400);
}

// ---------- The events

const events = {};

// Everything has its box: put it all away (P1 do), what goes in this box (P1 recognize), which box does this go
// into (P1 apply)? (Eulentour r.voll, r.erst, r.jedes, r.raeumst, r.wasGehoert, r.welche, r.falsch.*, r.hinein.*,
// r.zu.*, r.ohne*, r.rest)
events['tidy-treehouse.boxes'] = {
  async show(ctx) {
    ctx.stage.point?.(thingId(0));
    await tell(ctx, 'full');
    await tell(ctx, 'first');
    // The box Piko shows, and the thing Piko holds up.
    const box = Math.floor(ctx.random() * 3);
    const thing = ctx.pick(onFloor(ctx));
    return { box, thing, vars: { things: L().things.things } };
  },
  async prepare(ctx, type) {
    const { box, thing } = ctx.facts;
    if (type === 'P1:do') await tell(ctx, 'eachBox');
    if (type === 'P1:recognize') { ctx.stage.point?.(boxId(box)); await tell(ctx, 'whatHere'); }
    if (type === 'P1:apply') {
      await ctx.stage.move(thingId(thing.i), { x: STAND.piko.x + 40, y: STAND.piko.y - 70 }, 400);
      ctx.stage.point?.(thingId(thing.i));
      await tell(ctx, 'holdUp');
    }
  },
  questions: {
    'P1:do': (ctx) => ({
      childOnly: true,
      answer: {
        kind: 'feed', things: () => onFloor(ctx).map((t) => thingId(t.i)), targets: () => [0, 1, 2].map(boxId),
        until: () => !onFloor(ctx).length,
        onFeed: async (id, target) => { await intoBox(ctx, ctx.v.things[indexOf(id)], indexOf(target), 250); },
      },
      check: () => ctx.v.things.every((t) => t.box === t.kind),
    }),
    'P1:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: onFloor(ctx).map((t) => thingId(t.i)) },
      check: (id) => ctx.v.things[indexOf(id)]?.kind === ctx.facts.box,
      say: (id) => L().kindSay[kindOf(ctx.v.things[indexOf(id)])], pointAt: (id) => id,
    }),
    'P1:apply': (ctx) => ({
      answer: { kind: 'pick', ids: [0, 1, 2].map(boxId) },
      correct: boxId(ctx.facts.thing.kind),
      say: (id) => L().boxSay[KINDS[indexOf(id)]], pointAt: (id) => id,
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { box, thing } = ctx.facts;
    if (result?.type === 'P1:recognize') {
      // The thing the child tapped goes into the box; Piko looks. Without an answer Piko says what goes in.
      const tapped = result.mine && typeof result.value === 'string' ? v.things[indexOf(result.value)] : null;
      if (tapped) await intoBox(ctx, tapped, box);
      if (tapped && tapped.kind !== box) await checkBoxes(ctx);
      else if (!tapped) { await ctx.say('piko', L().goesIn[KINDS[box]]); await intoBox(ctx, onFloor(ctx).find((t) => t.kind === box), box); }
      await tell(ctx, 'rest');
      await putAway(ctx);
      return;
    }
    if (result?.type === 'P1:apply') {
      const j = result.mine && typeof result.value === 'string' ? indexOf(result.value) : thing.kind;
      if (!(result.mine && result.value) || (j === thing.kind && !ctx.agreed)) await ctx.say('piko', L().goesWith[kindOf(thing)]);
      await intoBox(ctx, thing, j);
      if (j !== thing.kind) await checkBoxes(ctx);
      await tell(ctx, 'rest');
      await putAway(ctx);
      return;
    }
    const byHand = result?.mine && result.type === 'P1:do' && !result.none;
    if (!byHand) {
      // Nobody asked, or nothing done: kind by kind, together.
      for (const k of [0, 1, 2]) {
        if (!onFloor(ctx).some((t) => t.kind === k)) continue;
        await ctx.say('piko', L().together[KINDS[k]]);
        for (const t of onFloor(ctx).filter((x) => x.kind === k)) await intoBox(ctx, t, k, 200);
      }
      return;
    }
    if (onFloor(ctx).length) { await tell(ctx, 'rest'); await putAway(ctx); }
    if (v.things.some((t) => t.box !== t.kind)) {
      await letsCheck(ctx);
      await checkBoxes(ctx);
    }
  },
};

// The boxes go onto the shelf. The last one: push it under the nest (S1 do), or put it between the other two
// (S2 do). (Eulentour r.regal, r.unter, r.unterIst, r.zwischen, r.zwischenIst)
const ASKED = { 'S1:do': ['under', 'on', 'next'], 'S2:do': ['slot:1', 'front', 'beside'] };
const GOAL = { 'S1:do': 'under', 'S2:do': 'slot:1' };
const SAYS = (w) => (w === 'slot:1' ? 'between' : w);
events['tidy-treehouse.shelf'] = {
  async show(ctx) {
    // Things still on the floor go away first (the order may put the track before).
    if (onFloor(ctx).length) await putAway(ctx);
    await tell(ctx, 'shelf');
    return { vars: { place: L().boxPlace.under } };
  },
  async prepare(ctx, type) {
    const v = ctx.v;
    if (!ASKED[type]) return;
    // Between: the outer two go on the shelf and the middle one is left. Under the nest: two go on the shelf, the
    // last one is left.
    const last = type === 'S2:do' ? 1 : 2;
    ctx.facts.last = last;
    for (const j of [0, 1, 2]) if (j !== last && v.boxes[j].where === 'floor') await boxTo(ctx, j, `slot:${j}`, 500);
    await addPlaces(ctx, ASKED[type]);
  },
  questions: {
    'S1:do': (ctx) => ({
      childOnly: true, vars: { place: L().boxPlace.under },
      answer: {
        kind: 'feed', things: () => (ctx.v.boxes[ctx.facts.last ?? 2].where === 'floor' ? [boxId(ctx.facts.last ?? 2)] : []),
        targets: () => ASKED['S1:do'].map(placeId), until: () => ctx.v.boxes[ctx.facts.last ?? 2].where !== 'floor',
        onFeed: async (_, target) => { await boxTo(ctx, ctx.facts.last ?? 2, fromPlace(target), 300); },
      },
      check: () => ctx.v.boxes[ctx.facts.last ?? 2].where === 'under',
    }),
    'S2:do': (ctx) => ({
      childOnly: true, vars: { place: L().boxPlace.between },
      answer: {
        kind: 'feed', things: () => (ctx.v.boxes[ctx.facts.last ?? 1].where === 'floor' ? [boxId(ctx.facts.last ?? 1)] : []),
        targets: () => ASKED['S2:do'].map(placeId), until: () => ctx.v.boxes[ctx.facts.last ?? 1].where !== 'floor',
        onFeed: async (_, target) => { await boxTo(ctx, ctx.facts.last ?? 1, fromPlace(target), 300); },
      },
      check: () => ctx.v.boxes[ctx.facts.last ?? 1].where === 'slot:1',
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    const type = result?.type;
    if (!ASKED[type]) { await shelveAll(ctx); return; }
    const j = ctx.facts.last, goal = GOAL[type], b = v.boxes[j];
    if (b.where === 'floor') {
      // Nothing done: Piko puts it there.
      await tell(ctx, 'boxPut', 'piko', { place: L().boxPlace[SAYS(goal)] });
      await boxTo(ctx, j, goal);
    } else if (b.where !== goal) {
      await letsCheck(ctx);
      await ctx.say('piko', L().boxIs[SAYS(b.where)]);
      await ctx.say('piko', L().boxBelongs[SAYS(goal)]);
      await boxTo(ctx, j, goal);
    }
    await ctx.say('piko', L().boxIs[SAYS(goal)]);
  },
};

// The balls go into the ball track: are they all here? The track is not full. How many balls are missing (N15
// recognize)? Some lie under the nest. (Eulentour k.bahn, k.nichtVoll, k.fehlen, k.leer, k.unterNest, k.voll, k.alle)
const ballId = (j) => `ball-${j}`;
events['tidy-treehouse.missing'] = {
  async show(ctx) {
    const v = ctx.v, n = v.track, missing = v.missing;
    // Any things still on the floor go away first (the order may put the track before the shelf).
    if (onFloor(ctx).length) await putAway(ctx);
    await tell(ctx, 'check');
    await ctx.stage.add('track', P.track(n), TRACK, { size: SIZE.track(n), layer: 'front' });
    v.trackOn = true;
    for (let j = 0; j < n; j++) await ctx.stage.add(`hollow-${j}`, '', HOLLOW(j, n), { size: [14, 14], layer: 'front' });
    const from = boxAt(ctx, 0);
    for (let j = 0; j < n - missing; j++) {
      await ctx.stage.add(ballId(j), P.ball(j % 3), from, { size: SIZE.ball, layer: 'front' });
      v.balls.push(ballId(j));
      await ctx.stage.move(ballId(j), HOLLOW(j, n), 220);
    }
    v.inTrack = n - missing;
    ctx.stage.point?.('track');
    await ctx.say('piko', ctx.pick(L().notFull));
    return { missing, vars: { n, things: L().things.balls } };
  },
  async prepare(ctx) {
    ctx.facts.shift = Math.floor(ctx.random() * 3);
  },
  questions: {
    'N15:recognize': (ctx) => ({
      answer: { kind: 'number', options: numberCards(ctx.facts.missing, ctx.facts.shift ?? 1, { min: 1, max: 6 }) },
      correct: ctx.facts.missing, say: (n) => L().missingSay(n),
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, n = v.track, { missing } = ctx.facts;
    // Piko shows the empty places, one by one, unless the child's answer was agreed with.
    if (!(result && ctx.agreed)) {
      for (let j = n - missing; j < n; j++) ctx.stage.point?.(`hollow-${j}`);
      await ctx.say('piko', L().empty(missing));
    }
    // Under the nest: the player's character goes and brings the balls (it takes its turn in bringing).
    // The balls roll into sight first, so there is something to see under the nest when somebody says so.
    for (let j = n - missing; j < n; j++) {
      await ctx.stage.add(ballId(j), P.ball(j % 3), { x: NEST.under.x + (j - n + missing) * 18, y: NEST.under.y + 20 }, { size: SIZE.ball, layer: 'front' });
      v.balls.push(ballId(j));
    }
    ctx.stage.point?.(ballId(n - missing));
    await tell(ctx, 'underNest');
    await ctx.stage.walk(ctx.character('player'), NEST.next, 900);
    await ctx.stage.walk(ctx.character('player'), STAND.player, 900);
    for (let j = n - missing; j < n; j++) await ctx.stage.move(ballId(j), HOLLOW(j, n), 350);
    v.inTrack = n;
    await tell(ctx, 'full2');
    await tell(ctx, 'allHere');
    await clearTrack(ctx);
  },
};

// The balls and the track go back into the ball box.
async function clearTrack(ctx) {
  const v = ctx.v;
  if (!v.trackOn) return;
  const to = boxAt(ctx, 0);
  for (const id of v.balls) {
    await ctx.stage.move(id, to, 150);
    ctx.stage.remove(id);
  }
  for (let j = 0; j < v.track; j++) ctx.stage.remove(`hollow-${j}`);
  ctx.stage.remove('track');
  Object.assign(v, { balls: [], inTrack: 0, trackOn: false });
}

// ---------- Arriving and going

export default {
  activity: 'tidy-treehouse',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // Six things for the youngest (two of each kind), nine later (three of each); they lie mixed on the rug.
    const each = ['little', 'middle'].includes(ctx.plan.group) ? 2 : 3;
    const spots = (each === 2 ? [0, 1, 2, 3, 4, 6] : [0, 1, 2, 3, 4, 5, 6, 7, 8]).map((s) => [ctx.random(), s]).sort((a, b) => a[0] - b[0]).map(([, s]) => s);
    const things = [0, 1, 2].flatMap((kind) => Array.from({ length: each }, (_, c) => ({ kind, look: c })))
      .map((t, i) => ({ ...t, i, spot: spots[i], box: null }));
    // How many places the ball track has, and how many balls are missing: one, up to three on a track of ten.
    const track = ctx.world?.track ?? 5;
    const missing = track >= 10 ? 1 + Math.floor(ctx.random() * 3) : 1;
    ctx.v = { things, track, missing, inTrack: 0, trackOn: false, balls: [], places: [], boxes: [0, 1, 2].map((j) => ({ where: 'floor', at: BOX[j] })) };
    stage.backdrop();
    for (const j of [0, 1, 2]) await stage.add(boxId(j), P.box(j), BOX[j], { size: SIZE.box, layer: 'front' });
    await addBoards(ctx);
    for (const t of things) {
      const pic = t.kind === 0 ? P.ball(t.look) : t.kind === 1 ? P.card([2, 3, 5][t.look]) : P.bead(t.look);
      await stage.add(thingId(t.i), pic, SPOT[t.spot], { size: SIZE[KINDS[t.kind]], layer: 'front' });
    }
    // Up the ladder: both come up through the hatch.
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), BELOW, r, { standing: true });
    for (const r of ['piko', 'player']) {
      await stage.walk(ctx.character(r), HATCH, 700);
      await stage.walk(ctx.character(r), STAND[r], 700);
    }
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage } = ctx;
    // Whatever is still out goes away quietly.
    await putAway(ctx);
    await checkBoxes(ctx);
    await clearTrack(ctx);
    await shelveAll(ctx);
    await tell(ctx, 'room');
    // The game of the day follows, without questions (Eulentour B1, Teil 5): the one whose turn it is.
    const game = nextGame(ctx), size = ctx.v.track >= 10 ? 10 : 5;
    await piko(ctx, GAME().today[game]);
    if (game === 'cards') {
      await cards.setUp(ctx, size === 10 ? 6 : 3);
      await cards.play(ctx);
      await cards.finish(ctx);
      await cards.putAway(ctx);
    } else if (game === 'colours') {
      await colours.setUp(ctx, size);
      await colours.play(ctx);
      await colours.finish(ctx);
      await colours.putAway(ctx);
    } else if (game === 'beads') {
      await beads.setUp(ctx, size);
      await beads.play(ctx);
      await beads.finish(ctx);
      await beads.putAway(ctx);
    } else {
      await balls.setUp(ctx, size);
      await piko(ctx, GAME().rules);
      await piko(ctx, GAME().first, { n: size });
      await balls.play(ctx);
      await balls.finish(ctx);
      await balls.putAway(ctx);
    }
    // Goodbye: the player's character climbs down, Piko goes to the nest (Eulentour ab.*).
    await talk(ctx, 'bye');
    await stage.gesture(ctx.character('player'), 'wave');
    await stage.walk(ctx.character('player'), HATCH, 700);
    await stage.walk(ctx.character('player'), BELOW, 700);
    await stage.walk(ctx.character('piko'), NEST.on, 900);
    await stage.gesture(ctx.character('piko'), 'yawn');
  },
  events,
};
