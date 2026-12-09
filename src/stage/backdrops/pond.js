// The pond, taken over from Eulentour (the "teich" form; the ditch comes with its own station). This file does
// not touch the DOM.
//
// The characters stand up on the bank and look at the water in front of them: so they see the ducks they talk
// about. A small island with reeds divides the water into two bays.
import { Q, WIDTH, views as gridViews, cell, flowers, sky } from './grid.js';
import { PLACE } from '../things.js';

// When bread lies on the board, the view comes close: board, ducks and characters stay visible, and the board
// gets big enough to drag on. x and middle: the centre in fields, f: how much closer. 'bread' when feeding,
// 'bays' when sharing fairly (both bays must show).
export const NEAR = { bread: { x: 7.8, middle: 3.7, f: 1.4 }, bays: { x: 8.8, middle: 4.4, f: 1.3 } };
export function views(width, height) {
  const v = gridViews(width, height), [x0, y0, w, h] = v.near, within = (a, min, max) => Math.max(min, Math.min(max, a));
  for (const [name, n] of Object.entries(NEAR)) {
    const nw = w / n.f, nh = h / n.f;
    v[name] = [within(n.x * Q - nw / 2, x0, x0 + w - nw), within(n.middle * Q - nh / 2, y0, y0 + h - nh), nw, nh];
  }
  return v;
}

const BANK = 3.55, HORIZON = 1.5;
// The scale of this backdrop; how tall a character stands in it comes on top (SCALE in src/stage/figures.js).
const SCALE = 0.7;
// Where the characters stand on the bank, in fields, from left to right.
const STANDS = [1.2, 2.9, 4.6];
// The water, in fields.
export const WATER = { x: 0.7, y: 4.05, w: 18.6, h: 3.45 };
const TONGUE = 9.1;
const BOARD = { x: 8.9, y: 2.95 };

// The layout: where everybody stands. seats: one per role of the cast (src/core/cast.js). Piko, player and
// guest stand on the left bank.
export function layout() {
  const y = BANK * Q, stand = (field) => ({ x: field * Q, y });
  return {
    id: 'pond', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5,
    seats: { piko: stand(STANDS[0]), player: stand(STANDS[1]), guest: stand(STANDS[2]) },
    offLeft: -9 * Q, offRight: 29 * Q,
  };
}

const SCATTER = [[8, 5.1], [10.6, 6.9], [12.3, 4.8], [14.6, 7.0], [16.6, 5.2]];

// A place at the pond as { x, y, rx, ry }, or null if the stage knows it itself.
//   'duck:front:3', 'duck:back:3', 'duck:far:3'   the three rows on the water
//   'bay:left', 'bay:right'        a whole bay          'bay:left:2'  a place in a bay
//   'bay:left:crumb:1'             bread in the water   'flight:left:2'  in the air above a bay
//   'reeds:1'  behind the reeds    'flock:7'  four rows of five    'chain:2'  mother and ducklings in a line
//   'scatter:2'  spread out        'air:1'  above the picture      'sky:1'  in the sky
//   'board', 'board:4', 'bag', 'basket', 'bin', 'at:board', 'at:bin'
//   'stand:1'  a place on the bank  'left', 'right'  outside the picture
export const PLACES = ['duck', 'bay', 'flight', 'reeds', 'flock', 'chain', 'scatter', 'air', 'sky', 'board', 'bag', 'basket', 'bin', 'at', 'stand', 'left', 'right'];
export function place(name, L) {
  const parts = String(name).split(':'), [a, x, y] = parts, i = Number(x), j = Number(y);
  if (a === 'duck') {
    if (x === 'front') return cell(6.4 + j * 1.25, 4.75);
    if (x === 'back') return cell(6.9 + j * 1.2, 5.85);
    if (x === 'far') return cell(4.4 + (j % 10) * 1.4, 6.65 + Math.floor(j / 10) * 0.5, 0.5, 0.3);
    return null;
  }
  if (a === 'bay') {
    if (x !== 'left' && x !== 'right') return null;
    const from = x === 'left' ? 3.1 : 10.6;
    if (y == null) return cell(from + 2.3, 5.75, 2.9, 1.2);
    if (y === 'crumb') return cell(from + 0.3 + Number(parts[3]) * 0.75, 4.5, 0.4, 0.4);
    return cell(from + (j % 5) * 1.15, 5.3 + Math.floor(j / 5) * 1.0);
  }
  // Above a bay in the air: ducks circle there before they land.
  if (a === 'flight') return cell((x === 'left' ? 3.1 : 10.6) + (j % 5) * 1.15, 1.7 + Math.floor(j / 5) * 0.85);
  if (a === 'reeds') return cell(18.75 + (i % 2) * 0.4, 4.7 + i * 0.6);
  if (a === 'flock') return cell(9.9 + (i % 5) * 1.3, 4.6 + Math.floor(i / 5) * 0.85);
  if (a === 'chain') return cell(8.4 + i * 1.3, 5.3);
  if (a === 'scatter') return cell(...SCATTER[i % SCATTER.length]);
  if (a === 'air') return cell(9 + i * 1.4, -2.5);
  if (a === 'sky') return cell(9.5 + i * 1.7, 0.75);
  if (a === 'board') {
    if (x == null) return { x: BOARD.x * Q, y: BOARD.y * Q, rx: 2.5 * PLACE, ry: PLACE };
    return { x: BOARD.x * Q + ((i % 5) - 2) * PLACE, y: BOARD.y * Q + (Math.floor(i / 5) - 0.5) * PLACE, rx: PLACE / 2, ry: PLACE / 2 };
  }
  if (a === 'bag') return cell(11.5, 3.6, 0.4, 0.5);
  if (a === 'basket') return cell(6.0, 3.65, 0.5, 0.4);
  if (a === 'bin') return cell(19.2, 3.2, 0.6, 0.7);
  if (a === 'at' && x === 'board') return cell(12.7, BANK, 0.6, 0.3);
  if (a === 'at' && x === 'bin') return cell(18.1, BANK, 0.6, 0.3);
  if (a === 'stand') return STANDS[i] == null ? null : cell(STANDS[i], BANK, 0.6, 0.3);
  if (a === 'left' && x == null) return { x: L.offLeft, y: L.ground, rx: 40, ry: 20 };
  if (a === 'right' && x == null) return { x: L.offRight, y: L.ground, rx: 40, ry: 20 };
  return null;
}

