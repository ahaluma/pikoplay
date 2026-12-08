// The playground as the script sees it: places in script units, which here are the stage's own units (the
// backdrop src/stage/backdrops/playground.js).
import { layout, place, LINE, KIDS } from '../../stage/backdrops/playground.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };

export { LINE, KIDS };
export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, { ...p }]));
export const OFF = { left: at('left'), right: at('right') };
// The places in the line, from the ladder to the left; spread out, further apart.
export const SPOT = Array.from({ length: LINE.places + 2 }, (_, i) => at(`line:${i}`));
export const WIDE = Array.from({ length: LINE.places }, (_, i) => at(`wide:${i}`));
export const LADDER = at('ladder');
export const TOP = at('top');
export const BOTTOM = at('bottom');
export const AWAY = at('away');
// Somebody who stands beside a place, not in it (the child's character after tapping a taken place).
export const beside = (i) => ({ x: SPOT[i].x + 22, y: SPOT[i].y + 26 });
// The size of a place mark the child taps: about one standing figure.
export const MARK_SIZE = [38, 70];
// A mark's middle: a little above the ground, where the figure's body is.
export const markAt = (i) => ({ x: SPOT[i].x, y: SPOT[i].y - 60 });
