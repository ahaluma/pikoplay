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

// The water the duck is seen through: the pond's blue (src/stage/backdrops/pond.js, #8fcbe6).
const DUCK_UNDER = `<g opacity=".78">
  <ellipse cx="4" cy="34" rx="40" ry="16" fill="#2f7fb0" opacity=".22"/>
  <g transform="translate(4 30) rotate(-28)">
    <path d="M30 2 l12 -8 l-2 10 l8 4 l-12 2Z M24 8 l10 2 l-4 8 l-8 -6Z" fill="#e2a868" opacity=".8"/>
    <path d="M-24 6 Q-30 -12 -8 -12 H14 Q30 -12 36 -24 Q38 -4 26 8 Q16 16 -6 16 Q-20 16 -24 6Z" fill="#cfe7f0"/>
    <path d="M-2 -6 Q12 -10 24 -4 Q16 8 2 8 Q-6 4 -2 -6Z" fill="#b2d6e4"/>
    <circle cx="-20" cy="-18" r="12" fill="#cfe7f0"/><path d="M-30 -18 L-44 -14 L-30 -10Z" fill="#e2a868"/>
    <circle cx="-23" cy="-21" r="2.6" fill="#3d5a6b"/>
  </g>
  <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45">
    <path d="M-40 22 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0"/><path d="M-36 38 q8 -4 16 0 t16 0 t16 0 t16 0"/>
  </g>
</g>
<g fill="none" stroke="#fff" stroke-width="2">
  <circle cx="-26" cy="0" r="3" opacity=".8"/><circle cx="-20" cy="-12" r="2.2" opacity=".7"/><circle cx="-28" cy="-20" r="1.6" opacity=".6"/>
</g>
<ellipse cx="0" cy="2" rx="40" ry="7" fill="none" stroke="#fff" stroke-width="2.5" opacity=".75"/>
<ellipse cx="0" cy="2" rx="24" ry="4" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`;

// Bread at the pond: crust and crumb colours, and the shapes the pieces are cut in.
const CRUST = '#b9853f', CRUMB = '#e9c58f', LIGHT = '#f6dfb4', DARK = '#cf9f5c';
const crumbs = '<path d="M-5 -3 l3 2 M3 2 l4 -1" stroke="#c79a5e" stroke-width="2" stroke-linecap="round"/>';
export const BREAD_SHAPES = ['circle', 'square', 'triangle', 'rectangle', 'cube', 'cuboid'];
const BREAD = {
  circle: `<circle r="13" fill="${CRUMB}" stroke="${CRUST}" stroke-width="2.6"/>${crumbs}`,
  square: `<rect x="-12" y="-12" width="24" height="24" rx="2" fill="${CRUMB}" stroke="${CRUST}" stroke-width="2.6"/>${crumbs}`,
  triangle: `<path d="M0 -14 L14 11 L-14 11Z" fill="${CRUMB}" stroke="${CRUST}" stroke-width="2.6" stroke-linejoin="round"/>${crumbs}`,
  rectangle: `<rect x="-16" y="-9" width="32" height="18" rx="2" fill="${CRUMB}" stroke="${CRUST}" stroke-width="2.6"/>${crumbs}`,
  cube: `<g stroke="${CRUST}" stroke-width="2.2" stroke-linejoin="round"><path d="M-13 -6 L-7 -12 H13 L7 -6Z" fill="${LIGHT}"/><path d="M7 -6 L13 -12 V8 L7 14Z" fill="${DARK}"/><rect x="-13" y="-6" width="20" height="20" fill="${CRUMB}"/></g>`,
  cuboid: `<g stroke="${CRUST}" stroke-width="2.2" stroke-linejoin="round"><path d="M-17 -3 L-11 -9 H17 L11 -3Z" fill="${LIGHT}"/><path d="M11 -3 L17 -9 V5 L11 11Z" fill="${DARK}"/><rect x="-17" y="-3" width="28" height="14" fill="${CRUMB}"/></g>`,
};
function breadBag(k) {
  let pieces = '';
  for (let i = 0; i < k; i += 1) {
    const x = -27 + (i % 3) * 27, y = -18 - Math.floor(i / 3) * 26;
    pieces += `<g transform="translate(${x} ${y}) scale(.8)">${BREAD[BREAD_SHAPES[i % BREAD_SHAPES.length]]}</g>`;
  }
  return `<ellipse cx="0" cy="2" rx="44" ry="7" fill="#0002"/><path d="M-43 0 L-41 -116 L41 -116 L43 0Z" fill="#fffdf8" opacity=".55"/>${pieces}<path d="M-43 0 L-41 -116 M41 -116 L43 0 M-43 0 H43" fill="none" stroke="#a9b8c4" stroke-width="3"/><path d="M-41 -116 Q-20 -127 0 -116 Q20 -127 41 -116" fill="none" stroke="#e0524a" stroke-width="3.5"/>`;
}

const PICTURE = {
  duck: () => duck(DUCK.duck),
  'mother-duck': () => duck(DUCK.mother),
  duckling: () => `<g transform="scale(.55)">${duck(DUCK.duckling)}</g>`,
  // Diving: only the tail shows.
  'duck-diving': () => '<path d="M-12 12 Q-8 -22 6 -30 Q12 -10 12 12Z" fill="#fffdf8" stroke="#e7e0d2" stroke-width="2"/><ellipse cx="0" cy="13" rx="24" ry="5" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>',
  // Under water: the same duck seen through the water, head down and paddling, a little deeper than a swimming
  // duck. Its colours are mixed with the water's blue and it is half see-through, light ripples run over it,
  // bubbles rise and a ring spreads on the surface where it went down. Clearly a duck, clearly under water.
  'duck-under': () => DUCK_UNDER,
  // Flying: wings spread.
  'duck-flying': () => '<path d="M-24 4 Q-28 -8 -8 -8 H14 Q28 -8 34 -16 Q34 0 24 6 Q14 12 -6 12 Q-20 12 -24 4Z" fill="#fffdf8"/><path d="M-6 -6 Q4 -40 30 -44 Q22 -22 14 -4Z" fill="#e7e0d2"/><circle cx="-20" cy="-12" r="11" fill="#fffdf8"/><path d="M-29 -12 L-42 -9 L-29 -5Z" fill="#f2a23a"/><circle cx="-23" cy="-15" r="2.4" fill="#2b1a10"/>',
  // A piece of bread, cut as a geometric shape (the user, 9 December 2026): only how it looks, never asked
  // about. i: which shape (BREAD_SHAPES), flat ones and solids drawn with depth.
  bread: (i = 0) => BREAD[BREAD_SHAPES[i % BREAD_SHAPES.length]],
  // A small see-through bag with k pieces of bread in it, in rows of three (the pond: which bag fits the ducks).
  'bread-bag': (k = 3) => breadBag(k),
  // The bread board: ten places in two rows of five, coloured like every tray.
  'bread-board': () => field(5, 2, PLACE),
  bag: () => '<ellipse cx="0" cy="2" rx="22" ry="5" fill="#0002"/><path d="M-18 0 L-16 -44 L-8 -50 L0 -44 L8 -50 L16 -44 L18 0Z" fill="#d8b98a" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -26 H10 M-10 -16 H10" stroke="#a9743c" stroke-width="2" opacity=".6"/>',
  'bag-empty': () => '<path d="M-20 -4 L-16 -14 L16 -12 L20 -2 L14 4 L-16 5Z" fill="#d8b98a" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -6 L8 -4" stroke="#a9743c" stroke-width="2" opacity=".6"/>',
};

// ---------- The picnic: snacks, plates, the tray, the box, napkins and the bin (Eulentour js/quer/picknickdinge.js)

