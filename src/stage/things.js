// Pictures of things, cards and buttons as SVG text, taken over from Eulentour. This file does not touch the
// DOM. Things of later stations come with them.

export const COLOURS = {
  ink: '#2b1a10', ring: '#ffd23f', card: '#fffaf0', cardRim: '#e7d6b8',
  fits: '#3DAA6D', fitsNot: '#5B6170', next: '#3D8BD3',
};

// The colours of a tray. Every tray in the game looks like this (the bread board at the pond, later the picnic
// tray and the egg box), so the child recognises the same field with places everywhere.
export const TRAY = { rim: '#2f7f78', light: '#cdeee6', dark: '#5fb3a6' };

// A field with places: columns times rows squares of side q, each with a place mark.
export function field(columns, rows, q = 60, { rim, light, dark } = TRAY) {
  const w = columns * q, h = rows * q, corner = Math.round(q * 0.24);
  let places = '';
  for (let i = 0; i < columns * rows; i += 1) {
    places += `<circle cx="${-w / 2 + ((i % columns) + 0.5) * q}" cy="${-h / 2 + (Math.floor(i / columns) + 0.5) * q}" r="${q * 0.4}" fill="${dark}" opacity=".35"/>`;
  }
  return `<rect x="${-w / 2}" y="${-h / 2 + 5}" width="${w}" height="${h}" rx="${corner}" fill="#0002"/><rect x="${-w / 2 + 2}" y="${-h / 2 + 2}" width="${w - 4}" height="${h - 4}" rx="${corner}" fill="${light}" stroke="${rim}" stroke-width="4"/>${places}`;
}

// ---------- The pond: ducks, bread, the bread board and the bag

// One place on the bread board.
export const PLACE = 48;

const WAVE = '<path d="M-36 14 q9 -6 18 0 t18 0 t18 0 t18 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>';
// A duck from the side, the beak points left. c: [body, wing, head].
const duck = ([body, wing, head]) => `<ellipse cx="2" cy="14" rx="34" ry="6" fill="#2f7fb0" opacity=".25"/>
  <path d="M-24 6 Q-30 -12 -8 -12 H14 Q30 -12 36 -24 Q38 -4 26 8 Q16 16 -6 16 Q-20 16 -24 6Z" fill="${body}"/>
  <path d="M-2 -6 Q12 -10 24 -4 Q16 8 2 8 Q-6 4 -2 -6Z" fill="${wing}"/>
  <circle cx="-20" cy="-18" r="12" fill="${head}"/><path d="M-30 -18 L-44 -14 L-30 -10Z" fill="#f2a23a"/>
  <circle cx="-23" cy="-21" r="2.6" fill="#2b1a10"/>${WAVE}`;
const DUCK = { duck: ['#fffdf8', '#e7e0d2', '#fffdf8'], mother: ['#b98a5a', '#96693c', '#8a6248'], duckling: ['#ffe27a', '#f2c84a', '#ffe27a'] };

const PICTURE = {
  duck: () => duck(DUCK.duck),
  'mother-duck': () => duck(DUCK.mother),
  duckling: () => `<g transform="scale(.55)">${duck(DUCK.duckling)}</g>`,
  // Diving: only the tail shows.
  'duck-diving': () => '<path d="M-12 12 Q-8 -22 6 -30 Q12 -10 12 12Z" fill="#fffdf8" stroke="#e7e0d2" stroke-width="2"/><ellipse cx="0" cy="13" rx="24" ry="5" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>',
  // Flying: wings spread.
  'duck-flying': () => '<path d="M-24 4 Q-28 -8 -8 -8 H14 Q28 -8 34 -16 Q34 0 24 6 Q14 12 -6 12 Q-20 12 -24 4Z" fill="#fffdf8"/><path d="M-6 -6 Q4 -40 30 -44 Q22 -22 14 -4Z" fill="#e7e0d2"/><circle cx="-20" cy="-12" r="11" fill="#fffdf8"/><path d="M-29 -12 L-42 -9 L-29 -5Z" fill="#f2a23a"/><circle cx="-23" cy="-15" r="2.4" fill="#2b1a10"/>',
  bread: () => '<path d="M-13 -6 Q-14 -13 -4 -12 Q6 -15 12 -9 Q16 -2 12 8 Q4 13 -8 11 Q-16 6 -13 -6Z" fill="#e9c58f" stroke="#b9853f" stroke-width="2.4"/><path d="M-6 -4 l4 3 M3 1 l5 -2 M-3 6 l3 -1" stroke="#c79a5e" stroke-width="2" stroke-linecap="round"/>',
  // The bread board: ten places in two rows of five, coloured like every tray.
  'bread-board': () => field(5, 2, PLACE),
  bag: () => '<ellipse cx="0" cy="2" rx="22" ry="5" fill="#0002"/><path d="M-18 0 L-16 -44 L-8 -50 L0 -44 L8 -50 L16 -44 L18 0Z" fill="#d8b98a" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -26 H10 M-10 -16 H10" stroke="#a9743c" stroke-width="2" opacity=".6"/>',
  'bag-empty': () => '<path d="M-20 -4 L-16 -14 L16 -12 L20 -2 L14 4 L-16 5Z" fill="#d8b98a" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -6 L8 -4" stroke="#a9743c" stroke-width="2" opacity=".6"/>',
};

