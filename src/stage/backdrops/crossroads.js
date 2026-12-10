// The crossroads with the signpost, taken over from Eulentour (js/quer/kulissen/kreuzung.js). The day begins
// here. This file does not touch the DOM.
//
// The path runs across the picture; the friends stand on it in a row, left of the signpost. Behind them is the
// bench where the guest waits. Four signs show the places (plans/grober-verlauf-stationen.md): home and the pond
// to the left, the meadow (the picnic and the pasture) and the playground to the right. A place that is not built
// yet has a grey sign.
import { Q, WIDTH, views, sky } from './grid.js';

// The four signs: where they hang (in fields) and which way they point.
export const SIGNS = {
  home: { x: 14.05, y: 1.55, points: 'left' }, pond: { x: 14.05, y: 3.25, points: 'left' },
  meadow: { x: 17.15, y: 1.55, points: 'right' }, playground: { x: 17.15, y: 3.25, points: 'right' },
};
export const SIGN = { w: 2.7, h: 1.6 };
const POST = 15.6, PATH = 6.6, HORIZON = 2.1;
const BENCH = { x: 8.6, y: 5.55 };
// The scale of this backdrop; how tall a character stands in it comes on top (SCALE in src/stage/figures.js).
const SCALE = 0.78;
// Where the friends stand on the path, in fields, from left to right.
const ROW = { piko: 3.3, player: 5.9, guest: 8.6, visitor: 11.2 };
// Where the friends stand when they choose the next place: in front of the signpost, on the front edge of the
// path, so they look up at the signs with their backs to the child, as the child sees them.
export const AT_POST = { piko: 13.0, player: 15.6, guest: 18.2 };
const POST_Y = PATH + 0.95;

// The layout. seats: one per role of the cast (src/core/cast.js), and one for whoever passes by.
export function layout() {
  const y = PATH * Q, stand = (field) => ({ x: field * Q, y });
  return {
    id: 'crossroads', scale: SCALE, width: WIDTH * Q, ground: y, horizon: HORIZON * Q, bubbleScale: 0.5,
    seats: Object.fromEntries(Object.entries(ROW).map(([k, f]) => [k, stand(f)])),
    bench: { x: BENCH.x * Q, y: BENCH.y * Q },
    offLeft: -9 * Q, offRight: 29 * Q,
  };
}

// A place at the crossroads as { x, y, rx, ry }, or null.
//   'sign:pond'   a sign on the signpost     'way:left', 'way:right'   the two ends of the path
//   'bench'       where the guest waits      'left', 'right'           outside the picture
//   'post:piko'   where a friend stands in front of the signpost
export const PLACES = ['sign', 'way', 'bench', 'post', 'left', 'right'];
export function place(name, L) {
  const [a, which] = String(name).split(':');
  if (a === 'sign') { const s = SIGNS[which]; return s ? { x: s.x * Q, y: s.y * Q, rx: (SIGN.w / 2) * Q, ry: (SIGN.h / 2) * Q } : null; }
  if (a === 'way' && (which === 'left' || which === 'right')) return { x: (which === 'left' ? 1.05 : WIDTH - 1.05) * Q, y: (PATH - 0.15) * Q, rx: 0.95 * Q, ry: 0.95 * Q };
  if (a === 'post') return AT_POST[which] === undefined ? null : { x: AT_POST[which] * Q, y: POST_Y * Q, rx: 0.6 * Q, ry: 0.4 * Q };
  if (a === 'bench' && which == null) return { x: BENCH.x * Q, y: BENCH.y * Q, rx: 2.3 * Q, ry: 0.4 * Q };
  if (a === 'left' && which == null) return { x: L.offLeft, y: L.ground, rx: 40, ry: 20 };
  if (a === 'right' && which == null) return { x: L.offRight, y: L.ground, rx: 40, ry: 20 };
  return null;
}

// Nothing at the crossroads swims; things lie in front by default.
export const LAYER = {};

// The little pictures on the signs, around the origin, about 100 wide and 60 high. No words. The landing page
// shows them too (src/frame/scene.js).
export const PICTURE = {
  home: '<path d="M-40 2 L0 -30 L40 2Z" fill="#e0524a"/><rect x="-30" y="0" width="60" height="32" fill="#f6e3c1"/><rect x="-8" y="10" width="16" height="22" rx="3" fill="#8a6248"/><rect x="-25" y="7" width="12" height="11" fill="#9fd3ea"/><rect x="13" y="7" width="12" height="11" fill="#9fd3ea"/>',
  pond: '<ellipse cy="8" rx="46" ry="22" fill="#9fd3ea" stroke="#e8d5b5" stroke-width="5"/><path d="M-12 6 q8 -10 18 0 q-8 8 -18 0z" fill="#fff"/><circle cx="8" cy="-2" r="6" fill="#fff"/><path d="M13 -2 l8 2 -8 3z" fill="#f2a23a"/>',
  // The meadow: green grass with a sheep on it and a small picnic blanket in front, for both places behind the sign.
  meadow: '<path d="M-52 30 Q-30 -6 0 -2 Q30 -6 52 30Z" fill="#8fd16a"/><path d="M-50 30 L-38 12 H-6 L-2 30Z" fill="#e0524a"/><path d="M-32 12 L-34 30 M-20 12 V30 M-44 21 H-4" stroke="#fff" stroke-width="3" opacity=".7"/><g transform="translate(20 0)"><path d="M-12 8 V20 M-4 9 V20 M6 9 V20 M13 8 V20" stroke="#4a3b33" stroke-width="3.5" stroke-linecap="round"/><g fill="#fffdf8" stroke="#cfc6b8" stroke-width="2"><circle cx="-10" cy="0" r="9"/><circle cx="0" cy="-5" r="10"/><circle cx="10" cy="0" r="9"/><circle cx="0" cy="6" r="9"/><circle cx="-6" cy="5" r="8"/><circle cx="7" cy="5" r="8"/></g><ellipse cx="22" cy="-4" rx="7" ry="9" fill="#4a3b33"/><circle cx="24" cy="-6" r="1.6" fill="#fff"/></g>',
  playground: '<path d="M-40 30 V-26 M-22 30 V-26 M-40 -8 H-22 M-40 10 H-22" stroke="#8e9ba8" stroke-width="5" stroke-linecap="round"/><path d="M-22 -22 Q8 -16 18 12 Q24 28 44 30" fill="none" stroke="#f25f5c" stroke-width="10" stroke-linecap="round"/>',
};

