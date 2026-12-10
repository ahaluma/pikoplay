// The crossroads as the script sees it: places in script units, a frame of 1600 × 900. The stage shows them
// on the crossroads backdrop taken over from Eulentour (src/stage/backdrops/crossroads.js), which is 1200 × 540
// stage units wide; one script unit is three quarters of a stage unit.
import { layout, SIGNS, place } from '../../stage/backdrops/crossroads.js';
import { Q } from '../../stage/backdrops/grid.js';
import { CHARACTERS } from '../../../content/characters.js';

export const SCALE = 0.75;
export const toStage = (p) => ({ x: p.x * SCALE, y: p.y * SCALE });
export const fromStage = (p) => ({ x: p.x / SCALE, y: p.y / SCALE });

const L = layout();
// Where everybody stands on the path, from left to right: Piko, the player's character, the guest, and
// whoever passes by. These are the seats of the backdrop.
export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, fromStage(p)]));
export const ROW = Object.keys(STAND).sort((a, b) => STAND[a].x - STAND[b].x);
// Where everybody stands in front of the signpost, looking up at it, when the next place is chosen.
export const AT_POST = Object.fromEntries(['piko', 'player', 'guest'].map((role) => [role, fromStage(place(`post:${role}`, L))]));
export const BENCH = fromStage({ x: L.bench.x, y: L.bench.y - 0.15 * Q });
export const OFF = { left: fromStage({ x: L.offLeft, y: L.ground }), right: fromStage({ x: L.offRight, y: L.ground }) };

// The signs and the ends of the path, as places the friends point at (invisible things on the stage).
const spot = (p) => ({ at: fromStage(p), size: [p.rx / SCALE, p.ry / SCALE] });
export const MARKS = {
  ...Object.fromEntries(Object.keys(SIGNS).map((id) => [`sign:${id}`, spot(place(`sign:${id}`, L))])),
  'way:left': spot(place('way:left', L)),
  'way:right': spot(place('way:right', L)),
};
// Which way each place lies, as the signpost shows it.
export const SIDE = Object.fromEntries(Object.entries(SIGNS).map(([id, s]) => [id, s.points]));

// The two ends of the path as areas the child taps (script units).
const area = (m) => ({ x: m.at.x - m.size[0] - 40, y: m.at.y - m.size[1] - 40, w: 2 * m.size[0] + 80, h: 2 * m.size[1] + 80 });
export const WAYS = { left: area(MARKS['way:left']), right: area(MARKS['way:right']) };

