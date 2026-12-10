// The meadow as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/meadow.js).
import { layout, place, SPOT_COUNT, BRANCH_COUNT, SHED, TREE } from '../../stage/backdrops/meadow.js';
import { animalPicture, ANIMAL_SIZE } from '../../stage/animals.js';
import { thingPicture, THING_SIZE } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };
const area = (name) => { const p = place(name, L); return { at: { x: p.x, y: p.y }, size: [p.rx, p.ry] }; };

export const OFF = { left: at('left'), right: at('right') };
export const STAND = { piko: at('stand:piko'), player: at('stand:player'), guest: at('stand:guest') };
export const SPOTS = Array.from({ length: SPOT_COUNT }, (_, i) => at(`spot:${i}`));
export const BRANCHES = Array.from({ length: BRANCH_COUNT }, (_, i) => at(`branch:${i}`));
export const DOOR = at('door');
export const BEHIND = { shed: at('behind:shed'), tree: at('behind:tree') };
export const SKY = { left: at('sky:left'), right: at('sky:right') };
// Where somebody coming waits in sight before stepping onto the meadow: in the shed's door, or up in the sky.
export const WAITING = (kind, i = 0) => (kind === 'blackbirds' ? { x: 1020 + i * 48, y: 52 + (i % 2) * 22 } : { x: DOOR.x + i * 22, y: DOOR.y + i * 6 });
// The places a script points at or the child moves things to (invisible things on the stage).
export const MARKS = { door: area('door'), tree: area('tree'), meadow: area('meadow'), waiting: area('waiting') };
// Where the apple or the blueberries somebody brought lies: on the top rail of the fence, nearest the friends.
export const ON_FENCE = { x: 5.3 * 60, y: at('rail:0').y };
// Where the friends stand when they go over to the signpost at the left end of the path, in front of it.
export const BY_SIGNPOST = { piko: at('post:piko'), player: at('post:player'), guest: at('post:guest') };

// The farmer's chalk lines on the shed wall, left of the door.
export const TALLY = { x: (SHED.left + 0.95) * 60, y: (SHED.ground - 1.35) * 60 };

export const PICTURES = {
  tally: (n) => thingPicture('tally', n),
  animal: (kind, opts) => animalPicture(kind, opts),
  gift: (kind) => thingPicture(kind === 'blackbirds' ? 'berries' : 'whole-apple'),
};
export const SIZE = { tally: THING_SIZE.tally, animal: (kind) => ANIMAL_SIZE[kind], gift: (kind) => THING_SIZE[kind === 'blackbirds' ? 'berries' : 'whole-apple'] };

// ---------- Feeding at the fence (plans/crossroads-teacher-report.md, B)
//
// Every animal gets one piece of the apple (one berry on a blackbird day): the pieces lie on the top rail of the
// fence, side by side, and the animals come up to the fence, each in front of a piece. Cows are big, so their
// places are further apart.
const RAIL_Y = place('rail:0', L).y;
const GAP = { sheep: 1.35, cows: 1.85, blackbirds: 1.2 };
const FIRST = 6.4;
export const FEED_PLACES = (kind) => Math.floor((18.6 - FIRST) / (GAP[kind] ?? 1.35)) + 1;
export const ON_RAIL = (kind, i) => ({ x: (FIRST + i * (GAP[kind] ?? 1.35)) * 60, y: RAIL_Y + 2 });
export const AT_FENCE = (kind, i) => ({ x: (FIRST + i * (GAP[kind] ?? 1.35)) * 60, y: RAIL_Y + (kind === 'blackbirds' ? 44 : 58) });
// Where the child puts the pieces: the whole top rail, as one place with a generous pull (an invisible thing).
export const RAIL = { at: { x: ((FIRST + 18.6) / 2) * 60, y: RAIL_Y }, size: [((18.6 - FIRST) / 2) * 60 + 40, 34] };
export const FOOD = (kind) => thingPicture(kind === 'blackbirds' ? 'blueberry' : 'apple');
export const FOOD_SIZE = [16, 16];

