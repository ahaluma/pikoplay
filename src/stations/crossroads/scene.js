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

// ---------- Things for the morning (plans/crossroads-teacher-report.md, A)
//
// A pretzel for the way, one for each of us; a sheet of sun stickers from the guest, one for each of us; and the
// bench, still wet with dew, where the guest wipes one place dry for each of us before we set off.
const PRETZEL = '<g stroke="#8a4f1d" stroke-width="2.4" stroke-linejoin="round" fill="none"><path d="M0 12 C-20 12 -22 -12 -9 -12 C0 -12 4 0 0 6 C-4 0 0 -12 9 -12 C22 -12 20 12 0 12Z" stroke="#a8622a" stroke-width="7"/><path d="M0 12 C-20 12 -22 -12 -9 -12 C0 -12 4 0 0 6 C-4 0 0 -12 9 -12 C22 -12 20 12 0 12Z" stroke="#c98a45" stroke-width="4"/></g><g fill="#fffaf0"><circle cx="-12" cy="-5" r="1.3"/><circle cx="11" cy="-4" r="1.3"/><circle cx="-4" cy="9" r="1.3"/><circle cx="6" cy="8" r="1.3"/></g>';
const SUN = (r) => `<g stroke="#f2a20c" stroke-width="${r / 5}" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 ${-r * 1.15} V${-r * 1.6}" transform="rotate(${a})"/>`).join('')}</g><circle r="${r}" fill="#ffd23f" stroke="#f2a20c" stroke-width="${r / 6}"/><circle cx="${-r / 3}" cy="${-r / 6}" r="${r / 9}" fill="#5a3a22"/><circle cx="${r / 3}" cy="${-r / 6}" r="${r / 9}" fill="#5a3a22"/><path d="M${-r / 3} ${r / 4} Q0 ${r / 2} ${r / 3} ${r / 4}" fill="none" stroke="#5a3a22" stroke-width="${r / 10}" stroke-linecap="round"/>`;
const STICKER = `<circle r="17" fill="#fff" stroke="#e7d6b8" stroke-width="2"/>${SUN(9)}`;
const SHEET = `<rect x="-26" y="-20" width="52" height="40" rx="5" fill="#fffaf0" stroke="#d9cbb3" stroke-width="2.5"/><g transform="translate(-12 -8) scale(.55)">${SUN(9)}</g><g transform="translate(12 -8) scale(.55)">${SUN(9)}</g><g transform="translate(-12 9) scale(.55)">${SUN(9)}</g><g transform="translate(12 9) scale(.55)">${SUN(9)}</g>`;
const BAG = '<ellipse cx="0" cy="2" rx="22" ry="5" fill="#0002"/><path d="M-18 0 L-16 -44 L-8 -50 L0 -44 L8 -50 L16 -44 L18 0Z" fill="#e8d6b0" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><g transform="translate(0 -22) scale(.55)"><path d="M0 12 C-20 12 -22 -12 -9 -12 C0 -12 4 0 0 6 C-4 0 0 -12 9 -12 C22 -12 20 12 0 12Z" fill="none" stroke="#a8622a" stroke-width="6"/></g>';
// A place on the bench: wet with dew (dark, with drops) or wiped dry (light).
const WET = '<ellipse rx="30" ry="7" fill="#6f9ec4" opacity=".55"/><g fill="#9fd0ff" stroke="#5d8db4" stroke-width="1.2"><path d="M-14 -3 q3 -6 3 -2 a3 3 0 0 1 -6 0 q0 -4 3 2Z"/><path d="M8 -1 q3 -6 3 -2 a3 3 0 0 1 -6 0 q0 -4 3 2Z"/><path d="M-2 4 q3 -6 3 -2 a3 3 0 0 1 -6 0 q0 -4 3 2Z"/></g>';
const DRY = '<ellipse rx="30" ry="7" fill="#e3b77e" opacity=".9"/><ellipse rx="22" ry="4" fill="#f1cf9c" opacity=".9"/>';
// Drops falling from somebody who sat down on a wet place.
const DRIPS = '<g fill="#9fd0ff" stroke="#5d8db4" stroke-width="1.4"><path d="M-12 0 q4 -9 4 -3 a4 4 0 0 1 -8 0 q0 -6 4 3Z"/><path d="M10 6 q4 -9 4 -3 a4 4 0 0 1 -8 0 q0 -6 4 3Z"/><path d="M0 -10 q4 -9 4 -3 a4 4 0 0 1 -8 0 q0 -6 4 3Z"/></g>';
export const MORNING = { pretzel: PRETZEL, sticker: STICKER, sheet: SHEET, bag: BAG, wet: WET, dry: DRY, drips: DRIPS };
export const MORNING_SIZE = { pretzel: [22, 14], sticker: [17, 17], sheet: [26, 20], bag: [22, 28], place: [30, 8], drips: [16, 14] };

// The heights of the characters in script units, for where a pretzel is held and a sticker is stuck.
const heightOf = (c) => (CHARACTERS[c]?.height ?? 200) / SCALE;
// In the hand of whoever stands at `at`; a second thing in the hand sits a little higher.
export const HAND = (at, c, k = 0) => ({ x: at.x + 42, y: at.y - 0.24 * heightOf(c) - k * 26 });
export const CHEST = (at, c) => ({ x: at.x - 4, y: at.y - 0.34 * heightOf(c) });
// The places on the bench (four fit), from left to right.
export const BENCH_PLACES = [-1.5, -0.5, 0.5, 1.5].map((i) => fromStage({ x: L.bench.x + i * 66, y: L.bench.y - 26 }));
// While the places are wiped and taken, everybody steps aside so the whole bench can be seen; each one's face
// on a place shows who sits there.
export const ASIDE = { piko: { x: 170, y: STAND.piko.y }, player: { x: 370, y: STAND.player.y }, guest: { x: 1010, y: STAND.guest.y }, visitor: { x: 1180, y: STAND.visitor.y } };
export const ON_PLACE = (i) => ({ x: BENCH_PLACES[i].x, y: BENCH_PLACES[i].y - 34 });
