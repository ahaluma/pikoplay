// Tidying up the bedroom (content/model/activities.js): home, from Eulentour H2 (docs/station-plans.md, home).
// Everything is lying on the floor of the player's bedroom. The toys go into their boxes by kind, the blocks into
// the shape box, the ball under the bed and the teddy between the pillows. When the floor is free, somebody
// hides (the guest, or Piko), and the others look for them.
//
// Nobody judges an answer. Every answer plays out: the toy the child puts in a box lies there until somebody
// notices ("That has wheels. It goes with the cars.") and moves it; a block put to a hole it does not fit stays
// on top; the ball and the teddy stay where the child put them until somebody moves them; the friends look where
// the child points, and find nobody there (docs/concept.md, "Every answer counts").
import { table } from '../../../content/lang/index.js';
import { language, SOURCE } from '../../core/languages.js';
import { TOY_KINDS, BLOCK_SHAPES } from '../../stage/things.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { goOut } from './go-out.js';
import { LINES } from './tidy-lines.js';
import PHRASINGS from './tidy-phrasings.js';
import {
  OFF, ROOM_STAND, BOX, TOY_AT, SHAPES, BLOCK_AT, BALL, TEDDY, HIDE, BY_HIDE, HIDE_SPOT, HIDE_SIZE, HIDEOUT_NAMES, WIGGLE, ROOM_PICTURES as P, ROOM_SIZE as SIZE,
} from './scene.js';
import { HOLE_AT } from '../../stage/things.js';

const L = () => linesFor(LINES);
const TALK = table('talk');
const talkLines = () => TALK[language()] ?? TALK[SOURCE];

const tell = (ctx, key, who = null, vars = {}) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t) : ctx.anyone(t);
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');

// After an answer by doing (toys, the ball, the teddy) nobody says the answer aloud, so the script says "Let's
// check." itself (src/play/visit.js, react, does it for answers that are said).
async function letsCheck(ctx) {
  if (ctx.checking) return;
  const fr = friends(ctx);
  const says = fr.length >= 2 ? ctx.friend() : 'player';
  ctx.checker = fr.length >= 2 ? ctx.friend(says) : fr[0] ?? 'piko';
  ctx.checkSaidBy = says;
  await ctx.say(says, talkLines().letsCheck);
  ctx.checking = true;
}

// ---------- The toys

const toyId = (i) => `toy-${i}`;
const boxId = (j) => `box-${j}`;
const onFloor = (ctx) => ctx.v.toys.filter((t) => t.box === null);
const kindName = (ctx, j) => TOY_KINDS[ctx.v.kinds[j]];
const boxOf = (ctx, toy) => ctx.v.kinds.indexOf(toy.kind);
// A toy goes into box j: it moves there and disappears inside.
async function intoBox(ctx, toy, j, ms = 350) {
  toy.box = j;
  await ctx.stage.move(toyId(toy.i), BOX[j], ms);
  ctx.stage.show(toyId(toy.i), false);
}
// Somebody looks into the boxes: a toy in the wrong box is taken out and put with its kind.
async function checkBoxes(ctx, who) {
  const wrong = ctx.v.toys.filter((t) => t.box !== null && t.box !== boxOf(ctx, t));
  // The first two are said; any more are moved over quietly.
  for (const [k, toy] of wrong.entries()) {
    ctx.stage.show(toyId(toy.i), true);
    if (k < 2) {
      ctx.stage.point?.(toyId(toy.i));
      await ctx.say(who, ctx.pick(L().belongs[TOY_KINDS[toy.kind]]));
    }
    await intoBox(ctx, toy, boxOf(ctx, toy), k < 2 ? 350 : 200);
  }
  return wrong.length;
}
// The rest of the toys go into their boxes, everybody helps.
async function putAway(ctx) {
  const left = onFloor(ctx);
  if (!left.length) return;
  for (const toy of left) await intoBox(ctx, toy, boxOf(ctx, toy), 200);
}

// ---------- The blocks