// One place on a plate or on the tray at the picnic.
export const SNACK_PLACE = 56;
// The plate: a field of five by two in the colours of a plate, so the pieces lie in places as on the tray.
export const PLATE = { rim: '#b9ab95', light: '#fffdf8', dark: '#d9cfbf' };
const big = (picture) => `<g transform="scale(1.5)">${picture}</g>`;
// Every snack fits one place, like the biscuit and the grape in Eulentour.
const SNACK = {
  biscuit: '<circle r="13" fill="#d89a4a"/><circle r="13" fill="none" stroke="#b97a32" stroke-width="2"/><g fill="#5a3a22"><circle cx="-4" cy="-4" r="2.4"/><circle cx="5" cy="-1" r="2.4"/><circle cx="-1" cy="6" r="2.4"/></g>',
  grape: '<path d="M0 -12 q3 -6 8 -6" fill="none" stroke="#5a7a2a" stroke-width="2.4" stroke-linecap="round"/><circle r="12.5" fill="#7b4fb5"/><circle r="12.5" fill="none" stroke="#5a3690" stroke-width="2"/><circle cx="-4" cy="-4" r="3.6" fill="#fff" opacity=".55"/>',
  strawberry: '<path d="M0 14 Q-14 4 -13 -6 Q-12 -12 0 -11 Q12 -12 13 -6 Q14 4 0 14Z" fill="#e2393b" stroke="#b5262a" stroke-width="2" stroke-linejoin="round"/><path d="M-9 -11 L-4 -16 L0 -12 L4 -16 L9 -11 L0 -8Z" fill="#4f9a3a"/><g fill="#ffe08a"><circle cx="-5" cy="-3" r="1.3"/><circle cx="4" cy="-4" r="1.3"/><circle cx="-1" cy="3" r="1.3"/><circle cx="6" cy="3" r="1.3"/><circle cx="-6" cy="5" r="1.3"/></g>',
  cherry: '<path d="M0 -2 Q2 -14 10 -18" fill="none" stroke="#5a7a2a" stroke-width="2.4" stroke-linecap="round"/><circle cy="4" r="11" fill="#b8202e" stroke="#87151f" stroke-width="2"/><circle cx="-4" cy="0" r="3" fill="#fff" opacity=".5"/>',
  blueberry: '<circle r="11" fill="#3f4f9e" stroke="#2c3874" stroke-width="2"/><path d="M-3 -9 L0 -6 L3 -9 M0 -6 V-10" stroke="#2c3874" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="-4" cy="2" r="2.6" fill="#fff" opacity=".35"/>',
  apple: '<path d="M-15 -5 Q0 -1 15 -5 Q12 12 0 13 Q-12 12 -15 -5Z" fill="#fff6d8" stroke="#e0c98f" stroke-width="1.5"/><path d="M15 -5 Q12 12 0 13 Q-12 12 -15 -5" fill="none" stroke="#d23a30" stroke-width="4" stroke-linecap="round"/><ellipse cx="-3" cy="-1" rx="1.6" ry="2.4" fill="#6b3d1c"/><ellipse cx="3" cy="-1" rx="1.6" ry="2.4" fill="#6b3d1c"/>',
  mandarin: '<path d="M-13 4 Q-12 -12 2 -12 Q14 -10 13 4 Q0 -2 -13 4Z" fill="#f59a23" stroke="#d1761a" stroke-width="2" stroke-linejoin="round"/><path d="M-8 -4 Q0 -9 8 -5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/>',
};
export const SNACKS = Object.keys(SNACK);
// The mole's hill next to the picnic blanket (the flow of 10 December 2026, station 4b): a mound of earth; i = 1
// with the mole looking out of it, dark and velvety, with a pink nose and two pink paws. It has no lines.
const moleHill = (out = false) => `<ellipse cx="0" cy="18" rx="40" ry="6" fill="#0002"/>
${out ? `<g transform="translate(0 -6)"><ellipse cx="0" cy="-6" rx="17" ry="15" fill="#3b3438"/><ellipse cx="-5" cy="-12" rx="5" ry="3" fill="#fff" opacity=".12"/>
<circle cx="-6" cy="-9" r="1.8" fill="#111"/><circle cx="6" cy="-9" r="1.8" fill="#111"/><ellipse cx="0" cy="-2" rx="5" ry="3.6" fill="#f2a0b0"/>
<g fill="#f2a0b0"><ellipse cx="-14" cy="6" rx="7" ry="4"/><ellipse cx="14" cy="6" rx="7" ry="4"/></g></g>` : ''}
<path d="M-38 18 Q-30 -6 -12 -10 Q0 -14 12 -10 Q30 -6 38 18Z" fill="#7a5233"/><path d="M-30 12 Q-20 0 -8 -2 M6 -4 Q20 -2 28 10" fill="none" stroke="#5e3e26" stroke-width="2.4" stroke-linecap="round"/>
<g fill="#5e3e26"><circle cx="-18" cy="8" r="2.2"/><circle cx="10" cy="4" r="2"/><circle cx="22" cy="12" r="2.4"/></g>`;
Object.assign(PICTURE, Object.fromEntries(SNACKS.map((k) => [k, () => big(SNACK[k])])), {
  'mole-hill': (i) => moleHill(i === 1),
  plate: () => field(5, 2, SNACK_PLACE, PLATE),
  tray: () => field(5, 4, SNACK_PLACE),
  // The box the snack comes in, closed and open.
  box: () => big('<ellipse cx="0" cy="20" rx="28" ry="5" fill="#0002"/><rect x="-25" y="-10" width="50" height="30" rx="6" fill="#2f7fd0"/><g fill="#fff" opacity=".9"><circle cx="-12" cy="6" r="3"/><circle cx="0" cy="9" r="3"/><circle cx="12" cy="6" r="3"/></g><ellipse cx="0" cy="-10" rx="27" ry="8" fill="#5aa3e8" stroke="#2f7fd0" stroke-width="3"/><ellipse cx="0" cy="-13" rx="8" ry="3" fill="#2f7fd0"/>'),
  'box-open': () => big('<ellipse cx="0" cy="20" rx="28" ry="5" fill="#0002"/><g transform="translate(-30 12) rotate(-16)"><ellipse rx="24" ry="7" fill="#5aa3e8" stroke="#2f7fd0" stroke-width="3"/></g><rect x="-25" y="-10" width="50" height="30" rx="6" fill="#2f7fd0"/><g fill="#fff" opacity=".9"><circle cx="-12" cy="6" r="3"/><circle cx="0" cy="9" r="3"/><circle cx="12" cy="6" r="3"/></g><ellipse cx="0" cy="-10" rx="25" ry="7" fill="#1c4f86"/>'),
  napkin: () => big('<g transform="rotate(-6)"><rect x="-17" y="-17" width="34" height="34" rx="3" fill="#fffdf8" stroke="#d9cbb3" stroke-width="2.4"/><path d="M-17 -6 H17 M-17 6 H17" stroke="#9ecbe8" stroke-width="3" opacity=".8"/></g>'),
  crumpled: () => big('<path d="M-14 2 L-10 -10 L-2 -14 L8 -11 L14 -3 L12 8 L3 13 L-8 11Z" fill="#fffdf8" stroke="#cdbfa6" stroke-width="2.4" stroke-linejoin="round"/><path d="M-8 -4 L0 0 L-3 8 M2 -9 L5 -1 L11 2" fill="none" stroke="#cdbfa6" stroke-width="2"/>'),
  // The bin, origin in its middle.
  bin: () => '<g transform="translate(0 34)"><ellipse cx="0" cy="2" rx="30" ry="8" fill="#0002"/><path d="M-24 0 L-30 -66 H30 L24 0Z" fill="#6f7f8c" stroke="#4c5a66" stroke-width="3" stroke-linejoin="round"/><path d="M-12 -58 V-8 M0 -58 V-8 M12 -58 V-8" stroke="#4c5a66" stroke-width="3" opacity=".6"/><ellipse cx="0" cy="-66" rx="32" ry="8" fill="#2f3840"/><ellipse cx="0" cy="-66" rx="32" ry="8" fill="none" stroke="#4c5a66" stroke-width="3"/></g>',
  // The picnic blanket, red and white like a tablecloth; origin in its middle.
  blanket: () => {
    const w = 740, h = 140;
    let lines = '';
    for (let x = -w + 40; x < w; x += 80) lines += `<rect x="${x}" y="${-h}" width="40" height="${2 * h}" fill="#fff" opacity=".28"/>`;
    for (let y = -h + 30; y < h; y += 70) lines += `<rect x="${-w}" y="${y}" width="${2 * w}" height="35" fill="#fff" opacity=".28"/>`;
    return `<rect x="${-w}" y="${-h + 8}" width="${2 * w}" height="${2 * h}" rx="22" fill="#0002"/><rect x="${-w}" y="${-h}" width="${2 * w}" height="${2 * h}" rx="22" fill="#d8453b"/>${lines}<rect x="${-w}" y="${-h}" width="${2 * w}" height="${2 * h}" rx="22" fill="none" stroke="#8f2a22" stroke-width="6"/>`;
  },
});

// The see-through cups and the bottle at the picnic: how high the juice stands shows how much is in them. The
// amount is in sips; a wide cup is twice as wide as a tall one, so the same sips stand half as high in it.
// Origin in the middle of the cup.
export const JUICE = { tall: 8, wide: 11, bottle: 24 };
const JUICE_COLOUR = '#f4a12a';
// band: where a rubber band sits round the cup, in sips (the child's prediction when pouring over), or null.
function cup(sips, wide, band = null) {
  const w = wide ? 88 : 44, h = wide ? 70 : 100, per = wide ? 6 : 12;
  const level = Math.min(h - 4, Math.max(0, sips) * per), b = h / 2;
  const at = band == null ? null : b - Math.min(h - 4, band * per);
  const rubber = at == null ? '' : `<path d="M${-w / 2 - 6} ${at} Q0 ${at + 5} ${w / 2 + 6} ${at}" fill="none" stroke="#2a8f4a" stroke-width="5" stroke-linecap="round"/>`;
  const juice = level ? `<rect x="${-w / 2 + 2}" y="${b - level}" width="${w - 4}" height="${level}" fill="${JUICE_COLOUR}"/><ellipse cx="0" cy="${b - level}" rx="${w / 2 - 2}" ry="3" fill="#ffc25a"/>` : '';
  return `<ellipse cx="0" cy="${b + 4}" rx="${w / 2 + 10}" ry="6" fill="#0002"/><path d="M${-w / 2 - 5} ${-b} L${-w / 2} ${b} H${w / 2} L${w / 2 + 5} ${-b}Z" fill="#eaf7ff" opacity=".45"/>${juice}<path d="M${-w / 2 - 5} ${-b} L${-w / 2} ${b} H${w / 2} L${w / 2 + 5} ${-b}" fill="none" stroke="#7fa9c4" stroke-width="3.5" stroke-linejoin="round"/><path d="M${-w / 2 + 6} ${-b + 10} V${b - 10}" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>${rubber}`;
}
// A cup with a rubber band round it (at: in sips).
export const cupWithBand = (sips, wide, at) => cup(sips, wide, at);
function bottle(sips) {
  const level = Math.min(120, Math.max(0, sips) * 5);
  const juice = level ? `<rect x="-24" y="${70 - level}" width="48" height="${level}" rx="${level > 110 ? 10 : 2}" fill="${JUICE_COLOUR}"/>` : '';
  return `<ellipse cx="0" cy="74" rx="34" ry="6" fill="#0002"/><path d="M-12 -86 V-64 Q-12 -54 -26 -44 V64 Q-26 72 -18 72 H18 Q26 72 26 64 V-44 Q12 -54 12 -64 V-86Z" fill="#eaf7ff" opacity=".45"/>${juice}<path d="M-12 -86 V-64 Q-12 -54 -26 -44 V64 Q-26 72 -18 72 H18 Q26 72 26 64 V-44 Q12 -54 12 -64 V-86" fill="none" stroke="#6fa08a" stroke-width="3.5" stroke-linejoin="round"/><rect x="-14" y="-98" width="28" height="14" rx="4" fill="#d8453b"/><path d="M-16 -30 V50" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>`;
}
Object.assign(PICTURE, {
  cup: (sips = 0) => cup(sips, false),
  'cup-wide': (sips = 0) => cup(sips, true),
  bottle: (sips = JUICE.bottle) => bottle(sips),
  // The picnic basket the cups come in.
  basket: () => '<ellipse cx="0" cy="34" rx="62" ry="8" fill="#0002"/><path d="M-44 -8 Q0 -70 44 -8" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M-56 -8 H56 L46 32 H-46Z" fill="#c98a45" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/><path d="M-50 6 H50 M-47 19 H47" stroke="#8a5a2b" stroke-width="3" opacity=".7"/><path d="M-30 -8 L-26 32 M-10 -8 L-9 32 M10 -8 L9 32 M30 -8 L26 32" stroke="#8a5a2b" stroke-width="2.5" opacity=".5"/>',
});

