// The treehouse as the script sees it: places in script units, which here are the stage's own units (the backdrop
// src/stage/backdrops/treehouse.js).
import { layout, place, readyAt, hollowAt, trayAt, trayMiddle, cardAt, pairAt, beadAt, starAt, fieldAt, pieceAt, TREEHOUSE_PICTURES, TREEHOUSE_SIZE } from '../../stage/backdrops/treehouse.js';

export const SCALE = 1;
export const toStage = (p) => ({ x: p.x, y: p.y });

const L = layout();
const at = (name) => { const p = place(name, L); return { x: p.x, y: p.y }; };

export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, { ...p }]));
export const OFF = { left: at('left'), right: at('right') };
// The ladder: below the picture, and the hatch in the floor where it comes up.
export const BELOW = at('below');
export const HATCH = at('hatch');
export const SPOT = Array.from({ length: 9 }, (_, i) => at(`spot:${i}`));
export const BOX = [0, 1, 2].map((j) => at(`box:${j}`));
export const SLOT = [0, 1, 2].map((j) => at(`slot:${j}`));
// Where a box can stand: on the shelf (slot:j), in front of it, beside it; under, on and next to the nest.
export const BOX_AT = {
  front: at('shelf:front'), beside: at('shelf:beside'), under: at('nest:under'), on: at('nest:on'), next: at('nest:next'),
};
export const NEST = { on: at('nest:on'), under: at('nest:under'), next: at('nest:next') };
export const TRACK = at('track');
export const HOLLOW = (j, n, high = false) => hollowAt(j, n, high);
export const TRACK_HIGH = at('track:high');
// Putting the game away (17a): the basket, the row in front of the track, and ball k lying ready there.
export const BASKET = at('basket');
export const READY = at('ready');
export const READY_AT = (k) => readyAt(k);
export const BOARD = [0, 1, 2, 3].map((j) => at(`board:${j}`));
// The ball machine, where a ball comes out, and the trays (the child's and Piko's) with their hollows.
export const MACHINE = at('machine');
export const MACHINE_OUT = at('machine:out');
export const TRAY = { me: at('tray:me'), piko: at('tray:piko') };
export const IN_TRAY = (side, j, n, three = false) => trayAt(side, j, n, three);
// Where a side's tray lies; three: with the guest's tray between the child's and Piko's.
export const TRAY_AT = (side, three = false) => trayMiddle(side, three);
// Memory: card i of n on the rug, the piles of pairs found, pair j of a side in its row afterwards (gap: how far
// apart, the usual gap when they lie one to one), and the rows.
export const CARD = (i, n) => cardAt(i, n);
export const PILE = { me: at('pile:me'), piko: at('pile:piko'), guest: at('pile:guest') };
export const PAIR = (side, j, gap) => pairAt(side, j, gap);
export const ROW = { me: at('row:me'), piko: at('row:piko'), guest: at('row:guest') };
// Hiding beads: the string, bead j of n on it, the bags, and star k of a side beside its bag.
export const STRING = at('string');
export const BEAD = (j, n) => beadAt(j, n);
export const BAG = { me: at('bag:me'), piko: at('bag:piko') };
export const STAR = (side, k) => starAt(side, k);
// Guessing the colour: the colour buttons (blue, red, yellow), and the two pictures to choose the game at the machine.
export const GUESS = [0, 1, 2].map((i) => at(`guess:${i}`));
export const CHOICE = [0, 1].map((i) => at(`choice:${i}`));

// The dice game: the board, the die, field i of a board of n, and where the piece of a side stands on field i.
export const DICE_BOARD = at('dice:board');
export const DIE = at('dice:die');
export const FIELD = (i, n) => fieldAt(i, n);
export const PIECE = (side, i, n) => pieceAt(side, i, n);

export const PICTURES = TREEHOUSE_PICTURES;
export const SIZE = { ...TREEHOUSE_SIZE, place: [34, 28] };
