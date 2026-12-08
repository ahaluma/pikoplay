// The playground, after Eulentour (js/quer/kulissen/spielplatz.js), on the grid every backdrop shares. This file
// does not touch the DOM. For now it shows the slide (docs/station-plans.md, the playground); the ice-cream van,
// the frog pond, the seesaw and the sandpit come with their activities.
//
// The friends come from the left, over the bridge. The slide stands on the right: a ladder up to a platform and
// a red chute down to the sand. Whoever waits stands in a line on the path, from the ladder to the left, so the
// first in the line is the one at the ladder.
import { Q, WIDTH, views, sky, flowers } from './grid.js';

const GROUND = 6.3, HORIZON = 1.6;
const SCALE = 0.62;
// Where the friends stop when they arrive, in fields, before they join the line.
const ROW = { player: 1.2, piko: 2.6, guest: 4.0 };
// The slide: the ladder, the platform on top and where the chute ends.
export const SLIDE = { ladder: 16.3, top: 2.75, platform: 16.9, end: 19.6 };
// The line: place 0 stands at the ladder, the others one step further left each. Spread out, they stand
// further apart.
export const LINE = { front: 15.3, step: 1.45, wide: 2.1, places: 8 };
// Seats for the children of the playground (side characters): they already stand in the line.
export const KIDS = 6;

export function layout() {
  const y = GROUND * Q;
  const seats = Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, { x: f * Q, y }]));
  for (let i = 0; i < KIDS; i++) seats[`kid${i}`] = { x: (LINE.front - i * LINE.step) * Q, y };
  return { id: 'playground', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5, seats, offLeft: -9 * Q, offRight: 29 * Q };
}

const field = (x, y, rx = 0.6, ry = 0.5) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// A place at the playground as { x, y, rx, ry }, or null.
//   'line:2'    the third place in the line           'wide:2'   the same, when the line stands far apart
//   'ladder'    at the foot of the ladder             'top'      on the platform
//   'bottom'    where the chute ends                  'away'     where whoever slid runs off to
//   'left', 'right'   outside the picture
export const PLACES = ['line', 'wide', 'ladder', 'top', 'bottom', 'away', 'left', 'right'];
export function place(name, L) {
  const [a, b] = String(name).split(':'), i = Number(b);
  const one = (n) => b !== undefined && Number.isInteger(i) && i >= 0 && i < n;
  if (a === 'line' && one(LINE.places + 2)) return field(LINE.front - i * LINE.step, GROUND, 0.6, 0.4);
  if (a === 'wide' && one(LINE.places)) return field(LINE.front - i * LINE.wide, GROUND, 0.6, 0.4);
  if (a === 'ladder' && b === undefined) return field(SLIDE.ladder, GROUND, 0.5, 0.3);
  if (a === 'top' && b === undefined) return field(SLIDE.platform, SLIDE.top, 0.5, 0.3);
  if (a === 'bottom' && b === undefined) return field(SLIDE.end, GROUND + 0.2, 0.5, 0.3);
  if (a === 'away' && b === undefined) return field(SLIDE.end + 2, GROUND + 1.6, 0.5, 0.3);
  if (a === 'left' && b === undefined) return { x: L.offLeft, y: GROUND * Q, rx: 40, ry: 20 };
  if (a === 'right' && b === undefined) return { x: L.offRight, y: GROUND * Q, rx: 40, ry: 20 };
  return null;
}

export const LAYER = {};

// The slide: the ladder with its rungs, the platform with a rail, and the red chute curving down to the sand.
function slide() {
  const S = SLIDE, lx = S.ladder * Q, top = S.top * Q, foot = GROUND * Q, px = S.platform * Q, ex = S.end * Q;
  let rungs = '';
  for (let y = foot - 40; y > top + 10; y -= 42) rungs += `<path d="M${lx - 26} ${y} H${lx + 26}" />`;
  return `<ellipse cx="${(lx + ex) / 2}" cy="${foot + 8}" rx="${(ex - lx) / 2 + 60}" ry="16" fill="#e9d29f"/>
  <g stroke="#7d8b98" stroke-width="9" stroke-linecap="round"><path d="M${lx - 26} ${foot} V${top - 4} M${lx + 26} ${foot} V${top - 4}"/>${rungs}
  <path d="M${px + 30} ${foot} V${top}" /></g>
  <rect x="${lx - 34}" y="${top - 6}" width="${px - lx + 70}" height="14" rx="5" fill="#5aa3e8" stroke="#2f7fd0" stroke-width="3"/>
  <path d="M${lx - 30} ${top - 6} V${top - 52} H${px + 34} V${top - 6}" fill="none" stroke="#2f7fd0" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${px + 30} ${top + 4} C${px + 120} ${top + 20} ${ex - 110} ${foot - 40} ${ex + 20} ${foot - 8}" fill="none" stroke="#c23b38" stroke-width="30" stroke-linecap="round"/>
  <path d="M${px + 30} ${top + 4} C${px + 120} ${top + 20} ${ex - 110} ${foot - 40} ${ex + 20} ${foot - 8}" fill="none" stroke="#f25f5c" stroke-width="20" stroke-linecap="round"/>`;
}

// The background as SVG text. Flowers grow on the meadow, never on the path or under the slide.
export function paint(L) {
  const y = GROUND * Q;
  const world = `${sky(L.horizon)}
  <rect x="-6000" y="${y - 0.55 * Q}" width="12000" height="${1.1 * Q}" fill="#ead9b8"/>
  <path d="M-6000 ${y - 0.55 * Q} H6000 M-6000 ${y + 0.55 * Q} H6000" stroke="#d9c49c" stroke-width="4"/>
  ${flowers(53, (x, fy) => (fy < GROUND - 0.9 || fy > GROUND + 0.9) && !(x > SLIDE.ladder - 1 && x < SLIDE.end + 1.5), 1, 80, L.horizon)}
  <g transform="translate(${2.2 * Q} ${2.4 * Q})"><rect x="-10" y="0" width="20" height="${1.6 * Q}" fill="#8a6248"/><circle cx="0" cy="-10" r="52" fill="#5fa84a"/><circle cx="-34" cy="14" r="36" fill="#6dbb55"/><circle cx="34" cy="12" r="38" fill="#6dbb55"/></g>
  ${slide()}`;
  return { world, ground: '', front: '' };
}

export function playgroundBackdrop() {
  return { id: 'playground', layout: layout(), paint, place, LAYER, views };
}