// The bridge at the brook (Eulentour js/quer/bachdinge.js): the slats of the railing, the bridge box with the
// plan in its lid, and the cloths the slats are sorted onto. A slat is 32 wide and 96 high, origin in its
// middle; i is its colour: 0 red, 1 blue, 2 yellow, 3 purple (no green: it would melt into the meadow).
// Slimmer than Eulentour's (44 wide), so neighbouring slats in the railing stand clearly apart and each is easy to tap.
export const SLAT = { w: 32, h: 96 };
export const SLAT_COLOURS = ['#d9534f', '#3d8bd3', '#f2c230', '#9a63c9'];
const SLAT_EDGES = ['#a93b38', '#2a68a6', '#c79a1e', '#6e3fa0'];
const slat = (i, fill = null) => {
  const b = SLAT.w / 2, h = SLAT.h / 2, c = ((i % 4) + 4) % 4;
  return `<path d="M${-b} ${h} V${-h + b} A${b} ${b} 0 0 1 ${b} ${-h + b} V${h}Z" fill="${fill ?? SLAT_COLOURS[c]}" stroke="${fill ? '#8a7a66' : SLAT_EDGES[c]}" stroke-width="3" stroke-linejoin="round"/><path d="M-12 ${h - 8} V-18" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/>`;
};
// The step between the slats of a bundle (slat-part).
export const PART_SLAT = 22;
export const BRIDGE_BOX = { w: 252, h: 40, lid: 96 };
const bridgeBox = (open) => {
  const b = BRIDGE_BOX.w / 2, h = BRIDGE_BOX.h, d = BRIDGE_BOX.lid;
  const lid = open
    ? `<rect x="${-b}" y="${-h - d}" width="${2 * b}" height="${d}" rx="8" fill="#8a6248" stroke="#5f3f25" stroke-width="4"/><rect x="${-b + 8}" y="${-h - d + 8}" width="${2 * b - 16}" height="${d - 16}" rx="4" fill="#fffaf0" stroke="#e7d6b8" stroke-width="3"/>`
    : `<rect x="${-b - 4}" y="${-h - 12}" width="${2 * b + 8}" height="16" rx="6" fill="#8a6248" stroke="#5f3f25" stroke-width="4"/>`;
  return `<ellipse cx="0" cy="3" rx="${b + 8}" ry="9" fill="#0002"/>${lid}<rect x="${-b}" y="${-h}" width="${2 * b}" height="${h}" rx="6" fill="#a9743c" stroke="#5f3f25" stroke-width="4"/><path d="M${-b + 30} ${-h} V0 M${b - 30} ${-h} V0" stroke="#5f3f25" stroke-width="4" opacity=".6"/><rect x="-14" y="${-h + 8}" width="28" height="14" rx="4" fill="#e9c58f" stroke="#5f3f25" stroke-width="3"/>`;
};
const plank = (b, h, wood = '#c9955c') => `<rect x="${-b / 2}" y="${-h / 2}" width="${b}" height="${h}" rx="4" fill="${wood}" stroke="#8a6248" stroke-width="3"/><path d="M${-b / 4} ${-h / 2 + 6} V${h / 2 - 8} M${b / 5} ${-h / 2 + 8} V${h / 2 - 5}" stroke="#a9743c" stroke-width="2" opacity=".7"/>`;
Object.assign(PICTURE, {
  slat: (i = 0) => slat(i),
  // Small, on the plan and on the cloths.
  'slat-small': (i = 0) => `<g transform="scale(.55)">${slat(i)}</g>`,
  // Grey on the plan where the plan shows nothing ("and so on").
  'slat-grey': () => `<g transform="scale(.55)">${slat(0, '#d8d2c6')}</g>`,
  // The box, origin at the bottom in its middle.
  'bridge-box': () => bridgeBox(false),
  'bridge-box-open': () => bridgeBox(true),
  // A cloth in one colour: the slats of that colour go onto it when sorting.
  mat: (i = 0) => `<rect x="-38" y="-26" width="76" height="52" rx="10" fill="${SLAT_COLOURS[i % 4]}" opacity=".35" stroke="${SLAT_EDGES[i % 4]}" stroke-width="4" stroke-dasharray="10 6"/>`,
  // An empty place in the railing: a dashed outline where a slat belongs.
  'slat-gap': () => { const b = SLAT.w / 2, h = SLAT.h / 2; return `<path d="M${-b} ${h} V${-h + b} A${b} ${b} 0 0 1 ${b} ${-h + b} V${h}Z" fill="#fffaf0" fill-opacity=".35" stroke="#8a6248" stroke-width="3" stroke-dasharray="8 6"/>`; },
  // A part of a pattern as a choice: small slats side by side on a little board. i: each slat's colour plus
  // one, as digits from left to right (12: red, then blue; 122: red, blue, blue).
  'slat-part': (i = 12) => {
    const cs = String(i).split('').map((d) => Number(d) - 1), w = cs.length * PART_SLAT + 12;
    return `<rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="10" fill="#fffaf0" stroke="#e7d6b8" stroke-width="3"/>${cs.map((c, k) => `<g transform="translate(${(k - (cs.length - 1) / 2) * PART_SLAT} 0) scale(.5)">${slat(c)}</g>`).join('')}`;
  },
  // A board of the bridge floor lies across both beams (Eulentour bohle); the short one does not reach.
  board: () => plank(54, 56),
  'board-short': () => plank(54, 26),
  // A new board out of the bridge box: lighter wood, so one sees which boards were laid today.
  'board-new': () => plank(54, 56, '#e8c48e'),
  // Where a board is missing one sees the water under the bridge.
  'deck-hole': () => '<rect x="-30" y="-27" width="60" height="54" fill="#8fcbe6"/><path d="M-18 -8 h14 M2 10 h16" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>',
  // A mark above what the child tapped.
  mark: () => '<path d="M0 12 L-12 -8 H12Z" fill="#ffd23f" stroke="#2b1a10" stroke-opacity=".5" stroke-width="2" stroke-linejoin="round"/>',
});

// ---------- The ice-cream van: the chain of rings, cones and scoops (Eulentour spielplatzdinge)

// The rings of the chain: red, yellow, blue (Eulentour KETTE_FARBEN).
export const RING_COLOURS = ['#e0524a', '#f2c12e', '#3d8bd3'];
const RING_EDGES = ['#a8322c', '#b88a12', '#24639e'];
// The flavours: strawberry, vanilla, chocolate (Eulentour SORTEN).
export const FLAVOURS = ['#f59ab4', '#fff0c2', '#8a5a3a'];
const FLAVOUR_EDGES = ['#d6668a', '#e2c98a', '#5f3a22'];
const scoop = (f, y = 0) => `<circle cy="${y}" r="13" fill="${FLAVOURS[f % 3]}" stroke="${FLAVOUR_EDGES[f % 3]}" stroke-width="2.5"/><circle cx="-4" cy="${y - 4}" r="3.5" fill="#fff" opacity=".5"/>`;
Object.assign(PICTURE, {
  ring: (i = 0) => `<circle r="15" fill="none" stroke="${RING_EDGES[i % 3]}" stroke-width="10"/><circle r="15" fill="none" stroke="${RING_COLOURS[i % 3]}" stroke-width="6"/>`,
  // Where a ring is missing: a dashed ring.
  'ring-gap': () => '<circle r="15" fill="#fffaf0" fill-opacity=".3" stroke="#8a7a66" stroke-width="3" stroke-dasharray="6 5"/>',
  hook: () => '<path d="M0 -14 V4 A7 7 0 1 1 -7 4" fill="none" stroke="#7d8b98" stroke-width="5" stroke-linecap="round"/>',
  // A cone with scoops. i: the flavour times ten plus the number of scoops (0 to 5).
  cone: (i = 0) => {
    const f = Math.floor(i / 10), n = i % 10;
    let top = '';
    for (let k = 0; k < n; k++) top += scoop(f, -10 - k * 17);
    return `<path d="M-13 -4 L0 30 L13 -4Z" fill="#e2a95a" stroke="#a9743c" stroke-width="2.5" stroke-linejoin="round"/><path d="M-8 4 L6 18 M8 4 L-4 22" stroke="#a9743c" stroke-width="2" opacity=".6"/>${top}`;
  },
  scoop: (i = 0) => scoop(i),
});

// ---------- The frog pond: lily pads with numbers, the little frog and his mum, a fly, a leaf (Eulentour S3)

Object.assign(PICTURE, {
  // A lily pad with its number. i: the number.
  'lily-pad': (i = 0) => `<ellipse rx="30" ry="17" fill="#4f9a3e" stroke="#3a7a2c" stroke-width="3"/><path d="M0 0 L22 -11 L27 -3Z" fill="#8fcbe6"/><text y="9" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="24" fill="#fffaf0">${i}</text>`,
  // The little frog. i: 1 with his mouth open, snapping.
  frog: (i = 0) => `<ellipse cy="4" rx="15" ry="11" fill="#7cc35a" stroke="#4f8f3a" stroke-width="2.5"/><circle cx="-7" cy="-7" r="6" fill="#7cc35a" stroke="#4f8f3a" stroke-width="2"/><circle cx="7" cy="-7" r="6" fill="#7cc35a" stroke="#4f8f3a" stroke-width="2"/><circle cx="-7" cy="-8" r="2.6" fill="#2b1a10"/><circle cx="7" cy="-8" r="2.6" fill="#2b1a10"/>${i ? '<ellipse cy="6" rx="7" ry="4" fill="#c94f5a"/>' : '<path d="M-6 5 Q0 9 6 5" stroke="#2b1a10" stroke-width="2" fill="none"/>'}`,
  'frog-mum': () => `<ellipse cy="6" rx="24" ry="16" fill="#5fa84a" stroke="#3f7a32" stroke-width="3"/><circle cx="-11" cy="-10" r="9" fill="#5fa84a" stroke="#3f7a32" stroke-width="2.5"/><circle cx="11" cy="-10" r="9" fill="#5fa84a" stroke="#3f7a32" stroke-width="2.5"/><circle cx="-11" cy="-11" r="3.6" fill="#2b1a10"/><circle cx="11" cy="-11" r="3.6" fill="#2b1a10"/><path d="M-9 8 Q0 14 9 8" stroke="#2b1a10" stroke-width="2.5" fill="none"/>`,
  fly: () => '<ellipse cx="-5" cy="-6" rx="6" ry="4" fill="#e8f4ff" opacity=".8"/><ellipse cx="5" cy="-6" rx="6" ry="4" fill="#e8f4ff" opacity=".8"/><ellipse rx="6" ry="4.5" fill="#3b3b3b"/>',
  // A leaf the wind blows onto the pond, big enough to cover a number.
  leaf: () => '<path d="M-22 4 Q-10 -20 18 -14 Q26 -4 18 8 Q0 20 -22 4Z" fill="#e0a43a" stroke="#a8742a" stroke-width="2.5"/><path d="M-20 4 Q0 -2 20 -10" stroke="#a8742a" stroke-width="2" fill="none"/>',
});

// ---------- The seesaw and the sandpit (Eulentour S4)

