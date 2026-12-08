// Home: the house of the player's character (docs/station-plans.md, home), on the grid every backdrop shares.
// This file does not touch the DOM. Each activity shows its room; for now the kitchen, where the cake is baked
// (the dining table and the bedroom come with their activities).
//
// The kitchen: a warm wall with a window, a shelf and a clock; the fridge on the left, the counter with the sink
// and the oven on the right. In front stands the big kitchen table, seen a little from above, so things lie on
// it in two rows: at the back the recipe, the egg cartons, the bowl and the cake tin; in front the eggs. The
// friends stand behind the table, so only their upper half shows above it, as if they stood at it.
import { Q, WIDTH, views } from './grid.js';

const WALL = 4.3, GROUND = 4.6;
const SCALE = 0.7;
// Where the friends stand behind the table, in fields.
const ROW = { piko: 5.0, player: 9.4, guest: 13.6 };
// The table top (seen from above, a little), its front edge and the legs, in fields.
export const TABLE = { from: 3.0, to: 16.8, top: 4.3, front: 5.45, edge: 5.8, legs: 7.4 };
// The fridge on the left, the oven on the right, the counter with the sink in between at the back.
export const FRIDGE = { from: 0.2, to: 2.3, top: 1.0, bottom: 4.85 };
export const OVEN = { from: 17.3, to: 19.7, top: 2.7, bottom: 4.85 };
const COUNTER = { from: 12.4, to: 16.9, top: 3.35 };
// The things on the table: at the back (y 4.45) and in front (y 5.1).
const BACK = 4.45, FRONT = 5.1, STEP = 0.45;
export const SPOTS = {
  recipe: { x: 3.55, y: 4.25 }, 'carton:0': { x: 5.9, y: BACK }, 'carton:1': { x: 8.9, y: BACK },
  bowl: { x: 12.3, y: 4.4 }, tin: { x: 15.0, y: BACK }, oven: { x: (OVEN.from + OVEN.to) / 2, y: 3.85 },
  fridge: { x: (FRIDGE.from + FRIDGE.to) / 2, y: 2.9 }, 'in:oven': { x: (OVEN.from + OVEN.to) / 2, y: 4.05 },
  'by:fridge': { x: 2.9, y: GROUND }, 'by:oven': { x: 16.7, y: GROUND },
};
// Eggs taken out of the carton lie in a row in front; split between two cartons, in two heaps in front of them.
export const EGGS = { from: 10.6, places: 10 };
export const PILE = { from: [3.85, 7.35], places: 7 };

export function layout() {
  const y = GROUND * Q;
  return {
    id: 'home', scale: SCALE, width: WIDTH * Q, ground: y, horizon: WALL * Q, bubbleScale: 0.5,
    seats: Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }])),
    offLeft: -9 * Q, offRight: 29 * Q,
  };
}

const field = (x, y, rx = 0.4, ry = 0.3) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// A place in the kitchen as { x, y, rx, ry }, or null.
//   'recipe', 'carton:0', 'carton:1', 'bowl', 'tin'   things at the back of the table
//   'egg:3'     the fourth egg in the row in front      'pile:1:2'  the third egg in front of the second carton
//   'oven', 'in:oven', 'fridge'                         the oven, inside it, the fridge
//   'by:fridge', 'by:oven'                               standing there
//   'stand:player'  standing behind the table             'left', 'right'   outside the picture
export const PLACES = ['recipe', 'carton', 'bowl', 'tin', 'egg', 'pile', 'oven', 'in', 'fridge', 'by', 'stand', 'left', 'right'];
export function place(name, L) {
  const parts = String(name).split(':');
  const [a, b, c] = parts, i = Number(b), j = Number(c);
  if (a === 'pile') {
    if (parts.length !== 3 || ![0, 1].includes(i) || !Number.isInteger(j) || j < 0 || j >= PILE.places) return null;
    return field(PILE.from[i] + j * STEP, FRONT, 0.2, 0.26);
  }
  if (parts.length > 2) return null;
  if (a === 'egg') return Number.isInteger(i) && i >= 0 && i < EGGS.places ? field(EGGS.from + i * STEP, FRONT, 0.2, 0.26) : null;
  if (a === 'stand') return ROW[b] === undefined ? null : field(ROW[b], GROUND, 0.6, 0.4);
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: GROUND * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  const spot = SPOTS[name];
  return spot ? field(spot.x, spot.y) : null;
}

export const LAYER = {};

