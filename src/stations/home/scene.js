// Home as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/home.js).
import { layout, place, EGGS, PILE, SEATS as SEAT_X, STAIRS, PLATFORM } from '../../stage/backdrops/home.js';
import { Q } from '../../stage/backdrops/grid.js';
import { thingPicture, THING_SIZE, STAIR_BLOCK, stairSize } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };
const area = (name) => place(name, L);

export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, { ...p }]));
export const OFF = { left: at('left'), right: at('right') };

// ---------- The kitchen

export const RECIPE = at('recipe');
export const CARTON = [at('carton:0'), at('carton:1')];
export const BOWL = at('bowl');
export const TIN = at('tin');
export const OVEN = at('oven');
export const IN_OVEN = at('in:oven');
export const FRIDGE = at('fridge');
export const BY = { fridge: at('by:fridge'), oven: at('by:oven') };
// The eggs taken out lie in a row in front of the bowl; split between two cartons, in a heap in front of each.
export const EGG = Array.from({ length: EGGS.places }, (_, i) => at(`egg:${i}`));
export const PILE_AT = (side, j) => at(`pile:${side}:${j}`);
export const PILES = PILE.places;
// The two heaps as areas the child moves eggs between (answer kind 'split'), in script units.
export const SPLIT = (() => {
  const box = (side) => {
    const a = area(`pile:${side}:0`), b = area(`pile:${side}:${PILE.places - 1}`);
    return { x: a.x - a.rx - 6, y: a.y - 34, w: b.x + b.rx + 6 - (a.x - a.rx - 6), h: 68 };
  };
  return { left: box(0), right: box(1) };
})();

export const PICTURES = {
  egg: () => thingPicture('egg'), carton: (cap, n) => thingPicture('carton', cap * 100 + n), bowl: (yolks) => thingPicture('bowl', yolks),
  recipe: (n, numeral = false) => thingPicture('recipe', n + (numeral ? 100 : 0)), tin: (i) => thingPicture('tin', i),
};
export const SIZE = { egg: THING_SIZE.egg, carton: THING_SIZE.carton, bowl: THING_SIZE.bowl, recipe: THING_SIZE.recipe, tin: THING_SIZE.tin, oven: [70, 70] };

// ---------- The dining room

// The places at the table, filled from the middle out, so three plates stand in the middle of the table.
export const ORDER = [2, 1, 3, 0, 4];
export const PLACES = SEAT_X.length;
export const SEAT = Array.from({ length: PLACES }, (_, i) => at(`seat:${i}`));
export const DISH = Array.from({ length: PLACES }, (_, i) => at(`dish:${i}`));
export const NAPKIN = Array.from({ length: PLACES }, (_, i) => at(`napkin:${i}`));
export const SPOON = Array.from({ length: PLACES }, (_, i) => ({ r: at(`spoon:${i}:r`), l: at(`spoon:${i}:l`) }));
export const CHAIR = Array.from({ length: PLACES }, (_, i) => at(`chair:${i}`));
export const SPARE = [0, 1, 2].map((k) => at(`spare:${k}`));
export const WAIT = { guest: at('wait:guest'), piko: at('wait:piko'), player: at('wait:player') };
export const DRESSER = { dishes: at('dishes'), spoons: at('spoons'), cake: at('cake') };
export const SANDWICHES = at('sandwiches');
export const TABLE = at('table');
export const DOOR = { at: at('door'), by: at('by:door') };
export const BY_DRESSER = at('by:dresser');
export const BY_WALL = at('by:wall');

export const TABLE_PICTURES = {
  dish: (soup = false) => thingPicture('dish', soup ? 1 : 0), dishes: (n) => thingPicture('dishes', n), spoon: () => thingPicture('spoon'),
  spoons: (n) => thingPicture('spoons', n), chair: () => thingPicture('chair'), napkin: () => thingPicture('napkin'),
  sandwiches: () => thingPicture('sandwiches'), cake: (all = 0, left = 0) => thingPicture('cake', all * 100 + left), piece: () => thingPicture('piece'),
};
export const TABLE_SIZE = {
  dish: THING_SIZE.dish, dishes: THING_SIZE.dishes, spoon: THING_SIZE.spoon, spoons: THING_SIZE.spoons, chair: THING_SIZE.chair,
  napkin: [16, 16], sandwiches: THING_SIZE.sandwiches, cake: THING_SIZE.cake, piece: THING_SIZE.piece, table: [276, 30],
};

// ---------- The bedroom

