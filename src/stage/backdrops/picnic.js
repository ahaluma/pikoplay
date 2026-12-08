// The picnic meadow, taken over from Eulentour (js/quer/kulissen/picknick.js), on the grid every backdrop
// shares. This file does not touch the DOM.
//
// A meadow with a tree on the left and a bin on the right. The friends stand in a row behind the blanket, each
// with a plate in front of them; the tray is between the guest's plate and the player's. Eulentour had a near
// view with the friends sitting; PikoPlay keeps one view, and the friends stand.
import { Q, WIDTH, views, sky, flowers } from './grid.js';

const HORIZON = 2.1, GROUND = 4.1;
// Where the blanket lies, in fields (the blanket itself is a thing that is spread out on arrival).
export const BLANKET = { x: 10, y: 5.6, w: 18.4, h: 3.4 };
// Where the friends stand, in fields: Piko on the left, the guest next to Piko, the player's character on the
// right, beyond the tray.
const ROW = { piko: 3, guest: 7.3, player: 16.5 };
export const TRAY_AT = { x: 11.7, y: 5.8 };
export const PLATE_Y = 5.3;
export const BIN_AT = { x: 19.2, y: 3.4 };
const TREE = { x: 0.6, y: 3.3, s: 0.32 };
const SCALE = 0.78;

export function layout() {
  const y = GROUND * Q;
  return {
    id: 'picnic', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5,
    seats: Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }])),
    offLeft: -9 * Q, offRight: 29 * Q,
  };
}

// A place at the picnic as { x, y, rx, ry }, or null.
//   'plate:piko'  where Piko's plate lies     'tray'  the tray     'bin'  the bin
//   'left', 'right'   outside the picture
export const PLACES = ['plate', 'tray', 'bin', 'left', 'right'];
export function place(name, L) {
  const [a, who] = String(name).split(':');
  if (a === 'plate' && ROW[who] !== undefined) return { x: ROW[who] * Q, y: PLATE_Y * Q, rx: 1.75 * Q, ry: 0.7 * Q };
  if (a === 'tray' && who == null) return { x: TRAY_AT.x * Q, y: TRAY_AT.y * Q, rx: 1.75 * Q, ry: 1.4 * Q };
  if (a === 'bin' && who == null) return { x: BIN_AT.x * Q, y: BIN_AT.y * Q, rx: 0.5 * Q, ry: 0.6 * Q };
  if (a === 'left' && who == null) return { x: L.offLeft, y: L.ground, rx: 40, ry: 20 };
  if (a === 'right' && who == null) return { x: L.offRight, y: L.ground, rx: 40, ry: 20 };
  return null;
}
export const plateAt = (role) => (ROW[role] === undefined ? null : { x: ROW[role] * Q, y: PLATE_Y * Q });

export const LAYER = {};

// The tree on the left, as in Eulentour.
const tree = (t) => `<g transform="translate(${t.x * Q} ${t.y * Q}) scale(${t.s})">
    <path d="M-30 0 Q-20 -120 -40 -260 L40 -260 Q20 -120 34 0Z" fill="#8b5a2b"/>
    <g fill="#4f9a3a"><circle cx="0" cy="-330" r="120"/><circle cx="-110" cy="-270" r="90"/><circle cx="120" cy="-260" r="100"/><circle cx="60" cy="-380" r="90"/></g>
    <g fill="#62b04a"><circle cx="-40" cy="-360" r="70"/><circle cx="90" cy="-310" r="60"/><circle cx="-120" cy="-290" r="44"/></g>
    <ellipse cx="0" cy="6" rx="120" ry="18" fill="#3f8a33" opacity=".35"/></g>`;

// The background as SVG text. Flowers never grow where the blanket lies, at the bin or at the tree.
export function paint(L) {
  const b = BLANKET;
  const free = (x, y) => !(x > b.x - b.w / 2 - 0.6 && x < b.x + b.w / 2 + 0.6 && y > b.y - b.h / 2 - 0.9 && y < b.y + b.h / 2 + 0.6)
    && !(Math.abs(x - BIN_AT.x) < 1 && Math.abs(y - BIN_AT.y) < 1.4) && !(Math.abs(x - TREE.x) < 1.2 && y < TREE.y + 0.4);
  const world = `${sky(L.horizon)}
  ${tree(TREE)}
  ${flowers(23, free, 1, 90, L.horizon)}`;
  return { world, ground: '', front: '' };
}

export function picnicBackdrop() {
  return { id: 'picnic', layout: layout(), paint, place, LAYER, views };
}