// Swimming things lie under the characters and behind the reeds; flat things on the ground.
export const LAYER = { duck: 'water', 'mother-duck': 'water', duckling: 'water', 'duck-diving': 'water', 'duck-under': 'water', 'bread-board': 'ground' };

const stalk = (x, y, h) => `<path d="M${x} ${y} q-6 ${-h / 2} 2 ${-h}" stroke="#4f8f3a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="${x + 2}" cy="${y - h - 12}" rx="6" ry="16" fill="#7a5230"/>`;
const bucket = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="2" rx="${0.5 * Q}" ry="8" fill="#0002"/><path d="M-24 0 L-30 -66 H30 L24 0Z" fill="#6f7f8c" stroke="#4c5a66" stroke-width="3" stroke-linejoin="round"/><rect x="-34" y="-74" width="68" height="12" rx="5" fill="#4c5a66"/></g>`;

// The background as SVG text: { world, ground, front }. front lies over the ducks: the reeds.
export function paint(L) {
  const w = WATER, x = w.x * Q, y = w.y * Q, b = w.w * Q, h = w.h * Q, tx = TONGUE * Q, bottom = y + h;
  const leaf = (lx, ly, turn) => `<g transform="translate(${lx * Q} ${ly * Q}) rotate(${turn})"><ellipse rx="26" ry="12" fill="#5aa64a"/><path d="M0 0 L20 -8" stroke="#8fcbe6" stroke-width="4"/></g>`;
  const world = `${sky(L.horizon)}
  <rect x="${x - 10}" y="${y - 10}" width="${b + 20}" height="${h + 9000}" rx="${1.2 * Q}" fill="#e8d5b5"/>
  <rect x="${x}" y="${y}" width="${b}" height="${h + 9000}" rx="${1.1 * Q}" fill="#8fcbe6"/>
  <path d="M${x + 90} ${y + 60} h70 M${x + 520} ${y + 40} h60 M${x + 760} ${y + 150} h80 M${x + 200} ${y + 170} h50 M${x + 980} ${y + 70} h60" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
  <ellipse cx="${tx}" cy="${bottom - 24}" rx="34" ry="18" fill="#6cba55" stroke="#e8d5b5" stroke-width="6"/>
  ${stalk(tx - 8, bottom - 22, 30)}${stalk(tx + 9, bottom - 28, 24)}
  ${leaf(2.0, 6.9, 0)}<circle cx="${2.0 * Q - 6}" cy="${6.9 * Q - 5}" r="7" fill="#ff8fb3"/>${leaf(16.9, 4.6, 180)}
  ${flowers(71, (fx, fy) => fy < 2.4 || (fx > 13.4 && fx < 17.2 && fy < 3.7), 1, 80, L.horizon)}
  ${bucket(19.2 * Q, 3.6 * Q)}`;
  let reeds = '';
  for (let i = 0; i < 9; i += 1) reeds += stalk((18.5 + (i % 3) * 0.45 + (i % 2) * 0.1) * Q, (5.2 + Math.floor(i / 3) * 1.05) * Q, 86 + (i % 4) * 12);
  return { world, ground: '', front: reeds };
}

// The backdrop for a visit.
export function pondBackdrop() {
  return { id: 'pond', layout: layout(), paint, place, LAYER, views };
}
