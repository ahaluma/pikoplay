// The brook with the bridge, taken over from Eulentour (js/quer/kulissen/bach.js), on the grid every backdrop
// shares. This file does not touch the DOM.
//
// The friends come from the left, from the meadow, and stand up on the bank: the bridge box and the bridge lie
// in front of them, so they see what they talk about. The brook runs down through the picture; the bridge
// crosses it, raised, with steps up on the left and down on the right. The railing stands at the back of the
// bridge, so that the friends walking across do not hide it. Eulentour's staircase of posts was a part to
// mend; here the steps are part of the picture (docs/station-plans.md, the brook).
import { Q, WIDTH, views, sky, flowers } from './grid.js';
import { SLAT } from '../things.js';

const GROUND = 7.3, BANK = 3.55, HORIZON = 1.5;
const SCALE = 0.7;
// Where the friends stand on the bank, in fields.
const ROW = { player: 1.0, guest: 2.6, piko: 4.2 };
// The bridge: from `from`, `length` fields long. Its floor lies between `back` and `front`; whoever walks
// across walks on `deck`.
export const BRIDGE = { from: 7.5, length: 8, back: 5.3, front: 6.2, deck: 5.85 };
export const STREAM = { x: 9.5, w: 4 };
// The steps up and down: the middle of each, and the line the posts stand on.
const STEPS = { up: [4.85, 5.6, 6.35, 7.1], foot: 7.45, down: [15.9, 16.65, 17.4, 18.15] };
const POSTS = [18, 36, 54, 72];
export const BOX_AT = { x: 2.45, y: 6.0 };
// The slats taken out of the box lie on the grass right of it.
const SHELF = { x: 4.95, step: 0.9 };
// Boards out of the box lie apart, so each one is easy to see and to take: first on the grass right of the box
// (two by two, between the box and the bridge), then in a row below the box. Board centres in scene units.
const PILE = [[310, 266], [404, 266], [310, 336], [404, 336], [55, 412], [139, 412], [223, 412]];
// The two boards to compare (the long one and the short one) lie side by side with room between them.
const PAIR = [[310, 300], [404, 300]];
// The bundles of slats to choose from lie in a row below the box, apart from each other.
const BUNDLE = { x: 46, step: 90, y: 410 };
export const SLATS = 8;

export function layout() {
  const y = BANK * Q;
  return {
    id: 'brook', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5,
    seats: Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }])),
    offLeft: -9 * Q, offRight: 29 * Q,
  };
}

const field = (x, y, rx = 0.6, ry = 0.5) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });
const slatX = (i) => BRIDGE.from + (BRIDGE.length - SLATS) / 2 + i + 0.5;