export const ROOM_STAND = { piko: at('room:piko'), player: at('room:player'), guest: at('room:guest') };
export const BOX = [0, 1, 2].map((j) => at(`box:${j}`));
export const TOY_AT = Array.from({ length: 9 }, (_, i) => at(`toy:${i}`));
export const SHAPES = at('shapes');
export const BLOCK_AT = Array.from({ length: 4 }, (_, i) => at(`block:${i}`));
export const BALL = { floor: at('ball'), under: at('ball:under'), on: at('ball:on'), next: at('ball:next') };
export const TEDDY = { floor: at('teddy'), between: at('teddy:between'), front: at('teddy:front'), end: at('teddy:end') };
// The hiding places (Eulentour VERSTECKE): behind the window curtain, in the chest, behind the tent, under the loft
// bed. HIDE: where the hider stands; BY_HIDE: where somebody looking there stands; HIDE_SPOT and HIDE_SIZE: the
// hiding place as an area to tap; WIGGLE: where something moves beside it.
export const HIDEOUT_NAMES = ['curtain', 'chest', 'tent', 'bed'];
const each = (f) => Object.fromEntries(HIDEOUT_NAMES.map((h) => [h, f(h)]));
export const HIDE = each((h) => at(`hide:${h}`));
export const BY_HIDE = each((h) => at(`seek:${h}`));
export const HIDE_SPOT = each((h) => at(`hideout:${h}`));
export const HIDE_SIZE = each((h) => { const a = area(`hideout:${h}`); return [a.rx, a.ry]; });
const WIGGLE_OFF = { curtain: [-50, 50], chest: [0, -48], tent: [62, 40], bed: [66, 10] };
export const WIGGLE = each((h) => ({ x: HIDE_SPOT[h].x + WIGGLE_OFF[h][0], y: HIDE_SPOT[h].y + WIGGLE_OFF[h][1] }));

export const ROOM_PICTURES = {
  toy: (kind, colour) => thingPicture('toy', kind * 10 + colour), toybox: (kind) => thingPicture('toybox', kind), shapebox: () => thingPicture('shapebox'),
  block: (shape, turned) => thingPicture('block', shape + (turned ? 10 : 0)), wiggle: () => thingPicture('wiggle'), ball: () => thingPicture('ball'), teddy: () => thingPicture('teddy'),
};
export const ROOM_SIZE = {
  toy: THING_SIZE.toy, toybox: THING_SIZE.toybox, shapebox: THING_SIZE.shapebox, block: THING_SIZE.block, ball: THING_SIZE.ball, teddy: THING_SIZE.teddy,
  spot: [26, 22],
};

// ---------- The staircase to the platform in the jumping room

// Where the friends stand at the staircase and where they land on the jumping mat; where the fallen steps lie,
// where the friends sit up on the platform, where the blocks roll to.
export const PLAY_STAND = { piko: at('play:piko'), player: at('play:player'), guest: at('play:guest') };
export const ON_MAT = { piko: at('mat:piko'), player: at('mat:player'), guest: at('mat:guest') };
export const LIE = Array.from({ length: 5 }, (_, i) => at(`lie:${i}`));
export const SIT = { piko: at('sit:piko'), player: at('sit:player'), guest: at('sit:guest') };
export const UNDER_PLATFORM = at('under:platform');
export const BY_PLATFORM = at('by:platform');

// The staircase with n steps: the top step reaches the top of the platform, so a block is 1/n of the height; the
// steps are drawn bigger or smaller (scale s) to fit. All in script units.
//   tower(i, k)  the middle of a tower of k blocks standing at place i (0 at the bottom, by the wall)
//   on(i, k)     where somebody stands on top of it          block(i, j)   the middle of its block j (0 at the bottom)
//   slot(i)      the place i as a target, the whole height    foot          in front of the lowest step
//   top          up on the platform, beside the top step
export function stairsFor(n) {
  const h = ((STAIRS.floor - STAIRS.top) / n) * Q, s = h / STAIR_BLOCK.h, w = STAIR_BLOCK.w * s;
  const x = (i) => STAIRS.right * Q - (n - i - 0.5) * w, floor = STAIRS.floor * Q;
  return {
    n, s, h, w,
    tower: (i, k) => ({ x: x(i), y: floor - (k * h) / 2 }),
    on: (i, k) => ({ x: x(i), y: floor - k * h }),
    block: (i, j) => ({ x: x(i), y: floor - (j + 0.5) * h }),
    slot: (i) => ({ x: x(i), y: floor - (STAIRS.floor - STAIRS.top) * Q / 2 }),
    slotSize: [w / 2, ((STAIRS.floor - STAIRS.top) * Q) / 2],
    foot: { x: x(0) - w, y: STAND.player.y },
    top: { x: (PLATFORM.from + 0.7) * Q, y: PLATFORM.top * Q },
  };
}

export const STAIR_PICTURES = { stair: (colour, k, lying = false) => thingPicture('stair', (lying ? 100 : 0) + colour * 10 + k) };
export const STAIR_SIZE = { stair: stairSize, mark: (s) => [STAIR_BLOCK.w * s / 2, STAIR_BLOCK.h * s / 2] };

// ---------- Shapes from soft blocks in the jumping room

export const BASKET = [0, 1, 2, 3].map((j) => at(`basket:${j}`));
export const SOLID_AT = Array.from({ length: 8 }, (_, i) => at(`solid:${i}`));
export const ROW = Array.from({ length: 5 }, (_, i) => at(`row:${i}`));
export const SNAKE = Array.from({ length: 9 }, (_, i) => at(`snake:${i}`));
export const PLAN = Array.from({ length: 9 }, (_, i) => at(`plan:${i}`));
export const SLOPE = { base: at('slope'), top: at('slope:top'), end: at('slope:end'), away: at('slope:away') };
export const SOFT_PICTURES = {
  solid: (kind, colour, lying = false) => thingPicture('soft-solid', (lying ? 100 : 0) + kind * 10 + colour),
  basket: (kind) => thingPicture('soft-basket', kind), slope: () => thingPicture('soft-slope'),
};
export const SOFT_SIZE = { solid: THING_SIZE['soft-solid'], basket: THING_SIZE['soft-basket'], slope: THING_SIZE['soft-slope'] };
