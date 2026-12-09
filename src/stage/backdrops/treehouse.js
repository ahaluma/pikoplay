// Piko's room in the treehouse (Eulentour B1 and B2), on the shared grid, in the look of the evening picture
// (src/stage/backdrops/evening.js, pikoRoom). This file does not touch the DOM.
//
// Round wooden walls with a round window, a shelf with three places for the game boxes, three little
// chalkboards, and Piko's nest on a low wooden stand. The rope ladder comes up through a hatch on the left. The
// things to tidy lie on the rug; the three boxes stand on the floor on the right until they go onto the shelf.
// The pictures of the things are here too (TREEHOUSE_PICTURES).
import { Q, WIDTH, views } from './grid.js';

const FLOOR = 4.6, SCALE = 0.7;
// Where Piko and the player's character stand, in fields.
const ROW = { piko: 11.4, player: 13.4 };
export const SHELF = { from: 5.4, to: 9.6, top: 1.35, board: 2.55, low: 3.65 };
const SLOTS = [6.1, 7.5, 8.9];
export const NEST = { x: 17.3, top: 3.15, stand: 3.75 };
const HATCH = { x: 1.5, y: 5.7 };
const RUG = { x: 6.6, y: 6.15, rx: 4.6, ry: 1.25 };
// Where the things lie on the rug, and where the boxes stand on the floor.
const SPOTS = [[3.4, 5.55], [5.0, 5.85], [6.6, 5.45], [8.2, 5.8], [9.8, 5.55], [4.2, 6.6], [5.8, 6.75], [7.4, 6.55], [9.0, 6.75]];
const BOXES = [12.0, 13.9, 15.8];
const BOX_Y = 6.9;
export const TRACK = { x: 6.6, y: 6.1, gap: 0.5 };
const BOARDS = [11.0, 12.7, 14.4];

export function layout() {
  const y = FLOOR * Q;
  const seats = Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }]));
  return { id: 'treehouse', scale: SCALE, width: WIDTH * Q, ground: y, horizon: FLOOR * Q, bubbleScale: 0.5, seats, offLeft: -9 * Q, offRight: 29 * Q };
}

