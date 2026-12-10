// The floor free to play (14a; plans/hauptaufgabe-stufen-konzept.md, home), from Eulentour H2: the toys are lying
// on the floor of the player's bedroom, and every toy goes into the box of its kind. When a toy is in a wrong box,
// the levels down help within the visit: the guest takes it out and asks where it goes, then Piko puts one into
// its box and the child shows the box for the next. The same room has two more stations, whose scenes are here
// too: hide and seek with the ball and the teddy first (14b, hide-seek.js), and the shape box (14c, shape-box.js).
//
// Nobody judges an answer. Every answer plays out: the toy the child puts in a box lies there until somebody
// notices ("That has wheels. It goes with the cars.") and moves it; a block put to a hole it does not fit stays
// on top; the ball and the teddy stay where the child put them until somebody moves them; the friends look where
// the child points, and find nobody there (docs/concept.md, "Every answer counts").
import { takeUp } from '../../play/visit.js';
import { TOY_KINDS, BLOCK_SHAPES } from '../../stage/things.js';
import { linesFor, text as storyText, talk as storyTalk } from '../story.js';
import { goOut } from './go-out.js';
import { kitchenAfter, moveOn } from './rooms.js';
import { LINES } from './tidy-lines.js';
import PHRASINGS from './tidy-phrasings.js';
import {
  OFF, ROOM_STAND, BOX, TOY_AT, SHAPES, BLOCK_AT, BALL, TEDDY, HIDE, BY_HIDE, HIDE_SPOT, HIDE_SIZE, HIDEOUT_NAMES, WIGGLE, ROOM_PICTURES as P, ROOM_SIZE as SIZE,
} from './scene.js';
import { HOLE_AT } from '../../stage/things.js';

const L = () => linesFor(LINES);

// at: what the speaker points at (src/play/visit.js, ctx.say).
const tell = (ctx, key, who = null, vars = {}, at = null) => {
  const t = storyText(ctx, LINES, key, vars);
  return who ? ctx.say(who, t, { at }) : ctx.anyone(t, undefined, { at });
};
const talk = (ctx, key, a = ctx.friend(), vars = {}) => storyTalk(ctx, LINES, key, { a, vars });
const friends = (ctx) => ctx.roles.filter((r) => r !== 'player');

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
      await ctx.say(who, ctx.pick(L().belongs[TOY_KINDS[toy.kind]]), { at: toyId(toy.i) });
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
  for (const s of [0, 1, 2]) if (!ctx.v.blocks[s].lost) await dropIn(ctx, s);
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
    await tell(ctx, 'whereTo', holder, {}, toyId(toy.i));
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
      who: ctx.facts.holder, askAt: toyId(ctx.facts.toy.i),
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
    if (!wrongBoxed(ctx).length) { await tell(ctx, 'allInBoxes'); return; }
    // Level 1: the guest takes a toy out of the wrong box and asks where it goes; the child shows a box (not scored).
    const g = guestRole(ctx), piko = pikoRole(ctx);
    await askBox(ctx, wrongBoxed(ctx)[0], g, 'guestWhere');
    // Level 2: still one in a wrong box: Piko puts one into its box, and the child shows the box for the next.
    if (wrongBoxed(ctx).length) {
      await ctx.lookTogether();
      const [first, next] = wrongBoxed(ctx);
      ctx.stage.show(toyId(first.i), true);
      await ctx.say(piko, ctx.pick(L().belongs[TOY_KINDS[first.kind]]), { at: toyId(first.i) });
      await intoBox(ctx, first, boxOf(ctx, first));
      if (next) await askBox(ctx, next, piko, 'andThis');
    }
    await checkBoxes(ctx, piko);
    await tell(ctx, 'allInBoxes');
  },
};
const wrongBoxed = (ctx) => ctx.v.toys.filter((t) => t.box !== null && t.box !== boxOf(ctx, t));
const guestRole = (ctx) => (ctx.roles.includes('guest') ? 'guest' : ctx.friend());
const pikoRole = (ctx) => (ctx.roles.includes('piko') ? 'piko' : ctx.friend());
// Somebody takes the toy out and holds it up: the child shows the box, and the toy goes in there.
async function askBox(ctx, toy, who, key) {
  ctx.stage.show(toyId(toy.i), true);
  toy.box = null;
  await ctx.stage.move(toyId(toy.i), { x: TOY_AT[0].x + 40, y: TOY_AT[0].y - 60 }, 400);
  await tell(ctx, key, who, {}, toyId(toy.i));
  const picked = await ctx.stage.answer({ kind: 'pick', ids: ctx.v.kinds.map((_, j) => boxId(j)), wait: 15000 });
  const j = picked ? Number(String(picked).split('-')[1]) : boxOf(ctx, toy);
  if (picked) { await ctx.say('player', L().toBox[kindName(ctx, j)]); await ctx.say(pikoRole(ctx), takeUp(ctx, picked)); }
  await intoBox(ctx, toy, j);
}

