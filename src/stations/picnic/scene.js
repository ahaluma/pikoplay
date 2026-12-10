// The picnic as the script sees it: places in script units, a frame of 1600 × 900. The stage shows them on the
// picnic backdrop taken over from Eulentour (src/stage/backdrops/picnic.js); one script unit is three quarters
// of a stage unit, as at the crossroads. The pictures come from src/stage/things.js.
import { layout, plateAt, BLANKET as B, TRAY_AT, BIN_AT } from '../../stage/backdrops/picnic.js';
import { Q } from '../../stage/backdrops/grid.js';
import { thingPicture, juiceCard, cupWithBand, THING_SIZE, SNACK_PLACE, SNACKS, JUICE } from '../../stage/things.js';

export const SCALE = 0.75;
export const toStage = (p) => ({ x: p.x * SCALE, y: p.y * SCALE });
export const fromStage = (p) => ({ x: p.x / SCALE, y: p.y / SCALE });
const field = (x, y) => fromStage({ x: x * Q, y: y * Q });

const L = layout();
export const STAND = Object.fromEntries(Object.entries(L.seats).map(([role, p]) => [role, fromStage(p)]));
export const OFF = { left: fromStage({ x: L.offLeft, y: L.ground }), right: fromStage({ x: L.offRight, y: L.ground }) };

export const BLANKET = field(B.x, B.y);
export const TRAY = field(TRAY_AT.x, TRAY_AT.y);
export const BIN = field(BIN_AT.x, BIN_AT.y);
// The box with the snack, on the blanket right of the tray.
export const BOX = { x: TRAY.x + 192, y: TRAY.y - 60 };
// Each friend's plate lies in front of them; the napkin lies below the plate.
export const PLATE = Object.fromEntries(['piko', 'guest', 'player'].map((r) => [r, fromStage(plateAt(r))]));
export const NAPKIN = Object.fromEntries(Object.entries(PLATE).map(([r, p]) => [r, { x: p.x + 170, y: p.y + 100 }]));

// The mole's hill lies on the grass in front of the blanket, below the tray (the flow of 10 December 2026,
// station 4b). What is left over after sharing goes next to it, in a row to its left.
export const MOLE = field(14.4, 8.1);
export const byMole = (i) => ({ x: MOLE.x - 96 - i * SNACK_PLACE, y: MOLE.y + 12 });
// The plates for station 4a lie in a stack in the basket left of the tray; a plate nobody needs waits on the tray.
export const PLATE_BASKET = { x: TRAY.x - 200, y: TRAY.y + 96 };
export const sparePlace = (i) => ({ x: TRAY.x, y: TRAY.y - 30 + i * 40 });

// A place on the tray (five by four, 0 to 19) and on a plate (five by two, 0 to 9), in script units. The
// pictures are scaled with the stage, so a place is SNACK_PLACE wide.
const slot = (c, cols, rows, i) => ({ x: c.x + ((i % cols) - (cols - 1) / 2) * SNACK_PLACE, y: c.y + (Math.floor(i / cols) - (rows - 1) / 2) * SNACK_PLACE });
export const trayPlace = (i) => slot(TRAY, 5, 4, i);
// On a plate the pieces lie close together in the upper row from the left: 0, 1, 2, ...
export const platePlace = (role, i) => slot(PLATE[role], 5, 2, i);

// The juice (pour-juice.js): each friend's cup stands where the plate would be; a second cup for pouring over
// stands beside it. The basket with the cups and the bottle stand on the blanket.
export const CUP = Object.fromEntries(Object.entries(PLATE).map(([r, p]) => [r, { x: p.x, y: p.y - 20 }]));
export const BESIDE = Object.fromEntries(Object.entries(CUP).map(([r, p]) => [r, { x: p.x + 140, y: p.y + 10 }]));
export const BASKET = { x: TRAY.x + 40, y: TRAY.y - 30 };
export const BOTTLE = { x: TRAY.x - 160, y: TRAY.y - 70 };

export { SNACKS, JUICE };
const KIND = { tray: 'tray', plate: 'plate', box: 'box', boxOpen: 'box-open', napkin: 'napkin', crumpled: 'crumpled', bin: 'bin', blanket: 'blanket', basket: 'basket' };
export const PICTURES = {
  ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, () => thingPicture(kind)])),
  snack: (kind) => thingPicture(kind),
  // The mole's hill, with the mole looking out of it or not.
  mole: (out = false) => thingPicture('mole-hill', out ? 1 : 0),
  cup: (wide, sips, band = null) => (band == null ? thingPicture(wide ? 'cup-wide' : 'cup', sips) : cupWithBand(sips, wide, band)),
  bottle: (sips) => thingPicture('bottle', sips),
  // A card: the wide cup with juice, and a dashed line where it stands in the tall cup now.
  juiceCard: (wideSips, tallSips) => juiceCard(wideSips, tallSips),
};
export const SIZE = { ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, THING_SIZE[kind]])), snack: THING_SIZE.grape,
  mole: THING_SIZE['mole-hill'],
  cup: (wide) => THING_SIZE[wide ? 'cup-wide' : 'cup'], bottle: THING_SIZE.bottle };