// These animals are drawn from the side with the beak to the left; they turn to where they swim or fly.
export const SIDEWAYS = new Set(['duck', 'mother-duck', 'duckling', 'duck-flying']);

// A thing, origin in its middle (the bag: at the bottom). i chooses a variant where a thing has some.
export function thingPicture(kind, i = 0) {
  if (!PICTURE[kind]) throw new Error(`Unknown thing: ${kind}`);
  return PICTURE[kind](i);
}
export const THINGS = Object.keys(PICTURE);

// Half width and height of a thing, for rings and tap areas.
export const THING_SIZE = {
  duck: [46, 42], 'mother-duck': [46, 42], duckling: [40, 38], 'duck-diving': [46, 42], 'duck-flying': [46, 42],
  bread: [30, 30], 'bread-board': [2.5 * PLACE, PLACE], bag: [22, 28], 'bag-empty': [22, 12],
};

// ---------- Cards: the dot picture on top, the numeral below

const DOTS = {
  0: [], 1: [[0, 0]], 2: [[-14, -10], [14, 10]], 3: [[-16, -12], [0, 0], [16, 12]], 4: [[-14, -12], [14, -12], [-14, 12], [14, 12]],
  5: [[-16, -12], [16, -12], [0, 0], [-16, 12], [16, 12]], 6: [[-16, -14], [16, -14], [-16, 0], [16, 0], [-16, 14], [16, 14]],
};
// From seven on in two rows like a ten frame: five on top, the rest below.
for (let n = 7; n <= 10; n += 1) DOTS[n] = Array.from({ length: n }, (_, i) => [-26 + (i % 5) * 13, i < 5 ? -9 : 9]);
// Above ten: rows of five, the first ten a little apart from the rest.
const rows = (n) => Array.from({ length: n }, (_, i) => [-24 + 12 * (i % 5), [-21, -10, 5, 16][Math.floor(i / 5)]]);

export function dotPicture(n) {
  const dots = DOTS[n] ?? (n > 10 && n <= 20 ? rows(n) : null);
  if (!dots) throw new Error(`No dot picture for ${n}`);
  const r = n > 10 ? 4.4 : n > 6 ? 5.5 : 8;
  return `<svg viewBox="-36 -30 72 60">${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d89a4a" stroke="#b97a32" stroke-width="2"/>`).join('')}</svg>`;
}

// ---------- The three round buttons: fits, does not fit, next

export const BUTTON_RADIUS = 70; // in the picture; the circle fills its element
const THUMB = '<rect x="-40" y="-6" width="20" height="42" rx="6" fill="#fff"/><path d="M-14 -4 Q2 -18 4 -44 Q20 -48 20 -24 L18 -8 H36 Q46 -8 44 4 L38 30 Q36 38 26 38 H-14 Z" fill="#fff"/>';
const ARROW = '<path d="M-34 0 H18 M0 -30 L34 0 L0 30" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>';
const round = (colour, sign) => `<svg viewBox="${-BUTTON_RADIUS} ${-BUTTON_RADIUS} ${2 * BUTTON_RADIUS} ${2 * BUTTON_RADIUS}"><circle r="${BUTTON_RADIUS}" fill="${colour}"/><circle r="${BUTTON_RADIUS - 2.5}" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/>${sign}</svg>`;

// Thumb down is the same button turned by 180 degrees, and grey: no red, no cross.
export const thumbButton = (up) => round(up ? COLOURS.fits : COLOURS.fitsNot, up ? THUMB : `<g transform="rotate(180)">${THUMB}</g>`);
export const nextButton = () => round(COLOURS.next, ARROW);

// ---------- Pictures for the answer bubble

export const numberPicture = (n) => `<text y="18" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="56" fill="${COLOURS.ink}">${n}</text>`;
export const thumbPicture = (up) => `<g transform="scale(.42)"><circle r="${BUTTON_RADIUS}" fill="${up ? COLOURS.fits : COLOURS.fitsNot}"/><g${up ? '' : ' transform="rotate(180)"'}>${THUMB}</g></g>`;
export const threeDots = '<g fill="#8a7a66"><circle class="dot" cx="-24" cy="2" r="8"/><circle class="dot" cx="0" cy="2" r="8"/><circle class="dot" cx="24" cy="2" r="8"/></g>';