// The blocks go into the shape box (14c): which block fits into this hole (S4 recognize)? It does not fit: will it
// fit if we turn it (S6 predict)? (Eulentour a.box, a.welcherKlotz, a.form.*, a.passtNicht, a.drehen, a.jetztPasst)
// The levels down are help within the visit: a block that does not fit stays on top, and the guest says so; the
// child tries another. Still not: Piko says what the hole looks like and turns the block once, the child puts it in.
const blocksLeft = (ctx) => [0, 1, 2].filter((s) => !ctx.v.blocks[s].in && !ctx.v.blocks[s].lost);
events['shape-box.shapes'] = {
  async show(ctx) {
    await ctx.stage.view('floor');
    await tell(ctx, 'blocksBox');
    const free = blocksLeft(ctx);
    const hole = free[Math.floor(ctx.random() * free.length)];
    // For "will it fit if we turn it": a turned block held to a hole, mostly its own.
    const turned = ctx.v.blocks.findIndex((b) => b.turned && !b.in && !b.lost);
    const others = free.filter((x) => x !== turned);
    const tryHole = turned >= 0 && (ctx.random() < 0.7 || !others.length) ? turned : others[Math.floor(ctx.random() * others.length)];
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
      await tell(ctx, 'thisHole', null, {}, holeId(f.hole));
    }
  },
  questions: {
    'S4:recognize': (ctx) => ({
      answer: { kind: 'pick', ids: blocksLeft(ctx).map(blockId) },
      correct: blockId(ctx.facts.hole), say: (id) => L().blockSay[BLOCK_SHAPES[Number(id.split('-')[1])]], pointAt: (id) => id,
    }),
    'S6:predict': (ctx) => (ctx.facts.turned >= 0 ? {
      childOnly: true, answer: { kind: 'yesno' }, correct: ctx.facts.turned === ctx.facts.tryHole, say: (yes) => L().turnSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v, f = ctx.facts;
    const piko = pikoRole(ctx), g = guestRole(ctx);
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
      let tried = result?.mine && result.value ? Number(result.value.split('-')[1]) : f.hole;
      if (tried !== f.hole) {
        // Level 1: it stays on top, the guest says it does not fit, and the child picks another (not scored).
        await tryAt(ctx, tried, f.hole);
        await tell(ctx, 'guestNoFit', g);
        await ctx.stage.move(blockId(tried), BLOCK_AT[tried], 400);
        const again = await ctx.stage.answer({ kind: 'pick', ids: blocksLeft(ctx).filter((x) => x !== tried).map(blockId), wait: 15000 });
        tried = again ? Number(String(again).split('-')[1]) : f.hole;
        if (again) { await ctx.say('player', L().blockSay[BLOCK_SHAPES[tried]]); await ctx.say(piko, takeUp(ctx, again)); }
        if (tried !== f.hole) {
          // Level 2: Piko says what the hole looks like, and the right block goes in.
          await tryAt(ctx, tried, f.hole);
          await ctx.lookTogether();
          await ctx.stage.move(blockId(tried), BLOCK_AT[tried], 400);
          await ctx.say(piko, L().holeIs[BLOCK_SHAPES[f.hole]]);
        }
      } else if (!(result && ctx.agreed)) {
        await ctx.say(ctx.shower(), L().holeIs[BLOCK_SHAPES[f.hole]]);
      }
      // A turned block does not drop in at once: Piko turns it once, and the child puts it in.
      if (v.blocks[f.hole].turned) {
        await tryAt(ctx, f.hole, f.hole);
        await tell(ctx, 'guestNoFit', g);
        await tell(ctx, 'iTurn', piko);
        v.blocks[f.hole].turned = false;
        ctx.stage.change(blockId(f.hole), P.block(f.hole, false));
        await ctx.stage.answer({ kind: 'feed', wait: 15000, things: () => (v.blocks[f.hole].in ? [] : [blockId(f.hole)]), targets: () => [holeId(f.hole)], until: () => v.blocks[f.hole].in, onFeed: async () => { await dropIn(ctx, f.hole); } });
      }
      await dropIn(ctx, f.hole);
    }
    await tell(ctx, 'restBlocks');
    await blocksIn(ctx);
  },
};
async function tryAt(ctx, s, hole) {
  await ctx.stage.move(blockId(s), { x: holeAt(hole).x, y: holeAt(hole).y - 14 }, 450);
}

