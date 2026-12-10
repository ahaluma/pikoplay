// The playground, after Eulentour (js/quer/kulissen/spielplatz.js), on the grid every backdrop shares. This file
// does not touch the DOM. Each activity shows its part of the playground (docs/station-plans.md): the slide or
// the ice-cream van, the frog pond, the seesaw with the sandpit, or the little train.
//
// The friends come from the left, over the bridge. The slide stands on the right: a ladder up to a platform and
// a red chute down to the sand. Whoever waits stands in a line on the path, from the ladder to the left, so the
// first in the line is the one at the ladder. The ice-cream van stands on the right too: the seller looks out
// of its window, the cones stand in holders on the counter, the chain of rings hangs on its side, and the queue
// goes from the window to the left. On the left is a bench to eat on. The frog pond lies behind the path, with
// a row of lily pads from left to right, each with a number: a number track from 0 to 10 (or 0 to 5, wider apart).
// The seesaw stands left of the middle; beside the big slide on the right is a measuring stick, and in front of it
// the sandpit with a heap of sand.
import { Q, WIDTH, focused, sky, flowers } from './grid.js';

const GROUND = 6.3, HORIZON = 1.6;
const SCALE = 0.62;
// Where the friends stop when they arrive, in fields, before they join the line.
const ROW = { player: 1.2, piko: 2.6, guest: 4.0 };
// The slide: the ladder, the platform on top and where the chute ends.
// A big slide (the person's wish of 10 December 2026): a high platform, ten steps up to it, and a long chute that
// ends well inside the right edge, so the whole slide shows on every screen.
export const SLIDE = { ladder: 14.4, top: 2.0, platform: 15.0, end: 18.8 };
// The line: place 0 stands at the ladder, the others one step further left each. Spread out, they stand
// further apart.
export const LINE = { front: 13.4, step: 1.45, wide: 2.1, places: 8 };
// The steps up to the slide, made of soft blocks: step 1 has one block, step 2 two, up to 3, 5 or 10 steps. The
// top step stands where the ladder stood and reaches the platform. A block is as wide as BLOCK_WIDE (in stage
// units, by the number of steps) and as high as the platform's height shared out among the steps.
export const STEP_COUNTS = [3, 5, 10];
const BLOCK_WIDE = { 3: 80, 5: 64, 10: 52 };
export const blockSize = (n) => ({ w: BLOCK_WIDE[n] / Q, h: (GROUND - SLIDE.top) / n });
// Step i (1 to n): the middle of its tower and the height of its top, in fields.
const stepX = (n, i) => SLIDE.ladder - (n - i) * blockSize(n).w;
const stepTop = (n, i) => GROUND - i * blockSize(n).h;
// Who waits below the steps stands on the path left of step 1.
const belowX = (n, k) => stepX(n, 1) - blockSize(n).w / 2 - 0.75 - k * LINE.step;
// At the mats, who has no mat yet waits in front of the steps, by the box at their foot: the first nearest the
// box, the others further left, a little closer together than the line.
const FOOT_STEP = 1.0;
const footX = (n, k) => SLIDE.ladder - 0.9 - k * FOOT_STEP;
// Seats for the children of the playground (side characters): they already stand in the line.
export const KIDS = 6;
// The ice-cream van: its body, the window with the counter, where the seller stands, the chain on its side.
export const VAN = { from: 14.2, to: 19.8, roof: 2.0, window: [14.6, 19.2, 2.8, 4.4], body: 6.05, seller: 16.4, chain: 5.15 };
// The queue at the van: place 0 at the window, the others to the left. The bench on the left.
export const QUEUE = { front: 13.4, step: 1.45, places: 8 };
const BENCH = { x: 2.6, y: 5.3 };
// The frog pond: the water, and the lily pads in a gentle wave from left to right. TEN: 11 pads (0 to 10), FIVE:
// 6 pads (0 to 5), further apart.
export const POND = { x: 5.0, y: 2.5, w: 14.8, h: 3.0 };
const PADS = { from: 6.0, to: 19.0, y: 4.15, wave: 0.35 };
// The seesaw: its pivot, how long each arm is and how far an end goes up or down, in fields. The measuring stick
// by the big slide, and the sandpit with its heap.
export const SEESAW = { x: 7.6, y: 5.95, arm: 2.3, tilt: 0.42 };
export const STICK = { x: 11.6 };
// The big slide: the posts of its tower, the height of its platform, where its staircase starts and its steps.
export const BIG = { tower: [13.1, 14.1], top: 0.8, stairs: 10.7, steps: 9 };
export const SANDPIT = { from: 13.4, to: 19.6, y: 6.9 };
// The little train: the locomotive on the right, facing right, and up to five cars behind it to the left; car 0
// is the first, right behind the locomotive. The driver stands in the cab. The rails run along the path. A car's
// middle stands TRAIN.lift above the ground (its wheels on the rails); whoever sits in it stands a little lower,
// so the car hides their legs.
export const TRAIN = { loco: 17.4, first: 15.55, step: 1.7, cars: 5, lift: 32 / Q, sit: 22 / Q, cab: 16.82 };
const carX = (i) => TRAIN.first - i * TRAIN.step;
const padAt = (i, n) => ({ x: PADS.from + (i * (PADS.to - PADS.from)) / (n - 1), y: PADS.y + (i % 2 ? -PADS.wave : PADS.wave) });