const blockId = (s) => `block-${s}`;
const holeId = (s) => `hole-${s}`;
const holeAt = (s) => ({ x: SHAPES.x + HOLE_AT[s], y: SHAPES.y + 10 });
// The block of shape s drops into its hole.
async function dropIn(ctx, s) {
  const b = ctx.v.blocks[s];
  if (b.in) return;
  if (b.turned) { b.turned = false; ctx.stage.change(blockId(s), P.block(s, false)); }
  await ctx.stage.move(blockId(s), holeAt(s), 350);
  ctx.stage.remove(blockId(s));
  b.in = true;
}
async function blocksIn(ctx) {
  for (const s of [0, 1, 2]) await dropIn(ctx, s);
}

// ---------- The ball and the teddy

async function ballTo(ctx, where, ms = 500) {
  ctx.v.ball = where;
  await ctx.stage.move('ball', BALL[where], ms);
}
async function teddyTo(ctx, where, ms = 500) {
  ctx.v.teddy = where;
  await ctx.stage.move('teddy', TEDDY[where], ms);
}
const spotIds = (kind) => Object.keys(kind === 'ball' ? BALL : TEDDY).filter((w) => w !== 'floor').map((w) => `${kind}-at-${w}`);

// ---------- The events

const events = {};

// Every thing has its box: put the toys away (P1 do), or which box does this one go in (P1 recognize)?
// (Eulentour a.jedes, a.raeumst, a.welcheKiste, a.falsch.*, a.zu.*, a.rest, a.ohne.*)
events['tidy-room.toys'] = {
  async show(ctx) {
    await ctx.stage.view('floor');
    await tell(ctx, 'eachBox');
    // One toy a friend holds up, for the question which box it goes in.
    const toy = ctx.pick(onFloor(ctx));
    return { toy, holder: ctx.friend(), vars: { things: L().things.toys } };
  },
  async prepare(ctx, type) {
    if (type !== 'P1:recognize') return;
    const { toy, holder } = ctx.facts;
    await ctx.stage.move(toyId(toy.i), { x: TOY_AT[0].x + 40, y: TOY_AT[0].y - 60 }, 400);
    ctx.stage.point?.(toyId(toy.i));
    await tell(ctx, 'whereTo', holder);
  },
  questions: {
    'P1:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => onFloor(ctx).map((t) => toyId(t.i)), targets: () => ctx.v.kinds.map((_, j) => boxId(j)),
        until: () => !onFloor(ctx).length,
        onFeed: async (id, target) => { await intoBox(ctx, ctx.v.toys[Number(id.split('-')[1])], Number(target.split('-')[1]), 250); },
      },
      check: () => ctx.v.toys.every((t) => t.box === boxOf(ctx, t)),
    }),
    'P1:recognize': (ctx) => ({
      who: ctx.facts.holder,
      answer: { kind: 'pick', ids: ctx.v.kinds.map((_, j) => boxId(j)) },
      correct: boxId(boxOf(ctx, ctx.facts.toy)),
      say: (id) => L().toBox[kindName(ctx, Number(id.split('-')[1]))], pointAt: (id) => id,
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { toy } = ctx.facts;
    if (result?.type === 'P1:recognize') {
      // The toy goes into the box the child picked; a friend looks at it.
      const j = result.mine && result.value ? Number(result.value.split('-')[1]) : boxOf(ctx, toy);
      await intoBox(ctx, toy, j);
      if (j !== boxOf(ctx, toy)) await checkBoxes(ctx, ctx.shower());
      await tell(ctx, 'rest');
      await putAway(ctx);
      return;
    }
    const byHand = result?.mine && result.type === 'P1:do' && !result.none;
    if (!byHand) {
      // Nobody asked, or nothing done: everybody puts the toys away, kind by kind.
      for (const [j] of v.kinds.entries()) {
        await ctx.anyone(L().kindTogether[kindName(ctx, j)]);
        for (const t of onFloor(ctx).filter((x) => boxOf(ctx, x) === j)) await intoBox(ctx, t, j, 200);
      }
      return;
    }
    await putAway(ctx);
    if (v.toys.every((t) => t.box === boxOf(ctx, t))) { await tell(ctx, 'allInBoxes'); return; }
    await letsCheck(ctx);
    await checkBoxes(ctx, ctx.shower());
    await tell(ctx, 'allInBoxes');
  },
};