// The wall with a window, a shelf with jars and a clock; the floor.
function room() {
  const w = WALL * Q;
  let planks = '';
  for (let x = -600; x < 1800; x += 90) planks += `<path d="M${x} ${w} L${x - 260} ${9 * Q + 200}" stroke="#b98a55" stroke-width="3" opacity=".45"/>`;
  let stripes = '';
  for (let x = -600; x < 1800; x += 48) stripes += `<rect x="${x}" y="-600" width="18" height="${w + 600}" fill="#f2dfb5" opacity=".6"/>`;
  return `<rect x="-6000" y="-6000" width="12000" height="${w + 6000}" fill="#f8e8c4"/>${stripes}
  <rect x="-6000" y="${w}" width="12000" height="9000" fill="#d9a86c"/>${planks}
  <rect x="-6000" y="${w - 10}" width="12000" height="14" fill="#c48d55"/>
  <g transform="translate(${8.3 * Q} ${0.55 * Q})"><rect x="0" y="0" width="${3.4 * Q}" height="${2.1 * Q}" rx="8" fill="#9fd8ff" stroke="#fffaf0" stroke-width="10"/>
    <path d="M${1.7 * Q} 0 V${2.1 * Q} M0 ${1.05 * Q} H${3.4 * Q}" stroke="#fffaf0" stroke-width="8"/>
    <path d="M-16 -8 Q20 ${1.1 * Q} -6 ${2.3 * Q} H-30 V-8Z M${3.4 * Q + 16} -8 Q${3.4 * Q - 20} ${1.1 * Q} ${3.4 * Q + 6} ${2.3 * Q} H${3.4 * Q + 30} V-8Z" fill="#e0524a" opacity=".85"/></g>
  <g transform="translate(${3.1 * Q} ${1.55 * Q})"><rect x="0" y="0" width="${3.6 * Q}" height="12" rx="4" fill="#a8742a"/>
    <rect x="14" y="-44" width="30" height="44" rx="6" fill="#bfe3f5" stroke="#3d8bd3" stroke-width="3"/><rect x="60" y="-36" width="34" height="36" rx="6" fill="#ffe4a8" stroke="#d6a84a" stroke-width="3"/>
    <rect x="112" y="-50" width="26" height="50" rx="6" fill="#ffd0d8" stroke="#d6668a" stroke-width="3"/><circle cx="174" cy="-18" r="18" fill="#7cc35a" stroke="#4f8f3a" stroke-width="3"/></g>
  <g transform="translate(${13.6 * Q} ${1.25 * Q})"><circle r="30" fill="#fffaf0" stroke="#3d8bd3" stroke-width="6"/><path d="M0 0 V-20 M0 0 H14" stroke="#2b1a10" stroke-width="4" stroke-linecap="round"/></g>`;
}

// The fridge, the counter with the sink, and the oven with its window and knobs.
function kitchen() {
  const f = FRIDGE, o = OVEN, c = COUNTER;
  return `<g><rect x="${f.from * Q}" y="${f.top * Q}" width="${(f.to - f.from) * Q}" height="${(f.bottom - f.top) * Q}" rx="14" fill="#f4f7fa" stroke="#9aa8b5" stroke-width="4"/>
    <path d="M${f.from * Q} ${2.3 * Q} H${f.to * Q}" stroke="#9aa8b5" stroke-width="4"/><rect x="${(f.to - 0.35) * Q}" y="${1.4 * Q}" width="8" height="${0.6 * Q}" rx="4" fill="#9aa8b5"/><rect x="${(f.to - 0.35) * Q}" y="${2.6 * Q}" width="8" height="${0.9 * Q}" rx="4" fill="#9aa8b5"/></g>
  <g><rect x="${c.from * Q}" y="${c.top * Q}" width="${(c.to - c.from) * Q}" height="${(WALL + 0.5 - c.top) * Q}" fill="#7fb7a8"/><rect x="${c.from * Q - 6}" y="${c.top * Q - 10}" width="${(c.to - c.from) * Q + 12}" height="14" rx="4" fill="#e7d6b8"/>
    <rect x="${13.6 * Q}" y="${c.top * Q - 8}" width="${1.4 * Q}" height="10" rx="5" fill="#9aa8b5"/><path d="M${14.3 * Q} ${c.top * Q - 8} v-34 h22" fill="none" stroke="#9aa8b5" stroke-width="7" stroke-linecap="round"/></g>
  <g><rect x="${o.from * Q}" y="${o.top * Q}" width="${(o.to - o.from) * Q}" height="${(o.bottom - o.top) * Q}" rx="10" fill="#5a6f80" stroke="#3c4a56" stroke-width="4"/>
    <rect x="${(o.from + 0.3) * Q}" y="${(o.top + 0.55) * Q}" width="${(o.to - o.from - 0.6) * Q}" height="${1.1 * Q}" rx="10" fill="#2b2f36" stroke="#9aa8b5" stroke-width="4"/>
    <g fill="#e7d6b8">${[0, 1, 2].map((k) => `<circle cx="${(o.from + 0.6 + k * 0.6) * Q}" cy="${(o.top + 0.25) * Q}" r="8"/>`).join('')}</g>
    <rect x="${(o.from + 0.4) * Q}" y="${(o.top + 1.85) * Q}" width="${(o.to - o.from - 0.8) * Q}" height="8" rx="4" fill="#c7d1da"/></g>`;
}

// The kitchen table in front of the friends: the top, its front edge and the legs.
function table() {
  const t = TABLE, x0 = t.from * Q, x1 = t.to * Q;
  return `<path d="M${x0 + 40} ${t.top * Q} H${x1 - 40} L${x1} ${t.front * Q} H${x0}Z" fill="#e9c58f" stroke="#b9853f" stroke-width="4" stroke-linejoin="round"/>
  <rect x="${x0}" y="${t.front * Q}" width="${x1 - x0}" height="${(t.edge - t.front) * Q}" fill="#c9965a" stroke="#a9743c" stroke-width="4"/>
  <g fill="#b9853f">${[x0 + 24, x1 - 48].map((x) => `<rect x="${x}" y="${t.edge * Q}" width="24" height="${(t.legs - t.edge) * Q}" rx="6"/>`).join('')}</g>`;
}

// The background as SVG text: the room and the kitchen behind the friends, the table in front of them.
export function paint(L, part = 'kitchen') {
  if (part !== 'kitchen') throw new Error(`No room ${part} at home yet`);
  return { world: `${room()}${kitchen()}`, ground: '', front: table() };
}

export function homeBackdrop(part = 'kitchen') {
  return { id: 'home', layout: layout(), paint: (L) => paint(L, part), place, LAYER, views, part };
}
