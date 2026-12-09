// The meadow by the crossroads (docs/station-plans.md, the meadow), on the shared grid. This file does not
// touch the DOM.
//
// The friends stand on the path in front, a little past the signpost on the left. Behind them a wooden fence
// with a gate runs along the meadow. On the meadow the animals graze; at the back on the left a tree with a
// bush beside it, on the right a small red shed with a door. Sheep and cows come out of the shed and go back
// in; magpies come from the sky, sit in the tree or on the fence, and fly away.
import { Q, WIDTH, views, sky } from './grid.js';

const GROUND = 7.9, HORIZON = 1.6;
const SCALE = 0.7;
// Where the friends stand on the path.
const STAND = { piko: 2.0, player: 3.9, guest: 5.8 };
// The fence: the top rail, and the gate.
export const FENCE = { y: 6.75, gate: 8.6 };
// The shed (its walls, roof and door) and the tree with its crown and the bush.
export const SHED = { left: 15.6, right: 19.2, top: 3.0, roof: 1.9, ground: 5.25, door: 16.7 };
export const TREE = { x: 7.4, crown: 2.3, r: 1.45, ground: 5.4 };
const BUSH = { x: 11.1, y: 4.25 };
// The places on the meadow where animals stand, spread out with room between them, front to back.
const SPOTS = [
  [10.2, 5.9], [12.6, 5.95], [14.9, 5.85], [9.6, 4.95], [11.9, 5.05], [14.2, 4.95],
  [10.6, 4.05], [13.0, 4.1], [15.0, 4.15],
];
// Places on the top rail of the fence for magpies, and branches in the tree.
const RAIL = [9.6, 11.0, 12.4, 13.8, 15.2, 16.6, 18.0, 19.2];
const BRANCHES = [[6.6, 2.0], [7.6, 1.5], [8.4, 2.2], [7.0, 2.8], [8.1, 2.9], [7.5, 2.3]];

export const SPOT_COUNT = SPOTS.length;
export const RAIL_COUNT = RAIL.length;
export const BRANCH_COUNT = BRANCHES.length;

export function layout() {
  const y = GROUND * Q;
  const seats = Object.fromEntries(Object.entries(STAND).map(([k, f]) => [k, { x: f * Q, y }]));
  return { id: 'meadow', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5, seats, offLeft: -9 * Q, offRight: 29 * Q };
}

