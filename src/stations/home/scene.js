// Home as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/home.js).
import { layout, place, EGGS, PILE, SEATS as SEAT_X } from '../../stage/backdrops/home.js';
import { thingPicture, THING_SIZE } from '../../stage/things.js';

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
export const HIDE = { wardrobe: at('hide:wardrobe'), curtain: at('hide:curtain'), bed: at('hide:bed') };
export const BY_HIDE = { wardrobe: at('by:wardrobe'), curtain: at('by:curtain'), bed: at('by:bed') };
// Where the hiding places are, for tapping: the wardrobe, the curtain, the curtain under the loft bed.
export const HIDE_SPOT = { wardrobe: { x: HIDE.wardrobe.x, y: HIDE.wardrobe.y - 100 }, curtain: { x: HIDE.curtain.x, y: HIDE.curtain.y - 100 }, bed: { x: HIDE.bed.x, y: HIDE.bed.y - 70 } };

export const ROOM_PICTURES = {
  toy: (kind, colour) => thingPicture('toy', kind * 10 + colour), toybox: (kind) => thingPicture('toybox', kind), shapebox: () => thingPicture('shapebox'),
  block: (shape, turned) => thingPicture('block', shape + (turned ? 10 : 0)), wiggle: () => thingPicture('wiggle'), ball: () => thingPicture('ball'), teddy: () => thingPicture('teddy'),
};
export const ROOM_SIZE = {
  toy: THING_SIZE.toy, toybox: THING_SIZE.toybox, shapebox: THING_SIZE.shapebox, block: THING_SIZE.block, ball: THING_SIZE.ball, teddy: THING_SIZE.teddy,
  hide: [70, 110], spot: [26, 22],
};
