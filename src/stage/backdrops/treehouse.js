// Piko's room in the treehouse (Eulentour B1 and B2), on the shared grid, in the look of the evening picture
// (src/stage/backdrops/evening.js, pikoRoom). This file does not touch the DOM.
//
// Round wooden walls with a round window, a shelf with three places for the game boxes, three little
// chalkboards, and Piko's nest on a low wooden stand. The rope ladder comes up through a hatch on the left. The
// things to tidy lie on the rug; the three boxes stand on the floor on the right until they go onto the shelf.
// The pictures of the things are here too (TREEHOUSE_PICTURES).
import { Q, WIDTH, views } from './grid.js';

const FLOOR = 4.6, SCALE = 0.7;
// Where Piko, the player's character and the guest stand, in fields (the guest only when the game is put away).
const ROW = { piko: 11.4, player: 13.4, guest: 15.4 };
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
// Putting the game away (17a): the basket of balls left of the rug, and the row in front of the track where the
// balls taken out lie ready.
const BASKET = { x: 2.6, y: 6.5 };
const READY = { x: 6.6, y: 6.85, gap: 0.45 };
// The ball machine on the rug, where its balls come out, and the two trays: the child's (blue) on the left,
// Piko's (red) on the right. While the machine is out, the track lies higher up, where the machine stood.
export const MACHINE = { x: 6.6, y: 5.0, out: { x: 7.45, y: 5.75 } };
export const TRAY = { me: { x: 3.9, y: 6.7 }, piko: { x: 9.3, y: 6.7 } };
// With the guest at the ball machine, three trays lie in a row: the child's, the guest's (yellow) and Piko's.
export const TRAY3 = { me: { x: 3.1, y: 6.7 }, guest: { x: 6.6, y: 6.7 }, piko: { x: 10.1, y: 6.7 } };
const TRACK_HIGH = 5.3;
// Memory for three: the cards lie in two rows on the rug; a pair found goes onto its finder's pile (the child's and
// Piko's where the trays lie, the guest's at the right edge of the rug). Afterwards the pairs lie in two rows, the
// guest's (or Piko's) above and the child's below; gap: how far apart they lie (one to one: the usual gap).
export const MEMORY = { x: 6.6, gap: 0.85, rows: [5.55, 6.6] };
const PAIRS = { x: 3.4, gap: 0.85, y: { piko: 5.55, guest: 5.55, me: 6.6 } };
const PILES = { ...TRAY, guest: { x: 10.6, y: 5.7 } };
// The chalkboards: one for each game (balls, cards, beads, guessing the colour).
const BOARDS = [11.0, 12.7, 14.4, 16.1];
// Guessing the colour: the colour buttons on the rug between the trays, and the two pictures to choose the game at
// the machine (the race, guessing the colour).
const GUESS = { x: 6.6, y: 6.7, gap: 0.9 };
const CHOICE = { x: [5.3, 7.9], y: 5.9 };
// Hiding beads: the string lies across the rug, the two bags lie at its ends, the child's on the left and Piko's
// on the right, and the stars of the game lie in a row beside each bag.
export const STRING = { x: 6.6, y: 5.7, gap: 0.55 };
export const BAG = { me: { x: 3.2, y: 6.65 }, piko: { x: 10.0, y: 6.65 } };
// The dice game (17d): a board with a start field (0) and n fields after it across the rug, the last the goal; the
// die lies above it. Each one's piece stands on its field, a little apart from the others.
export const DICE = { x: 6.6, y: 6.35, die: { x: 6.6, y: 5.25 } };
const diceGap = (n) => (n > 8 ? 0.66 : 0.92);
const PIECE = { me: [0, 0.24], guest: [-0.18, -0.2], piko: [0.18, -0.2] };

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
//   'basket'                       the basket of balls     'ready'      the row in front of the track (17a)
//   'machine', 'machine:out'       the ball machine, where a ball comes out
//   'tray:me', 'tray:piko'         the trays of the ball machine          'track:high'   the track where the machine stood
//   'pile:me', 'pile:piko', 'pile:guest'   the pairs found at memory      'row:me', 'row:piko', 'row:guest'   the rows afterwards
//   'guess:0' to 'guess:2'         the colour buttons                     'choice:0', 'choice:1'   race or guess the colour
//   'string'                       the string of beads                    'bag:me', 'bag:piko'   the bags to hide beads in
//   'dice:board', 'dice:die'       the board and the die of the dice game (where its fields lie: fieldAt)
export const PLACES = ['stand', 'hatch', 'below', 'spot', 'box', 'slot', 'shelf', 'nest', 'track', 'board', 'machine', 'tray', 'pile', 'row', 'string', 'bag', 'guess', 'choice', 'basket', 'ready', 'dice', 'left', 'right'];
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
  if (a === 'track' && b === 'high') return field(TRACK.x, TRACK_HIGH, 2.8, 0.4);
  if (a === 'machine' && b === undefined) return field(MACHINE.x, MACHINE.y, 0.9, 1.0);
  if (a === 'machine' && b === 'out') return field(MACHINE.out.x, MACHINE.out.y, 0.3, 0.3);
  if (a === 'tray') return TRAY[b] ? field(TRAY[b].x, TRAY[b].y, 1.4, 0.5) : null;
  if (a === 'pile') return PILES[b] ? field(PILES[b].x, PILES[b].y, 0.5, 0.5) : null;
  if (a === 'row') return PAIRS.y[b] ? field(PAIRS.x + 2.5 * PAIRS.gap, PAIRS.y[b], 3.0, 0.5) : null;
  if (a === 'string' && b === undefined) return field(STRING.x, STRING.y, 3.0, 0.35);
  if (a === 'bag') return BAG[b] ? field(BAG[b].x, BAG[b].y, 0.6, 0.55) : null;
  if (a === 'guess') return index(3) ? field(GUESS.x + (i - 1) * GUESS.gap, GUESS.y, 0.4, 0.4) : null;
  if (a === 'choice') return index(2) ? field(CHOICE.x[i], CHOICE.y, 0.9, 0.7) : null;
  if (a === 'dice') return b === 'board' ? field(DICE.x, DICE.y, 4.2, 0.45) : b === 'die' ? field(DICE.die.x, DICE.die.y, 0.4, 0.4) : null;
  if (a === 'basket' && b === undefined) return field(BASKET.x, BASKET.y, 0.8, 0.5);
  if (a === 'ready' && b === undefined) return field(READY.x, READY.y, 2.6, 0.35);
  if (a === 'board') return index(4) ? field(BOARDS[i], 1.45, 0.7, 0.55) : null;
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
// A card with the dots of a die (1 to 6); 0 is its back, face down.
const cardPicture = (d = 1) => (d === 0
  ? '<rect x="-17" y="-23" width="34" height="46" rx="5" fill="#3f8a6a" stroke="#8a6248" stroke-width="3"/><rect x="-11" y="-17" width="22" height="34" rx="3" fill="none" stroke="#9fd8b8" stroke-width="2"/><circle r="5" fill="#9fd8b8"/>'
  : `<rect x="-17" y="-23" width="34" height="46" rx="5" fill="#fffdf8" stroke="#8a6248" stroke-width="3"/>${(DOTS[d] ?? []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#3a3a3a"/>`).join('')}`);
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

// The ball machine: a glass dome with balls of the three colours on a red stand, a knob that turns (turn: how often
// it has turned) and a chute on the right. inside: what is in the dome, as counts { blue, red, yellow } (guessing
// the colour, so the balls can be counted); without it, a mixed heap.
const DOME = [[-4, -4], [-22, -10], [14, -8], [-12, -24], [6, -22], [24, -24], [-26, -30], [-4, -40], [16, -40], [-16, -46]];
function machinePicture(turn = 0, inside = null) {
  const heap = [[-18, -38, 0], [2, -44, 1], [20, -34, 2], [-10, -20, 1], [12, -16, 0], [-24, -10, 2], [26, -12, 0], [0, -30, 0], [-4, -4, 2]];
  const list = inside ? ['blue', 'red', 'yellow'].flatMap((c, k) => Array(inside[c] ?? 0).fill(k)).map((c, j) => [...DOME[j % DOME.length], c]) : heap;
  const balls = list.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${BALL_COLOURS[c]}" stroke="#00000022" stroke-width="1.5"/>`).join('');
  const a = (turn % 4) * 45;
  return `<ellipse cy="60" rx="46" ry="6" fill="#3b241633"/>
    <path d="M-30 10 H30 L38 58 H-38Z" fill="#e0524a" stroke="#a8332c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 34 H52 V44 H34" fill="#c9433c" stroke="#a8332c" stroke-width="3" stroke-linejoin="round"/>
    <circle cy="-22" r="40" fill="#dff3ff" stroke="#8fb8cf" stroke-width="4"/>${balls}<circle cx="-14" cy="-38" r="8" fill="#fff" opacity=".7"/>
    <rect x="-34" y="6" width="68" height="10" rx="4" fill="#a8332c"/>
    <g transform="translate(0 34) rotate(${a})"><circle r="11" fill="#f2c230" stroke="#b48a12" stroke-width="3"/><rect x="-3" y="-11" width="6" height="22" rx="2" fill="#b48a12"/></g>`;
}
// A tray of the ball machine with n hollows (5 in a row, or two rows of 5); side: 'me' blue, 'piko' red.
function trayPicture(n = 5, side = 'me') {
  const rows = n > 5 ? 2 : 1, w = 5 * TRACK.gap * Q + 24, h = rows * 30 + 14, colour = BALL_COLOURS[side === 'me' ? 0 : side === 'guest' ? 2 : 1];
  let cups = '';
  for (let j = 0; j < n; j++) { const p = trayCup(j, n); cups += `<circle cx="${p.x}" cy="${p.y}" r="12" fill="#8a5a3c"/>`; }
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#c9955c" stroke="${colour}" stroke-width="6"/>${cups}`;
}
// Where hollow j of a tray of n lies, relative to the tray's middle: the first row at the bottom.
const trayCup = (j, n) => ({ x: (-2 + (j % 5)) * TRACK.gap * Q, y: n > 5 ? (j < 5 ? 15 : -15) : 0 });
// The stars on a chalkboard: Piko's column (red dot) on the left, the child's (blue dot) on the right; up to six
// stars each, beyond that the number.
function starsPicture(piko = 0, me = 0) {
  const star = (x, y) => `<path transform="translate(${x} ${y}) scale(.55)" d="M0 -10 L3 -3 L10 -3 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-10 -3 L-3 -3Z" fill="#ffe066"/>`;
  const column = (n, x) => (n > 6 ? `<text x="${x}" y="12" font-size="20" text-anchor="middle" fill="#ffe066" font-family="sans-serif">${n}</text>`
    : Array.from({ length: n }, (_, i) => star(x + (i % 2 ? 7 : -7), -4 + Math.floor(i / 2) * 11)).join(''));
  return `<circle cx="-18" cy="-18" r="4" fill="${BALL_COLOURS[1]}"/><circle cx="18" cy="-18" r="4" fill="${BALL_COLOURS[0]}"/>${column(piko, -18)}${column(me, 18)}`;
}

