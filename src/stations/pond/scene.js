// The pond as the script sees it: places in script units, a frame of 1600 × 900 with the water from 60 to
// 1540 and the bank at the top. The stage shows them on the pond backdrop taken over from Eulentour
// (src/stage/backdrops/pond.js): toStage() maps script units onto it with one uniform scale, so pictures and
// the places on them keep their proportions. The pictures come from src/stage/things.js.
//
// Places: everything is { x, y } in script units; ducks are about 70 wide.
import { layout, WATER as POND_WATER } from '../../stage/backdrops/pond.js';
import { Q } from '../../stage/backdrops/grid.js';
import { thingPicture, THING_SIZE } from '../../stage/things.js';

export const WATER = { x: 60, y: 430, w: 1480, h: 330 };
// One script unit on the stage, and where the script's water lies on the painted water.
export const SCALE = (POND_WATER.w * Q) / WATER.w;
export const toStage = (p) => ({ x: POND_WATER.x * Q + (p.x - WATER.x) * SCALE, y: POND_WATER.y * Q + (p.y - WATER.y) * SCALE });
export const fromStage = (p) => ({ x: WATER.x + (p.x - POND_WATER.x * Q) / SCALE, y: WATER.y + (p.y - POND_WATER.y * Q) / SCALE });

// The two bays, left and right of the little island with the reeds; they stay above the answer bar.
export const BAYS = {
  left: { x: 90, y: 465, w: 560, h: 240 },
  right: { x: 880, y: 465, w: 500, h: 240 },
};
export const REEDS = { x: 1520, y: 605 };
export const BOARD = { x: 720, y: 360 };
export const BAG = { x: 880, y: 385 };
// Where the friends stand: player, Piko, guest. These are the seats of the pond backdrop, so a character that
// walks there stands exactly on its seat. Off stage to the right before they arrive.
const SEATS = layout().seats;
export const STAND = [fromStage(SEATS.player), fromStage(SEATS.piko), fromStage(SEATS.guest)];
export const BANK_Y = STAND[0].y;
export const OFFSTAGE = { x: 1800, y: BANK_Y };
export const FAR = { x: 760, y: 455 };

// A small seeded random generator for places, so the same count always looks the same within a visit.
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

// n places spread over a region, with space between them (no duck covers another).
export function spread(n, region = BAYS.left, seed = n) {
  const r = rng(seed * 7919 + region.x), out = [];
  const cols = Math.max(1, Math.ceil(Math.sqrt((n * region.w) / region.h)));
  const rows = Math.max(1, Math.ceil(n / cols));
  const cw = region.w / cols, ch = region.h / rows;
  const cells = [...Array(cols * rows).keys()];
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  for (const c of cells.slice(0, n).sort((a, b) => a - b)) {
    const cx = c % cols, cy = Math.floor(c / cols);
    out.push({ x: region.x + (cx + 0.5) * cw + (r() - 0.5) * cw * 0.35, y: region.y + (cy + 0.5) * ch + (r() - 0.5) * ch * 0.3 });
  }
  return out;
}

// n places over the whole water, both bays (never on the island).
export function water(n, seed = n) {
  const left = Math.round((n * BAYS.left.w) / (BAYS.left.w + BAYS.right.w));
  return [...spread(left, BAYS.left, seed), ...spread(n - left, BAYS.right, seed + 1)];
}

// n places in a row, from x to the right (the first is at x).
export const row = (n, { x = 300, y = 560, gap = 90 } = {}) => [...Array(n).keys()].map((i) => ({ x: x + i * gap, y }));
// n places close together in a small cluster.
export const cluster = (n, { x = 560, y = 600 } = {}) => spread(n, { x: x - 30 - n * 9, y: y - 40, w: 60 + n * 18, h: 80 }, n + 3);
// Places hidden behind the reeds.
export const behindReeds = (n) => [...Array(n).keys()].map((i) => ({ x: REEDS.x - 20 + (i % 3) * 18, y: REEDS.y - 50 + Math.floor(i / 3) * 34 }));
// Places on the bread board: ten places in two rows of five.
export const boardPlace = (i) => ({ x: BOARD.x - 96 + (i % 5) * 48, y: BOARD.y - 24 + Math.floor(i / 5) * 48 });

const heap = (n) => [...Array(n).keys()].map((i) => `<g transform="translate(${(i % 3) * 26 - 26} ${-Math.floor(i / 3) * 18})">${thingPicture('bread')}</g>`).join('');

const KIND = { duck: 'duck', mother: 'mother-duck', duckling: 'duckling', diving: 'duck-diving', flying: 'duck-flying', bread: 'bread', board: 'bread-board', bag: 'bag' };
export const PICTURES = {
  ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, () => thingPicture(kind)])),
  heap3: () => heap(3), heap4: () => heap(4), heap5: () => heap(5),
};
// Half width and height of each picture, for tap areas and rings.
export const SIZE = { ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, THING_SIZE[kind]])), heap3: [60, 40], heap4: [60, 50], heap5: [60, 50] };

// The tap areas of the two bays, for "which side" answers.
export const bayArea = (side) => BAYS[side];