// The blocks go into the shape box: which block fits into this hole (S4 recognize)? It does not fit: will it fit
// if we turn it (S6 predict)? (Eulentour a.box, a.welcherKlotz, a.form.*, a.passtNicht, a.drehen, a.jetztPasst)
events['tidy-room.shapes'] = {
  async show(ctx) {
    await ctx.stage.view('floor');
    await tell(ctx, 'blocksBox');
    const hole = Math.floor(ctx.random() * 3);
    // For "will it fit if we turn it": a turned block held to a hole, mostly its own.
    const turned = ctx.v.blocks.findIndex((b) => b.turned && !b.in);
    const tryHole = turned >= 0 && ctx.random() < 0.7 ? turned : [0, 1, 2].filter((s) => s !== turned)[Math.floor(ctx.random() * 2)];
    return { hole, turned, tryHole, vars: { things: L().things.blocks } };
  },
  async prepare(ctx, type) {
    const f = ctx.facts;
    if (type === 'S6:predict' && f.turned >= 0) {
      const who = ctx.friend();
      ctx.facts.tryer = who;
      await ctx.stage.move(blockId(f.turned), { x: holeAt(f.tryHole).x, y: holeAt(f.tryHole).y - 14 }, 450);
      await tell(ctx, 'notFit', who);
    } else {
      ctx.stage.point?.(holeId(f.hole));
      await tell(ctx, 'thisHole');
    }
  },
  questions: {
    'S4:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: [0, 1, 2].map(blockId) },
      correct: blockId(ctx.facts.hole), say: (id) => L().blockSay[BLOCK_SHAPES[Number(id.split('-')[1])]], pointAt: (id) => id,
    }),
    'S6:predict': (ctx) => (ctx.facts.turned >= 0 ? {
      childOnly: true, answer: { kind: 'yesno' }, correct: ctx.facts.turned === ctx.facts.tryHole, say: (yes) => L().turnSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v, f = ctx.facts;
    if (result?.type === 'S6:predict') {
      // We turn it and try: it fits, or it is another shape and goes to its own hole.
      const b = v.blocks[f.turned];
      b.turned = false;
      ctx.stage.change(blockId(f.turned), P.block(f.turned, false));
      if (f.turned === f.tryHole) {
        await dropIn(ctx, f.turned);
        await tell(ctx, 'nowFits');
      } else {
        await ctx.say(ctx.shower(), L().otherShape);
        await dropIn(ctx, f.turned);
      }
    } else {
      // The block the child picked is tried at the hole: it drops in, or it stays on top.
      const tried = result?.mine && result.value ? Number(result.value.split('-')[1]) : f.hole;
      if (tried !== f.hole) {
        await ctx.stage.move(blockId(tried), { x: holeAt(f.hole).x, y: holeAt(f.hole).y - 14 }, 450);
        const who = ctx.shower();
        await ctx.say(who, L().notHere);
        await ctx.stage.move(blockId(tried), BLOCK_AT[tried], 400);
        await ctx.say(who, L().holeIs[BLOCK_SHAPES[f.hole]]);
      } else if (!(result && ctx.agreed)) {
        await ctx.say(ctx.shower(), L().holeIs[BLOCK_SHAPES[f.hole]]);
      }
      await dropIn(ctx, f.hole);
    }
    await tell(ctx, 'restBlocks');
    await blocksIn(ctx);
  },
};

