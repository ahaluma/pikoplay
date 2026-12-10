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

export const BOARD = { x: 720, y: 360 };
export const BAG = { x: 880, y: 385 };
// The three small bags of bread Piko brought (which bag has one piece for each duck?), right of the bread bag.
export const BAGS = [{ x: 1000, y: 405 }, { x: 1110, y: 405 }, { x: 1220, y: 405 }];
// Where the friends stand: player, Piko, guest. These are the seats of the pond backdrop, so a character that
// walks there stands exactly on its seat. Off stage to the right before they arrive.
const SEATS = layout().seats;
export const STAND = [fromStage(SEATS.player), fromStage(SEATS.piko), fromStage(SEATS.guest)];
export const BANK_Y = STAND[0].y;
export const OFFSTAGE = { x: 1800, y: BANK_Y };

// A small seeded random generator for places, so the same count always looks the same within a visit.
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

// Ducks keep this much space between their middles (script units; a duck is about 90 wide), so none covers
// another and each one is easy to tap and to count.
export const GAP = 150;

// Where a duck's middle may be: the open water between the bank and the answer bar, left of the tall reeds,
// and not on the little island in the middle.
const SWIM = { x: 100, y: 470, w: 1330, h: 170 };
const ISLAND = { x: 665, y: 585, w: 140 };

// n places over the whole water (never on the island), as far from each other and from the places
// already taken as the water allows, and at least GAP apart where it fits. Best-candidate sampling: for each
// new place, many candidates are drawn and the one farthest from all others wins. Seeded, so the same visit
// looks the same. fromY: only this far from the bank or farther.
export function water(n, seed = n, taken = [], fromY = SWIM.y) {
  const r = rng(seed * 7919 + 17), out = [], all = [...taken];
  const candidate = () => {
    for (;;) {
      const c = { x: SWIM.x + r() * SWIM.w, y: fromY + r() * (SWIM.y + SWIM.h - fromY) };
      if (!(c.x > ISLAND.x && c.x < ISLAND.x + ISLAND.w && c.y > ISLAND.y)) return c;
    }
  };
  // Distance with the depth weighted a little more: rows of ducks one behind the other look crowded sooner.
  const dist = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 1.2);
  for (let i = 0; i < n; i++) {
    let best = null, bestD = -1;
    for (let k = 0; k < 80; k++) {
      const c = candidate();
      const d = all.length ? Math.min(...all.map((p) => dist(p, c))) : 1e9;
      if (d > bestD) { best = c; bestD = d; }
      if (d >= GAP * 1.6) break;
    }
    out.push(best);
    all.push(best);
  }
  // Left to right, so the friends count them in an order that is easy to follow.
  return out.sort((a, b) => a.x - b.x);
}

// Where the ducks swim when they leave: two staggered rows far out on the water, side by side.
export function farOut(n) {
  const gap = Math.min(110, 1100 / Math.max(1, n));
  return [...Array(n).keys()].map((i) => ({ x: 800 - ((n - 1) * gap) / 2 + i * gap, y: i % 2 ? 470 : 438 }));
}

// Where the ducks wait for bread: one row right at the bank, in front of the friends, side by side.
export const AT_BANK = 448;
export function atBank(n) {
  const gap = Math.min(170, 1300 / Math.max(1, n));
  return [...Array(n).keys()].map((i) => ({ x: 765 - ((n - 1) * gap) / 2 + i * gap, y: AT_BANK }));
}
// A duck that has eaten swims out again: at least this far from the bank, so the row at the bank is only
// those still waiting.
export const OUT_AGAIN = 560;

// Places on the bread board: ten places in two rows of five.
export const boardPlace = (i) => ({ x: BOARD.x - 96 + (i % 5) * 48, y: BOARD.y - 24 + Math.floor(i / 5) * 48 });

const KIND = { duck: 'duck', diving: 'duck-diving', under: 'duck-under', flying: 'duck-flying', bread: 'bread', breadBag: 'bread-bag', board: 'bread-board', bag: 'bag' };
export const PICTURES = {
  ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, (i) => thingPicture(kind, i)])),
};
// Half width and height of each picture, for tap areas and rings.
export const SIZE = { ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, THING_SIZE[kind]])) };

// ---------- The boat hire (plans/fehlende-faehigkeiten-bericht.md, G15 dividing into groups)
//
// The children from the playground wait on the bank right of the friends, side by side, or in pairs. The pedal
// boats lie at the hire off to the right and are pulled along the jetty in a row; two children sit in each.
// For the round they go out onto the water and come back.
export const BOATS = {
  wait: (i, n) => ({ x: 520 + i * Math.min(100, 760 / Math.max(1, n)), y: BANK_Y + 6 }),
  // Pair p, child j (0 or 1) of it; a child alone at the end stands a little apart.
  pair: (p, j) => ({ x: 520 + p * 170 + j * 58, y: BANK_Y + 6 }),
  boat: (b, n) => ({ x: 560 + b * Math.min(160, 860 / Math.max(1, n)), y: 500 }),
  seat: (b, n, j) => { const p = BOATS.boat(b, n); return { x: p.x + (j === 0 ? -25 : 25) + (j > 1 ? 12 : 0), y: p.y - 26 - (j > 1 ? 10 : 0) }; },
  hire: { x: 1720, y: 500 },
  out: (b, n) => ({ x: 360 + b * Math.min(180, 1000 / Math.max(1, n)), y: 650 }),
  gone: { x: 1800, y: BANK_Y + 6 },
};
export const BOAT_PICTURES = { kid: (i) => thingPicture('kid', i), boat: () => thingPicture('pedal-boat') };
export const BOAT_SIZE = { kid: THING_SIZE.kid, boat: THING_SIZE['pedal-boat'] };
