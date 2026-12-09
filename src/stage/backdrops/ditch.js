// The ditch past the pond (Eulentour T2 "Über den Graben"), on the shared grid. This file does not touch the DOM.
//
// A sandy path comes from the left and ends at a ditch with water that runs across the meadow from the back to
// the front. Over there, on the right, the path goes on, and flowers bloom. The pile of boards lies by the path on
// the left. The friends stand on the path; a board laid across the ditch lies just under their feet, so they walk
// over it.
import { Q, WIDTH, views, sky } from './grid.js';

const GROUND = 4.6, HORIZON = 1.5;
const SCALE = 0.7;
// The ditch: its middle, and how wide it is at the horizon, at the path and at the bottom of the picture.
export const DITCH = { x: 10.0, top: 1.0, path: 2.6, bottom: 3.8, water: 0.3 };
// Where the friends stand on this side and over there.
const HERE = { piko: 3.4, player: 5.0, guest: 6.6 };
const THERE = { piko: 13.4, player: 15.0, guest: 16.6 };
// The boards: the pile by the path, where they lie on the meadow, and the stick the child pushes them to.
export const LINE = 1.6;
const PILE = { x: 1.9, y: 4.95 };
const JUMBLE = [[6.4, 5.55], [5.9, 6.15], [6.6, 6.75], [5.8, 7.35]];
const ROWS = [5.45, 6.05, 6.65, 7.25];

export function layout() {
  const y = GROUND * Q;
  const seats = Object.fromEntries(Object.entries(HERE).map(([k, f]) => [k, { x: f * Q, y }]));
  return { id: 'ditch', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5, seats, offLeft: -9 * Q, offRight: 29 * Q };
}

const field = (x, y, rx = 0.4, ry = 0.3) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// How wide the ditch is at height y (in fields), and its edges.
export const ditchAt = (y) => {
  const t = (y - HORIZON) / (9 - HORIZON), w = DITCH.top + (DITCH.bottom - DITCH.top) * t;
  return { from: DITCH.x - w / 2, to: DITCH.x + w / 2 };
};

// A place at the ditch as { x, y, rx, ry }, or null.
//   'here:piko', 'there:piko'   standing on this side, over there        'edge:here', 'edge:there'   at the ditch
//   'pile:0' to 'pile:3'        a board on the pile                       'jumble:0' to 'jumble:3'   on the meadow
//   'row:0' to 'row:3'          a row on the meadow (the boards' left ends at the stick, LINE)
//   'stick'                     the stick on the meadow                   'across'   a board across the ditch
//   'water'                     in the ditch, below the path              'flowers:here', 'flowers:there'
//   'left', 'right'             outside the picture
export const PLACES = ['here', 'there', 'edge', 'pile', 'jumble', 'row', 'stick', 'across', 'water', 'flowers', 'left', 'right'];
export function place(name, L) {
  const parts = String(name).split(':'), [a, b] = parts, i = Number(b);
  if (parts.length > 2) return null;
  const index = (n) => Number.isInteger(i) && i >= 0 && i < n;
  const edge = ditchAt(GROUND);
  if (a === 'here') return HERE[b] === undefined ? null : field(HERE[b], GROUND, 0.6, 0.4);
  if (a === 'there') return THERE[b] === undefined ? null : field(THERE[b], GROUND, 0.6, 0.4);
  if (a === 'edge') return b === 'here' ? field(edge.from - 0.5, GROUND, 0.5, 0.4) : b === 'there' ? field(edge.to + 0.5, GROUND, 0.5, 0.4) : null;
  if (a === 'pile') return index(4) ? field(PILE.x, PILE.y - i * 0.16, 1.0, 0.2) : null;
  if (a === 'jumble') return index(JUMBLE.length) ? field(JUMBLE[i][0], JUMBLE[i][1], 1.0, 0.25) : null;
  if (a === 'row') return index(ROWS.length) ? field(LINE, ROWS[i], 0.2, 0.25) : null;
  if (a === 'stick' && b === undefined) return field(LINE - 0.12, 6.35, 0.5, 1.3);
  if (a === 'across' && b === undefined) return field(DITCH.x, GROUND + 0.12, DITCH.path / 2 + 0.4, 0.2);
  if (a === 'water' && b === undefined) return field(DITCH.x, 5.9, 0.8, 0.3);
  if (a === 'flowers') return b === 'here' ? field(7.85, 3.95, 0.6, 0.4) : b === 'there' ? field(15.6, 6.2, 3.2, 1.0) : null;
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: GROUND * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

// The meadow, the path on both sides and the ditch with water running from the back to the front.
export function paint(L) {
  const h = HORIZON, top = ditchAt(h), path = ditchAt(GROUND), low = ditchAt(9.5);
  const bank = (d) => `M${top.from * Q - d} ${h * Q} L${low.from * Q - d * 2} ${9.5 * Q} L${low.to * Q + d * 2} ${9.5 * Q} L${top.to * Q + d} ${h * Q}Z`;
  const w = DITCH.water;
  const water = `M${(top.from + w / 3) * Q} ${h * Q} L${(low.from + w) * Q} ${9.5 * Q} L${(low.to - w) * Q} ${9.5 * Q} L${(top.to - w / 3) * Q} ${h * Q}Z`;
  let ripples = '';
  for (const [x, y] of [[9.7, 2.6], [10.3, 3.6], [9.6, 5.6], [10.4, 6.6], [9.9, 7.8]]) ripples += `<path d="M${x * Q - 18} ${y * Q} h36" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/>`;
  let grass = '';
  for (const [x, y] of [[1.2, 5.9], [7.4, 6.3], [12.6, 5.6], [18.6, 7.0], [7.9, 7.4], [12.2, 7.5]]) grass += `<path d="M${x * Q} ${y * Q} l-6 -16 M${x * Q} ${y * Q} l0 -20 M${x * Q} ${y * Q} l6 -16" stroke="#4f8f3a" stroke-width="3" stroke-linecap="round"/>`;
  const sand = (x0, x1) => `<path d="M${x0 * Q} ${(GROUND - 0.32) * Q} H${x1 * Q} V${(GROUND + 0.3) * Q} H${x0 * Q}Z" fill="#e8d5b5"/>`;
  const world = `${sky(L.horizon)}
  <path d="${bank(10)}" fill="#a8743f"/>
  <path d="${water}" fill="#8fcbe6"/>${ripples}${grass}
  ${sand(-3, path.from + 0.05)}${sand(path.to - 0.05, WIDTH + 3)}
  <path d="M${(path.from + 0.05) * Q} ${(GROUND - 0.32) * Q} v${0.62 * Q} M${(path.to - 0.05) * Q} ${(GROUND - 0.32) * Q} v${0.62 * Q}" stroke="#a8743f" stroke-width="6" stroke-linecap="round"/>`;
  return { world, ground: '', front: '' };
}

export function ditchBackdrop() {
  return { id: 'ditch', layout: layout(), paint, place, LAYER, views };
}