const field = (x, y, rx = 0.4, ry = 0.3) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// A place at the meadow as { x, y, rx, ry }, or null.
//   'stand:piko'             where a friend stands on the path        'spot:0' to 'spot:8'   on the meadow
//   'rail:0' to 'rail:7'     on the fence (magpies)                   'branch:0' to 'branch:5'   in the tree
//   'door'                   the shed's door                         'behind:shed', 'behind:tree'   hidden
//                            (round the shed's far side, out of the picture; in the crown of the tree)
//   'tree'                   the crown of the tree                    'meadow'   the whole meadow
//   'sky:left', 'sky:right'  where magpies come from and fly to       'left', 'right'   outside the picture
//   'waiting'                the sky where magpies hover before they land
export const PLACES = ['stand', 'spot', 'rail', 'branch', 'door', 'behind', 'tree', 'meadow', 'sky', 'waiting', 'left', 'right'];
export function place(name, L) {
  const parts = String(name).split(':'), [a, b] = parts, i = Number(b);
  if (parts.length > 2) return null;
  const index = (n) => Number.isInteger(i) && i >= 0 && i < n && String(i) === b;
  if (a === 'stand') return STAND[b] === undefined ? null : field(STAND[b], GROUND, 0.6, 0.4);
  if (a === 'spot') return index(SPOTS.length) ? field(SPOTS[i][0], SPOTS[i][1], 0.6, 0.4) : null;
  if (a === 'rail') return index(RAIL.length) ? field(RAIL[i], FENCE.y - 0.12, 0.3, 0.25) : null;
  if (a === 'branch') return index(BRANCHES.length) ? field(BRANCHES[i][0], BRANCHES[i][1], 0.3, 0.25) : null;
  if (a === 'door' && b === undefined) return field(SHED.door, SHED.ground - 0.35, 0.55, 0.6);
  if (a === 'behind') return b === 'shed' ? field(WIDTH + 1.2, SHED.ground - 0.3, 0.5, 0.4) : b === 'tree' ? field(TREE.x, TREE.crown, 0.6, 0.5) : null;
  if (a === 'tree' && b === undefined) return field(TREE.x, TREE.crown, TREE.r, TREE.r * 0.9);
  if (a === 'meadow' && b === undefined) return field(12.4, 5.0, 3.6, 1.3);
  if (a === 'waiting' && b === undefined) return field(18.2, 1.0, 1.6, 0.8);
  if (a === 'sky') return b === 'left' ? field(-1.5, 0.6) : b === 'right' ? field(21.5, 0.4) : null;
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: GROUND * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

// A small signpost at the left edge: the crossroads is right here.
const signpost = () => {
  const x = 0.55 * Q, top = 4.2 * Q, foot = 7.25 * Q;
  return `<ellipse cx="${x}" cy="${foot}" rx="26" ry="7" fill="#0002"/><rect x="${x - 8}" y="${top}" width="16" height="${foot - top}" rx="6" fill="#8a6248"/>
  <path d="M${x - 60} ${top + 14} H${x + 40} L${x + 58} ${top + 34} L${x + 40} ${top + 54} H${x - 60}Z" fill="#c9955c" stroke="#8a6248" stroke-width="4" stroke-linejoin="round"/>
  <path d="M${x + 60} ${top + 74} H${x - 40} L${x - 58} ${top + 94} L${x - 40} ${top + 114} H${x + 60}Z" fill="#c9955c" stroke="#8a6248" stroke-width="4" stroke-linejoin="round"/>`;
};

// The shed: red walls, a dark roof, a door that stands open a crack.
const shed = () => {
  const { left, right, top, roof, ground, door } = SHED, l = left * Q, r = right * Q, t = top * Q, g = ground * Q;
  return `<ellipse cx="${(l + r) / 2}" cy="${g + 6}" rx="${(r - l) / 2 + 20}" ry="12" fill="#0002"/>
  <rect x="${l}" y="${t}" width="${r - l}" height="${g - t}" fill="#c9483f"/>
  <path d="M${l + 18} ${t + 10} V${g - 4} M${l + 54} ${t + 10} V${g - 4} M${r - 54} ${t + 10} V${g - 4} M${r - 18} ${t + 10} V${g - 4}" stroke="#a83a33" stroke-width="5"/>
  <path d="M${l - 24} ${t + 8} L${(l + r) / 2} ${roof * Q} L${r + 24} ${t + 8}Z" fill="#6b4a3a" stroke="#4e3529" stroke-width="5" stroke-linejoin="round"/>
  <rect x="${r - 0.95 * Q}" y="${t + 0.35 * Q}" width="${0.55 * Q}" height="${0.5 * Q}" fill="#ffe9a8" stroke="#fff" stroke-width="5"/>
  <rect x="${(door - 0.45) * Q}" y="${g - 1.25 * Q}" width="${0.9 * Q}" height="${1.25 * Q}" fill="#3b2a22"/>
  <path d="M${(door - 0.45) * Q} ${g - 1.25 * Q} L${(door - 0.7) * Q} ${g - 1.18 * Q} V${g + 4} L${(door - 0.45) * Q} ${g}Z" fill="#f4e6c8" stroke="#a83a33" stroke-width="3"/>`;
};

// The tree with a round crown, and the bush beside it.
const tree = () => {
  const { x, crown, r, ground } = TREE;
  return `<ellipse cx="${x * Q}" cy="${ground * Q + 4}" rx="70" ry="12" fill="#0002"/>
  <path d="M${x * Q - 16} ${ground * Q} Q${x * Q - 8} ${(crown + 1) * Q} ${x * Q - 10} ${crown * Q} H${x * Q + 10} Q${x * Q + 8} ${(crown + 1) * Q} ${x * Q + 16} ${ground * Q}Z" fill="#8a6248"/>
  <g fill="#4f9a3a"><circle cx="${x * Q}" cy="${crown * Q}" r="${r * Q}"/><circle cx="${(x - 0.95) * Q}" cy="${(crown + 0.35) * Q}" r="${0.85 * Q}"/><circle cx="${(x + 0.95) * Q}" cy="${(crown + 0.35) * Q}" r="${0.85 * Q}"/></g>
  <g fill="#6bb84f"><circle cx="${(x - 0.4) * Q}" cy="${(crown - 0.4) * Q}" r="${0.6 * Q}"/><circle cx="${(x + 0.6) * Q}" cy="${(crown - 0.2) * Q}" r="${0.45 * Q}"/></g>
  <g transform="translate(${BUSH.x * Q} ${BUSH.y * Q})"><ellipse cy="10" rx="60" ry="10" fill="#0002"/><g fill="#4f9a3a"><circle cx="-30" r="28"/><circle cx="8" cy="-10" r="34"/><circle cx="38" cy="2" r="24"/></g></g>`;
};

// The fence along the front of the meadow, with the gate.
const fence = () => {
  const y = FENCE.y * Q, posts = [];
  for (let x = -1; x <= WIDTH + 1; x += 1.4) if (Math.abs(x - FENCE.gate) > 0.6) posts.push(x);
  const rail = (dy) => `<path d="M${-Q} ${y + dy} H${(FENCE.gate - 0.55) * Q} M${(FENCE.gate + 0.55) * Q} ${y + dy} H${(WIDTH + 1) * Q}" stroke="#b07f4a" stroke-width="9" stroke-linecap="round"/>`;
  const gate = `<g stroke="#c9955c" stroke-width="7" stroke-linecap="round"><path d="M${(FENCE.gate - 0.5) * Q} ${y - 2} H${(FENCE.gate + 0.5) * Q} M${(FENCE.gate - 0.5) * Q} ${y + 26} H${(FENCE.gate + 0.5) * Q} M${(FENCE.gate - 0.5) * Q} ${y + 26} L${(FENCE.gate + 0.5) * Q} ${y - 2}"/></g>`;
  return `${rail(0)}${rail(28)}${posts.map((x) => `<rect x="${x * Q - 7}" y="${y - 18}" width="14" height="66" rx="5" fill="#8a6248"/>`).join('')}${gate}`;
};

// Tufts of grass and a few flowers on the meadow.
const grass = () => {
  let out = '';
  for (const [x, y] of [[9.0, 6.3], [11.4, 6.4], [13.6, 6.35], [16.2, 6.2], [18.4, 6.0], [9.4, 3.6], [12.0, 3.5], [14.2, 3.4], [17.6, 5.8], [3.0, 5.6], [5.2, 4.6], [1.6, 3.4]]) {
    out += `<path d="M${x * Q} ${y * Q} l-6 -16 M${x * Q} ${y * Q} l0 -20 M${x * Q} ${y * Q} l6 -16" stroke="#4f8f3a" stroke-width="3" stroke-linecap="round"/>`;
  }
  return out;
};

// The meadow, the path in front, the tree and the shed at the back, the fence; the signpost on the left.
export function paint(L) {
  const g = GROUND * Q;
  const world = `${sky(L.horizon)}${grass()}${tree()}${shed()}
  <path d="M-6000 ${g - 0.55 * Q} H6000 V${g + 0.7 * Q} H-6000Z" fill="#ead9b8"/>
  <path d="M-6000 ${g - 0.55 * Q} H6000 M-6000 ${g + 0.7 * Q} H6000" stroke="#d9c49c" stroke-width="4"/>
  ${fence()}${signpost()}`;
  return { world, ground: '', front: '' };
}

export function meadowBackdrop() {
  return { id: 'meadow', layout: layout(), paint, place, LAYER, views };
}
