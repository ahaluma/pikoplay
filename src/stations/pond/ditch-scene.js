// The ditch as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/ditch.js).
import { layout, place, ditchAt, DITCH, LINE } from '../../stage/backdrops/ditch.js';
import { Q } from '../../stage/backdrops/grid.js';
import { thingPicture, plankSize, THING_SIZE } from '../../stage/things.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };

export const OFF = { left: at('left'), right: at('right') };
export const HERE = { piko: at('here:piko'), player: at('here:player'), guest: at('here:guest') };
export const THERE = { piko: at('there:piko'), player: at('there:player'), guest: at('there:guest') };
export const EDGE = { here: at('edge:here'), there: at('edge:there') };
export const PILE = [0, 1, 2, 3].map((i) => at(`pile:${i}`));
export const JUMBLE = [0, 1, 2, 3].map((i) => at(`jumble:${i}`));
export const STICK = at('stick');
export const ACROSS = at('across');
export const WATER = at('water');
export const FLOWERS = { here: place('flowers:here', L), there: place('flowers:there', L) };

// A board of length len (in fields) in row i, its left end at the stick.
export const rowAt = (i, len) => { const p = at(`row:${i}`); return { x: LINE * Q + (len * Q) / 2, y: p.y }; };
// How wide the ditch is where the path crosses it, in fields: a board reaches across when it is longer.
export const GAP = (() => { const e = ditchAt(L.ground / Q); return e.to - e.from; })();
// Where the n footprints of a walk across lie on the board: evenly from one bank to the other.
export const printAt = (j, n) => {
  const e = ditchAt(L.ground / Q);
  return { x: (e.from + ((j + 0.5) * (e.to - e.from)) / n) * Q, y: ACROSS.y - 2 };
};
// Places on the board while walking across (the feet), and the ends of the board.
export const stepAt = (j, n) => ({ x: printAt(j, n).x, y: L.ground });
export const DITCH_MIDDLE = DITCH.x * Q;

export const PICTURES = {
  plank: (len) => thingPicture('plank', Math.round(len * 10)), print: () => thingPicture('print'),
  flower: (c) => thingPicture('flower', c), stick: () => thingPicture('stick'),
};
export const SIZE = { plank: (len) => plankSize(Math.round(len * 10)), print: THING_SIZE.print, flower: THING_SIZE.flower, stick: THING_SIZE.stick };