// One sign: a board with a point in the direction of the way. grey: nothing is built there yet.
function sign(id, grey) {
  const { x, y, points } = SIGNS[id], w = (SIGN.w / 2) * Q, h = (SIGN.h / 2) * Q, t = 22, r = points === 'right' ? 1 : -1;
  const outline = `M${r * w} 0 L${r * (w - t)} ${-h} H${-r * w} V${h} H${r * (w - t)}Z`;
  const [wood, edge, inside] = grey ? ['#c8c8c8', '#9a9a9a', '#ededed'] : ['#c9955c', '#8a6248', '#fffdf8'];
  return `<g class="way-sign${grey ? ' grey' : ''}" data-place="${id}" transform="translate(${x * Q} ${y * Q})">
    <path d="${outline}" fill="${wood}" stroke="${edge}" stroke-width="5" stroke-linejoin="round"/><path d="${outline}" fill="${inside}" transform="scale(.86)"/>
    <g transform="translate(${-r * 8} 0)"${grey ? ' style="filter:grayscale(1)" opacity=".35"' : ''}>${PICTURE[id]}</g></g>`;
}

// Flowers on the meadow, never on the path, at the post or on the bench.
function flowers(L) {
  let s = 37, out = '';
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647, colours = ['#fff', '#ffd23f', '#ff8fb3', '#b48cff'], way = PATH * Q;
  for (let i = 0; i < 70; i += 1) {
    const x = (r() * 44 - 12) * Q, y = L.horizon + 20 + r() * 9 * Q, g = 0.35 + r() * 0.3;
    if (y > way - 1.1 * Q && y < way + 1.1 * Q) continue;
    if (Math.abs(x - POST * Q) < 60 || (Math.abs(x - L.bench.x) < 120 && Math.abs(y - L.bench.y) < 60)) continue;
    out += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${g.toFixed(2)})"><path d="M0 0V-18" stroke="#3f8a33" stroke-width="3"/><g fill="${colours[Math.floor(r() * 4)]}"><circle cx="-6" cy="-20" r="6"/><circle cx="6" cy="-20" r="6"/><circle cx="0" cy="-26" r="6"/><circle cx="0" cy="-14" r="6"/></g><circle cx="0" cy="-20" r="4" fill="#f2b23a"/></g>`;
  }
  return out;
}

// The background as SVG text: { world }. grey: the places where nothing is built yet.
export function paint(L, grey = []) {
  const way = PATH * Q, bench = L.bench;
  const world = `${sky(L.horizon)}
  <g fill="#ead9b8"><path d="M-6000 ${way - 0.75 * Q} H6000 V${way + 0.75 * Q} H-6000Z"/>
    <path d="M${(POST - 1.5) * Q} ${way - 0.7 * Q} L${(POST - 0.25) * Q} ${L.horizon + 6} H${(POST + 0.25) * Q} L${(POST + 1.5) * Q} ${way - 0.7 * Q}Z"/></g>
  <path d="M-6000 ${way - 0.75 * Q} H6000 M-6000 ${way + 0.75 * Q} H6000" stroke="#d9c49c" stroke-width="4"/>
  ${flowers(L)}
  <g transform="translate(${bench.x} ${bench.y})"><ellipse cy="6" rx="150" ry="12" fill="#0002"/>
    <rect x="-140" y="-34" width="280" height="18" rx="7" fill="#b07f4a"/><rect x="-140" y="-74" width="280" height="14" rx="6" fill="#c9955c"/>
    <path d="M-118 -16 V6 M118 -16 V6 M-118 -60 V-34 M118 -60 V-34" stroke="#8a6248" stroke-width="11" stroke-linecap="round"/></g>
  <ellipse cx="${POST * Q}" cy="${(PATH - 0.75) * Q}" rx="44" ry="10" fill="#0002"/>
  <rect x="${POST * Q - 11}" y="${0.45 * Q}" width="22" height="${(PATH - 1.2) * Q}" rx="8" fill="#8a6248"/>
  ${Object.keys(SIGNS).map((id) => sign(id, grey.includes(id))).join('')}`;
  return { world, ground: '', front: '' };
}

// The backdrop for a visit. built: the stations that can be played; the other signs are grey.
export function crossroadsBackdrop(built = []) {
  const grey = Object.keys(SIGNS).filter((id) => !built.includes(id));
  return { id: 'crossroads', layout: layout(), paint: (L) => paint(L, grey), place, LAYER, views, grey };
}