export function layout() {
  const y = GROUND * Q;
  const seats = Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }]));
  for (let i = 0; i < KIDS; i++) seats[`kid${i}`] = { x: (LINE.front - i * LINE.step) * Q, y };
  seats.seller = { x: VAN.seller * Q, y };
  seats.driver = { x: TRAIN.cab * Q, y: (GROUND - TRAIN.sit) * Q };
  return { id: 'playground', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5, seats, offLeft: -9 * Q, offRight: 29 * Q };
}

const field = (x, y, rx = 0.6, ry = 0.5) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// A place at the playground as { x, y, rx, ry }, or null.
//   'line:2'    the third place in the line           'wide:2'   the same, when the line stands far apart
//   'ladder'    at the foot of the ladder             'top'      on the platform
//   'bottom'    where the chute ends                  'away'     where whoever slid runs off to
//   'queue:2'   the third place in the queue at the van 'holder:1'  the second cone holder on the counter
//   'counter:4' a scoop on the seller's tray            'chain:3'  the fourth ring of the chain (of 7)
//   'hook:0', 'hook:1'  the chain's ends                'loose:1'  a spare ring on the counter
//   'bench:2'   in front of the bench                   'treat:2'  the ice cream of whoever stands there
//   'bin'       the bin by the bench                    'served:1'  whoever was served, in front of the van
//   'pad:4'     the lily pad with the 4 (of 0 to 10)       'pad5:4'   the same when the pads go from 0 to 5
//   'buzz'      where a fly comes from (top right)          'wind:0', 'wind:1'  where a leaf blows from, and to
//   'tyre:0', 'tyre:1'  the old tyre under the left or right end of the seesaw
//   'mould2'    a second mould, in front of the first
//   'seesaw'    the seesaw's pivot                          'ride:0:down'  whoever sits on side 0 (left) when it is
//               down ('up', 'level'); 'ride:1:in:up' a second rider on side 1, nearer the middle
//   'by:0', 'by:1'  beside the seesaw, before sitting down    'stick'   at the measuring stick
//   'sand:0'..'sand:2'  standing at the sandpit              'heap'    the heap of sand   'mould'  the mould
//   'bucket:0', 'bucket:1'  the small and the big bucket      'over:mould', 'over:bucket'  pouring
//   'cake:0'..'cake:5'  sand cakes on the rim                 'share:0:2'  the third cake in front of whoever stands at sand:0
//   'step:5:2'  standing on top of step 2 of 5           'block:5:2:0'  the bottom block of step 2 of 5
//   'tower:5:2' the middle of the whole step 2 of 5       'below:5:1'  the second place on the path below the steps
//   'foot:5:1'  the second place at the foot of the steps, for who waits for a mat
//   'fallen:5'  where a block that fell off lies, in front of the steps
//   'pile:5:0'  the bottom block of the guest's own tower of spare blocks, left of the line, as big as a block of
//               the 5 steps; 'onpile:5:3' standing on top of that tower when it has 3 blocks
//   'box'       the box at the foot of the ladder with the mats and the spare blocks
//   'wagon:0'   the middle of the first car of the little train ('wagon:4' the fifth)
//   'aboard:0'  whoever sits in the first car       'loco'  the locomotive's middle   'cab'  the driver in the cab
//   'left', 'right'   outside the picture
export const PLACES = ['wagon', 'aboard', 'loco', 'cab', 'step', 'block', 'tower', 'below', 'foot', 'fallen', 'pile', 'onpile', 'box', 'line', 'wide', 'ladder', 'top', 'bottom', 'away', 'queue', 'holder', 'counter', 'chain', 'hook', 'loose', 'bench', 'treat', 'bin', 'served', 'pad', 'pad5', 'buzz', 'wind', 'seesaw', 'tyre', 'ride', 'by', 'stick', 'sand', 'heap', 'mould', 'mould2', 'bucket', 'over', 'cake', 'share', 'left', 'right'];
export const RINGS = 7;
const RIDE_Y = { level: 0, down: 1, up: -1 };
function ride(parts) {
  const [, side, ...rest] = parts, inner = rest[0] === 'in', how = inner ? rest[1] : rest[0];
  if (!['0', '1'].includes(side) || !(how in RIDE_Y) || rest.length > (inner ? 2 : 1)) return null;
  const dir = side === '0' ? -1 : 1, f = inner ? 0.5 : 0.88;
  return field(SEESAW.x + dir * SEESAW.arm * f, SEESAW.y - 0.12 + RIDE_Y[how] * SEESAW.tilt * f, 0.5, 0.3);
}
// The guest's own tower of spare blocks (plans/playground-teacher-report.md, A3): on the path left of the line,
// on the same ground as the steps, so that whoever stands on it is as high as on a step with as many blocks.
const PILE_X = 5.4;
// The steps: 'step:n:i', 'tower:n:i', 'block:n:i:j', 'below:n:k', 'foot:n:k', 'fallen:n', 'pile:n:j', 'onpile:n:k'.
function steps(parts) {
  const [a, ...rest] = parts, nums = rest.map(Number), n = nums[0];
  if (!STEP_COUNTS.includes(n) || !nums.every(Number.isInteger)) return null;
  const { w, h } = blockSize(n), i = nums[1];
  const isStep = rest.length >= 2 && i >= 1 && i <= n;
  if (a === 'step' && rest.length === 2 && isStep) return field(stepX(n, i), stepTop(n, i), w / 2, 0.3);
  if (a === 'tower' && rest.length === 2 && isStep) return field(stepX(n, i), GROUND - (i * h) / 2, w / 2, (i * h) / 2);
  if (a === 'block' && rest.length === 3 && isStep && nums[2] >= 0 && nums[2] <= n) return field(stepX(n, i), GROUND - (nums[2] + 0.5) * h, w / 2, h / 2);
  if (a === 'below' && rest.length === 2 && i >= 0 && i < LINE.places) return field(belowX(n, i), GROUND, 0.6, 0.4);
  if (a === 'foot' && rest.length === 2 && i >= 0 && i < LINE.places) return field(footX(n, i), GROUND + 0.8, 0.6, 0.4);
  if (a === 'fallen' && rest.length === 1) return field(stepX(n, 1) + 0.2, GROUND + 0.75, w / 2, h / 2);
  if (a === 'pile' && rest.length === 2 && i >= 0 && i < 10) return field(PILE_X, GROUND - (i + 0.5) * h, w / 2, h / 2);
  if (a === 'onpile' && rest.length === 2 && i >= 0 && i <= 10) return field(PILE_X, GROUND - i * h, w / 2, 0.3);
  return null;
}
export function place(name, L) {
  const parts = String(name).split(':');
  if (parts[0] === 'ride') return ride(parts);
  if (['step', 'tower', 'block', 'below', 'foot', 'fallen', 'pile', 'onpile'].includes(parts[0])) return steps(parts);
  if (parts[0] === 'share' && parts.length === 3) {
    const r = Number(parts[1]), j = Number(parts[2]);
    if (![0, 1, 2].includes(r) || !Number.isInteger(j) || j < 0 || j > 3) return null;
    return field(SANDPIT.from + 1.0 + r * 1.9 + (j % 2) * 0.55, SANDPIT.y + 0.35 + Math.floor(j / 2) * 0.4, 0.28, 0.2);
  }
  if (parts[0] === 'over' && parts.length === 2) return parts[1] === 'mould' ? field(SANDPIT.to - 2.0, SANDPIT.y - 1.3, 0.3, 0.3) : parts[1] === 'bucket' ? field(SANDPIT.to - 0.9, SANDPIT.y - 1.3, 0.3, 0.3) : null;
  const [a, b] = parts, i = Number(b);
  if (parts.length > 2) return null;
  const one = (n) => b !== undefined && Number.isInteger(i) && i >= 0 && i < n;
  if (a === 'line' && one(LINE.places + 2)) return field(LINE.front - i * LINE.step, GROUND, 0.6, 0.4);
  if (a === 'wide' && one(LINE.places)) return field(LINE.front - i * LINE.wide, GROUND, 0.6, 0.4);
  if (a === 'ladder' && b === undefined) return field(SLIDE.ladder, GROUND, 0.5, 0.3);
  if (a === 'top' && b === undefined) return field(SLIDE.platform, SLIDE.top, 0.5, 0.3);
  if (a === 'bottom' && b === undefined) return field(SLIDE.end, GROUND + 0.2, 0.5, 0.3);
  if (a === 'box' && b === undefined) return field(SLIDE.ladder + 1.1, GROUND + 0.55, 0.6, 0.4);
  if (a === 'away' && b === undefined) return field(SLIDE.end + 2.8, GROUND + 1.6, 0.5, 0.3);
  if (a === 'queue' && one(QUEUE.places)) return field(QUEUE.front - i * QUEUE.step, GROUND, 0.6, 0.4);
  if (a === 'holder' && one(5)) return field(VAN.window[0] + 0.45 + i * 0.75, VAN.window[3] - 0.25, 0.3, 0.55);
  if (a === 'counter' && one(9)) return field(VAN.window[1] - 1.6 + (i % 3) * 0.55, VAN.window[3] - 0.3 - Math.floor(i / 3) * 0.48, 0.25, 0.25);
  if (a === 'chain' && one(RINGS)) return field(VAN.from + 0.95 + i * 0.62, VAN.chain, 0.3, 0.3);
  if (a === 'hook' && one(2)) return field(i ? VAN.from + 0.95 + RINGS * 0.62 : VAN.from + 0.45, VAN.chain - 0.35, 0.15, 0.25);
  if (a === 'loose' && one(3)) return field(VAN.window[0] + 0.6 + i * 0.85, VAN.window[3] - 0.3, 0.32, 0.32);
  if (a === 'bench' && one(3)) return field(BENCH.x - 1.3 + i * 1.3, GROUND, 0.6, 0.4);
  if (a === 'treat' && one(3)) return field(BENCH.x - 1.3 + i * 1.3 + 0.45, BENCH.y - 0.2, 0.3, 0.55);
  if (a === 'served' && one(3)) return field(VAN.from + 0.6 + i * 1.5, GROUND + 1.0, 0.5, 0.3);
  if (a === 'bin' && b === undefined) return field(BENCH.x + 2.6, GROUND - 0.4, 0.4, 0.5);
  if (a === 'pad' && one(11)) { const p = padAt(i, 11); return field(p.x, p.y, 0.5, 0.32); }
  if (a === 'pad5' && one(6)) { const p = padAt(i, 6); return field(p.x, p.y, 0.5, 0.32); }
  if (a === 'buzz' && b === undefined) return field(21.5, 0.8, 0.3, 0.3);
  if (a === 'wind' && one(2)) return i ? field(23, 1.5, 0.4, 0.4) : field(-2, 1.0, 0.4, 0.4);
  if (a === 'seesaw' && b === undefined) return field(SEESAW.x, SEESAW.y, 0.4, 0.3);
  if (a === 'tyre' && one(2)) return field(SEESAW.x + (i ? 1 : -1) * SEESAW.arm * 0.9, GROUND + 0.1, 0.35, 0.15);
  if (a === 'mould2' && b === undefined) return field(SANDPIT.to - 1.4, SANDPIT.y + 0.45, 0.4, 0.4);
  if (a === 'by' && one(2)) return field(SEESAW.x + (i ? 1 : -1) * (SEESAW.arm + 0.9), GROUND, 0.5, 0.3);
  if (a === 'stick' && b === undefined) return field(STICK.x - 0.55, GROUND, 0.5, 0.3);
  if (a === 'sand' && one(3)) return field(SANDPIT.from + 1.0 + i * 1.9, GROUND - 0.15, 0.5, 0.3);
  if (a === 'heap' && b === undefined) return field(SANDPIT.to - 0.8, SANDPIT.y - 0.25, 0.5, 0.3);
  if (a === 'mould' && b === undefined) return field(SANDPIT.to - 2.0, SANDPIT.y - 0.3, 0.4, 0.4);
  if (a === 'bucket' && one(2)) return field(SANDPIT.to - 3.2 + i * 0.75, SANDPIT.y - 0.3, 0.3, 0.4);
  if (a === 'cake' && one(6)) return field(SANDPIT.from + 0.6 + i * 0.7, SANDPIT.y - 0.15, 0.28, 0.2);
  if (a === 'wagon' && one(TRAIN.cars)) return field(carX(i), GROUND - TRAIN.lift, 0.75, 0.5);
  if (a === 'aboard' && one(TRAIN.cars)) return field(carX(i), GROUND - TRAIN.sit, 0.5, 0.3);
  if (a === 'loco' && b === undefined) return field(TRAIN.loco, GROUND - TRAIN.lift - 0.25, 1.0, 0.75);
  if (a === 'cab' && b === undefined) return field(TRAIN.cab, GROUND - TRAIN.sit, 0.5, 0.3);
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: GROUND * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

// The slide: the platform with a rail, its post, and the red chute curving down to the sand. The steps up to it
// are things (soft blocks, src/stage/things.js), so that blocks can fall off and be counted.
function slide() {
  const S = SLIDE, lx = S.ladder * Q, top = S.top * Q, foot = GROUND * Q, px = S.platform * Q, ex = S.end * Q;
  return `<ellipse cx="${(lx + ex) / 2}" cy="${foot + 8}" rx="${(ex - lx) / 2 + 60}" ry="16" fill="#e9d29f"/>
  <g stroke="#7d8b98" stroke-width="9" stroke-linecap="round"><path d="M${px + 30} ${foot} V${top}" /></g>
  <rect x="${lx - 34}" y="${top - 6}" width="${px - lx + 70}" height="14" rx="5" fill="#5aa3e8" stroke="#2f7fd0" stroke-width="3"/>
  <path d="M${lx - 30} ${top - 6} V${top - 52} H${px + 34} V${top - 6}" fill="none" stroke="#2f7fd0" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${px + 30} ${top + 4} C${px + 120} ${top + 20} ${ex - 110} ${foot - 40} ${ex} ${foot - 8}" fill="none" stroke="#c23b38" stroke-width="30" stroke-linecap="round"/>
  <path d="M${px + 30} ${top + 4} C${px + 120} ${top + 20} ${ex - 110} ${foot - 40} ${ex} ${foot - 8}" fill="none" stroke="#f25f5c" stroke-width="20" stroke-linecap="round"/>`;
}

// The ice-cream van. world: the van behind the seller; front: its lower body and the counter, in front of the
// seller, so that only the seller's head and shoulders show in the window.
function van() {
  const V = VAN, x0 = V.from * Q, x1 = V.to * Q, [wx0, wx1, wy0, wy1] = V.window.map((f) => f * Q), roof = V.roof * Q, body = V.body * Q;
  let stripes = '';
  for (let x = wx0; x < wx1; x += 40) stripes += `<path d="M${x} ${wy0 - 26} h20 v26 h-20Z" fill="#f25f5c"/>`;
  const world = `<rect x="${x0}" y="${roof}" width="${x1 - x0}" height="${body - roof}" rx="22" fill="#fdf6e8" stroke="#c9b48c" stroke-width="5"/>
  <rect x="${wx0}" y="${wy0}" width="${wx1 - wx0}" height="${wy1 - wy0}" rx="8" fill="#5a6f80"/>
  <path d="M${wx0 - 14} ${wy0 - 26} H${wx1 + 14} L${wx1} ${wy0} H${wx0}Z" fill="#fff"/>${stripes}
  <g transform="translate(${(x0 + x1) / 2} ${roof - 34})"><path d="M-14 6 L0 40 L14 6Z" fill="#e2a95a" stroke="#a9743c" stroke-width="3"/><circle cy="-4" r="20" fill="#f59ab4" stroke="#d6668a" stroke-width="3"/></g>`;
  const front = `<rect x="${x0}" y="${wy1}" width="${x1 - x0}" height="${body - wy1}" rx="14" fill="#fdf6e8" stroke="#c9b48c" stroke-width="5"/>
  <rect x="${wx0 - 10}" y="${wy1 - 10}" width="${wx1 - wx0 + 20}" height="16" rx="5" fill="#c9955c" stroke="#8a6248" stroke-width="3"/>
  <path d="M${x0 + 4} ${body - 24} H${x1 - 4}" stroke="#7fc4e8" stroke-width="10"/>
  ${[x0 + 70, x1 - 70].map((x) => `<circle cx="${x}" cy="${body + 6}" r="26" fill="#3b3b3b"/><circle cx="${x}" cy="${body + 6}" r="10" fill="#bbb"/>`).join('')}`;
  return { world, front };
}

// The bench on the left and the bin beside it.
const bench = () => `<g transform="translate(${BENCH.x * Q} ${BENCH.y * Q})"><ellipse cy="40" rx="110" ry="10" fill="#0002"/>
  <rect x="-100" y="0" width="200" height="16" rx="6" fill="#b07f4a"/><rect x="-100" y="-40" width="200" height="12" rx="5" fill="#c9955c"/>
  <path d="M-84 16 V40 M84 16 V40 M-84 -28 V0 M84 -28 V0" stroke="#8a6248" stroke-width="10" stroke-linecap="round"/></g>
  <g transform="translate(${(BENCH.x + 2.6) * Q} ${(GROUND - 0.1) * Q})"><path d="M-22 0 L-26 -54 H26 L22 0Z" fill="#6f7f8c" stroke="#4c5a66" stroke-width="3"/><ellipse cy="-54" rx="28" ry="7" fill="#2f3840"/></g>`;

const tree = () => `<g transform="translate(${2.2 * Q} ${2.4 * Q})"><rect x="-10" y="0" width="20" height="${1.6 * Q}" fill="#8a6248"/><circle cx="0" cy="-10" r="52" fill="#5fa84a"/><circle cx="-34" cy="14" r="36" fill="#6dbb55"/><circle cx="34" cy="12" r="38" fill="#6dbb55"/></g>`;

// The frog pond: water with a sandy rim, ripples, reeds at the far end. The pads are things (src/stage/things.js),
// so the scripts can point at them and the child can tap them.
function pond() {
  const P = POND, x = P.x * Q, y = P.y * Q, w = P.w * Q, h = P.h * Q;
  let reeds = '';
  for (let i = 0; i < 6; i += 1) {
    const rx = (P.x + P.w - 0.3 - (i % 3) * 0.35) * Q, ry = (P.y + 0.4 + Math.floor(i / 3) * 0.5) * Q;
    reeds += `<path d="M${rx} ${ry} q-6 -40 4 -70" stroke="#4f8f3a" stroke-width="5" fill="none"/><ellipse cx="${rx + 4}" cy="${ry - 64}" rx="5" ry="14" fill="#8a5a3a"/>`;
  }
  return `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="${1.3 * Q}" fill="#e8d5b5"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${1.2 * Q}" fill="#8fcbe6"/>
  <path d="M${x + 80} ${y + 40} h60 M${x + 420} ${y + 150} h70 M${x + 700} ${y + 30} h50 M${x + 260} ${y + 120} h40" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>${reeds}`;
}

// The playground with the seesaw: a frame for the seesaw (the seesaw itself is a thing, it tips), the big slide
// on the right with the measuring stick beside it (its line is a thing, its height changes), and the sandpit.
function seesawPart() {
  const px = SEESAW.x * Q, py = SEESAW.y * Q, foot = (GROUND + 0.3) * Q, sx = STICK.x * Q;
  const pit = `<rect x="${SANDPIT.from * Q}" y="${(SANDPIT.y - 0.9) * Q}" width="${(SANDPIT.to - SANDPIT.from) * Q}" height="${1.6 * Q}" rx="18" fill="#c9955c"/>
  <rect x="${SANDPIT.from * Q + 12}" y="${(SANDPIT.y - 0.9) * Q + 12}" width="${(SANDPIT.to - SANDPIT.from) * Q - 24}" height="${1.6 * Q - 24}" rx="12" fill="#ecd59a"/>
  <path d="M${(SANDPIT.to - 1.5) * Q} ${(SANDPIT.y) * Q} q40 -60 90 0Z" fill="#dcbf7a"/>`;
  return `<path d="M${px - 26} ${foot} L${px} ${py} L${px + 26} ${foot}Z" fill="#7d8b98"/>${bigSlide()}${stick(sx)}${pit}`;
}

// The big slide by the measuring stick: a tall tower behind the sandpit, a staircase with a handrail up its left
// side, and a long yellow chute that winds to the right and back before it ends at the sand. In fields (BIG).
function bigSlide() {
  const B = BIG, ground = GROUND * Q, top = B.top * Q, l = B.tower[0] * Q, r = B.tower[1] * Q, foot = B.stairs * Q;
  // The staircase: two stringers from the foot to the platform, a tread at every step, a handrail above.
  const rise = ground - top, run = l - foot, n = B.steps;
  let treads = '';
  for (let k = 1; k < n; k += 1) {
    const x = foot + (run * k) / n, y = ground - (rise * k) / n;
    treads += `<path d="M${x - 26} ${y} H${x + 14}"/>`;
  }
  const stairs = `<g stroke="#8a6248" stroke-width="7" stroke-linecap="round">${treads}</g>
  <g stroke="#7d8b98" stroke-width="8" stroke-linecap="round" fill="none"><path d="M${foot - 26} ${ground} L${l - 26} ${top}"/><path d="M${foot + 14} ${ground} L${l} ${top}"/>
  <path d="M${foot - 26} ${ground} V${ground - 64} L${l - 10} ${top - 46}"/></g>`;
  // The chute, along a winding path: out to the right, back to the left, and out again to the sand.
  const chute = `M${r + 6} ${top + 4} C${r + 150} ${top + 4} ${r + 290} ${top + 40} ${r + 270} ${top + 112}
    C${r + 250} ${top + 180} ${r + 90} ${top + 170} ${r + 100} ${top + 232}
    C${r + 110} ${top + 290} ${r + 230} ${ground - 44} ${r + 310} ${ground - 34}`;
  const props = [[r + 268, top + 120], [r + 102, top + 240]].map(([x, y]) => `<path d="M${x} ${y} V${ground - 6}"/>`).join('');
  return `<g stroke="#7d8b98" stroke-width="10" stroke-linecap="round">${props}<path d="M${l} ${ground} V${top} M${r} ${ground} V${top}"/></g>
  <path d="${chute}" fill="none" stroke="#c98a1e" stroke-width="34" stroke-linecap="round"/>
  <path d="${chute}" fill="none" stroke="#f2b23a" stroke-width="24" stroke-linecap="round"/>
  <rect x="${l - 14}" y="${top - 6}" width="${r - l + 28}" height="14" rx="5" fill="#5aa3e8" stroke="#2f7fd0" stroke-width="3"/>
  <path d="M${l - 10} ${top - 6} V${top - 46} H${r + 10} V${top - 6}" fill="none" stroke="#2f7fd0" stroke-width="7" stroke-linejoin="round"/>
  ${stairs}`;
}

// The measuring stick, in front of the staircase.
const stick = (sx) => `<rect x="${sx - 9}" y="${1.9 * Q}" width="18" height="${GROUND * Q - 1.9 * Q}" rx="5" fill="#fffaf0" stroke="#c9b48c" stroke-width="3"/>`;

// The rails of the little train along the path: two rails on sleepers, from the left edge to the right one. The
// locomotive and the cars are things (src/stage/things.js), so that they can drive a round.
function rails() {
  const y = GROUND * Q;
  let sleepers = '';
  for (let x = -600; x < WIDTH * Q + 600; x += 34) sleepers += `<rect x="${x}" y="${y - 6}" width="18" height="16" rx="2"/>`;
  return `<g fill="#9a7552">${sleepers}</g><path d="M-600 ${y - 2} H${WIDTH * Q + 600} M-600 ${y + 7} H${WIDTH * Q + 600}" stroke="#7d8b98" stroke-width="4"/>`;
}

// The background as SVG text. Flowers grow on the meadow, never on the path or under the slide or the van.
export function paint(L, part = 'slide') {
  const y = GROUND * Q;
  const path = `<rect x="-6000" y="${y - 0.55 * Q}" width="12000" height="${1.1 * Q}" fill="#ead9b8"/>
  <path d="M-6000 ${y - 0.55 * Q} H6000 M-6000 ${y + 0.55 * Q} H6000" stroke="#d9c49c" stroke-width="4"/>`;
  if (part === 'van') {
    const v = van();
    const world = `${sky(L.horizon)}${path}
  ${flowers(61, (x, fy) => (fy < GROUND - 0.9 || fy > GROUND + 0.9) && !(x > VAN.from - 0.5 && x < VAN.to + 0.5) && !(x < BENCH.x + 3.2 && fy < GROUND && fy > BENCH.y - 1.2), 1, 80, L.horizon)}
  ${bench()}${v.world}`;
    return { world, ground: '', front: v.front };
  }
  if (part === 'seesaw') {
    const world = `${sky(L.horizon)}${path}
  ${flowers(79, (x, fy) => (fy < GROUND - 0.9 || fy > GROUND + 0.9) && !(x > BIG.stairs - 0.8 && fy < GROUND) && !(x > SANDPIT.from - 0.4 && fy > SANDPIT.y - 1.2), 1, 80, L.horizon)}
  ${tree()}${seesawPart()}`;
    return { world, ground: '', front: '' };
  }
  if (part === 'train') {
    const world = `${sky(L.horizon)}${path}${rails()}
  ${flowers(71, (x, fy) => fy < GROUND - 0.9 || fy > GROUND + 0.9, 1, 80, L.horizon)}
  ${tree()}`;
    return { world, ground: '', front: '' };
  }
  if (part === 'pond') {
    const world = `${sky(L.horizon)}${path}
  ${flowers(67, (x, fy) => (fy < GROUND - 0.9 || fy > GROUND + 0.9) && !(x > POND.x - 0.6 && x < POND.x + POND.w + 0.6 && fy < POND.y + POND.h + 0.5), 1, 80, L.horizon)}
  ${tree()}${pond()}`;
    return { world, ground: '', front: '' };
  }
  const world = `${sky(L.horizon)}${path}
  ${flowers(53, (x, fy) => (fy < GROUND - 0.9 || fy > GROUND + 0.9) && !(x > SLIDE.ladder - 1 && x < SLIDE.end + 1.5) && !(x > 7 && fy < GROUND), 1, 80, L.horizon)}
  ${tree()}${slide()}`;
  return { world, ground: '', front: '' };
}

// Closer views of a part, as focus in fields (src/stage/backdrops/grid.js): at the seesaw, 'sandpit' shows the
// sandpit with the friends standing at it, the buckets, the mould and the cakes, and the measuring stick beside it.
export const FOCUS = { seesaw: { sandpit: [10.4, 3.0, WIDTH, 9] } };

// The backdrop for a visit. part: 'slide', 'van', 'pond', 'seesaw' or 'train'.
export function playgroundBackdrop(part = 'slide') {
  return { id: 'playground', layout: layout(), paint: (L) => paint(L, part), place, LAYER, views: focused(FOCUS[part] ?? {}), part };
}