// The seesaw's board around its pivot. i: 0 level, 1 the left end down, 2 the right end down. Arm and tilt as in
// the playground backdrop (SEESAW): 2.3 fields long, 0.42 fields up or down at the end.
const BOARD = { arm: 138, tilt: 25 };
// The see-through sand things: a bucket holds 1 to 4 parts of the mould (its capacity), the mould has 3 or 4
// parts with a line for each; the sand shows how full each is.
const sandIn = (x0, x1, yBottom, h) => (h > 0 ? `<rect x="${x0}" y="${yBottom - h}" width="${x1 - x0}" height="${h}" fill="#dcbf7a"/>` : '');
Object.assign(PICTURE, {
  seesaw: (i = 0) => {
    const d = i === 1 ? BOARD.tilt : i === 2 ? -BOARD.tilt : 0;
    return `<path d="M${-BOARD.arm} ${d} L${BOARD.arm} ${-d}" stroke="#a8742a" stroke-width="12" stroke-linecap="round"/>
    <path d="M${-BOARD.arm + 18} ${d * 0.87 - 4} v-22 M${BOARD.arm - 18} ${-d * 0.87 - 4} v-22" stroke="#c23b38" stroke-width="7" stroke-linecap="round"/><circle r="9" fill="#5a6f80"/>`;
  },
  // The red line on the measuring stick, at a height in character units (src/stage/figures.js, SCALE): drawn
  // from the ground up, so its origin is at the foot of the stick. The backdrop scale (0.62) is applied here.
  'stick-line': (i = 177) => {
    const y = -i * 0.62;
    let marks = '';
    for (let h = 20; h < 180; h += 20) marks += `<path d="M-9 ${-h} h8" stroke="#8a7a66" stroke-width="2"/>`;
    return `${marks}<path d="M-16 ${y} H16" stroke="#e0524a" stroke-width="5" stroke-linecap="round"/>`;
  },
  // i: capacity times ten plus how many parts of sand it holds now.
  bucket: (i = 10) => {
    const cap = Math.floor(i / 10), n = i % 10, w = 10 + cap * 5, h = 14 + cap * 7;
    return `<path d="M${-w} ${-h} L${-w + 4} ${h} H${w - 4} L${w} ${-h}Z" fill="#bfe3f5" fill-opacity=".55" stroke="#3d8bd3" stroke-width="3"/>
    <clipPath id="b${i}"><path d="M${-w} ${-h} L${-w + 4} ${h} H${w - 4} L${w} ${-h}Z"/></clipPath><g clip-path="url(#b${i})">${sandIn(-w, w, h, (2 * h * n) / cap)}</g>
    <path d="M${-w} ${-h} Q0 ${-h - 18} ${w} ${-h}" fill="none" stroke="#3d8bd3" stroke-width="3"/>`;
  },
  // i: parts times ten plus how many parts are full.
  mould: (i = 40) => {
    const parts = Math.floor(i / 10), n = i % 10, h = 44, w = 26;
    let lines = '';
    for (let k = 1; k < parts; k++) lines += `<path d="M${-w} ${h / 2 - (h * k) / parts} h10 M${w} ${h / 2 - (h * k) / parts} h-10" stroke="#e0524a" stroke-width="2.5"/>`;
    return `<rect x="${-w}" y="${-h / 2}" width="${2 * w}" height="${h}" rx="5" fill="#ffe4a8" fill-opacity=".5" stroke="#d6668a" stroke-width="3"/>${sandIn(-w + 2, w - 2, h / 2 - 2, ((h - 4) * n) / parts)}${lines}`;
  },
  // The old tyre under the seesaw, so that the side that goes down does not bump on the hard ground.
  tyre: () => '<ellipse rx="17" ry="6" fill="#3b3b3b"/><ellipse rx="9" ry="2.6" fill="#7a6a55"/>',
  // Piko's wing laid flat on a head at the measuring stick, across to the stick: at a height in character units,
  // drawn from the foot of the stick like the stick's line (the backdrop scale 0.62 applied here).
  'wing-level': (i = 177) => {
    const y = -i * 0.62;
    return `<path d="M-46 ${y} Q-20 ${y - 7} 6 ${y - 2} L4 ${y + 3} Q-20 ${y + 4} -46 ${y + 3}Z" fill="#a8825a" stroke="#6e5236" stroke-width="2"/><path d="M-30 ${y - 3} l4 6 M-16 ${y - 4} l4 7 M-2 ${y - 3} l3 6" stroke="#6e5236" stroke-width="1.5"/>`;
  },
  'sand-cake': () => '<path d="M-18 10 L-14 -8 H14 L18 10Z" fill="#dcbf7a" stroke="#b08e4a" stroke-width="2.5"/><path d="M-14 -2 H14" stroke="#b08e4a" stroke-width="2" opacity=".6"/>',
});

// ---------- Home: baking (Eulentour H3)

// An egg, standing. The egg carton: two rows of places (three or five each), filled row by row from the back, so
// "a full row and two" is seen at once. i: places times a hundred plus how many eggs are in it (99: closed).
const EGG = '<ellipse cx="0" cy="1" rx="10" ry="13" fill="#fff6e6" stroke="#d9c3a0" stroke-width="2.4"/><ellipse cx="-3" cy="-5" rx="3" ry="4.4" fill="#fff" opacity=".75"/>';
const eggAt = (x, y, s = 0.8) => `<g transform="translate(${x} ${y}) scale(${s})">${EGG}</g>`;
const CARTON_Q = 26;
// Where place k of a carton with cap places lies, from the carton's middle.
export function cartonPlace(cap, k) {
  const cols = cap / 2, w = cols * CARTON_Q + 14, h = 2 * CARTON_Q + 12;
  return { x: -w / 2 + 7 + (k % cols + 0.5) * CARTON_Q, y: -h / 2 + 6 + (Math.floor(k / cols) + 0.5) * CARTON_Q };
}
function carton(i) {
  const cap = Math.floor(i / 100) || 6, n = i % 100, cols = cap / 2, q = CARTON_Q, w = cols * q + 14, h = 2 * q + 12;
  let places = '';
  for (let k = 0; k < cap; k += 1) {
    const { x, y } = cartonPlace(cap, k);
    places += `<circle cx="${x}" cy="${y}" r="10" fill="#bba985"/>${k < n ? eggAt(x, y - 2) : ''}`;
  }
  // 99: the lid is still closed.
  const lid = n === 99 ? `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="#cdbfa4" stroke="#a8977a" stroke-width="3"/>${eggAt(0, 0, 1.1)}` : '';
  return `<rect x="${-w / 2}" y="${-h / 2 + 4}" width="${w}" height="${h}" rx="9" fill="#0002"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="#d8cbb3" stroke="#a8977a" stroke-width="3"/>${n === 99 ? lid : places}`;
}
// The mixing bowl with the dough. i: how many yolks lie on the dough (0 to 9), or 99 when it is stirred smooth.
function bowl(i) {
  const yolks = i === 99 ? 0 : Math.min(9, i);
  let top = '';
  for (let k = 0; k < yolks; k += 1) top += `<circle cx="${-26 + (k % 5) * 13}" cy="${-14 + Math.floor(k / 5) * 7}" r="6" fill="#f7b928" stroke="#e09a1a" stroke-width="1.5"/>`;
  const swirl = i === 99 ? '<path d="M-24 -12 Q-8 -20 6 -12 T30 -12" fill="none" stroke="#e8cc8a" stroke-width="3"/>' : '<circle cx="-14" cy="-13" r="5" fill="#fff"/><circle cx="16" cy="-12" r="4" fill="#f4e7c4"/>';
  return `<ellipse cx="0" cy="22" rx="34" ry="6" fill="#0002"/><path d="M-44 -12 Q-40 24 0 24 Q40 24 44 -12Z" fill="#3d8bd3" stroke="#2b6aa6" stroke-width="3"/>
  <ellipse cx="0" cy="-12" rx="44" ry="11" fill="#f6e3b0" stroke="#2b6aa6" stroke-width="3"/>${swirl}${top}`;
}
// The recipe card: a cake, and how many eggs it needs, as eggs or as a numeral. i: the eggs, plus 100 for the numeral.
function recipe(i) {
  const n = i % 100, numeral = i >= 100;
  let eggs = '';
  if (!numeral) for (let k = 0; k < n; k += 1) eggs += eggAt(4 + (k % 4) * 11, -10 + Math.floor(k / 4) * 16, 0.55);
  const amount = numeral ? `<text x="20" y="14" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="36" fill="#2b1a10">${n}</text>` : eggs;
  return `<rect x="-38" y="-28" width="76" height="58" rx="6" fill="#0002"/><rect x="-38" y="-30" width="76" height="58" rx="6" fill="#fffdf8" stroke="#d9cbb3" stroke-width="2.5"/>
  <g transform="translate(-20 4)"><path d="M-12 6 L-10 -6 H10 L12 6Z" fill="#d89a4a"/><path d="M-10 -6 Q0 -12 10 -6" fill="#ff8fb3"/><circle cx="0" cy="-12" r="3" fill="#e2393b"/></g>${amount}`;
}
// The cake tin: empty, with dough, or with the baked cake.
const tin = (i) => `<ellipse cx="0" cy="12" rx="34" ry="6" fill="#0002"/><path d="M-32 -6 L-28 12 H28 L32 -6Z" fill="#c7d1da" stroke="#7d8b98" stroke-width="3"/>
  ${i === 1 ? '<ellipse cx="0" cy="-6" rx="30" ry="6" fill="#f6e3b0"/>' : i === 2 ? '<path d="M-30 -6 Q-30 -26 0 -26 Q30 -26 30 -6Z" fill="#c98a45" stroke="#a9743c" stroke-width="2.5"/><path d="M-18 -16 Q0 -22 18 -16" stroke="#e9c58f" stroke-width="3" fill="none"/>' : '<ellipse cx="0" cy="-6" rx="30" ry="6" fill="#9aa8b5"/>'}`;
Object.assign(PICTURE, { egg: () => EGG, carton: (i = 606) => carton(i), bowl: (i = 0) => bowl(i), recipe: (i = 2) => recipe(i), tin: (i = 0) => tin(i) });

// ---------- Home: laying the table (Eulentour H1)