// The level up (14c, from 5): the block with four corners is lost, but two halves lie under the bed. Do two
// triangles fit together into the hole with four corners (S5 check, the guest claims)? Put them in (S5 do).
const halfId = (k) => `half-${k}`;
const halfSpot = (k) => `halfspot-${k}`;
async function halfIn(ctx, k, ms = 350) {
  const v = ctx.v;
  if (v.halves[k]) return;
  v.halves[k] = true;
  ctx.stage.change(halfId(k), P.block(3, k === 1));
  await ctx.stage.move(halfId(k), holeAt(2), ms);
}
events['shape-box.square'] = {
  async show(ctx) {
    const v = ctx.v;
    await ctx.stage.view('floor');
    await tell(ctx, 'squareLost', guestRole(ctx), {}, holeId(2));
    for (const k of [0, 1]) if (!v.halvesOut) await ctx.stage.add(halfId(k), P.block(3, false), BLOCK_AT[2 + k], { size: SIZE.block, layer: 'front' });
    v.halvesOut = true;
    await tell(ctx, 'twoHalves', pikoRole(ctx));
    // The guest claims they fit, or that they never do; right about half the time.
    const fits = ctx.guestRight();
    return { fits, vars: { things: L().things.halves } };
  },
  async prepare(ctx, type) {
    if (type !== 'S5:do') return;
    for (const k of [0, 1]) if (!ctx.v.spots.includes(halfSpot(k))) { await ctx.stage.add(halfSpot(k), '', holeAt(2), { size: [14, 14], layer: 'front' }); ctx.v.spots.push(halfSpot(k)); }
  },
  questions: {
    'S5:do': (ctx) => ({
      answer: {
        kind: 'feed', things: () => [0, 1].filter((k) => !ctx.v.halves[k]).map(halfId), targets: () => [0, 1].filter((k) => !ctx.v.halves[k]).map(halfSpot),
        until: () => ctx.v.halves.every(Boolean),
        onFeed: async (id) => { await halfIn(ctx, Number(id.split('-')[1]), 250); },
      },
      check: () => ctx.v.halves.every(Boolean),
    }),
    'S5:check': (ctx) => (ctx.roles.includes('guest') ? {
      // "They fit together" is right; "they never fit" is the guest's mistake.
      who: 'guest', claim: ctx.facts.fits ? L().halvesFitClaim : L().halvesNeverClaim, answer: { kind: 'yesno' }, correct: ctx.facts.fits, say: (yes) => L().rightSay(yes),
    } : null),
  },
  async reveal(ctx, result) {
    const v = ctx.v;
    for (const id of v.spots.filter((x) => x.startsWith('halfspot-'))) ctx.stage.remove(id);
    v.spots = v.spots.filter((x) => !x.startsWith('halfspot-'));
    const byHand = result?.mine && result.type === 'S5:do' && v.halves.every(Boolean);
    if (!byHand) {
      // We try it: one half, then the other.
      await tell(ctx, 'tryHalves', pikoRole(ctx));
      for (const k of [0, 1]) await halfIn(ctx, k);
    }
    await ctx.say(pikoRole(ctx), ctx.pick(L().halvesResult));
    if (result?.type === 'S5:check' && !ctx.facts.fits) await tell(ctx, 'halvesMistake', 'guest');
    v.squareDone = true;
  },
};

