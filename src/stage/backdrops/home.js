// Home: the house of the player's character (docs/station-plans.md, home), on the grid every backdrop shares.
// This file does not touch the DOM. Each activity shows its room: the kitchen, where the cake is baked, and the
// dining room, where the table is laid, and the bedroom with the loft bed, where we tidy up.
//
// The kitchen: a warm wall with a window, a shelf and a clock; the fridge on the left, the counter with the sink
// and the oven on the right. In front stands the big kitchen table, seen a little from above, so things lie on
// it in two rows: at the back the recipe, the egg cartons, the bowl and the cake tin; in front the eggs. The
// friends stand behind the table, so only their upper half shows above it, as if they stood at it.
import { Q, WIDTH, views } from './grid.js';

const WALL = 4.3, GROUND = 4.6;
const SCALE = 0.7, LOFT_SCALE = 0.5;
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

// ---------- The dining room

// The door on the left; the friends wait beside it until they sit down. The dining table in the middle with five
// places; spare chairs against the wall on the right, and the dresser with the plates, the spoons and the cake.
export const DOOR = { from: 0.2, to: 2.0, top: 1.3 };
export const DINING = { from: 5.0, to: 15.4, top: 4.3, front: 5.45, edge: 5.8, legs: 7.4 };
export const DRESSER = { from: 17.0, to: 19.9, top: 3.45, shelf: 1.1, bottom: 4.85 };
export const SEATS = [6.0, 7.9, 9.8, 11.7, 13.6];
const WAIT = { guest: 1.2, piko: 2.6, player: 4.0 };
const SPARE = [15.9, 16.25, 16.6];
// On the table: the plates in a row, a napkin left of each, the spoon right of it; the sandwiches at the end.
const DISH_Y = 4.68, SIDE = 0.62;
const DINING_SPOTS = {
  dishes: { x: 17.6, y: 3.3 }, spoons: { x: 18.5, y: 3.32 }, cake: { x: 19.3, y: 3.15 }, sandwiches: { x: 14.65, y: 5.12 },
  table: { x: 9.8, y: 4.8 }, door: { x: (DOOR.from + DOOR.to) / 2, y: 3.0 },
  'by:door': { x: (DOOR.from + DOOR.to) / 2, y: GROUND }, 'by:dresser': { x: 16.4, y: GROUND }, 'by:wall': { x: 16.2, y: GROUND },
};

export function layout(part = 'kitchen') {
  const y = GROUND * Q;
  const seats = Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }]));
  // Visitors at the dining table (they come in through the door).
  for (let i = 0; i < 3; i++) seats[`visitor${i}`] = { x: (DOOR.from - 3) * Q, y };
  // On the staircase the friends climb up to the loft bed, so they are drawn smaller there, and stay in the picture.
  return { id: 'home', scale: part === 'loft' ? LOFT_SCALE : SCALE, width: WIDTH * Q, ground: y, horizon: WALL * Q, bubbleScale: 0.5, seats, offLeft: -9 * Q, offRight: 29 * Q };
}