// ---------- Things for the morning (plans/grober-verlauf-stationen.md, 1a to 1c)
//
// A pretzel for the way, one for each of us, from a paper bag; the bench, still wet with dew, where the guest
// wipes one place dry for each of us before we set off; and the mill, small on the horizon far to the left.
// Baked dark brown with a darker rim, so it stands out on the light cloth and in a hand.
const PRETZEL = '<g stroke-linejoin="round" fill="none"><path d="M0 12 C-20 12 -22 -12 -9 -12 C0 -12 4 0 0 6 C-4 0 0 -12 9 -12 C22 -12 20 12 0 12Z" stroke="#4a240b" stroke-width="8"/><path d="M0 12 C-20 12 -22 -12 -9 -12 C0 -12 4 0 0 6 C-4 0 0 -12 9 -12 C22 -12 20 12 0 12Z" stroke="#8c4a1a" stroke-width="4.6"/></g><g fill="#fffaf0"><circle cx="-12" cy="-5" r="1.4"/><circle cx="11" cy="-4" r="1.4"/><circle cx="-4" cy="9" r="1.4"/><circle cx="6" cy="8" r="1.4"/></g>';
const BAG = '<ellipse cx="0" cy="2" rx="22" ry="5" fill="#0002"/><path d="M-18 0 L-16 -44 L-8 -50 L0 -44 L8 -50 L16 -44 L18 0Z" fill="#e8d6b0" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><g transform="translate(0 -22) scale(.55)"><path d="M0 12 C-20 12 -22 -12 -9 -12 C0 -12 4 0 0 6 C-4 0 0 -12 9 -12 C22 -12 20 12 0 12Z" fill="none" stroke="#6b3510" stroke-width="6"/></g>';
// A cloth spread on the bench before food is laid there: food never lies on the bare wood. Light blue and white
// checks, so the dark brown pretzels stand out on it; its front edge hangs over the seat.
const CHECKS = (x0, x1, y0, y1, step) => {
  let out = '';
  for (let x = x0 + step / 2; x < x1; x += 2 * step) out += `<rect x="${x}" y="${y0}" width="${step}" height="${y1 - y0}"/>`;
  for (let y = y0 + step / 2; y < y1; y += 2 * step) out += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${step}"/>`;
  return out;
};
const CLOTH = `<defs><clipPath id="bench-cloth-edge"><path d="M-168 -18 H168 L172 12 Q150 26 128 14 Q100 28 70 14 Q40 28 0 14 Q-40 28 -70 14 Q-100 28 -128 14 Q-150 26 -172 12Z"/></clipPath></defs>
<path d="M-168 -18 H168 L172 12 Q150 26 128 14 Q100 28 70 14 Q40 28 0 14 Q-40 28 -70 14 Q-100 28 -128 14 Q-150 26 -172 12Z" fill="#fbfdff"/>
<g clip-path="url(#bench-cloth-edge)" fill="#5b9bd5" fill-opacity=".3">${CHECKS(-176, 176, -18, 30, 11)}</g>
<path d="M-168 -18 H168 L172 12 Q150 26 128 14 Q100 28 70 14 Q40 28 0 14 Q-40 28 -70 14 Q-100 28 -128 14 Q-150 26 -172 12Z" fill="none" stroke="#3f74a8" stroke-width="2.4" stroke-linejoin="round"/>`;
// A place on the bench: wet with dew (dark, with drops) or wiped dry (light).
const WET = '<ellipse rx="30" ry="7" fill="#6f9ec4" opacity=".55"/><g fill="#9fd0ff" stroke="#5d8db4" stroke-width="1.2"><path d="M-14 -3 q3 -6 3 -2 a3 3 0 0 1 -6 0 q0 -4 3 2Z"/><path d="M8 -1 q3 -6 3 -2 a3 3 0 0 1 -6 0 q0 -4 3 2Z"/><path d="M-2 4 q3 -6 3 -2 a3 3 0 0 1 -6 0 q0 -4 3 2Z"/></g>';
const DRY = '<ellipse rx="30" ry="7" fill="#e3b77e" opacity=".9"/><ellipse rx="22" ry="4" fill="#f1cf9c" opacity=".9"/>';
// Drops falling from somebody who sat down on a wet place.
const DRIPS = '<g fill="#9fd0ff" stroke="#5d8db4" stroke-width="1.4"><path d="M-12 0 q4 -9 4 -3 a4 4 0 0 1 -8 0 q0 -6 4 3Z"/><path d="M10 6 q4 -9 4 -3 a4 4 0 0 1 -8 0 q0 -6 4 3Z"/><path d="M0 -10 q4 -9 4 -3 a4 4 0 0 1 -8 0 q0 -6 4 3Z"/></g>';
export const MORNING = { pretzel: PRETZEL, bag: BAG, cloth: CLOTH, wet: WET, dry: DRY, drips: DRIPS };
export const MORNING_SIZE = { pretzel: [22, 14], bag: [22, 28], cloth: [172, 24], place: [30, 8], drips: [16, 14] };
// The mill: a white tower with a red cap and four sails, standing on the horizon (its foot at the origin).
export const MILL = '<path d="M-14 0 L-9 -46 H9 L14 0Z" fill="#f4efe6" stroke="#9a8f80" stroke-width="2"/><path d="M-11 -46 Q0 -60 11 -46Z" fill="#c4553f" stroke="#8f3c2c" stroke-width="2"/><rect x="-4" y="-14" width="8" height="14" rx="3" fill="#8a6248"/><g transform="translate(0 -44)" stroke="#7a6a58" stroke-width="2.4" stroke-linecap="round"><path d="M0 0 L-26 -26 M0 0 L26 -26 M0 0 L26 26 M0 0 L-26 26"/><g fill="#fffaf0" stroke-width="1.4"><path d="M-8 -8 L-24 -24 L-28 -18 L-12 -2Z"/><path d="M8 -8 L24 -24 L18 -28 L2 -12Z"/><path d="M8 8 L24 24 L28 18 L12 2Z"/><path d="M-8 8 L-24 24 L-18 28 L-2 12Z"/></g></g><circle cy="-44" r="3" fill="#7a6a58"/>';
export const MILL_AT = fromStage({ x: 0.9 * Q, y: L.horizon + 4 });
export const MILL_SIZE = [28, 72];

// The heights of the characters in script units, for where a pretzel is held.
const heightOf = (c) => (CHARACTERS[c]?.height ?? 200) / SCALE;
// In the hand of whoever stands at `at`; a second thing in the hand sits a little higher.
export const HAND = (at, c, k = 0) => ({ x: at.x + 42, y: at.y - 0.24 * heightOf(c) - k * 26 });
// The places on the bench (four fit), from left to right.
export const BENCH_PLACES = [-1.5, -0.5, 0.5, 1.5].map((i) => fromStage({ x: L.bench.x + i * 66, y: L.bench.y - 26 }));
// While the places are wiped and taken, everybody steps aside so the whole bench can be seen; each one's face
// on a place shows who sits there.
export const ASIDE = { piko: { x: 170, y: STAND.piko.y }, player: { x: 370, y: STAND.player.y }, guest: { x: 1010, y: STAND.guest.y }, visitor: { x: 1180, y: STAND.visitor.y } };
// The middle of the cloth under the pretzels: on the seat, below the places.
export const CLOTH_AT = fromStage({ x: L.bench.x, y: L.bench.y - 24 });
export const ON_PLACE = (i) => ({ x: BENCH_PLACES[i].x, y: BENCH_PLACES[i].y - 34 });