// A plate on the table, seen a little from above. i: 0 empty, 1 with soup.
const dish = (i) => `<ellipse cx="0" cy="3" rx="25" ry="10" fill="#0002"/><ellipse rx="25" ry="10" fill="#fffdf8" stroke="#c9bba3" stroke-width="2.4"/><ellipse rx="15" ry="5.6" fill="${i === 1 ? '#f2a33a' : '#f4efe4'}" stroke="#d9cfbf" stroke-width="1.6"/>${i === 1 ? '<circle cx="-5" cy="-1" r="1.8" fill="#7cc35a"/><circle cx="4" cy="1" r="1.6" fill="#e0524a"/>' : ''}`;
// A stack of plates on the dresser, i plates high (0: none left).
const dishes = (i) => {
  let out = '<ellipse cx="0" cy="4" rx="27" ry="8" fill="#0002"/>';
  for (let k = 0; k < Math.min(i, 8); k += 1) out += `<ellipse cx="0" cy="${-k * 5}" rx="25" ry="9" fill="#fffdf8" stroke="#c9bba3" stroke-width="2.2"/>`;
  return out;
};
// A spoon lying on the table, the bowl at the back.
const SPOON = '<ellipse cx="0" cy="-11" rx="5" ry="7" fill="#c7d1da" stroke="#7d8b98" stroke-width="2"/><path d="M0 -4 V14" stroke="#7d8b98" stroke-width="3.4" stroke-linecap="round"/>';
// The cutlery box on the dresser with i spoons in it.
const spoons = (i) => {
  let out = '<rect x="-24" y="-6" width="48" height="20" rx="5" fill="#0002"/>';
  for (let k = 0; k < Math.min(i, 6); k += 1) out += `<g transform="translate(${-15 + k * 6} -8) rotate(${-8 + k * 3})">${SPOON}</g>`;
  return `${out}<rect x="-24" y="-8" width="48" height="20" rx="5" fill="#a8742a" stroke="#7a5420" stroke-width="2.5"/>`;
};
// A chair seen from behind the table: only the back shows above it.
const CHAIR = '<path d="M-20 34 V-26 Q-20 -34 -12 -34 H12 Q20 -34 20 -26 V34" fill="#c9965a" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/><path d="M-11 -24 V10 M0 -24 V10 M11 -24 V10" stroke="#8a5a2b" stroke-width="3" opacity=".6"/>';
// Sandwiches cut in triangles, on a board.
const SANDWICHES = '<rect x="-30" y="-6" width="60" height="18" rx="6" fill="#0002"/><rect x="-30" y="-9" width="60" height="18" rx="6" fill="#c98a45" stroke="#8a5a2b" stroke-width="2.4"/><g stroke="#b9853f" stroke-width="2" stroke-linejoin="round"><path d="M-24 4 L-6 4 L-15 -16Z" fill="#f6e3b0"/><path d="M-4 4 L14 4 L5 -16Z" fill="#f6e3b0"/><path d="M12 -14 L28 -14 L20 4Z" fill="#f6e3b0"/></g><path d="M-21 1 H-9 M-1 1 H11" stroke="#7cc35a" stroke-width="2.4"/>';
// The cake, cut in pieces. i: pieces it was cut into times a hundred plus the pieces still on it (0: whole).
function cake(i) {
  const all = Math.floor(i / 100), left = i % 100;
  const plate = '<ellipse cx="0" cy="8" rx="38" ry="11" fill="#0002"/><ellipse cx="0" cy="4" rx="38" ry="11" fill="#fffdf8" stroke="#c9bba3" stroke-width="2.4"/>';
  if (!all) return `${plate}<path d="M-30 2 V-12 Q-30 -22 0 -22 Q30 -22 30 -12 V2 Q30 10 0 10 Q-30 10 -30 2Z" fill="#c98a45" stroke="#a9743c" stroke-width="2.5"/><ellipse cx="0" cy="-12" rx="30" ry="9" fill="#ff8fb3" stroke="#d6668a" stroke-width="2"/>`;
  let out = plate;
  for (let k = 0; k < left; k += 1) {
    const a0 = (k / all) * 2 * Math.PI, a1 = ((k + 1) / all) * 2 * Math.PI, r = 28, ry = 9;
    const p = (a) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * ry - 6).toFixed(1)}`;
    out += `<path d="M0 -6 L${p(a0)} A${r} ${ry} 0 0 1 ${p(a1)}Z" fill="#ff8fb3" stroke="#a9743c" stroke-width="2"/>`;
  }
  return out;
}
// One piece of cake.
const PIECE = '<path d="M-12 6 L12 6 L4 -10Z" fill="#c98a45" stroke="#a9743c" stroke-width="2"/><path d="M-12 6 L4 -10 L-2 -12 L-16 3Z" fill="#ff8fb3" stroke="#d6668a" stroke-width="1.6"/>';
Object.assign(PICTURE, {
  dish: (i = 0) => dish(i), dishes: (i = 4) => dishes(i), spoon: () => SPOON, spoons: (i = 4) => spoons(i), chair: () => CHAIR,
  sandwiches: () => SANDWICHES, cake: (i = 0) => cake(i), piece: () => PIECE,
});

// ---------- Home: tidying up the bedroom (Eulentour H2)

// The kinds of toys: each visit three (or two) of them lie on the floor. i of a toy: kind times ten plus a colour.
export const TOY_KINDS = ['car', 'doll', 'dino', 'plane', 'top'];
const TOY_COLOURS = ['#e0524a', '#3d8bd3', '#f2c230', '#4caf50'];
const TOY = {
  car: (c) => `<rect x="-18" y="-6" width="36" height="12" rx="4" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/><path d="M-10 -6 L-6 -14 H6 L10 -6Z" fill="#bfe3f5" stroke="${c}" stroke-width="3"/><circle cx="-10" cy="7" r="5" fill="#2b1a10"/><circle cx="10" cy="7" r="5" fill="#2b1a10"/>`,
  doll: (c) => `<path d="M-11 16 L-7 -2 H7 L11 16Z" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/><circle cy="-9" r="8" fill="#f6d2b0" stroke="#c99a74" stroke-width="2"/><path d="M-9 -12 Q0 -22 9 -12 L10 -4 Q8 -12 0 -13 Q-8 -12 -10 -4Z" fill="#8a5a2b"/>`,
  dino: (c) => `<path d="M-18 8 Q-16 -6 -2 -6 Q6 -6 10 -14 Q14 -18 18 -14 Q16 -8 12 -6 Q14 4 8 8Z" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/><path d="M-12 -6 l3 -6 l3 6 l3 -6 l3 6" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/><rect x="-12" y="6" width="5" height="8" fill="${c}"/><rect x="2" y="6" width="5" height="8" fill="${c}"/><circle cx="14" cy="-12" r="1.6" fill="#2b1a10"/>`,
  plane: (c) => `<path d="M-18 0 Q-18 -5 -10 -5 H14 Q19 -3 18 2 H-14Z" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/><path d="M-4 -4 L4 -18 H9 L6 -4Z M-4 1 L4 14 H9 L6 1Z M-16 -4 L-18 -14 H-13 L-10 -5Z" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/>`,
  top: (c) => `<path d="M0 16 L-16 -2 Q-12 -10 0 -10 Q12 -10 16 -2Z" fill="${c}" stroke="#2b1a10" stroke-opacity=".4" stroke-width="2"/><path d="M-16 -2 Q0 4 16 -2" fill="none" stroke="#fff" stroke-width="3"/><rect x="-2" y="-18" width="4" height="9" rx="2" fill="#8a5a2b"/>`,
};
const toy = (i) => TOY[TOY_KINDS[Math.floor(i / 10) % TOY_KINDS.length]](TOY_COLOURS[i % 10 % TOY_COLOURS.length]);
// A toy box with the picture of its kind on the front. i: the kind.
const toybox = (i) => `<ellipse cx="0" cy="30" rx="46" ry="7" fill="#0002"/><path d="M-44 -18 H44 L40 28 H-40Z" fill="#f4d9a8" stroke="#a8742a" stroke-width="4" stroke-linejoin="round"/><path d="M-44 -18 L-36 -28 H36 L44 -18" fill="#e9c58f" stroke="#a8742a" stroke-width="4" stroke-linejoin="round"/><rect x="-20" y="-10" width="40" height="30" rx="6" fill="#fffdf8" stroke="#a8742a" stroke-width="2"/><g transform="translate(0 5) scale(.8)">${TOY[TOY_KINDS[i % TOY_KINDS.length]](TOY_COLOURS[(i + 1) % TOY_COLOURS.length])}</g>`;
// The blocks: 0 round, 1 three corners, 2 four corners; plus 10 when it lies turned.
// 3 is half a square, cut along its diagonal (two of them make the four corners, 14c); turned, it is the other half.
export const BLOCK_SHAPES = ['round', 'three', 'four'];
const BLOCK = ['<circle r="13" fill="#e0524a" stroke="#a8322b" stroke-width="2.5"/>', '<path d="M0 -14 L14 11 H-14Z" fill="#3d8bd3" stroke="#2b6aa6" stroke-width="2.5" stroke-linejoin="round"/>', '<rect x="-12" y="-12" width="24" height="24" rx="2" fill="#4caf50" stroke="#2f7f3a" stroke-width="2.5"/>', '<path d="M-12 -12 L12 12 H-12Z" fill="#f2a33a" stroke="#b8741f" stroke-width="2.5" stroke-linejoin="round"/>'];
const HOLE = ['<circle r="15" fill="#5a3a22"/>', '<path d="M0 -16 L16 12 H-16Z" fill="#5a3a22"/>', '<rect x="-14" y="-14" width="28" height="28" fill="#5a3a22"/>'];
const block = (i) => `<g transform="rotate(${i >= 10 ? [0, 180, 45, 180][i % 10] : 0})">${BLOCK[i % 10]}</g>`;
// The shape box with three holes, seen from above a little: round, three corners, four corners.
export const HOLE_AT = [-34, 0, 34];
const shapebox = () => `<ellipse cx="0" cy="36" rx="58" ry="8" fill="#0002"/><rect x="-54" y="-24" width="108" height="58" rx="8" fill="#f2c230" stroke="#a8742a" stroke-width="4"/><rect x="-54" y="-24" width="108" height="20" rx="6" fill="#f7d65e" stroke="#a8742a" stroke-width="3"/>${HOLE.map((h, k) => `<g transform="translate(${HOLE_AT[k]} 10) scale(.8)">${h}</g>`).join('')}`;
const BALL = '<circle r="16" fill="#e0524a" stroke="#a8322b" stroke-width="2.5"/><path d="M-16 0 Q0 8 16 0 M0 -16 Q-8 0 0 16" fill="none" stroke="#fff" stroke-width="3"/>';
const TEDDY = '<circle cx="-11" cy="-20" r="6" fill="#a86b3c"/><circle cx="11" cy="-20" r="6" fill="#a86b3c"/><circle cy="-12" r="12" fill="#a86b3c"/><ellipse cy="-8" rx="5" ry="4" fill="#e3c193"/><circle cx="-4" cy="-14" r="1.8" fill="#2b1a10"/><circle cx="4" cy="-14" r="1.8" fill="#2b1a10"/><ellipse cy="10" rx="13" ry="13" fill="#a86b3c"/><ellipse cy="12" rx="7" ry="8" fill="#d9a877"/>';
// Something moves where somebody hides: little lines beside the hiding place.
const WIGGLE = '<g fill="none" stroke="#2b1a10" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-10 -14 q8 14 0 28"/><path d="M0 -20 q11 20 0 40"/><path d="M10 -14 q8 14 0 28"/></g>';
Object.assign(PICTURE, { wiggle: () => WIGGLE, toy: (i = 0) => toy(i), toybox: (i = 0) => toybox(i), shapebox: () => shapebox(), block: (i = 0) => block(i), ball: () => BALL, teddy: () => TEDDY });

// ---------- Home: the staircase to the platform in the jumping room

// A step is a tower of soft blocks, all of one colour. i: colour times ten plus the number of blocks; plus 100
// when the tower has fallen over and lies on its side. Origin in the middle of the tower. A block is STAIR_BLOCK
// wide and high (standing); a script scales the tower so that the top step reaches the bed.
export const STAIR_BLOCK = { w: 64, h: 40 };
export const STAIR_COLOURS = ['#e0524a', '#f2c230', '#3d8bd3', '#4caf50', '#f59ab4'];
const STAIR_DARK = ['#a8322b', '#b58a14', '#2b6aa6', '#2f7f3a', '#c4648a'];
function stair(i) {
  const lying = i >= 100, c = Math.floor((i % 100) / 10) % STAIR_COLOURS.length, k = Math.max(1, i % 10);
  const { w, h } = STAIR_BLOCK;
  // A soft block: rounded, with a light top and a seam.
  const one = (x, y, bw, bh) => `<rect x="${x + 1.5}" y="${y + 1.5}" width="${bw - 3}" height="${bh - 3}" rx="9" fill="${STAIR_COLOURS[c]}" stroke="${STAIR_DARK[c]}" stroke-width="3"/>`
    + `<rect x="${x + 7}" y="${y + 6}" width="${bw - 14}" height="${Math.min(bw, bh) * 0.22}" rx="4" fill="#fff" opacity=".35"/>`;
  let out = '';
  if (lying) for (let j = 0; j < k; j++) out += one(-k * h / 2 + j * h, -w / 2, h, w);
  else for (let j = 0; j < k; j++) out += one(-w / 2, k * h / 2 - (j + 1) * h, w, h);
  return out;
}
// Half width and height of a step with k blocks, standing or lying, in the picture's own units.
export const stairSize = (k, lying = false) => (lying ? [k * STAIR_BLOCK.h / 2, STAIR_BLOCK.w / 2] : [STAIR_BLOCK.w / 2, k * STAIR_BLOCK.h / 2]);
Object.assign(PICTURE, { stair: (i = 1) => stair(i) });

// ---------- Home: shapes from soft blocks in the jumping room

// The soft solids: 0 sphere, 1 cube, 2 cylinder, 3 cuboid, 4 cone. i: kind times ten plus a colour (STAIR_COLOURS);
// plus 100 for a cylinder lying on its side (it rolls). Origin in the middle, seen a little from above and the
// side, so the solids look solid.
export const SOLIDS = ['sphere', 'cube', 'cylinder', 'cuboid', 'cone'];
function softSolid(i) {
  const lying = i >= 100, k = Math.floor((i % 100) / 10) % SOLIDS.length, c = i % 10 % STAIR_COLOURS.length;
  const f = STAIR_COLOURS[c], e = STAIR_DARK[c], line = `stroke="${e}" stroke-width="3" stroke-linejoin="round"`;
  const shine = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
  if (SOLIDS[k] === 'sphere') return `<circle r="20" fill="${f}" ${line}/>${shine('M-9 -10 Q-4 -15 3 -14')}`;
  if (SOLIDS[k] === 'cube') return `<path d="M-19 20 V-12 L-10 -20 H20 V12 L11 20Z" fill="${f}" ${line}/><path d="M-19 -12 H11 L20 -20 M11 -12 V20" fill="none" ${line}/>${shine('M-14 -6 H4')}`;
  if (SOLIDS[k] === 'cuboid') return `<path d="M-30 14 V-6 L-22 -14 H32 V6 L24 14Z" fill="${f}" ${line}/><path d="M-30 -6 H24 L32 -14 M24 -6 V14" fill="none" ${line}/>${shine('M-25 -1 H12')}`;
  if (SOLIDS[k] === 'cone') return `<path d="M0 -22 L18 14 A18 6 0 0 1 -18 14Z" fill="${f}" ${line}/>${shine('M-4 -10 L-9 2')}`;
  if (lying) return `<path d="M-20 -14 H16 V14 H-20Z" fill="${f}" ${line}/><ellipse cx="16" cy="0" rx="6" ry="14" fill="${f}" ${line}/>${shine('M-14 -8 H8')}`;
  return `<path d="M-15 -14 V14 A15 6 0 0 0 15 14 V-14" fill="${f}" ${line}/><ellipse cx="0" cy="-14" rx="15" ry="6" fill="${f}" ${line}/>${shine('M-10 -4 V8')}`;
}
// A basket for one kind of solid: the solid drawn small on a label in front. i: the kind.
function softBasket(i) {
  let weave = '';
  for (let x = -30; x <= 30; x += 10) weave += `M${x} -12 L${x * 0.85} 22 `;
  return `<path d="M-38 -14 H38 L32 24 H-32Z" fill="#e2b46a" stroke="#9a6a2c" stroke-width="3" stroke-linejoin="round"/><path d="${weave}" stroke="#b98a45" stroke-width="2"/>`
    + `<path d="M-38 -14 H38" stroke="#9a6a2c" stroke-width="6" stroke-linecap="round"/><rect x="-16" y="-8" width="32" height="26" rx="5" fill="#fffaf0" stroke="#9a6a2c" stroke-width="2"/>`
    + `<g transform="translate(0 5) scale(0.48)">${softSolid((i % SOLIDS.length) * 10 + 2)}</g>`;
}
// The soft slope: a wedge, high on the left, low on the right. Origin in the middle of its bottom edge.
const SOFT_SLOPE = '<path d="M-80 0 V-52 Q-80 -58 -73 -56 L80 -4 V0Z" fill="#9ad67a" stroke="#5f9a3e" stroke-width="3" stroke-linejoin="round"/><path d="M-72 -46 L68 -6" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>';
Object.assign(PICTURE, { 'soft-solid': (i = 0) => softSolid(i), 'soft-basket': (i = 0) => softBasket(i), 'soft-slope': () => SOFT_SLOPE });

// ---------- The playground: the steps up to the slide

// One soft block of the steps: i is the number of steps (3, 5 or 10) times ten plus the colour. Its size comes
// from the number of steps (slideBlockSize): the more steps, the smaller and flatter the blocks. Origin in the
// middle.
const SLIDE_BLOCK = { 3: [80, 71], 5: [64, 42.6], 10: [48, 21.3] };
export const slideBlockSize = (n) => SLIDE_BLOCK[n] ?? SLIDE_BLOCK[5];
function slideBlock(i) {
  const n = Math.floor(i / 10), c = i % 10 % STAIR_COLOURS.length, [w, h] = slideBlockSize(n);
  const r = Math.min(9, h / 4);
  return `<rect x="${-w / 2 + 1.5}" y="${-h / 2 + 1.5}" width="${w - 3}" height="${h - 3}" rx="${r}" fill="${STAIR_COLOURS[c]}" stroke="${STAIR_DARK[c]}" stroke-width="3"/>`
    + `<rect x="${-w / 2 + 6}" y="${-h / 2 + 5}" width="${w - 12}" height="${Math.max(3, h * 0.2)}" rx="3" fill="#fff" opacity=".35"/>`;
}
Object.assign(PICTURE, { 'slide-block': (i = 50) => slideBlock(i) });

// The slide's mats and the lost shoe (plans/playground-teacher-report.md, A2 and A5): a mat to slide on, a soft
// blue one (i 0 to 3, a few blues and greens; the red one for whoever slides second is i 9), rolled flat and held
// in front; the box at the foot of the ladder that holds the mats and the spare blocks; a small sneaker. Origin in
// the middle.
const MAT_COLOURS = [['#5aa3e8', '#2f7fd0'], ['#6cc08b', '#3f9260'], ['#7fb6ef', '#3c84cc'], ['#8fd0a5', '#4c9e6a']];
const slideMat = (i) => {
  const [fill, edge] = i === 9 ? ['#ef5b5b', '#b83232'] : MAT_COLOURS[i % MAT_COLOURS.length];
  return `<rect x="-22" y="-14" width="44" height="28" rx="8" fill="${fill}" stroke="${edge}" stroke-width="3"/><path d="M-14 -6 H14 M-14 2 H14" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>`;
};
// A sun hat with a wide brim (A8 and A9): yellow, pink or light blue, a ribbon round it. Origin in the middle.
const HAT_COLOURS = [['#f6d24a', '#c79a16'], ['#f3a0c0', '#c4628a'], ['#9fd3f0', '#4f9bc7']];
const sunHat = (i) => {
  const [fill, edge] = HAT_COLOURS[i % HAT_COLOURS.length];
  return `<ellipse cx="0" cy="6" rx="22" ry="6" fill="${fill}" stroke="${edge}" stroke-width="2.5"/><path d="M-12 5 Q-12 -12 0 -12 Q12 -12 12 5Z" fill="${fill}" stroke="${edge}" stroke-width="2.5"/><path d="M-12 1 H12" stroke="#e5533d" stroke-width="3.5"/>`;
};
Object.assign(PICTURE, {
  'sun-hat': (i = 0) => sunHat(i),
  'slide-mat': (i = 0) => slideMat(i),
  'mat-box': () => '<ellipse cx="0" cy="22" rx="40" ry="6" fill="#0002"/><rect x="-36" y="-14" width="72" height="36" rx="6" fill="#c98b4f" stroke="#8e5a2c" stroke-width="3"/>'
    + '<rect x="-30" y="-24" width="26" height="14" rx="4" fill="#5aa3e8" stroke="#2f7fd0" stroke-width="2.5"/><rect x="2" y="-22" width="26" height="12" rx="4" fill="#6cc08b" stroke="#3f9260" stroke-width="2.5"/>'
    + '<path d="M-36 -2 H36" stroke="#8e5a2c" stroke-width="2.5" opacity=".6"/>',
  shoe: () => '<ellipse cx="0" cy="9" rx="18" ry="3.5" fill="#0002"/><path d="M-16 6 Q-17 -4 -10 -6 L-2 -10 Q4 -12 6 -6 Q8 0 16 1 Q19 3 17 7 Z" fill="#f2a33a" stroke="#b86e12" stroke-width="2.5" stroke-linejoin="round"/>'
    + '<path d="M-17 6 H17" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-5 -8 L1 -3 M-1 -10 L4 -5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
});

// ---------- The pond: over the ditch (Eulentour T2)

// A board, lying flat, seen a little from above. i: its length in tenths of a field (Q / 10 = 6 units each).
// Origin in its middle.
const ditchPlank = (i) => {
  const w = Math.max(6, i) * 6, x = -w / 2;
  let grain = '';
  for (let k = 1; k < 4; k++) grain += `<path d="M${x + 10} ${-9 + k * 4.5} H${-x - 10 - (k % 2) * 18}" stroke="#a9743c" stroke-width="1.5" opacity=".55"/>`;
  return `<rect x="${x}" y="-11" width="${w}" height="22" rx="4" fill="#d9a86c" stroke="#8a5a2b" stroke-width="3"/><rect x="${x}" y="7" width="${w}" height="6" rx="3" fill="#b9853f"/>${grain}`;
};
// A wet footprint on a board.
const PRINT = '<ellipse cy="2" rx="5" ry="7" fill="#3d6f8f" opacity=".55"/><g fill="#3d6f8f" opacity=".55"><circle cx="-5" cy="-8" r="2.4"/><circle cx="0" cy="-10" r="2.4"/><circle cx="5" cy="-8" r="2.4"/></g>';
// A flower on the meadow. i: the colour.
const FLOWER_COLOURS = ['#fff', '#ffd23f', '#ff8fb3', '#b48cff'];
const flower = (i) => `<path d="M0 12 V-6" stroke="#3f8a33" stroke-width="3"/><g fill="${FLOWER_COLOURS[i % FLOWER_COLOURS.length]}" stroke="#0002" stroke-width="1"><circle cx="-6" cy="-10" r="6"/><circle cx="6" cy="-10" r="6"/><circle cx="0" cy="-16" r="6"/><circle cx="0" cy="-4" r="6"/></g><circle cx="0" cy="-10" r="4" fill="#f2b23a"/>`;
// The stick on the meadow the boards are pushed to, lying from the back to the front.
const STICK = '<path d="M0 -70 L0 70" stroke="#7a5230" stroke-width="9" stroke-linecap="round"/><path d="M0 -20 l10 -12" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/>';
Object.assign(PICTURE, { plank: (i = 20) => ditchPlank(i), print: () => PRINT, flower: (i = 0) => flower(i), stick: () => STICK });
export const plankSize = (i) => [Math.max(6, i) * 3, 13];

// What somebody brought to the meadow for the animals: a whole apple, or a few blueberries for the blackbirds.
Object.assign(PICTURE, {
  'whole-apple': () => '<ellipse cx="0" cy="13" rx="11" ry="3" fill="#0002"/><path d="M0 -8 Q-14 -14 -14 0 Q-14 13 -4 13 Q0 11 4 13 Q14 13 14 0 Q14 -14 0 -8Z" fill="#e2393b" stroke="#b5262a" stroke-width="2"/><path d="M0 -8 Q1 -15 5 -17" fill="none" stroke="#5a3a22" stroke-width="2.4" stroke-linecap="round"/><path d="M4 -14 Q11 -19 14 -13 Q8 -10 4 -14Z" fill="#6fae3c"/><path d="M-8 -4 Q-9 2 -6 6" fill="none" stroke="#fff8" stroke-width="2.4" stroke-linecap="round"/>',
  // A hand held up with k fingers (1 to 5): the index finger first, then the middle, ring and little finger, the
  // thumb last; the others are folded down (the ice-cream van's finger pictures).
  hand: (k = 0) => {
    const FINGERS = [[-12, 30, -5], [-3, 34, 0], [6, 31, 5], [14, 25, 10]];
    const skin = 'fill="#f2c49b" stroke="#b07a50" stroke-width="2.4"';
    const up = FINGERS.map(([x, h, r], i) => (i < k
      ? `<rect x="${x - 4.5}" y="${-4 - h}" width="9" height="${h + 8}" rx="4.5" transform="rotate(${r} ${x} 0)" ${skin}/>`
      : `<rect x="${x - 4.5}" y="-9" width="9" height="12" rx="4.5" ${skin}/>`)).join('');
    const thumb = k >= 5
      ? `<rect x="-26" y="-14" width="9" height="26" rx="4.5" transform="rotate(-38 -20 10)" ${skin}/>`
      : '<rect x="-21" y="4" width="16" height="9" rx="4.5" fill="#f2c49b" stroke="#b07a50" stroke-width="2.4"/>';
    return `${up}<rect x="-18" y="-4" width="36" height="34" rx="11" ${skin}/>${thumb}<rect x="-12" y="30" width="24" height="12" fill="#f2c49b" stroke="#b07a50" stroke-width="2.4"/>`;
  },
  // Chalk lines on the shed wall, one for each animal, every fifth across the four before (the pasture's tally).
  tally: (n = 0) => {
    const groups = Math.ceil(n / 5), lines = [];
    for (let i = 0; i < n; i++) {
      const x0 = -12 - (groups - 1) * 15 + Math.floor(i / 5) * 30, j = i % 5;
      lines.push(j < 4 ? `<path d="M${x0 + j * 7} -12 V12"/>` : `<path d="M${x0 - 4} 9 L${x0 + 25} -9"/>`);
    }
    return `<g fill="none" stroke="#f6f3ea" stroke-width="3.2" stroke-linecap="round" opacity=".92">${lines.join('')}</g>`;
  },
  berries: () => '<ellipse cx="0" cy="9" rx="15" ry="3.5" fill="#0002"/><g fill="#3f4f9e" stroke="#2c3874" stroke-width="1.8"><circle cx="-8" cy="2" r="6.5"/><circle cx="8" cy="2" r="6.5"/><circle cx="0" cy="-5" r="6.5"/></g><g fill="#fff" opacity=".35"><circle cx="-10" cy="0" r="1.8"/><circle cx="6" cy="0" r="1.8"/><circle cx="-2" cy="-7" r="1.8"/></g>',
});
// The little train on the playground: the locomotive faces right, with an open seat for the driver at its back; a car is a tub on two wheels, open above, with a coupling to the right. i: the colour.
const CAR_COLOURS = [['#f25f5c', '#c23b38'], ['#5aa3e8', '#2f7fd0'], ['#ffd23f', '#d1a516'], ['#6dbb55', '#4f8f3a'], ['#b48cff', '#8a62d6']];
Object.assign(PICTURE, {
  locomotive: () => {
    const wheel = (x) => `<circle cx="${x}" cy="33" r="12" fill="#3b3b3b"/><circle cx="${x}" cy="33" r="4.5" fill="#bbb"/>`;
    return `<rect x="-62" y="-6" width="56" height="34" rx="5" fill="#f25f5c" stroke="#c23b38" stroke-width="3"/>
  <rect x="-10" y="-4" width="66" height="32" rx="14" fill="#2f7fd0" stroke="#1f5f9f" stroke-width="3"/>
  <rect x="36" y="-30" width="12" height="28" rx="3" fill="#3b3b3b"/><rect x="32" y="-34" width="20" height="7" rx="3" fill="#3b3b3b"/>
  <circle cx="58" cy="12" r="6" fill="#ffd23f" stroke="#d1a516" stroke-width="2"/>${wheel(-36)}${wheel(4)}${wheel(38)}`;
  },
  'train-car': (i = 0) => {
    const [fill, line] = CAR_COLOURS[i % CAR_COLOURS.length];
    const wheel = (x) => `<circle cx="${x}" cy="27" r="9" fill="#3b3b3b"/><circle cx="${x}" cy="27" r="3.5" fill="#bbb"/>`;
    return `<path d="M40 12 H54" stroke="#4c5a66" stroke-width="5" stroke-linecap="round"/>
  <rect x="-42" y="-20" width="84" height="40" rx="9" fill="${fill}" stroke="${line}" stroke-width="3"/>
  <rect x="-42" y="-22" width="84" height="8" rx="4" fill="#fff8" stroke="${line}" stroke-width="2"/>${wheel(-24)}${wheel(24)}`;
  },
});
// These animals are drawn from the side with the beak to the left; they turn to where they swim or fly.
export const SIDEWAYS = new Set(['duck', 'mother-duck', 'duckling', 'duck-flying', 'duck-under']);

// A thing, origin in its middle (the bag: at the bottom). i chooses a variant where a thing has some.
// The race at the pasture: a stone at the start line (lit: 1, when its number word was said), and the farmer's
// little flag on a stick.
Object.assign(PICTURE, {
  pebble: (lit = 0) => (lit
    ? '<ellipse cx="0" cy="7" rx="13" ry="3.5" fill="#0002"/><ellipse cx="0" cy="0" rx="16" ry="11" fill="#ffe27a" opacity=".55"/><ellipse cx="0" cy="1" rx="11" ry="7" fill="#ffd23f" stroke="#c9a31c" stroke-width="2"/><ellipse cx="-3" cy="-1.5" rx="3.5" ry="1.8" fill="#fff" opacity=".6"/>'
    : '<ellipse cx="0" cy="7" rx="13" ry="3.5" fill="#0002"/><ellipse cx="0" cy="1" rx="11" ry="7" fill="#b9b4aa" stroke="#8a857c" stroke-width="2"/><ellipse cx="-3" cy="-1.5" rx="3.5" ry="1.8" fill="#fff" opacity=".35"/>'),
  flag: () => '<path d="M-6 34 V-30" stroke="#8a5a2b" stroke-width="3.5" stroke-linecap="round"/><path d="M-4 -30 L22 -21 L-4 -12 Z" fill="#f25f5c" stroke="#c23b38" stroke-width="2" stroke-linejoin="round"/>',
});
// The squirrels at the picnic: a squirrel sitting up, facing left (i: 0 red, 1 brown; +10 cross, with a frown),
// a hazelnut, and the little bag the nuts from the picnic are in.
const SQUIRREL_COLOURS = [['#d9692c', '#a8481a', '#f2b48a'], ['#8a5a36', '#5e3b20', '#d4b08a']];
const squirrel = (i) => {
  const [fur, dark, belly] = SQUIRREL_COLOURS[(i % 10) % 2], cross = i >= 10;
  const brow = cross ? `<path d="M-14 -33 L-6 -30" stroke="${dark}" stroke-width="2.4" stroke-linecap="round"/>` : '';
  const mouth = cross ? '<path d="M-17 -19 q3 -3 6 0" stroke="#333" stroke-width="1.6" fill="none"/>' : '<path d="M-17 -21 q3 3 6 0" stroke="#333" stroke-width="1.6" fill="none"/>';
  return `<ellipse cx="2" cy="26" rx="22" ry="5" fill="#0002"/><path d="M10 22 Q40 20 36 -12 Q34 -40 14 -34 Q30 -22 24 -2 Q20 14 6 16 Z" fill="${fur}" stroke="${dark}" stroke-width="2.4"/><ellipse cx="-2" cy="6" rx="14" ry="19" fill="${fur}" stroke="${dark}" stroke-width="2.4"/><ellipse cx="-5" cy="9" rx="8" ry="12" fill="${belly}"/><circle cx="-10" cy="-22" r="11" fill="${fur}" stroke="${dark}" stroke-width="2.4"/><path d="M-6 -31 L-2 -42 L2 -30 Z" fill="${fur}" stroke="${dark}" stroke-width="2"/><circle cx="-14" cy="-24" r="2" fill="#333"/><circle cx="-21" cy="-21" r="1.8" fill="#333"/>${brow}${mouth}<path d="M-12 10 q-6 0 -6 6 M-2 22 h-10 M8 22 h-6" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
};
Object.assign(PICTURE, {
  squirrel: (i = 0) => squirrel(i),
  nut: () => '<ellipse cx="0" cy="2" rx="7" ry="7.5" fill="#b07a3c" stroke="#7a4f22" stroke-width="2"/><path d="M-7 -1 Q0 -9 7 -1 Q0 -4 -7 -1 Z" fill="#7a4f22"/><ellipse cx="-2.5" cy="3" rx="2" ry="2.6" fill="#fff" opacity=".3"/>',
  'nut-bag': () => '<ellipse cx="0" cy="18" rx="18" ry="4" fill="#0002"/><path d="M-16 16 Q-20 -6 -8 -12 L8 -12 Q20 -6 16 16 Z" fill="#d8c39a" stroke="#a88f5f" stroke-width="2.4"/><path d="M-9 -12 Q0 -20 9 -12" stroke="#a88f5f" stroke-width="2.4" fill="none"/><path d="M-10 -8 H10" stroke="#a88f5f" stroke-width="2"/>',
});
// The hen house at the pasture: a nest of straw (i: 1 for the wide nest that holds up to ten), a hen sitting (i 0)
// or standing (i 1), and a straw ring the guest lays on a place of the carton it keeps free.
const nest = (wide) => {
  const w = wide ? 66 : 46;
  let straw = '';
  for (let k = -w + 8; k < w - 6; k += 9) straw += `<path d="M${k} ${4 + (k % 3)} q5 -7 11 -1" stroke="#c99a3c" stroke-width="2.2" fill="none"/>`;
  return `<ellipse cx="0" cy="12" rx="${w + 4}" ry="7" fill="#0002"/><path d="M${-w} -2 Q0 26 ${w} -2 Q${w - 4} 14 0 15 Q${-w + 4} 14 ${-w} -2 Z" fill="#e3b75a" stroke="#b48a33" stroke-width="2.4"/><ellipse cx="0" cy="-1" rx="${w - 3}" ry="6" fill="#d4a548" opacity=".55"/>${straw}`;
};
const hen = (standing) => {
  const legs = standing ? '<path d="M-6 16 V30 M6 16 V30 M-10 30 H-2 M2 30 H10" stroke="#e8a23a" stroke-width="2.8" stroke-linecap="round"/>' : '';
  const y = standing ? -6 : 0;
  return `${legs}<g transform="translate(0 ${y})"><path d="M-30 6 Q-34 -16 -16 -14 Q-6 -26 10 -16 Q26 -22 24 -2 Q22 18 -2 20 Q-26 20 -30 6 Z" fill="#fbf4e6" stroke="#cdbb9a" stroke-width="2.4"/><path d="M-30 -2 Q-40 -14 -34 -24 Q-26 -14 -24 -8 Z" fill="#e9dcc2" stroke="#cdbb9a" stroke-width="2"/><circle cx="14" cy="-20" r="11" fill="#fbf4e6" stroke="#cdbb9a" stroke-width="2.4"/><path d="M8 -30 q2 -7 5 -1 q3 -7 5 0 q4 -5 4 3 Z" fill="#e0413c"/><path d="M24 -20 L32 -17 L24 -15 Z" fill="#f0a830"/><path d="M19 -12 q3 6 -1 8 q-3 -3 1 -8 Z" fill="#e0413c"/><circle cx="17" cy="-22" r="2" fill="#333"/><path d="M-12 0 Q0 10 12 0" stroke="#e5d6b8" stroke-width="2.4" fill="none"/></g>`;
};
Object.assign(PICTURE, {
  nest: (wide = 0) => nest(Boolean(wide)),
  hen: (standing = 0) => hen(Boolean(standing)),
  'keep-ring': () => '<circle cx="0" cy="0" r="9" fill="none" stroke="#e3b75a" stroke-width="3.2"/><circle cx="0" cy="0" r="9" fill="none" stroke="#b48a33" stroke-width="1" stroke-dasharray="3 3"/>',
});

