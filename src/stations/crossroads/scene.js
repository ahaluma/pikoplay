// The crossroads as the script sees it: places in script units, a frame of 1600 × 900. The stage shows them
// on the crossroads backdrop taken over from Eulentour (src/stage/backdrops/crossroads.js), which is 1200 × 540
// stage units wide; one script unit is three quarters of a stage unit.
import { layout, SIGNS, place } from '../../stage/backdrops/crossroads.js';
import { Q } from '../../stage/backdrops/grid.js';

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
