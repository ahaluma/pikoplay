// Home as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/home.js).
import { layout, place, EGGS, PILE } from '../../stage/backdrops/home.js';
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