// The boat hire at the pond: a child from the playground (i: the colour of the shirt and hair), and a pedal boat
// for two, seen from the side (the children sit in it, the boat in front of their legs).
const KID_SHIRT = ['#f25f5c', '#3d9be9', '#ffd23f', '#5bc27a', '#b07ad9', '#ff9f43', '#2ec4b6', '#e86aa6'];
const KID_HAIR = ['#5e3b20', '#2b2b2b', '#c9822b', '#8a5a36', '#e8c45a', '#3b2a1e', '#a0522d', '#1f1f1f'];
Object.assign(PICTURE, {
  kid: (i = 0) => {
    const shirt = KID_SHIRT[i % 8], hair = KID_HAIR[(i * 3) % 8];
    return `<ellipse cx="0" cy="34" rx="14" ry="3.5" fill="#0002"/><path d="M-6 14 V32 M6 14 V32" stroke="#4a5a7a" stroke-width="6" stroke-linecap="round"/><path d="M-12 -8 Q0 -14 12 -8 L13 16 H-13 Z" fill="${shirt}" stroke="#0003" stroke-width="1.6"/><path d="M-12 -6 L-17 10 M12 -6 L17 10" stroke="${shirt}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-22" r="11" fill="#f4c9a0" stroke="#d9a77a" stroke-width="1.6"/><path d="M-11 -24 Q-10 -36 0 -35 Q10 -36 11 -24 Q4 -30 -11 -24 Z" fill="${hair}"/><circle cx="-4" cy="-22" r="1.6" fill="#333"/><circle cx="4" cy="-22" r="1.6" fill="#333"/><path d="M-3 -17 q3 2.5 6 0" stroke="#333" stroke-width="1.4" fill="none"/>`;
  },
  'pedal-boat': () => '<ellipse cx="0" cy="24" rx="62" ry="6" fill="#2a6f9e" opacity=".35"/><path d="M-62 -4 H62 Q60 22 36 24 H-40 Q-62 20 -62 -4 Z" fill="#fdfdfd" stroke="#9fb3c4" stroke-width="2.4"/><path d="M-60 6 H60" stroke="#3d9be9" stroke-width="5"/><path d="M-40 -4 V-18 Q-40 -22 -36 -22 H-14 Q-10 -22 -10 -18 V-4 M10 -4 V-18 Q10 -22 14 -22 H36 Q40 -22 40 -18 V-4" fill="#f2a33a" stroke="#c9822b" stroke-width="2"/><circle cx="0" cy="12" r="7" fill="#f25f5c" stroke="#c23b38" stroke-width="2"/>',
});