// The ball belongs under the bed (or on it, or next to it): put it there (S1 do). (Eulentour a.ball, a.ballIst,
// a.ballOhne)
events['tidy-room.ball'] = {
  async show(ctx) {
    await ctx.stage.view('wide');
    const where = ctx.pick(['under', 'under', 'on', 'next']);
    for (const id of spotIds('ball')) if (!ctx.v.spots.includes(id)) { await ctx.stage.add(id, '', BALL[id.split('-')[2]], { size: SIZE.spot, layer: 'front' }); ctx.v.spots.push(id); }
    await tell(ctx, 'ballLies');
    return { where, vars: { place: L().ballPlace[where], things: L().things.ball } };
  },
  questions: {
    'S1:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => (ctx.v.ball === 'floor' ? ['ball'] : []), targets: () => spotIds('ball'),
        until: () => ctx.v.ball !== 'floor',
        onFeed: async (_, target) => { await ballTo(ctx, target.split('-')[2], 300); },
      },
      check: () => ctx.v.ball === ctx.facts.where,
    }),
  },
  async reveal(ctx, result) {
    const v = ctx.v, { where } = ctx.facts;
    if (v.ball === 'floor') {
      await tell(ctx, 'ballPut', null, { place: L().ballPlace[where] });
      await ballTo(ctx, where);
      return;
    }
    if (v.ball === where) { await ctx.anyone(L().ballIs[where]); return; }
    await letsCheck(ctx);
    const who = ctx.shower();
    await ctx.say(who, L().ballIs[v.ball]);
    await ctx.say(who, L().ballBelongs[where]);
    await ballTo(ctx, where);
  },
};

// The teddy sits between the pillows (or in front of them): put it there (S2 do). (Eulentour a.teddy, a.teddyIst,
// a.teddyOhne)
events['tidy-room.teddy'] = {
  async show(ctx) {
    await ctx.stage.view('wide');
    const where = ctx.pick(['between', 'between', 'front']);
    for (const id of spotIds('teddy')) if (!ctx.v.spots.includes(id)) { await ctx.stage.add(id, '', TEDDY[id.split('-')[2]], { size: SIZE.spot, layer: 'front' }); ctx.v.spots.push(id); }
    await tell(ctx, 'teddyLies');
    return { where, vars: { place: L().teddyPlace[where], things: L().things.teddy } };
  },
  questions: {
    'S2:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => (ctx.v.teddy === 'floor' ? ['teddy'] : []), targets: () => spotIds('teddy'),
        until: () => ctx.v.teddy !== 'floor',
        onFeed: async (_, target) => { await teddyTo(ctx, target.split('-')[2], 300); },
      },
      check: () => ctx.v.teddy === ctx.facts.where,
    }),
  },
  async reveal(ctx) {
    const v = ctx.v, { where } = ctx.facts;
    if (v.teddy === 'floor') {
      await tell(ctx, 'teddyPut', null, { place: L().teddyPlace[where] });
      await teddyTo(ctx, where);
      return;
    }
    if (v.teddy === where) { await ctx.anyone(L().teddyIs[where]); return; }
    await letsCheck(ctx);
    const who = ctx.shower();
    await ctx.say(who, L().teddyIs[v.teddy]);
    await ctx.say(who, L().teddyBelongs[where]);
    await teddyTo(ctx, where);
  },
};

// Before hide and seek the floor is free: whatever is still lying there is put away quietly.
async function tidyAll(ctx) {
  const v = ctx.v;
  let did = false;
  if (onFloor(ctx).length) { did = true; await putAway(ctx); }
  if (v.blocks.some((b) => !b.in)) { did = true; await blocksIn(ctx); }
  if (v.ball === 'floor') { did = true; await ballTo(ctx, 'under'); }
  if (v.teddy === 'floor') { did = true; await teddyTo(ctx, 'between'); }
  if (did && !v.tidied) await tell(ctx, 'restTogether');
  v.tidied = true;
}