// Hiding beads: the string with n places (a light mark where a bead can sit, so a gap shows), a bag to hide beads
// in (side: 'me' blue ribbon, 'piko' red), the cloth that covers the string while Piko hides some, and a star.
const stringWidth = (n) => (n - 1) * STRING.gap * Q + 40;
function stringPicture(n = 5) {
  const w = stringWidth(n);
  let marks = '';
  for (let j = 0; j < n; j += 1) marks += `<circle cx="${(-w / 2 + 20 + j * STRING.gap * Q).toFixed(1)}" cy="0" r="7" fill="#fff3d6" opacity=".8"/>`;
  return `<path d="M${-w / 2} 0 H${w / 2}" stroke="#6e4429" stroke-width="4" stroke-linecap="round"/>${marks}
    <circle cx="${-w / 2}" cy="0" r="6" fill="#6e4429"/><circle cx="${w / 2}" cy="0" r="6" fill="#6e4429"/>`;
}
function bagPicture(side = 'me') {
  // The child's bag blue, Piko's red; the bag of guessing the colour ('colours') green.
  const ribbon = side === 'me' ? BALL_COLOURS[0] : side === 'piko' ? BALL_COLOURS[1] : '#3fb08a';
  return `<ellipse cy="27" rx="26" ry="5" fill="#3b241633"/><path d="M-12 -18 Q-30 4 -24 20 Q0 32 24 20 Q30 4 12 -18Z" fill="#c9955c" stroke="#8a6248" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-12 -18 L-18 -28 M-4 -19 L-4 -30 M4 -19 L5 -30 M12 -18 L18 -28" stroke="#8a6248" stroke-width="3" stroke-linecap="round"/>
    <path d="M-14 -16 Q0 -10 14 -16" fill="none" stroke="${ribbon}" stroke-width="6" stroke-linecap="round"/>`;
}
function clothPicture(n = 5) {
  const w = stringWidth(n) + 30;
  return `<path d="M${-w / 2} 16 Q${-w / 2 + 4} -18 ${-w / 4} -20 Q0 -26 ${w / 4} -20 Q${w / 2 - 4} -18 ${w / 2} 16 Q${w / 4} 22 0 18 Q${-w / 4} 22 ${-w / 2} 16Z" fill="#8ab6e8" stroke="#5a86c0" stroke-width="3" stroke-linejoin="round"/>
    <path d="M${-w / 4} -18 Q${-w / 4 - 6} 0 ${-w / 4 + 2} 18 M${w / 4} -18 Q${w / 4 + 6} 0 ${w / 4 - 2} 18" stroke="#5a86c0" stroke-width="2" fill="none" opacity=".6"/>`;
}
// A colour button: a big ball of colour c in a light ring.
const buttonPicture = (c = 0) => `<circle r="20" fill="#fffdf8" stroke="#8a6248" stroke-width="3"/><circle r="14" fill="${BALL_COLOURS[c % 3]}"/><circle cx="-5" cy="-5" r="4" fill="#fff" opacity=".6"/>`;
// The two games in a box to choose from: at the machine the race (two trays filling up) and guessing the colour
// (three balls and a question mark); in the box of cards memory (two cards face up) and the dice game (a die and a
// piece).
function choicePicture(kind = 'race') {
  const card = '<rect x="-46" y="-36" width="92" height="72" rx="12" fill="#fffdf8" stroke="#8a6248" stroke-width="4"/>';
  if (kind === 'cards') return `${card}<g transform="translate(-16 0) scale(.9)">${cardPicture(2)}</g><g transform="translate(16 0) scale(.9)">${cardPicture(2)}</g>`;
  if (kind === 'dice') return `${card}<g transform="translate(-14 4)">${diePicture(3)}</g><g transform="translate(22 6) scale(1.1)">${piecePicture('me')}</g>`;
  if (kind === 'race') {
    const tray = (y, c, n) => `<rect x="-36" y="${y - 10}" width="72" height="20" rx="9" fill="#c9955c" stroke="${BALL_COLOURS[c]}" stroke-width="3"/>${Array.from({ length: n }, (_, j) => `<circle cx="${-26 + j * 13}" cy="${y}" r="6" fill="${BALL_COLOURS[c]}"/>`).join('')}`;
    return card + tray(-12, 0, 4) + tray(14, 1, 3);
  }
  return `${card}${[0, 1, 2].map((c) => `<circle cx="${-24 + c * 24}" cy="14" r="10" fill="${BALL_COLOURS[c]}"/>`).join('')}<text x="0" y="-6" font-size="30" font-weight="bold" text-anchor="middle" fill="#8a6248" font-family="sans-serif">?</text>`;
}
// The dice game: a die showing d dots (1 to 6), the board with n fields after the start (numbered, the goal with a
// flag), and a piece in its owner's colour (the child blue, Piko red, the guest yellow).
const diePicture = (d = 1) => `<rect x="-15" y="-15" width="30" height="30" rx="6" fill="#fffdf8" stroke="#8a6248" stroke-width="3"/>${(DOTS[d] ?? []).map(([x, y]) => `<circle cx="${(x * 0.8).toFixed(1)}" cy="${(y * 0.8).toFixed(1)}" r="3" fill="#3a3a3a"/>`).join('')}`;
function diceBoardPicture(n = 8) {
  const g = diceGap(n) * Q, w = n * g + g, s = g * 0.84;
  let fields = '';
  for (let i = 0; i <= n; i += 1) {
    const x = -w / 2 + g / 2 + i * g;
    const fill = i === 0 ? '#9fd8b8' : i === n ? '#ffe066' : '#fffdf8';
    fields += `<rect x="${(x - s / 2).toFixed(1)}" y="${(-s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="6" fill="${fill}" stroke="#8a6248" stroke-width="2.5"/>`;
    if (i > 0 && i < n) fields += `<text x="${x.toFixed(1)}" y="7" font-size="18" text-anchor="middle" fill="#8a6248" font-family="sans-serif">${i}</text>`;
  }
  const flag = `<g transform="translate(${(w / 2 - g / 2).toFixed(1)} 0)"><path d="M-4 14 V-16" stroke="#6e4429" stroke-width="3"/><path d="M-4 -16 L12 -10 L-4 -4Z" fill="#e0524a"/></g>`;
  return `<rect x="${-w / 2 - 6}" y="${-s / 2 - 8}" width="${w + 12}" height="${s + 16}" rx="12" fill="#c9955c" stroke="#8a6248" stroke-width="4"/>${fields}${flag}`;
}
const PIECE_COLOURS = { me: BALL_COLOURS[0], piko: BALL_COLOURS[1], guest: BALL_COLOURS[2] };
const piecePicture = (side = 'me') => `<ellipse cy="13" rx="10" ry="3" fill="#3b241633"/><path d="M-8 12 Q-8 2 -4 -2 Q-8 -8 0 -13 Q8 -8 4 -2 Q8 2 8 12Z" fill="${PIECE_COLOURS[side] ?? PIECE_COLOURS.me}" stroke="#00000033" stroke-width="2"/>`;
const starPicture = () => '<path transform="scale(1.1)" d="M0 -10 L3 -3 L10 -3 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-10 -3 L-3 -3Z" fill="#ffe066" stroke="#c99a12" stroke-width="1.5" stroke-linejoin="round"/>';