// Money for the ice-cream van: a coin (i: 1 for one euro, 2 for two euros) and a five-euro note.
Object.assign(PICTURE, {
  coin: (i = 1) => (i === 2
    ? '<circle cx="0" cy="1" r="10" fill="#0002"/><circle cx="0" cy="0" r="10" fill="#d9dde2" stroke="#9aa2ab" stroke-width="1.6"/><circle cx="0" cy="0" r="6.5" fill="#f2c84a" stroke="#c9a31c" stroke-width="1.4"/><text x="0" y="3.6" text-anchor="middle" font-size="9" font-weight="700" font-family="sans-serif" fill="#7a5a10">2</text>'
    : '<circle cx="0" cy="1" r="9" fill="#0002"/><circle cx="0" cy="0" r="9" fill="#f2c84a" stroke="#c9a31c" stroke-width="1.6"/><circle cx="0" cy="0" r="5.8" fill="#d9dde2" stroke="#9aa2ab" stroke-width="1.4"/><text x="0" y="3.3" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#555">1</text>'),
  note: () => '<rect x="-20" y="-11" width="40" height="22" rx="2.5" fill="#c9d6c2" stroke="#7f9a78" stroke-width="1.6"/><rect x="-16" y="-7" width="32" height="14" rx="2" fill="none" stroke="#9fb59a" stroke-width="1.2"/><text x="0" y="5" text-anchor="middle" font-size="13" font-weight="700" font-family="sans-serif" fill="#4f6a49">5</text>',
});