// The floor is free: somebody hides, and we look for them. Where is she hiding: in the chest, under the loft bed
// (S1 recognize), behind the curtain or the tent (S2 recognize)? Or is somebody's guess right (S2 check)?
// (Eulentour a.frei, a.spielen, v.spielen, v.zaehlen, v.wo, v.niemand, v.gefunden, v.ichWar, v.glaube, v.sehe,
// VERSTECKE)
const SPOT_OF = { curtain: 'behind', chest: 'in', tent: 'behind', bed: 'under' };
events['tidy-room.hide'] = {
  async show(ctx) {
    await ctx.stage.view('wide');
    const v = ctx.v;
    await tidyAll(ctx);
    await tell(ctx, 'floorFree');
    v.hider = ctx.roles.includes('guest') ? 'guest' : 'piko';
    const spot = ctx.pick(HIDEOUT_NAMES);
    v.hidden = spot;
    await tell(ctx, 'iHide', v.hider);
    const counter = ctx.roles.find((r) => r !== 'player' && r !== v.hider) ?? 'player';
    v.counter = counter;
    if (counter !== 'player') await tell(ctx, 'lookAway', counter);
    // While they count, the hider is gone in a wink: nobody sees where to (src/stage/script-stage.js, put). The
    // hider does not walk out of the room, because the hiding place is in it.
    if (counter !== 'player') await ctx.say(counter, L().countThree[0]);
    ctx.stage.put(ctx.character(v.hider), HIDE[spot], { hidden: true });
    if (counter !== 'player') for (const n of L().countThree.slice(1)) await ctx.say(counter, n);
    // Something moves where they hide (a hint, Eulentour v.sehe).
    await ctx.stage.add('wiggle', P.wiggle(), WIGGLE[spot], { size: [16, 22], layer: 'front' });
    if (counter !== 'player') await tell(ctx, 'hearSomething', counter);
    // While hiding, the hider is not in the scene: not asked, does not answer or agree (they come back when found).
    // Piko alone with the player's character stays in it (somebody has to be there), but does not agree.
    v.left = counter !== 'player';
    if (v.left) ctx.leave(v.hider);
    else ctx.claimant = v.hider;
    const guess = ctx.pick(Object.keys(SPOT_OF));
    return { spot, guess, counter, vars: { figure: ctx.name(v.hider), place: L().hidePlace[guess] } };
  },
  questions: {
    'S1:recognize': (ctx) => (['in', 'under'].includes(SPOT_OF[ctx.facts.spot]) ? {
      childOnly: true, who: ctx.v.hider, answer: { kind: 'pick', ids: Object.keys(SPOT_OF).map((s) => `hide-${s}`) },
      correct: `hide-${ctx.facts.spot}`, say: (id) => L().hideSay[id.split('-')[1]], pointAt: (id) => id,
    } : null),
    'S2:recognize': (ctx) => (SPOT_OF[ctx.facts.spot] === 'behind' ? {
      childOnly: true, who: ctx.v.hider, answer: { kind: 'pick', ids: Object.keys(SPOT_OF).map((s) => `hide-${s}`) },
      correct: `hide-${ctx.facts.spot}`, say: (id) => L().hideSay[id.split('-')[1]], pointAt: (id) => id,
    } : null),
    'S2:check': (ctx) => (ctx.facts.counter !== 'player' ? {
      childOnly: true, who: ctx.facts.counter, claim: L().iThink(ctx.name(ctx.v.hider), ctx.facts.guess),
      answer: { kind: 'yesno' }, correct: ctx.facts.guess === ctx.facts.spot, say: (yes) => L().rightSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v, f = ctx.facts;
    // Where the friends look first: where the child pointed, or the guess the child agreed with.
    let first = null;
    if (result?.mine && typeof result.value === 'string') first = result.value.split('-')[1];
    else if (result?.mine && result.type === 'S2:check' && result.value === true) first = f.guess;
    const seeker = f.counter !== 'player' ? f.counter : 'player';
    if (first && first !== f.spot) {
      await ctx.stage.walk(ctx.character(seeker), BY_HIDE[first], 900);
      if (seeker !== 'player') await ctx.say(seeker, L().nobody);
      else await ctx.say(v.hider, L().notThere);
    }
    await ctx.stage.walk(ctx.character(seeker), BY_HIDE[f.spot], 900);
    // Found: the hider comes out.
    ctx.stage.remove('wiggle');
    ctx.stage.put(ctx.character(v.hider), HIDE[f.spot]);
    await ctx.stage.walk(ctx.character(v.hider), BY_HIDE[f.spot], 700);
    await ctx.say(v.hider, L().found);
    await ctx.say(v.hider, L().iWas[f.spot]);
    if (v.left) ctx.join(v.hider, ctx.character(v.hider));
    ctx.claimant = null;
    v.found = true;
    await Promise.all(ctx.roles.map((r) => ctx.stage.walk(ctx.character(r), ROOM_STAND[r], 900)));
  },
};

// ---------- Arriving and going on

export default {
  activity: 'tidy-room',
  words: Object.fromEntries(Object.entries(LINES).map(([code, l]) => [code, l.words])),
  phrasings: PHRASINGS,
  unstaged: {},
  async begin(ctx) {
    const { stage } = ctx;
    // Two kinds of three toys for the youngest, three kinds of three later; other kinds each visit.
    const n = ['little', 'middle'].includes(ctx.plan.group) ? 2 : 3;
    const kinds = [...TOY_KINDS.keys()].map((k) => [ctx.random(), k]).sort((a, b) => a[0] - b[0]).slice(0, n).map(([, k]) => k);
    const toys = kinds.flatMap((kind, j) => [0, 1, 2].map((c) => ({ kind, colour: (c + j) % 4 })))
      .map((t) => [ctx.random(), t]).sort((a, b) => a[0] - b[0]).map(([, t], i) => ({ ...t, i, box: null }));
    // One block lies turned (sometimes two).
    const turned = [1, 2][Math.floor(ctx.random() * 2)];
    ctx.v = {
      kinds, toys, blocks: [0, 1, 2].map((s) => ({ in: false, turned: s === turned })), ball: 'floor', teddy: 'floor',
      spots: [], hider: null, hidden: null, found: false, tidied: false,
    };
    stage.backdrop();
    for (const [j, kind] of kinds.entries()) await stage.add(boxId(j), P.toybox(kind), BOX[j], { size: SIZE.toybox, layer: 'front' });
    await stage.add('shapes', P.shapebox(), SHAPES, { size: SIZE.shapebox, layer: 'front' });
    for (const s of [0, 1, 2]) await stage.add(holeId(s), '', holeAt(s), { size: [16, 14], layer: 'front' });
    for (const s of [0, 1, 2]) await stage.add(blockId(s), P.block(s, ctx.v.blocks[s].turned), BLOCK_AT[s], { size: SIZE.block, layer: 'front' });
    for (const t of toys) await stage.add(toyId(t.i), P.toy(t.kind, t.colour), TOY_AT[t.i], { size: SIZE.toy, layer: 'front' });
    await stage.add('ball', P.ball(), BALL.floor, { size: SIZE.ball, layer: 'front' });
    await stage.add('teddy', P.teddy(), TEDDY.floor, { size: SIZE.teddy, layer: 'front' });
    for (const [s, at] of Object.entries(HIDE_SPOT)) await stage.add(`hide-${s}`, '', at, { size: HIDE_SIZE[s], layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), ROOM_STAND[r], 1400 + i * 250)));
    // The player's room: a friend sees the mess, the player's character asks for help (Eulentour a.an.*).
    await talk(ctx, 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await stage.view('wide');
    await tidyAll(ctx);
    if (v.hider && !v.found) {
      if (v.left) ctx.join(v.hider, ctx.character(v.hider));
      ctx.stage.put(ctx.character(v.hider), HIDE[v.hidden]);
      await ctx.stage.walk(ctx.character(v.hider), ROOM_STAND[v.hider], 700);
    }
    // Going on (Eulentour a.ab.*, z.raus, z.rausJa).
    await goOut(ctx, () => talk(ctx, 'moveOn'));
  },
  events,
};