export const TREEHOUSE_PICTURES = {
  ball: ballPicture, card: cardPicture, bead: beadPicture, box: boxPicture, track: trackPicture, machine: machinePicture, tray: trayPicture, stars: starsPicture,
  string: stringPicture, bag: bagPicture, cloth: clothPicture, star: starPicture, button: buttonPicture, choice: choicePicture,
  die: diePicture, diceBoard: diceBoardPicture, piece: piecePicture,
};
export const TREEHOUSE_SIZE = {
  ball: [16, 16], card: [19, 25], bead: [13, 13], box: [40, 28], track: (n) => [((n - 1) * TRACK.gap * Q + 44) / 2, 22],
  machine: [46, 62], tray: (n) => [5 * TRACK.gap * Q / 2 + 12, (n > 5 ? 2 : 1) * 15 + 7], stars: [37, 27],
  string: (n) => [stringWidth(n) / 2, 8], bag: [28, 30], cloth: (n) => [(stringWidth(n) + 30) / 2, 24], star: [12, 12],
  button: [22, 22], choice: [48, 38],
  die: [16, 16], diceBoard: (n) => [((n + 1) * diceGap(n) * Q + 12) / 2, (diceGap(n) * Q * 0.84 + 16) / 2], piece: [10, 14],
};
// The dice game: where field i of a board of n lies, and where the piece of a side stands on it.
export const fieldAt = (i, n) => ({ x: (DICE.x + (i - n / 2) * diceGap(n)) * Q, y: DICE.y * Q });
export const pieceAt = (side, i, n) => { const f = fieldAt(i, n), [dx, dy] = PIECE[side] ?? PIECE.me; return { x: f.x + dx * Q, y: f.y + dy * Q }; };
// Where hollow j of a track of n lies (high: the track where the machine stood).
// Where ball k lies ready in front of the track (17a), up to eight in a row.
export const readyAt = (k) => ({ x: (READY.x + (k - 3.5) * READY.gap) * Q, y: READY.y * Q });
export const hollowAt = (j, n, high = false) => ({ x: TRACK.x * Q - ((n - 1) * TRACK.gap * Q) / 2 + j * TRACK.gap * Q, y: (high ? TRACK_HIGH : TRACK.y) * Q });
// Where hollow j of the tray of side ('me', 'piko') with n hollows lies.
export const trayAt = (side, j, n, three = false) => { const T = (three ? TRAY3 : TRAY)[side], c = trayCup(j, n); return { x: T.x * Q + c.x, y: T.y * Q + c.y }; };
// The middle of a side's tray (three: the guest plays at the machine too).
export const trayMiddle = (side, three = false) => { const T = (three ? TRAY3 : TRAY)[side]; return { x: T.x * Q, y: T.y * Q }; };
// Where card i of n lies at memory (two rows), and where pair j of a side lies in its row afterwards.
export const cardAt = (i, n) => {
  const cols = n / 2, c = i % cols, r = Math.floor(i / cols);
  return { x: (MEMORY.x + (c - (cols - 1) / 2) * MEMORY.gap) * Q, y: MEMORY.rows[r] * Q };
};
export const pairAt = (side, j, gap = PAIRS.gap) => ({ x: (PAIRS.x + j * gap) * Q, y: PAIRS.y[side] * Q });
// Where bead j of a string of n lies, and where star k of a side lies beside its bag at hiding beads.
export const beadAt = (j, n) => ({ x: STRING.x * Q - ((n - 1) * STRING.gap * Q) / 2 + j * STRING.gap * Q, y: STRING.y * Q });
export const starAt = (side, k) => ({ x: (BAG[side].x + (side === 'me' ? 1 : -1) * (0.9 + (k % 3) * 0.42)) * Q, y: (BAG[side].y + 0.2 - Math.floor(k / 3) * 0.42) * Q });
