// The brook as the script sees it: places in script units, which here are the stage's own units (a frame of
// 1600 × 900, the backdrop src/stage/backdrops/brook.js). The pictures come from src/stage/things.js.
import { layout, place, SLATS, BOARDS } from '../../stage/backdrops/brook.js';
import { thingPicture, THING_SIZE, PART_SLAT } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };

export { SLATS, BOARDS };
export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, { ...p }]));
export const OFF = { left: { x: L.offLeft, y: L.ground }, right: at('right') };
// A place in the railing, the same place on the plan, a cloth for sorting, the grass beside the box.
export const SLOT = Array.from({ length: SLATS }, (_, i) => at(`slat:${i}`));
export const PLAN = Array.from({ length: SLATS }, (_, i) => at(`plan:${i}`));
export const MAT = Array.from({ length: 3 }, (_, i) => at(`mat:${i}`));
export const SHELF = Array.from({ length: 6 }, (_, i) => at(`shelf:${i}`));
// Boards out of the box, each with room around it; the two boards to compare; the bundles to choose from.
export const PILE = Array.from({ length: 7 }, (_, i) => at(`pile:${i}`));
export const PAIR = [0, 1].map((i) => at(`pair:${i}`));
export const BUNDLE = Array.from({ length: 3 }, (_, i) => at(`bundle:${i}`));
// The box stands with its bottom on this line (its picture's origin is at the bottom).
export const BOX = at('box');
// The boards of the floor, and where somebody stands on each.
export const BOARD = Array.from({ length: BOARDS }, (_, i) => at(`board:${i}`));
export const ON = Array.from({ length: BOARDS }, (_, i) => at(`on:${i}`));
export const DECK = { start: at('deck:start'), middle: at('deck:middle') };
export const ACROSS = at('across');
// A slat on a cloth: the cloth's slats lie side by side.
export const onMat = (m, k) => ({ x: MAT[m].x - 24 + (k % 3) * 24, y: MAT[m].y - 4 + Math.floor(k / 3) * 8 });
// A wobbling slat stands a little askew.
export const askew = (i) => ({ x: SLOT[i].x + 8, y: SLOT[i].y + 3 });

const KIND = { box: 'bridge-box', boxOpen: 'bridge-box-open', gap: 'slat-gap', grey: 'slat-grey', mark: 'mark', board: 'board', short: 'board-short', hole: 'deck-hole' };
export const PICTURES = {
  ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, () => thingPicture(kind)])),
  slat: (c) => thingPicture('slat', c),
  // A new board from the box, lighter than the old ones of the floor.
  fresh: () => thingPicture('board-new'),
  small: (c) => thingPicture('slat-small', c),
  mat: (c) => thingPicture('mat', c),
  // A part of a pattern, as colours: [0, 1] is red, then blue.
  part: (colours) => thingPicture('slat-part', Number(colours.map((c) => c + 1).join(''))),
};
// A bundle is as wide as its slats, so neighbouring bundles never share a place to tap.
export const partSize = (colours) => [PART_SLAT * colours.length / 2 + 10, THING_SIZE['slat-part'][1]];
export const SIZE = {
  ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, THING_SIZE[kind]])),
  fresh: THING_SIZE.board, slat: THING_SIZE.slat, small: THING_SIZE['slat-small'], mat: THING_SIZE.mat, part: THING_SIZE['slat-part'],
};