// The ball belongs under the bed (or on it, or next to it): put it there (S1 do). (Eulentour a.ball, a.ballIst,
// a.ballOhne)
events['hide-seek.ball'] = {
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
    await ctx.lookTogether();
    const who = ctx.shower();
    await ctx.say(who, L().ballIs[v.ball]);
    await ctx.say(who, L().ballBelongs[where]);
    await ballTo(ctx, where);
  },
};

// The teddy sits between the pillows (or in front of them): put it there (S2 do). (Eulentour a.teddy, a.teddyIst,
// a.teddyOhne)
events['hide-seek.teddy'] = {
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
    await ctx.lookTogether();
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
  if (v.blocks.some((b) => !b.in && !b.lost)) { did = true; await blocksIn(ctx); }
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
events['hide-seek.hide'] = {
  async show(ctx) {
    await ctx.stage.view('wide');
    const v = ctx.v;
    await tidyAll(ctx);
    await tell(ctx, 'floorFree');
    v.hider = ctx.roles.includes('guest') ? 'guest' : 'piko';
    const spot = ctx.pick(HIDEOUT_NAMES);
    v.hidden = spot;
    await tell(ctx, 'iHide', v.hider);
    const counter = (ctx.roles.includes('piko') && v.hider !== 'piko' ? 'piko' : ctx.roles.find((r) => r !== 'player' && r !== v.hider)) ?? 'player';
    v.counter = counter;
    if (counter !== 'player') await tell(ctx, 'lookAway', counter);
    // While they count, the hider is gone in a wink: nobody sees where to (src/stage/script-stage.js, put). The
    // hider does not walk out of the room, because the hiding place is in it.
    // We count to ten together (14b, level 1): the counter counts aloud, and the child counts along.
    if (counter !== 'player') await ctx.say(counter, L().countTen[0]);
    ctx.stage.put(ctx.character(v.hider), HIDE[spot], { hidden: true });
    if (counter !== 'player') for (const n of L().countTen.slice(1)) await ctx.say(counter, n);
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
    const lookIn = async (where) => {
      await ctx.stage.walk(ctx.character(seeker), BY_HIDE[where], 900);
      if (seeker !== 'player') await ctx.say(seeker, L().nobody);
      else await ctx.say(v.hider, L().notThere);
    };
    if (first && first !== f.spot) {
      await lookIn(first);
      // Level 2: only two places are left to choose from, where something moved and one more; the child picks
      // one (not scored), and we look there.
      const other = ctx.pick(Object.keys(SPOT_OF).filter((x) => x !== f.spot && x !== first));
      const two = ctx.random() < 0.5 ? [f.spot, other] : [other, f.spot];
      const asker = ctx.roles.includes('piko') && v.hider !== 'piko' ? 'piko' : seeker;
      await ctx.say(asker, L().twoPlaces(ctx.name(v.hider), two[0], two[1]), { at: { a: `hide-${two[0]}`, b: `hide-${two[1]}` } });
      const picked = await ctx.stage.answer({ kind: 'pick', ids: two.map((x) => `hide-${x}`), wait: 15000 });
      const second = picked ? String(picked).split('-')[1] : null;
      if (second) { await ctx.say('player', L().hideSay[second]); await ctx.say(asker === 'player' ? ctx.friend() : asker, takeUp(ctx, second)); }
      if (second && second !== f.spot) await lookIn(second);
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
    // Three stations play in this room (14a toys, 14b hide and seek with the ball and the teddy, 14c the shape box):
    // only the things of the station played lie on the floor, the rest are in their places already.
    const own = ctx.plan?.activity ?? 'tidy-room';
    if (own !== 'tidy-room') for (const t of toys) t.box = kinds.indexOf(t.kind);
    const hide = own === 'hide-seek';
    // The level up of the shape box (from 5): the block with four corners is lost, and two halves fill its hole.
    const lost = own === 'shape-box' && !['little', 'middle'].includes(ctx.plan?.group);
    ctx.v = {
      kinds, toys, blocks: [0, 1, 2].map((s) => ({ in: own !== 'shape-box', turned: s === (lost ? 1 : turned), lost: lost && s === 2 })),
      halves: [false, false], halvesOut: false, squareDone: false,
      ball: hide ? 'floor' : 'under', teddy: hide ? 'floor' : 'between',
      spots: [], hider: null, hidden: null, found: false, tidied: false,
    };
    stage.backdrop();
    for (const [j, kind] of kinds.entries()) await stage.add(boxId(j), P.toybox(kind), BOX[j], { size: SIZE.toybox, layer: 'front' });
    await stage.add('shapes', P.shapebox(), SHAPES, { size: SIZE.shapebox, layer: 'front' });
    for (const s of [0, 1, 2]) await stage.add(holeId(s), '', holeAt(s), { size: [16, 14], layer: 'front' });
    for (const s of [0, 1, 2]) if (!ctx.v.blocks[s].in && !ctx.v.blocks[s].lost) await stage.add(blockId(s), P.block(s, ctx.v.blocks[s].turned), BLOCK_AT[s], { size: SIZE.block, layer: 'front' });
    for (const t of toys) {
      await stage.add(toyId(t.i), P.toy(t.kind, t.colour), t.box === null ? TOY_AT[t.i] : BOX[t.box], { size: SIZE.toy, layer: 'front' });
      if (t.box !== null) stage.show(toyId(t.i), false);
    }
    await stage.add('ball', P.ball(), BALL[ctx.v.ball], { size: SIZE.ball, layer: 'front' });
    await stage.add('teddy', P.teddy(), TEDDY[ctx.v.teddy], { size: SIZE.teddy, layer: 'front' });
    for (const [s, at] of Object.entries(HIDE_SPOT)) await stage.add(`hide-${s}`, '', at, { size: HIDE_SIZE[s], layer: 'front' });
    for (const r of ctx.roles) await stage.addCharacter(ctx.character(r), OFF.left, r, { standing: true });
    await Promise.all(ctx.roles.map((r, i) => stage.walk(ctx.character(r), ROOM_STAND[r], 1400 + i * 250)));
    // The player's room: a friend sees the mess, the player's character asks for help (Eulentour a.an.*). For hide
    // and seek only the ball and the teddy lie about.
    await talk(ctx, own === 'hide-seek' ? 'arrivePlay' : own === 'shape-box' ? 'arriveBlocks' : 'arrive');
  },
  async end(ctx) {
    const { stage, v } = ctx;
    await stage.view('wide');
    await tidyAll(ctx);
    // The lost block's hole: the two halves go in quietly, if that was not played.
    if (v.blocks[2].lost && !v.squareDone) {
      if (!v.halvesOut) for (const k of [0, 1]) await stage.add(halfId(k), P.block(3, false), BLOCK_AT[2 + k], { size: SIZE.block, layer: 'front' });
      v.halvesOut = true;
      for (const k of [0, 1]) await halfIn(ctx, k, 200);
    }
    if (v.hider && !v.found) {
      if (v.left) ctx.join(v.hider, ctx.character(v.hider));
      ctx.stage.put(ctx.character(v.hider), HIDE[v.hidden]);
      await ctx.stage.walk(ctx.character(v.hider), ROOM_STAND[v.hider], 700);
    }
    // Every visit plays in two rooms at least (src/stations/home/rooms.js): on to the kitchen for a drink, and
    // going on from there (Eulentour a.ab.*, z.raus, z.rausJa).
    await kitchenAfter(ctx);
    await goOut(ctx, () => moveOn(ctx));
  },
  events: { 'tidy-room.toys': events['tidy-room.toys'] },
};

// The other two stations of the room (src/stations/home/hide-seek.js, shape-box.js) take their events from here.
export const ROOM_EVENTS = events;
