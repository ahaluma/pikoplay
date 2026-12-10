// The picnic as the script sees it: places in script units, a frame of 1600 × 900. The stage shows them on the
// picnic backdrop taken over from Eulentour (src/stage/backdrops/picnic.js); one script unit is three quarters
// of a stage unit, as at the crossroads. The pictures come from src/stage/things.js.
import { layout, plateAt, BLANKET as B, TRAY_AT, BIN_AT } from '../../stage/backdrops/picnic.js';
import { Q } from '../../stage/backdrops/grid.js';
import { thingPicture, juiceCard, casedSnack, cupWithBand, THING_SIZE, SNACK_PLACE, SNACKS, JUICE } from '../../stage/things.js';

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

// The guest's paper cases (plans/picnic-teacher-report.md, A1): the stack lies between the guest's plate and
// the tray; for estimating, three packs (about five, ten and twenty) lie below the guest's plate.
export const CASES = { x: TRAY.x - 204, y: TRAY.y + 84 };
export const PACKS = [0, 1, 2].map((i) => ({ x: PLATE.guest.x - 24 + i * 84, y: PLATE.guest.y + 136 }));
// The sparrow comes from the sky on the right and lands on the blanket in front of the tray, between the guest's
// plate and the player's.
export const SPARROW = { x: TRAY.x, y: TRAY.y + 150 };
export const SPARROW_SKY = { x: 1700, y: -60 };
// What is left over goes next to the box first, where it is counted, and then into it.
export const besideBox = (i) => ({ x: BOX.x, y: BOX.y + 70 + i * SNACK_PLACE });

// A place on the tray (five by four, 0 to 19) and on a plate (five by two, 0 to 9), in script units. The
// pictures are scaled with the stage, so a place is SNACK_PLACE wide.
const slot = (c, cols, rows, i) => ({ x: c.x + ((i % cols) - (cols - 1) / 2) * SNACK_PLACE, y: c.y + (Math.floor(i / cols) - (rows - 1) / 2) * SNACK_PLACE });
export const trayPlace = (i) => slot(TRAY, 5, 4, i);
// On a plate the pieces lie close together in the upper row from the left: 0, 1, 2, ... A spread-out plate
// uses every other place in both rows (spreadPlace).
export const platePlace = (role, i) => slot(PLATE[role], 5, 2, i);
export const SPREAD = [0, 7, 4, 2, 9, 5];
export const spreadPlace = (role, i) => platePlace(role, SPREAD[i % SPREAD.length]);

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
  // A snack, or a snack in its paper case (i: the colour of the case).
  snack: (kind, cased = false, i = 0) => (cased ? casedSnack(kind, i) : thingPicture(kind)),
  paperCase: (i) => thingPicture('paper-case', i),
  caseStack: () => thingPicture('case-stack'),
  sparrow: (flying = false) => thingPicture('sparrow', flying ? 1 : 0),
  casePack: (n) => thingPicture('case-pack', n),
  cup: (wide, sips, band = null) => (band == null ? thingPicture(wide ? 'cup-wide' : 'cup', sips) : cupWithBand(sips, wide, band)),
  bottle: (sips) => thingPicture('bottle', sips),
  // A card: the wide cup with juice, and a dashed line where it stands in the tall cup now.
  juiceCard: (wideSips, tallSips) => juiceCard(wideSips, tallSips),
};
export const SIZE = { ...Object.fromEntries(Object.entries(KIND).map(([name, kind]) => [name, THING_SIZE[kind]])), snack: THING_SIZE.grape,
  paperCase: THING_SIZE['paper-case'], sparrow: THING_SIZE.sparrow, caseStack: THING_SIZE['case-stack'], casePack: THING_SIZE['case-pack'],
  cup: (wide) => THING_SIZE[wide ? 'cup-wide' : 'cup'], bottle: THING_SIZE.bottle };