// A place at the brook as { x, y, rx, ry }, or null.
//   'slat:2'      a place in the railing (the third)     'plan:2'   the same place on the plan in the box lid
//   'box'         the bridge box                         'mat:1'    a cloth for sorting (0 to 2)
//   'shelf:4'     a place on the grass for slats out of the box (0 to 5)
//   'pile:4'      a place for a board out of the box (0 to 6)  'pair:1'   one of the two boards to compare
//   'bundle:2'    a bundle of slats to choose from (0 to 2)
//   'board:3'     the fourth board of the floor          'on:3'     whoever stands on it
//   'deck:start', 'deck:middle'   on the bridge        'across'    beyond the bridge, on the path
//   'left', 'right'   outside the picture
export const PLACES = ['slat', 'plan', 'box', 'mat', 'shelf', 'pile', 'pair', 'bundle', 'board', 'on', 'deck', 'across', 'left', 'right'];
// The floor has eight boards, one field wide each.
export const BOARDS = 8;
export function place(name, L) {
  const [a, b] = String(name).split(':'), i = Number(b);
  const one = (n) => b !== undefined && Number.isInteger(i) && i >= 0 && i < n;
  if (a === 'slat' && one(SLATS)) return { x: slatX(i) * Q, y: BRIDGE.back * Q - SLAT.h / 2, rx: 0.45 * Q, ry: SLAT.h / 2 + 4 };
  if (a === 'plan' && one(SLATS)) return { x: (BOX_AT.x - (SLATS - 1) * 0.25 + i * 0.5) * Q, y: BOX_AT.y * Q - 88, rx: 14, ry: 28 };
  if (a === 'box' && b === undefined) return field(BOX_AT.x, BOX_AT.y, 2.1, 0.5);
  if (a === 'mat' && one(3)) return field(1.05 + i * 1.4, 6.65, 0.62, 0.42);
  if (a === 'shelf' && one(6)) return field(SHELF.x + (i % 3) * SHELF.step, 4.5 + Math.floor(i / 3) * 1.02, 0.45, 0.5);
  if (a === 'pile' && one(PILE.length)) return { x: PILE[i][0], y: PILE[i][1], rx: 27, ry: 28 };
  if (a === 'pair' && one(PAIR.length)) return { x: PAIR[i][0], y: PAIR[i][1], rx: 27, ry: 28 };
  if (a === 'bundle' && one(3)) return { x: BUNDLE.x + i * BUNDLE.step, y: BUNDLE.y, rx: 40, ry: 34 };
  if (a === 'board' && one(BOARDS)) return field(BRIDGE.from + i + 0.5, (BRIDGE.back + BRIDGE.front) / 2, 0.45, 0.47);
  if (a === 'on' && one(BOARDS)) return field(BRIDGE.from + i + 0.5, BRIDGE.deck, 0.4, 0.3);
  if (a === 'deck' && b === 'start') return field(BRIDGE.from + 0.4, BRIDGE.deck, 0.4, 0.3);
  if (a === 'deck' && b === 'middle') return field(BRIDGE.from + BRIDGE.length / 2, BRIDGE.deck, 0.4, 0.3);
  if (a === 'across' && b === undefined) return field(19.0, GROUND, 0.6, 0.3);
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: BANK * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

const post = (h) => `<rect x="-22" y="${-h / 2}" width="44" height="${h}" fill="#b98a5a" stroke="#8a6248" stroke-width="3"/><ellipse cx="0" cy="${-h / 2}" rx="22" ry="7" fill="#d9b382" stroke="#8a6248" stroke-width="3"/>`;

// The background as SVG text. Flowers grow on the meadows, never in the brook or on the bridge.
export function paint(L) {
  const hor = L.horizon, B = BRIDGE, x0 = B.from * Q, x1 = (B.from + B.length) * Q, bx = STREAM.x * Q, bw = STREAM.w * Q;
  const path = (from, to) => `<rect x="${from}" y="${(GROUND - 0.35) * Q}" width="${to - from}" height="${0.9 * Q}" fill="#ead9b8"/>`;
  const pillar = (x) => `<rect x="${x - 9}" y="${B.front * Q}" width="18" height="${1.5 * Q}" fill="#8a6248"/>`;
  let steps = '';
  for (let k = 0; k < 4; k += 1) {
    steps += `<g transform="translate(${STEPS.up[k] * Q} ${STEPS.foot * Q - POSTS[k] / 2})">${post(POSTS[k])}</g>`;
    steps += `<g transform="translate(${STEPS.down[k] * Q} ${STEPS.foot * Q - POSTS[3 - k] / 2})">${post(POSTS[3 - k])}</g>`;
  }
  const world = `${sky(hor)}
  <path d="M${bx - 8} ${hor + 0.4 * Q} V9000 H${bx + bw + 8} V${hor + 0.4 * Q}Z" fill="#e8d5b5"/><path d="M${bx} ${hor + 0.3 * Q} V9000 H${bx + bw} V${hor + 0.3 * Q}Z" fill="#8fcbe6"/>
  <path d="M${bx + 40} ${2.6 * Q} v60 M${bx + 150} ${3.3 * Q} v70 M${bx + 90} ${6.8 * Q} v50 M${bx + 190} ${7.1 * Q} v40" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
  <rect x="-6000" y="${(BANK - 0.4) * Q}" width="${6000 + 5.2 * Q}" height="${0.75 * Q}" rx="20" fill="#ead9b8"/>${path(3.9 * Q, 4.7 * Q)}${path(18.5 * Q, 6000)}
  ${flowers(37, (x, y) => (x < STREAM.x - 0.5 && y < 2.6) || (x > STREAM.x + STREAM.w + 0.5 && y < 6.4 && (y < 2.6 || x > 15.6)), 1, 80, hor)}
  ${[x0 + 14, bx + 20, bx + bw - 20, x1 - 14].map(pillar).join('')}
  <rect x="${x0}" y="${B.back * Q}" width="${x1 - x0}" height="12" fill="#8a6248"/><rect x="${x0}" y="${B.front * Q - 8}" width="${x1 - x0}" height="16" rx="4" fill="#8a6248"/>
  <rect x="${x0}" y="${B.back * Q + 10}" width="${x1 - x0}" height="${(B.front - B.back) * Q - 16}" fill="#c9955c"/>
  <g stroke="#8a6248" stroke-width="9" stroke-linecap="round"><path d="M${x0 - 4} ${B.back * Q} V${B.back * Q - SLAT.h + 6} M${x1 + 4} ${B.back * Q} V${B.back * Q - SLAT.h + 6}"/>
  <path d="M${x0 - 4} ${B.back * Q - 22} H${x1 + 4} M${x0 - 4} ${B.back * Q - 62} H${x1 + 4}" stroke-width="7"/></g>${steps}`;
  return { world, ground: '', front: '' };
}

export function brookBackdrop() {
  return { id: 'brook', layout: layout(), paint, place, LAYER, views };
}