const field = (x, y, rx = 0.4, ry = 0.3) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// A place in the kitchen as { x, y, rx, ry }, or null.
//   'recipe', 'carton:0', 'carton:1', 'bowl', 'tin'   things at the back of the table
//   'egg:3'     the fourth egg in the row in front      'pile:1:2'  the third egg in front of the second carton
//   'oven', 'in:oven', 'fridge'                         the oven, inside it, the fridge
//   'by:fridge', 'by:oven'                               standing there
//   'stand:player'  standing behind the table             'left', 'right'   outside the picture
//
// In the dining room:
//   'seat:2'    sitting (standing) behind the table at place 2 (0 to 4)   'wait:piko'  standing by the door
//   'dish:2', 'napkin:2', 'spoon:2:r', 'spoon:2:l', 'chair:2'   the plate at place 2, its napkin, its spoon
//                                                     (right or left of it, as the child sees it), its chair
//   'spare:1'   a spare chair against the wall (0 to 2)
//   'dishes', 'spoons', 'cake'   on the dresser       'sandwiches', 'table'   on the table, the whole table
//   'door', 'by:door', 'by:dresser', 'by:wall'
//
// In the bedroom:
//   'room:piko'   standing in the room            'box:0' to 'box:2'   the toy boxes   'toy:0' to 'toy:8'   toys
//   'shapes', 'block:0' to 'block:3'   the shape box and the blocks beside it          'ball', 'teddy'   on the floor
//   'ball:under', 'ball:on', 'ball:next'   under, on and next to the loft bed
//   'teddy:between', 'teddy:front', 'teddy:end'   between the pillows, in front of them, at the end of the bed
//   'hide:wardrobe', 'hide:curtain', 'hide:bed'   hiding in the wardrobe, behind the curtain, under the loft bed
//   'by:wardrobe', 'by:curtain', 'by:bed'   standing there
//
// At the staircase (the bedroom without the long curtain; the steps themselves: STAIRS, src/stations/home/scene.js):
//   'lie:0' to 'lie:4'   a fallen step lying on the floor     'sit:piko'   sitting up in the loft bed
//   'under:bed'          under the loft bed, where blocks roll
export const PLACES = ['recipe', 'carton', 'bowl', 'tin', 'egg', 'pile', 'oven', 'in', 'fridge', 'by', 'stand', 'left', 'right',
  'seat', 'wait', 'dish', 'napkin', 'spoon', 'chair', 'spare', 'dishes', 'spoons', 'cake', 'sandwiches', 'table', 'door',
  'room', 'box', 'toy', 'block', 'shapes', 'ball', 'teddy', 'hide', 'lie', 'sit', 'under'];