// Where the ones that were hidden get their pieces (B5): on the grass in front of the shed's corner, or under the
// tree for the blackbirds, side by side. The animal stands just behind its piece, its head over it.
const HIDE_FIRST = { sheep: SHED.left + 0.6, cows: SHED.left + 0.8, blackbirds: TREE.x + 0.6 };
const HIDE_STEP = (kind) => (kind === 'blackbirds' ? -(GAP.blackbirds) : (GAP[kind] ?? 1.35));
export const HIDE_PLACES = 5;
export const BY_HIDEOUT = (kind, i) => ({ x: (HIDE_FIRST[kind] + i * HIDE_STEP(kind)) * 60, y: (SHED.ground + 0.2) * 60 });
export const AT_HIDEOUT = (kind, i) => { const p = BY_HIDEOUT(kind, i); return { x: p.x + (kind === 'blackbirds' ? 14 : 26), y: p.y - 6 }; };

// ---------- The race to the tree (plans/fehlende-faehigkeiten-bericht.md, N3)
//
// The start line on the path at the left: the runners stand side by side. The finish is on the path level with the
// tree. The stones lie in a row on the front edge of the path,
// right of the start line, one for each number; the farmer stands right of them with his flag.
const PATH_Y = at('stand:player').y;
export const RACE = {
  start: (i) => ({ x: (2.4 + i * 1.35) * 60, y: PATH_Y }),
  finish: (i) => ({ x: (15.0 + i * 1.35) * 60, y: PATH_Y }),
  half: (i) => ({ x: (8.4 + i * 1.35) * 60, y: PATH_Y }),
  stone: (k, n) => ({ x: (6.0 + k * (n > 5 ? 0.6 : 0.9)) * 60, y: PATH_Y + 26 }),
  farmer: { x: 12.9 * 60, y: PATH_Y },
  flag: { x: 12.9 * 60 + 40, y: PATH_Y - 40 },
};
export const RACE_PICTURES = { pebble: (lit) => thingPicture('pebble', lit ? 1 : 0), flag: () => thingPicture('flag') };
export const RACE_SIZE = { pebble: THING_SIZE.pebble, flag: THING_SIZE.flag };

// ---------- The eggs in the hen house (plans/fehlende-faehigkeiten-bericht.md, N14)
//
// Two nests on the grass right of the shed: the eggs lie open in the left one, a hen sits on the right one. The
// farmer's egg carton stands on the top rail of the fence; the eggs go into its places one by one. For the cake,
// the farmer's basket with the eggs of the week stands on the grass further right.
const NEST_Y = 6.7 * 60;
export const EGGS = {
  nest: [{ x: 5.9 * 60, y: NEST_Y }, { x: 9.8 * 60, y: NEST_Y }],
  // Egg k of `count` in nest j: up to four in a row, a second row behind.
  inNest: (j, k, count) => {
    const row = Math.floor(k / 4), inRow = Math.min(4, count - row * 4), c = k % 4;
    return { x: EGGS.nest[j].x + (c - (inRow - 1) / 2) * 22, y: NEST_Y - 6 - row * 13 };
  },
  hen: { x: 9.8 * 60, y: NEST_Y - 22 },
  henAside: { x: 11.6 * 60, y: NEST_Y - 26 },
  carton: { x: 10.4 * 60, y: at('rail:0').y - 6 },
  basket: { x: 14.2 * 60, y: NEST_Y },
  inBasket: (k) => ({ x: 14.2 * 60 + ((k % 5) - 2) * 15, y: NEST_Y - 12 - Math.floor(k / 5) * 11 }),
  farmer: { x: STAND.guest.x + 130, y: STAND.guest.y },
};
export const EGG_PICTURES = {
  egg: () => thingPicture('egg'), nest: (wide) => thingPicture('nest', wide ? 1 : 0), hen: (standing) => thingPicture('hen', standing ? 1 : 0),
  carton: (cap) => thingPicture('carton', cap * 100), ring: () => thingPicture('keep-ring'), basket: () => thingPicture('basket'),
};
export const EGG_SIZE = { egg: THING_SIZE.egg, nest: THING_SIZE.nest, hen: THING_SIZE.hen, carton: THING_SIZE.carton, ring: THING_SIZE['keep-ring'], basket: THING_SIZE.basket };
