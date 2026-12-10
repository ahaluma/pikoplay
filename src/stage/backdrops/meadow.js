// The meadow by the crossroads (docs/station-plans.md, the meadow), on the shared grid. This file does not
// touch the DOM.
//
// The friends stand on the path at the back, a little past the signpost on the left, and look over the fence
// at the meadow in front of them, towards the child: so they face what they talk about, and the meadow lies
// close, big enough to count and to move animals on. On the meadow the animals graze; in front on the left a
// small red shed with a door, on the right a tree with a bush beside it. Sheep and cows come out of the shed and
// go back in; blackbirds come from the sky, sit in the tree or on the fence, and fly away.
import { Q, WIDTH, views, sky } from './grid.js';

const GROUND = 3.35, HORIZON = 1.3;
const SCALE = 0.7;
// Where the friends stand on the path, and somebody passing by (the farmer of "Are they all there?").
const STAND = { piko: 3.6, player: 5.4, guest: 7.2, visitor: 9.4 };
// The path at the back: its back and front edge.
const PATH = { back: 2.75, front: 3.75 };
// The fence in front of the path: the top rail, and the gate.
export const FENCE = { y: 4.15, gate: 12.0 };
// The shed (its walls, roof and door) and the tree with its crown and the bush, in front on the meadow.
export const SHED = { left: 0.5, right: 4.1, top: 4.65, roof: 3.55, ground: 6.9, door: 3.15 };
export const TREE = { x: 18.0, crown: 4.0, r: 1.45, ground: 6.9 };
const BUSH = { x: 16.2, y: 5.15 };
// The signpost at the left end of the path, and where the friends stand in front of it, looking up at it.
const POST = { x: 1.2, top: 0.3, foot: 2.95 };
const AT_POST = { piko: 0.9, player: 1.95, guest: 3.0 };
// The places on the meadow where animals stand, spread out with room between them, front to back.
const SPOTS = [
  [6.6, 6.5], [9.9, 6.5], [13.2, 6.5], [8.2, 5.9], [11.5, 5.9], [14.8, 5.9],
  [6.8, 5.3], [10.1, 5.3], [13.4, 5.3], [16.4, 6.5],
];
// Places on the top rail of the fence for blackbirds (the first nearest the friends), and branches in the tree.
const RAIL = [8.4, 9.8, 11.2, 13.0, 14.4, 15.8, 17.2, 18.6];
const BRANCHES = [[-0.8, -0.3], [0.2, -0.8], [1.0, -0.1], [-0.4, 0.5], [0.7, 0.6], [0.1, 0.0]].map(([dx, dy]) => [TREE.x + dx, TREE.crown + dy]);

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
//   'post:piko'              where a friend stands at the signpost
//   'rail:0' to 'rail:7'     on the fence (blackbirds)                   'branch:0' to 'branch:5'   in the tree
//   'door'                   the shed's door                         'behind:shed', 'behind:tree'   hidden
//                            (round the shed's far side, out of the picture on the left; in the crown of the tree)
//   'tree'                   the crown of the tree                    'meadow'   the whole meadow
//   'sky:left', 'sky:right'  where blackbirds come from and fly to       'left', 'right'   outside the picture
//   'waiting'                the sky where blackbirds hover before they land
export const PLACES = ['stand', 'post', 'spot', 'rail', 'branch', 'door', 'behind', 'tree', 'meadow', 'sky', 'waiting', 'left', 'right'];
export function place(name, L) {
  const parts = String(name).split(':'), [a, b] = parts, i = Number(b);
  if (parts.length > 2) return null;
  const index = (n) => Number.isInteger(i) && i >= 0 && i < n && String(i) === b;
  if (a === 'stand') return STAND[b] === undefined ? null : field(STAND[b], GROUND, 0.6, 0.4);
  if (a === 'post') return AT_POST[b] === undefined ? null : field(AT_POST[b], PATH.front - 0.1, 0.6, 0.4);
  if (a === 'spot') return index(SPOTS.length) ? field(SPOTS[i][0], SPOTS[i][1], 0.6, 0.4) : null;
  if (a === 'rail') return index(RAIL.length) ? field(RAIL[i], FENCE.y - 0.12, 0.3, 0.25) : null;
  if (a === 'branch') return index(BRANCHES.length) ? field(BRANCHES[i][0], BRANCHES[i][1], 0.3, 0.25) : null;
  if (a === 'door' && b === undefined) return field(SHED.door, SHED.ground - 0.35, 0.55, 0.6);
  if (a === 'behind') return b === 'shed' ? field(-1.2, SHED.ground - 0.3, 0.5, 0.4) : b === 'tree' ? field(TREE.x, TREE.crown, 0.6, 0.5) : null;
  if (a === 'tree' && b === undefined) return field(TREE.x, TREE.crown, TREE.r, TREE.r * 0.9);
  if (a === 'meadow' && b === undefined) return field(10.7, 5.9, 4.9, 0.95);
  if (a === 'waiting' && b === undefined) return field(18.2, 1.0, 1.6, 0.8);
  if (a === 'sky') return b === 'left' ? field(-1.5, 0.6) : b === 'right' ? field(21.5, 0.4) : null;
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: GROUND * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

// A small signpost at the left end of the path: the crossroads is right here.
const signpost = () => {
  const x = POST.x * Q, top = POST.top * Q, foot = POST.foot * Q;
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

// Tufts of grass on the meadow and behind the path.
const grass = () => {
  let out = '';
  for (const [x, y] of [[5.4, 5.3], [8.0, 7.1], [11.6, 7.2], [15.2, 7.0], [9.0, 5.0], [12.4, 5.2], [16.6, 6.6], [14.6, 4.95], [3.0, 2.3], [9.4, 2.2], [13.8, 2.4], [17.6, 2.1]]) {
    out += `<path d="M${x * Q} ${y * Q} l-6 -16 M${x * Q} ${y * Q} l0 -20 M${x * Q} ${y * Q} l6 -16" stroke="#4f8f3a" stroke-width="3" stroke-linecap="round"/>`;
  }
  return out;
};

// The path at the back with the signpost, the fence, and the meadow in front with the shed and the tree.
export function paint(L) {
  const back = PATH.back * Q, front = PATH.front * Q;
  const world = `${sky(L.horizon)}${grass()}
  <path d="M-6000 ${back} H6000 V${front} H-6000Z" fill="#ead9b8"/>
  <path d="M-6000 ${back} H6000 M-6000 ${front} H6000" stroke="#d9c49c" stroke-width="4"/>
  ${signpost()}${fence()}${shed()}${tree()}`;
  return { world, ground: '', front: '' };
}

export function meadowBackdrop() {
  return { id: 'meadow', layout: layout(), paint, place, LAYER, views };
}