export function place(name, L) {
  const parts = String(name).split(':');
  const [a, b, c] = parts, i = Number(b), j = Number(c);
  const seat = Number.isInteger(i) && i >= 0 && i < SEATS.length;
  if (a === 'spoon') return parts.length === 3 && seat && ['l', 'r'].includes(c) ? field(SEATS[i] + (c === 'r' ? SIDE : -SIDE), DISH_Y, 0.22, 0.28) : null;
  if (['seat', 'dish', 'napkin', 'chair'].includes(a)) {
    if (parts.length !== 2 || !seat) return null;
    if (a === 'seat') return field(SEATS[i], GROUND, 0.6, 0.4);
    if (a === 'dish') return field(SEATS[i], DISH_Y, 0.42, 0.22);
    if (a === 'napkin') return field(SEATS[i] - SIDE, DISH_Y, 0.25, 0.25);
    return field(SEATS[i], 3.95, 0.38, 0.6);
  }
  if (a === 'box') return parts.length === 2 && Number.isInteger(i) && i >= 0 && i < 3 ? field(1.6 + 2.0 * i, 6.25, 0.8, 0.55) : null;
  if (a === 'toy') return parts.length === 2 && Number.isInteger(i) && i >= 0 && i < TOYS.length ? field(TOYS[i][0], TOYS[i][1], 0.35, 0.3) : null;
  if (a === 'block') return parts.length === 2 && Number.isInteger(i) && i >= 0 && i < 4 ? field(13.4 + 0.75 * i, 6.95, 0.3, 0.3) : null;
  if (a === 'lie') return parts.length === 2 && Number.isInteger(i) && i >= 0 && i < LIE.length ? field(LIE[i][0], LIE[i][1], 1.2, 0.5) : null;
  if (a === 'sit') return parts.length === 2 && SIT[b] !== undefined ? field(SIT[b], LOFT.frame, 0.5, 0.4) : null;
  if (a === 'room') return parts.length === 2 && ROOM_WAIT[b] !== undefined ? field(ROOM_WAIT[b], GROUND, 0.6, 0.4) : null;
  if (BEDROOM_SPOTS[name]) return field(BEDROOM_SPOTS[name].x, BEDROOM_SPOTS[name].y);
  if (a === 'spare') return parts.length === 2 && Number.isInteger(i) && i >= 0 && i < SPARE.length ? field(SPARE[i], 3.95, 0.38, 0.6) : null;
  if (a === 'wait') return parts.length === 2 && WAIT[b] !== undefined ? field(WAIT[b], GROUND, 0.6, 0.4) : null;
  if (DINING_SPOTS[name]) return name === 'table' ? field(DINING_SPOTS.table.x, DINING_SPOTS.table.y, 4.6, 0.5) : field(DINING_SPOTS[name].x, DINING_SPOTS[name].y);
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

// The wall with a window, a shelf with jars and a clock (furnished: the kitchen and the dining room); the floor.
function room(furnished = true) {
  const w = WALL * Q;
  let planks = '';
  for (let x = -600; x < 1800; x += 90) planks += `<path d="M${x} ${w} L${x - 260} ${9 * Q + 200}" stroke="#b98a55" stroke-width="3" opacity=".45"/>`;
  let stripes = '';
  for (let x = -600; x < 1800; x += 48) stripes += `<rect x="${x}" y="-600" width="18" height="${w + 600}" fill="#f2dfb5" opacity=".6"/>`;
  return `<rect x="-6000" y="-6000" width="12000" height="${w + 6000}" fill="#f8e8c4"/>${stripes}
  <rect x="-6000" y="${w}" width="12000" height="9000" fill="#d9a86c"/>${planks}
  <rect x="-6000" y="${w - 10}" width="12000" height="14" fill="#c48d55"/>${furnished ? `
  <g transform="translate(${8.3 * Q} ${0.55 * Q})"><rect x="0" y="0" width="${3.4 * Q}" height="${2.1 * Q}" rx="8" fill="#9fd8ff" stroke="#fffaf0" stroke-width="10"/>
    <path d="M${1.7 * Q} 0 V${2.1 * Q} M0 ${1.05 * Q} H${3.4 * Q}" stroke="#fffaf0" stroke-width="8"/>
    <path d="M-16 -8 Q20 ${1.1 * Q} -6 ${2.3 * Q} H-30 V-8Z M${3.4 * Q + 16} -8 Q${3.4 * Q - 20} ${1.1 * Q} ${3.4 * Q + 6} ${2.3 * Q} H${3.4 * Q + 30} V-8Z" fill="#e0524a" opacity=".85"/></g>
  <g transform="translate(${3.1 * Q} ${1.55 * Q})"><rect x="0" y="0" width="${3.6 * Q}" height="12" rx="4" fill="#a8742a"/>
    <rect x="14" y="-44" width="30" height="44" rx="6" fill="#bfe3f5" stroke="#3d8bd3" stroke-width="3"/><rect x="60" y="-36" width="34" height="36" rx="6" fill="#ffe4a8" stroke="#d6a84a" stroke-width="3"/>
    <rect x="112" y="-50" width="26" height="50" rx="6" fill="#ffd0d8" stroke="#d6668a" stroke-width="3"/><circle cx="174" cy="-18" r="18" fill="#7cc35a" stroke="#4f8f3a" stroke-width="3"/></g>
  <g transform="translate(${13.6 * Q} ${1.25 * Q})"><circle r="30" fill="#fffaf0" stroke="#3d8bd3" stroke-width="6"/><path d="M0 0 V-20 M0 0 H14" stroke="#2b1a10" stroke-width="4" stroke-linecap="round"/></g>` : ''}`;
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

// ---------- The bedroom

// The wardrobe on the left, the window with a long curtain, the loft bed on the right with a curtain under it.
// The wardrobe, the curtain and the loft bed are painted in front of the characters, so whoever hides behind
// them is hidden. The toy boxes stand in front on the left, the toys lie on the floor, the shape box on the right.
export const WARDROBE = { from: 0.2, to: 2.8, top: 0.9, bottom: 4.75 };
export const CURTAIN = { from: 11.2, to: 13.0, top: 0.45, bottom: 4.75 };
const LOFT_FROM = 13.4;
export const LOFT = { from: LOFT_FROM, to: 19.8, top: 1.75, frame: 2.2, hang: 15.6, bottom: 4.75 };
const ROOM_WAIT = { piko: 4.0, player: 5.6, guest: 7.2 };
// At the staircase: where the fallen steps lie on the floor, in front, and where the friends sit up in the bed.
const LIE = [[3.4, 5.9], [7.0, 5.9], [10.6, 6.0], [5.2, 6.95], [8.8, 6.95]];
const SIT = { piko: 16.8, player: 17.9, guest: 19.0 };
// The steps stand on the floor left of the loft bed and reach up to the bed frame (src/stations/home/scene.js).
export const STAIRS = { right: LOFT_FROM, floor: 4.75, top: 2.2, span: 4.1 };
const TOYS = [[7.2, 5.5], [8.6, 6.4], [10.0, 5.6], [11.3, 6.6], [12.4, 5.5], [7.9, 6.9], [9.4, 6.9], [10.9, 5.3], [12.0, 7.0]];
const BEDROOM_SPOTS = {
  shapes: { x: 15.2, y: 6.0 }, ball: { x: 17.6, y: 6.6 }, teddy: { x: 19.0, y: 6.4 },
  'ball:under': { x: 14.5, y: 4.45 }, 'ball:on': { x: 18.0, y: 1.5 }, 'ball:next': { x: 12.9, y: 5.0 },
  'teddy:between': { x: 15.1, y: 1.45 }, 'teddy:front': { x: 15.1, y: 2.0 }, 'teddy:end': { x: 18.7, y: 1.45 },
  'hide:wardrobe': { x: (WARDROBE.from + WARDROBE.to) / 2, y: GROUND }, 'hide:curtain': { x: (CURTAIN.from + CURTAIN.to) / 2, y: GROUND },
  'hide:bed': { x: 17.6, y: GROUND }, 'under:bed': { x: 16.4, y: 4.5 }, 'by:wardrobe': { x: 3.4, y: GROUND }, 'by:curtain': { x: 10.4, y: GROUND }, 'by:bed': { x: 14.6, y: GROUND },
};

// The wall's window with a short curtain on the left (the long one is in front), a rug and a lamp.
function bedroom() {
  return `<g transform="translate(${8.4 * Q} ${0.7 * Q})"><rect x="0" y="0" width="${3.0 * Q}" height="${1.9 * Q}" rx="8" fill="#9fd8ff" stroke="#fffaf0" stroke-width="10"/>
    <path d="M${1.5 * Q} 0 V${1.9 * Q} M0 ${0.95 * Q} H${3.0 * Q}" stroke="#fffaf0" stroke-width="8"/>
    <path d="M-16 -8 Q16 ${1.0 * Q} -6 ${2.1 * Q} H-30 V-8Z" fill="#7b4fb5" opacity=".85"/></g>
  <ellipse cx="${9.6 * Q}" cy="${6.2 * Q}" rx="${4.2 * Q}" ry="${1.2 * Q}" fill="#9ecbe8" opacity=".55"/>
  <g transform="translate(${5.0 * Q} ${0.9 * Q})"><path d="M-18 0 H18 L10 -22 H-10Z" fill="#f2c230" stroke="#a8742a" stroke-width="3"/><path d="M0 0 V40" stroke="#a8742a" stroke-width="3"/></g>`;
}

// The wardrobe, the long curtain and the loft bed with the curtain under it: in front of the characters.
function bedroomFront(curtain = true) {
  const w = WARDROBE, c = CURTAIN, b = LOFT;
  let folds = '';
  for (let x = c.from + 0.3; x < c.to; x += 0.45) folds += `<path d="M${x * Q} ${c.top * Q + 10} V${c.bottom * Q}" stroke="#5a3690" stroke-width="3" opacity=".35"/>`;
  let hang = '';
  for (let x = b.hang + 0.3; x < b.to - 0.2; x += 0.5) hang += `<path d="M${x * Q} ${b.frame * Q} V${b.bottom * Q}" stroke="#2f7f78" stroke-width="3" opacity=".35"/>`;
  return `<g><rect x="${w.from * Q}" y="${w.top * Q}" width="${(w.to - w.from) * Q}" height="${(w.bottom - w.top) * Q}" rx="8" fill="#d8a46a" stroke="#8a5a2b" stroke-width="5"/>
    <path d="M${((w.from + w.to) / 2) * Q} ${w.top * Q} V${w.bottom * Q}" stroke="#8a5a2b" stroke-width="4"/>
    <g fill="#f2c230">${[-0.18, 0.18].map((d) => `<circle cx="${((w.from + w.to) / 2 + d) * Q}" cy="${2.8 * Q}" r="6"/>`).join('')}</g></g>
  ${curtain ? `<g><rect x="${c.from * Q}" y="${(c.top - 0.12) * Q}" width="${(c.to - c.from + 0.3) * Q}" height="8" rx="4" fill="#8a5a2b"/>
    <path d="M${c.from * Q} ${c.top * Q} H${c.to * Q} Q${(c.to + 0.15) * Q} ${2.6 * Q} ${c.to * Q} ${c.bottom * Q} H${c.from * Q} Q${(c.from - 0.15) * Q} ${2.6 * Q} ${c.from * Q} ${c.top * Q}Z" fill="#7b4fb5" stroke="#5a3690" stroke-width="3"/>${folds}</g>` : ''}
  <g><rect x="${b.from * Q}" y="${(b.top - 0.15) * Q}" width="18" height="${(b.bottom - b.top + 0.15) * Q}" rx="5" fill="#c9965a" stroke="#8a5a2b" stroke-width="3"/>
    <rect x="${b.to * Q - 18}" y="${(b.top - 0.15) * Q}" width="18" height="${(b.bottom - b.top + 0.15) * Q}" rx="5" fill="#c9965a" stroke="#8a5a2b" stroke-width="3"/>
    <rect x="${b.hang * Q}" y="${b.frame * Q}" width="${(b.to - b.hang) * Q - 18}" height="${(b.bottom - b.frame) * Q}" fill="#5fb3a6" stroke="#2f7f78" stroke-width="3"/>${hang}
    <rect x="${b.from * Q}" y="${b.top * Q}" width="${(b.to - b.from) * Q}" height="${(b.frame - b.top) * Q}" rx="6" fill="#c9965a" stroke="#8a5a2b" stroke-width="4"/>
    <path d="M${(b.from + 0.2) * Q} ${b.top * Q} V${(b.top - 0.55) * Q} H${(b.to - 0.2) * Q} V${b.top * Q}" fill="none" stroke="#8a5a2b" stroke-width="5"/>
    <rect x="${(b.from + 0.3) * Q}" y="${(b.top - 0.22) * Q}" width="${(b.to - b.from - 0.6) * Q}" height="${0.22 * Q}" rx="6" fill="#fffdf8" stroke="#cdbfa6" stroke-width="2"/>
    ${[14.4, 15.8].map((x) => `<ellipse cx="${x * Q}" cy="${(b.top - 0.32) * Q}" rx="${0.48 * Q}" ry="${0.26 * Q}" fill="#ffd0d8" stroke="#d6668a" stroke-width="2.5"/>`).join('')}</g>`;
}

// The door on the left and the dresser on the right, with cups behind glass at the top.
function dining() {
  const d = DOOR, r = DRESSER;
  let cups = '';
  for (let k = 0; k < 4; k++) cups += `<g transform="translate(${(r.from + 0.45 + k * 0.65) * Q} ${(r.shelf + 0.75) * Q})"><path d="M-10 -12 H10 L8 8 H-8Z" fill="#fffdf8" stroke="#3d8bd3" stroke-width="2.5"/><path d="M10 -6 q8 0 6 8 l-7 1" fill="none" stroke="#3d8bd3" stroke-width="2.5"/></g>`;
  return `<g><rect x="${d.from * Q}" y="${d.top * Q}" width="${(d.to - d.from) * Q}" height="${(WALL - d.top) * Q}" rx="6" fill="#b9853f" stroke="#8a5a2b" stroke-width="5"/>
    <rect x="${(d.from + 0.25) * Q}" y="${(d.top + 0.3) * Q}" width="${(d.to - d.from - 0.5) * Q}" height="${1.1 * Q}" rx="5" fill="#c9965a" stroke="#8a5a2b" stroke-width="3"/>
    <rect x="${(d.from + 0.25) * Q}" y="${(d.top + 1.7) * Q}" width="${(d.to - d.from - 0.5) * Q}" height="${1.0 * Q}" rx="5" fill="#c9965a" stroke="#8a5a2b" stroke-width="3"/>
    <circle cx="${(d.to - 0.3) * Q}" cy="${2.9 * Q}" r="7" fill="#f2c230" stroke="#a8742a" stroke-width="2"/></g>
  <g><rect x="${r.from * Q}" y="${r.shelf * Q}" width="${(r.to - r.from) * Q}" height="${(r.top - r.shelf) * Q}" rx="8" fill="#bfe3f5" opacity=".55" stroke="#a8742a" stroke-width="5"/>
    <path d="M${r.from * Q} ${(r.shelf + 1.0) * Q} H${r.to * Q}" stroke="#a8742a" stroke-width="5"/>${cups}
    <rect x="${(r.from - 0.1) * Q}" y="${r.top * Q}" width="${(r.to - r.from + 0.2) * Q}" height="14" rx="4" fill="#e7d6b8"/>
    <rect x="${r.from * Q}" y="${r.top * Q + 14}" width="${(r.to - r.from) * Q}" height="${(r.bottom - r.top) * Q - 14}" rx="6" fill="#c9965a" stroke="#8a5a2b" stroke-width="4"/>
    <path d="M${((r.from + r.to) / 2) * Q} ${r.top * Q + 14} V${r.bottom * Q}" stroke="#8a5a2b" stroke-width="3"/>
    <g fill="#f2c230">${[-0.25, 0.25].map((dx) => `<circle cx="${((r.from + r.to) / 2 + dx) * Q}" cy="${4.1 * Q}" r="6"/>`).join('')}</g></g>`;
}

// The dining table in front of the friends: the top, its front edge and the legs.
function diningTable() {
  const t = DINING, x0 = t.from * Q, x1 = t.to * Q;
  return `<path d="M${x0 + 40} ${t.top * Q} H${x1 - 40} L${x1} ${t.front * Q} H${x0}Z" fill="#f4d9a8" stroke="#b9853f" stroke-width="4" stroke-linejoin="round"/>
  <rect x="${x0}" y="${t.front * Q}" width="${x1 - x0}" height="${(t.edge - t.front) * Q}" fill="#c9965a" stroke="#a9743c" stroke-width="4"/>
  <g fill="#b9853f">${[x0 + 24, x1 - 48].map((x) => `<rect x="${x}" y="${t.edge * Q}" width="24" height="${(t.legs - t.edge) * Q}" rx="6"/>`).join('')}</g>`;
}

// The background as SVG text: the room and the kitchen (or the dining room) behind the friends, the table in
// front of them.
export function paint(L, part = 'kitchen') {
  if (part === 'kitchen') return { world: `${room()}${kitchen()}`, ground: '', front: table() };
  if (part === 'dining') return { world: `${room()}${dining()}`, ground: '', front: diningTable() };
  if (part === 'bedroom') return { world: `${room(false)}${bedroom()}`, ground: '', front: bedroomFront() };
  // The staircase: the bedroom with the window curtain drawn back, so the steps stand free left of the loft bed.
  if (part === 'loft') return { world: `${room(false)}${bedroom()}`, ground: '', front: bedroomFront(false) };
  throw new Error(`No room ${part} at home yet`);
}

export function homeBackdrop(part = 'kitchen') {
  return { id: 'home', layout: layout(part), paint: (L) => paint(L, part), place, LAYER, views, part };
}
