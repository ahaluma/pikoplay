// The playground as the script sees it: places in script units, which here are the stage's own units (the
// backdrop src/stage/backdrops/playground.js).
import { layout, place, LINE, KIDS, QUEUE, RINGS } from '../../stage/backdrops/playground.js';
import { thingPicture, THING_SIZE } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };

export { LINE, KIDS, RINGS };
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

// ---------- The ice-cream van

export const QUEUE_SPOT = Array.from({ length: QUEUE.places }, (_, i) => at(`queue:${i}`));
export const SELLER = STAND.seller;
export const HOLDER = Array.from({ length: 4 }, (_, i) => at(`holder:${i}`));
export const COUNTER = Array.from({ length: 9 }, (_, i) => at(`counter:${i}`));
export const CHAIN = Array.from({ length: RINGS }, (_, i) => at(`chain:${i}`));
export const HOOK = [at('hook:0'), at('hook:1')];
export const LOOSE = Array.from({ length: 3 }, (_, i) => at(`loose:${i}`));
export const BENCH_SPOT = Array.from({ length: 3 }, (_, i) => at(`bench:${i}`));
export const TREAT = Array.from({ length: 3 }, (_, i) => at(`treat:${i}`));
export const BIN = at('bin');
// A queue mark's middle, about where a standing figure's body is.
export const queueMarkAt = (i) => ({ x: QUEUE_SPOT[i].x, y: QUEUE_SPOT[i].y - 60 });

export const VAN_PICTURES = {
  ring: (c) => thingPicture('ring', c), gap: () => thingPicture('ring-gap'), hook: () => thingPicture('hook'),
  cone: (flavour, scoops) => thingPicture('cone', flavour * 10 + scoops), scoop: (flavour) => thingPicture('scoop', flavour),
  napkin: () => thingPicture('crumpled'),
};
export const VAN_SIZE = { ring: THING_SIZE.ring, gap: THING_SIZE['ring-gap'], hook: THING_SIZE.hook, cone: THING_SIZE.cone, scoop: THING_SIZE.scoop, napkin: THING_SIZE.crumpled };