const field = (x, y, rx = 0.4, ry = 0.3) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// A place in the treehouse as { x, y, rx, ry }, or null.
//   'stand:piko', 'stand:player'   where they stand        'hatch'      the hatch with the ladder
//   'below'                        below the picture, where the ladder comes from
//   'spot:0' to 'spot:8'           a thing on the rug      'box:0' to 'box:2'   a box on the floor
//   'slot:0' to 'slot:2'           a place on the shelf    'shelf:front', 'shelf:beside'   in front of it, beside it
//   'nest:under', 'nest:on', 'nest:next'   at the nest     'track'      the ball track on the rug
//   'board:0' to 'board:2'         a chalkboard            'left', 'right'   outside the picture
export const PLACES = ['stand', 'hatch', 'below', 'spot', 'box', 'slot', 'shelf', 'nest', 'track', 'board', 'left', 'right'];
export function place(name, L) {
  const parts = String(name).split(':'), [a, b] = parts, i = Number(b);
  if (parts.length > 2) return null;
  const index = (n) => Number.isInteger(i) && i >= 0 && i < n;
  if (a === 'stand') return ROW[b] === undefined ? null : field(ROW[b], FLOOR, 0.6, 0.4);
  if (a === 'hatch' && b === undefined) return field(HATCH.x, HATCH.y, 0.9, 0.35);
  if (a === 'below' && b === undefined) return field(HATCH.x, 10.5, 0.5, 0.3);
  if (a === 'spot') return index(SPOTS.length) ? field(SPOTS[i][0], SPOTS[i][1], 0.35, 0.3) : null;
  if (a === 'box') return index(3) ? field(BOXES[i], BOX_Y, 0.8, 0.55) : null;
  if (a === 'slot') return index(3) ? field(SLOTS[i], SHELF.board - 0.45, 0.6, 0.45) : null;
  if (a === 'shelf') return b === 'front' ? field(7.5, FLOOR + 0.35, 0.8, 0.5) : b === 'beside' ? field(10.3, FLOOR - 0.1, 0.7, 0.5) : null;
  if (a === 'nest') {
    if (b === 'under') return field(NEST.x, FLOOR - 0.35, 0.8, 0.45);
    if (b === 'on') return field(NEST.x, NEST.top - 0.45, 0.8, 0.45);
    if (b === 'next') return field(NEST.x - 2.0, FLOOR - 0.1, 0.8, 0.5);
    return null;
  }
  if (a === 'track' && b === undefined) return field(TRACK.x, TRACK.y, 2.8, 0.4);
  if (a === 'board') return index(3) ? field(BOARDS[i], 1.45, 0.7, 0.55) : null;
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: FLOOR * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: FLOOR * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

// The room: wooden wall and roof, the window with the evening sky, the shelf, the chalkboards, the nest on its
// stand, the floor with the rug and the hatch.
export function paint() {
  let grain = '';
  for (let i = 0; i < 16; i += 1) {
    const x = (i * 1.3 - 0.4) * Q;
    grain += `<path d="M${x.toFixed(0)} ${-2 * Q} Q${(x + 18 - (i % 3) * 18).toFixed(0)} ${1.5 * Q} ${(x + 6).toFixed(0)} ${FLOOR * Q}" fill="none" stroke="#8a5530" stroke-width="${2 + (i % 3)}" opacity=".3"/>`;
  }
  const win = `<g transform="translate(${2.6 * Q} ${1.9 * Q})"><circle r="${1.15 * Q}" fill="#6e4429"/><circle r="${0.98 * Q}" fill="#f6c27a"/>
    <path d="M${-0.98 * Q} ${0.4 * Q} Q${-0.3 * Q} ${0.1 * Q} ${0.2 * Q} ${0.35 * Q} T${0.98 * Q} ${0.3 * Q} V${0.98 * Q} H${-0.98 * Q}Z" fill="#78c460"/>
    <path d="M${-0.98 * Q} 0 H${0.98 * Q} M0 ${-0.98 * Q} V${0.98 * Q}" stroke="#6e4429" stroke-width="9"/></g>`;
  const s = SHELF, shelf = `<g fill="#6e4429"><rect x="${s.from * Q}" y="${s.top * Q}" width="12" height="${(FLOOR - s.top) * Q}" rx="4"/>
    <rect x="${s.to * Q - 12}" y="${s.top * Q}" width="12" height="${(FLOOR - s.top) * Q}" rx="4"/>
    <rect x="${s.from * Q - 8}" y="${s.board * Q}" width="${(s.to - s.from) * Q + 16}" height="14" rx="5"/>
    <rect x="${s.from * Q - 8}" y="${s.low * Q}" width="${(s.to - s.from) * Q + 16}" height="14" rx="5"/>
    <rect x="${s.from * Q - 8}" y="${s.top * Q - 8}" width="${(s.to - s.from) * Q + 16}" height="12" rx="5"/></g>
    <g transform="translate(${(s.from + 0.5) * Q} ${s.low * Q})"><rect x="0" y="-48" width="20" height="48" rx="3" fill="#3f8a6a"/><rect x="22" y="-40" width="16" height="40" rx="3" fill="#e9782f"/><rect x="40" y="-52" width="22" height="52" rx="3" fill="#4a7bd1"/></g>`;
  const boards = BOARDS.map((x) => `<g transform="translate(${x * Q} ${1.45 * Q})"><rect x="-44" y="-34" width="88" height="68" rx="6" fill="#8a5a3c"/><rect x="-37" y="-27" width="74" height="54" rx="3" fill="#2f4a3a"/>
    <path d="M0 -24 V24" stroke="#fff" stroke-width="2" opacity=".5"/></g>`).join('');
  const n = NEST, nest = `<g transform="translate(${n.x * Q} 0)"><g fill="#6e4429"><rect x="-70" y="${n.stand * Q}" width="12" height="${(FLOOR - n.stand) * Q}" rx="4"/><rect x="58" y="${n.stand * Q}" width="12" height="${(FLOOR - n.stand) * Q}" rx="4"/>
    <rect x="-80" y="${n.stand * Q - 10}" width="160" height="14" rx="5"/></g>
    <path d="M-92 ${n.top * Q} Q-92 ${n.stand * Q} 0 ${n.stand * Q} Q92 ${n.stand * Q} 92 ${n.top * Q}Z" fill="#8a5a3c"/>
    <path d="M-84 ${n.top * Q} Q-44 ${n.top * Q - 20} 0 ${n.top * Q - 8} Q44 ${n.top * Q - 22} 84 ${n.top * Q} Q44 ${n.top * Q + 10} 0 ${n.top * Q + 2} Q-44 ${n.top * Q + 12} -84 ${n.top * Q}Z" fill="#7cc4e8"/>
    <g fill="none" stroke="#6e4429" stroke-width="3" stroke-linecap="round"><path d="M-86 ${n.top * Q + 8} q30 10 60 3"/><path d="M-14 ${n.top * Q + 14} q30 8 70 -4"/><path d="M-76 ${n.top * Q + 24} q46 12 92 4"/></g></g>`;
  const floor = `<rect x="-6000" y="${FLOOR * Q}" width="12000" height="9000" fill="#b5793f"/>
    <g stroke="#9a6233" stroke-width="3">${[5.2, 6.0, 7.0, 8.2].map((y) => `<path d="M-6000 ${y * Q} H6000"/>`).join('')}</g>
    <ellipse cx="${RUG.x * Q}" cy="${RUG.y * Q}" rx="${RUG.rx * Q}" ry="${RUG.ry * Q}" fill="#e9c46a"/><ellipse cx="${RUG.x * Q}" cy="${RUG.y * Q}" rx="${(RUG.rx - 0.4) * Q}" ry="${(RUG.ry - 0.25) * Q}" fill="none" stroke="#d4a24a" stroke-width="7"/>
    <ellipse cx="${HATCH.x * Q}" cy="${HATCH.y * Q}" rx="${0.95 * Q}" ry="${0.38 * Q}" fill="#5a3a22"/><ellipse cx="${HATCH.x * Q}" cy="${HATCH.y * Q + 4}" rx="${0.8 * Q}" ry="${0.28 * Q}" fill="#2e1d10"/>
    <path d="M${(HATCH.x - 0.35) * Q} ${HATCH.y * Q - 26} V${HATCH.y * Q + 10} M${(HATCH.x + 0.35) * Q} ${HATCH.y * Q - 26} V${HATCH.y * Q + 10}" stroke="#c9955c" stroke-width="5" stroke-linecap="round"/>`;
  const world = `<rect x="-6000" y="-6000" width="12000" height="${6000 + FLOOR * Q}" fill="#c98a52"/>${grain}
    <path d="M-6000 -6000 H6000 V${0.55 * Q} Q${10 * Q} ${-0.2 * Q} -6000 ${0.55 * Q}Z" fill="#7a4a2a"/>
    ${win}${shelf}${boards}${floor}${nest}`;
  return { world, ground: '', front: '' };
}

export function treehouseBackdrop() {
  return { id: 'treehouse', layout: layout(), paint, place, LAYER, views };
}

// ---------- The things, as SVG text around the origin (script units are stage units here)

const BALL_COLOURS = ['#4a7bd1', '#e0524a', '#f2c230'];
const DOTS = { 1: [[0, 0]], 2: [[-7, -9], [7, 9]], 3: [[-8, -10], [0, 0], [8, 10]], 4: [[-8, -9], [8, -9], [-8, 9], [8, 9]], 5: [[-8, -9], [8, -9], [0, 0], [-8, 9], [8, 9]], 6: [[-8, -11], [8, -11], [-8, 0], [8, 0], [-8, 11], [8, 11]] };
const BEAD_COLOURS = ['#c58be0', '#3fb08a', '#ff8fb3'];
// The three kinds and their boxes: 0 balls, 1 cards, 2 beads.
export const KINDS = ['ball', 'card', 'bead'];

const ballPicture = (c = 0) => `<ellipse cy="14" rx="13" ry="3" fill="#3b241633"/><circle r="14" fill="${BALL_COLOURS[c % 3]}"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".6"/>`;
const cardPicture = (d = 1) => `<rect x="-17" y="-23" width="34" height="46" rx="5" fill="#fffdf8" stroke="#8a6248" stroke-width="3"/>${(DOTS[d] ?? []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#3a3a3a"/>`).join('')}`;
const beadPicture = (c = 0) => `<circle r="11" fill="${BEAD_COLOURS[c % 3]}"/><circle r="4" fill="#5a3a22"/><circle cx="-4" cy="-5" r="2.5" fill="#fff" opacity=".6"/>`;
// A game box: wood with a picture of what goes inside on the front.
function boxPicture(j) {
  const inside = j === 0 ? `<g transform="scale(.75)">${ballPicture(0).replace(/<ellipse[^>]*>/, '')}</g>` : j === 1 ? `<g transform="scale(.55)">${cardPicture(3)}</g>` : `<g transform="scale(.9)">${beadPicture(0)}</g>`;
  return `<path d="M-38 -24 H38 L35 26 H-35Z" fill="#c9955c" stroke="#8a6248" stroke-width="4" stroke-linejoin="round"/><path d="M-38 -24 H38" stroke="#8a6248" stroke-width="8"/>
    <rect x="-17" y="-14" width="34" height="34" rx="6" fill="#fffdf8"/><g transform="translate(0 3)">${inside}</g>`;
}
// The ball track: a wooden rail with n hollows in a row, TRACK.gap fields apart.
function trackPicture(n) {
  const w = (n - 1) * TRACK.gap * Q + 44;
  let cups = '';
  for (let j = 0; j < n; j += 1) cups += `<circle cx="${(-w / 2 + 22 + j * TRACK.gap * Q).toFixed(1)}" cy="0" r="13" fill="#8a5a3c"/>`;
  return `<rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="18" fill="#c9955c" stroke="#8a6248" stroke-width="4"/>${cups}`;
}

export const TREEHOUSE_PICTURES = { ball: ballPicture, card: cardPicture, bead: beadPicture, box: boxPicture, track: trackPicture };
export const TREEHOUSE_SIZE = { ball: [16, 16], card: [19, 25], bead: [13, 13], box: [40, 28], track: (n) => [((n - 1) * TRACK.gap * Q + 44) / 2, 22] };
// Where hollow j of a track of n lies, relative to the track's middle.
export const hollowAt = (j, n) => ({ x: TRACK.x * Q - ((n - 1) * TRACK.gap * Q) / 2 + j * TRACK.gap * Q, y: TRACK.y * Q });