export function thingPicture(kind, i = 0) {
  if (!PICTURE[kind]) throw new Error(`Unknown thing: ${kind}`);
  return PICTURE[kind](i);
}
export const THINGS = Object.keys(PICTURE);

// Half width and height of a thing, for rings and tap areas.
export const THING_SIZE = {
  duck: [46, 42], 'mother-duck': [46, 42], duckling: [40, 38], 'duck-diving': [46, 42], 'duck-under': [48, 52], 'duck-flying': [46, 42],
  bread: [30, 30], 'bread-bag': [46, 64], 'bread-board': [2.5 * PLACE, PLACE], bag: [22, 28], 'bag-empty': [22, 12],
  ...Object.fromEntries(SNACKS.map((k) => [k, [24, 24]])),
  plate: [2.5 * SNACK_PLACE, SNACK_PLACE], tray: [2.5 * SNACK_PLACE, 2 * SNACK_PLACE], box: [42, 36], 'box-open': [42, 36],
  napkin: [30, 30], crumpled: [26, 26], 'mole-hill': [42, 30], bin: [34, 40], blanket: [740, 140],
  cup: [32, 56], 'cup-wide': [52, 44], bottle: [36, 92], basket: [60, 40],
  slat: [29, 50], 'slat-small': [22, 28], 'board-new': [54, 56], 'slat-grey': [14, 28], 'bridge-box': [130, 30], 'bridge-box-open': [130, 70], mat: [40, 30], mark: [14, 12], 'slat-gap': [29, 50], 'slat-part': [43, 36], board: [28, 30], 'board-short': [28, 16], 'deck-hole': [30, 28],
  ring: [18, 18], 'ring-gap': [18, 18], hook: [8, 14], cone: [16, 30], scoop: [15, 15],
  seesaw: [140, 30], 'stick-line': [18, 110], bucket: [28, 36], mould: [28, 24], 'sand-cake': [18, 12], tyre: [36, 14], 'wing-level': [60, 110],
  'lily-pad': [30, 18], frog: [16, 16], 'frog-mum': [25, 22], fly: [12, 10], leaf: [24, 18],
  'whole-apple': [16, 18], berries: [18, 14], tally: [44, 18], hand: [30, 44], locomotive: [62, 46], 'train-car': [44, 30], pebble: [24, 16], flag: [30, 66],
  egg: [14, 16], carton: [72, 34], bowl: [46, 30], recipe: [40, 32], tin: [34, 22], squirrel: [60, 70], nut: [16, 16], 'nut-bag': [40, 40], nest: [100, 34], hen: [64, 66], 'keep-ring': [20, 20], kid: [18, 36], 'pedal-boat': [64, 28], coin: [10, 10], note: [20, 11],
  wiggle: [16, 22], toy: [20, 18], toybox: [46, 32], shapebox: [56, 32], block: [16, 16], ball: [18, 18], teddy: [16, 24],
  plank: [60, 13], print: [8, 12], flower: [12, 14], stick: [12, 70], stair: [32, 20], 'slide-block': [32, 21], 'slide-mat': [24, 16], 'mat-box': [40, 30], shoe: [20, 12], 'sun-hat': [24, 14], 'soft-solid': [22, 22], 'soft-basket': [40, 26], 'soft-slope': [80, 30], dish: [26, 12], dishes: [28, 26], spoon: [12, 16], spoons: [26, 16], chair: [22, 36], sandwiches: [32, 14], cake: [40, 22], piece: [14, 12],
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

// ---------- Picture cards: answers a child who cannot read yet picks by their picture (no word cards)

// A thing as a card picture, fitted to its size: a cone of one flavour, ...
export function cardPicture(kind, i = 0) {
  const [w, h] = THING_SIZE[kind] ?? [40, 40], m = 6;
  return `<svg viewBox="${-w - m} ${-h - m} ${2 * (w + m)} ${2 * (h + m)}">${thingPicture(kind, i)}</svg>`;
}

// A wide cup with juice as a card picture, and a dashed line where the juice stands in the tall cup now
// (tallSips): lower than the line, as high, or higher.
export function juiceCard(wideSips, tallSips) {
  const mark = 35 - Math.min(96, tallSips * 12);
  return `<svg viewBox="-60 -50 120 98">${cup(wideSips, true)}<path d="M-56 ${mark} H56" stroke="#2b1a10" stroke-width="3" stroke-dasharray="7 6" opacity=".7"/></svg>`;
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
