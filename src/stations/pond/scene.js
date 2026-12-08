// The pond as pictures and places (SVG text, no DOM). The stage is 1600 × 900. The friends stand on the bank
// at the top and look down at the water. An island with a willow splits the water into two bays, reeds stand
// at the right edge. The bottom 150 stay free for answer cards.
//
// Places: everything is { x, y } in stage units; ducks are about 70 wide.
export const WATER = { x: 60, y: 430, w: 1480, h: 330 };
export const BAYS = {
  left: { x: 90, y: 470, w: 600, h: 270 },
  right: { x: 880, y: 470, w: 500, h: 270 },
};
export const ISLAND = { x: 785, y: 600 };
export const REEDS = { x: 1450, y: 600 };
export const BOARD = { x: 720, y: 360 };
export const BAG = { x: 880, y: 385 };
export const BANK_Y = 400;
// Where the friends stand: player, Piko, guest. Off stage to the right before they arrive.
export const STAND = [{ x: 330, y: BANK_Y }, { x: 140, y: BANK_Y }, { x: 520, y: BANK_Y }];
export const OFFSTAGE = { x: 1800, y: BANK_Y };
export const FAR = { x: 760, y: 455 };

// A small seeded random generator for places, so the same count always looks the same within a visit.
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

// n places spread over a region, with space between them (no duck covers another).
export function spread(n, region = BAYS.left, seed = n) {
  const r = rng(seed * 7919 + region.x), out = [];
  const cols = Math.max(1, Math.ceil(Math.sqrt((n * region.w) / region.h)));
  const rows = Math.max(1, Math.ceil(n / cols));
  const cw = region.w / cols, ch = region.h / rows;
  const cells = [...Array(cols * rows).keys()];
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  for (const c of cells.slice(0, n).sort((a, b) => a - b)) {
    const cx = c % cols, cy = Math.floor(c / cols);
    out.push({ x: region.x + (cx + 0.5) * cw + (r() - 0.5) * cw * 0.35, y: region.y + (cy + 0.5) * ch + (r() - 0.5) * ch * 0.3 });
  }
  return out;
}

// n places over the whole water, both bays (never on the island).
export function water(n, seed = n) {
  const left = Math.round((n * BAYS.left.w) / (BAYS.left.w + BAYS.right.w));
  return [...spread(left, BAYS.left, seed), ...spread(n - left, BAYS.right, seed + 1)];
}

// n places in a row, from x to the right (the first is at x).
export const row = (n, { x = 300, y = 560, gap = 90 } = {}) => [...Array(n).keys()].map((i) => ({ x: x + i * gap, y }));
// n places close together in a small cluster.
export const cluster = (n, { x = 560, y = 600 } = {}) => spread(n, { x: x - 30 - n * 9, y: y - 40, w: 60 + n * 18, h: 80 }, n + 3);
// Places hidden behind the reeds.
export const behindReeds = (n) => [...Array(n).keys()].map((i) => ({ x: REEDS.x - 20 + (i % 3) * 18, y: REEDS.y - 50 + Math.floor(i / 3) * 34 }));
// Places on the bread board: ten places in two rows of five.
export const boardPlace = (i) => ({ x: BOARD.x - 96 + (i % 5) * 48, y: BOARD.y - 12 + Math.floor(i / 5) * 40 });

const WAVE = '<path d="M-36 14 q9 -6 18 0 t18 0 t18 0 t18 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>';
const duck = ([body, wing, head]) => `<ellipse cx="2" cy="14" rx="34" ry="6" fill="#2f7fb0" opacity=".25"/>
  <path d="M-24 6 Q-30 -12 -8 -12 H14 Q30 -12 36 -24 Q38 -4 26 8 Q16 16 -6 16 Q-20 16 -24 6Z" fill="${body}"/>
  <path d="M-2 -6 Q12 -10 24 -4 Q16 8 2 8 Q-6 4 -2 -6Z" fill="${wing}"/>
  <circle cx="-20" cy="-18" r="12" fill="${head}"/><path d="M-30 -18 L-44 -14 L-30 -10Z" fill="#f2a23a"/>
  <circle cx="-23" cy="-21" r="2.6" fill="#2b1a10"/>${WAVE}`;
const COLOUR = { duck: ['#fffdf8', '#e7e0d2', '#fffdf8'], mother: ['#b98a5a', '#96693c', '#8a6248'], duckling: ['#ffe27a', '#f2c84a', '#ffe27a'] };
const blade = (x, y, h) => `<path d="M${x} ${y} q-6 ${-h / 2} 2 ${-h}" stroke="#4f8f3a" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="${x + 2}" cy="${y - h - 12}" rx="6" ry="16" fill="#7a5230"/>`;
const heap = (n) => [...Array(n).keys()].map((i) => `<g transform="translate(${(i % 3) * 26 - 26} ${-Math.floor(i / 3) * 18})">${PICTURES.bread()}</g>`).join('');

export const PICTURES = {
  duck: () => duck(COLOUR.duck),
  mother: () => duck(COLOUR.mother),
  duckling: () => `<g transform="scale(.6)">${duck(COLOUR.duckling)}</g>`,
  diving: () => '<path d="M-12 12 Q-8 -22 6 -30 Q12 -10 12 12Z" fill="#fffdf8" stroke="#e7e0d2" stroke-width="2"/><ellipse cx="0" cy="13" rx="24" ry="5" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>',
  flying: () => '<path d="M-24 4 Q-28 -8 -8 -8 H14 Q28 -8 34 -16 Q34 0 24 6 Q14 12 -6 12 Q-20 12 -24 4Z" fill="#fffdf8"/><path d="M-6 -6 Q4 -40 30 -44 Q22 -22 14 -4Z" fill="#e7e0d2"/><circle cx="-20" cy="-12" r="11" fill="#fffdf8"/><path d="M-29 -12 L-42 -9 L-29 -5Z" fill="#f2a23a"/><circle cx="-23" cy="-15" r="2.6" fill="#2b1a10"/>',
  bread: () => '<path d="M-13 -6 Q-14 -13 -4 -12 Q6 -15 12 -9 Q16 -2 12 8 Q4 13 -8 11 Q-16 6 -13 -6Z" fill="#e9c58f" stroke="#b9853f" stroke-width="2.4"/><path d="M-6 -4 l4 3 M3 1 l5 -2 M-3 6 l3 -1" stroke="#c79a5e" stroke-width="2" stroke-linecap="round"/>',
  board: () => '<rect x="-128" y="-38" width="256" height="92" rx="14" fill="#0002"/><rect x="-126" y="-42" width="252" height="88" rx="14" fill="#cdeee6" stroke="#2f7f78" stroke-width="4"/>'
    + [...Array(10).keys()].map((i) => `<circle cx="${-96 + (i % 5) * 48}" cy="${-12 + Math.floor(i / 5) * 40 - 0}" r="15" fill="#5fb3a6" opacity=".35"/>`).join(''),
  bag: () => '<ellipse cx="0" cy="2" rx="26" ry="6" fill="#0002"/><path d="M-22 0 L-19 -54 L-9 -62 L0 -54 L9 -62 L19 -54 L22 0Z" fill="#d8b98a" stroke="#a9743c" stroke-width="3" stroke-linejoin="round"/><path d="M-12 -32 H12 M-12 -20 H12" stroke="#a9743c" stroke-width="2" opacity=".6"/>',
  heap3: () => heap(3), heap4: () => heap(4), heap5: () => heap(5),
};
// Half width and height of each picture, for tap areas and rings.
export const SIZE = { duck: [46, 36], mother: [46, 36], duckling: [30, 26], diving: [26, 30], flying: [46, 40], bread: [26, 24], board: [128, 46], bag: [28, 34], heap3: [60, 40], heap4: [60, 50], heap5: [60, 50] };

// The backdrop: sky, hills, the bank, the water with its two bays, the island and the reeds (in front).
export function backdrop() {
  let reeds = '';
  for (let i = 0; i < 9; i++) reeds += blade(REEDS.x - 50 + (i % 3) * 36 + (i % 2) * 8, REEDS.y - 40 + Math.floor(i / 3) * 60, 96 + (i % 4) * 14);
  let flowers = '';
  for (const [x, y, c] of [[620, 330, '#ff8fc7'], [700, 352, '#ffd23f'], [1150, 340, '#fff'], [1260, 362, '#ff8fc7'], [1400, 335, '#ffd23f'], [60, 345, '#fff']]) {
    flowers += `<g transform="translate(${x} ${y})"><path d="M0 0V-18" stroke="#3f8a33" stroke-width="3"/><g fill="${c}"><circle cx="-6" cy="-20" r="6"/><circle cx="6" cy="-20" r="6"/><circle cx="0" cy="-26" r="6"/><circle cx="0" cy="-14" r="6"/></g><circle cx="0" cy="-20" r="4" fill="#f2b23a"/></g>`;
  }
  const back = `<rect width="1600" height="900" fill="url(#sky)"/>
  <circle cx="1380" cy="110" r="70" fill="url(#sun)"/>
  <g fill="#fff" opacity=".9"><ellipse cx="300" cy="110" rx="80" ry="30"/><ellipse cx="350" cy="92" rx="56" ry="36"/><ellipse cx="250" cy="100" rx="50" ry="28"/>
  <ellipse cx="980" cy="70" rx="64" ry="24"/><ellipse cx="1020" cy="56" rx="44" ry="28"/></g>
  <path d="M0 250 Q300 170 640 230 T1250 210 T1600 230 V420 H0Z" fill="#a9d98f"/>
  <path d="M0 290 Q400 250 800 280 T1600 270 V900 H0Z" fill="url(#grass)"/>
  ${flowers}
  <path d="M40 440 Q40 410 140 412 H1460 Q1560 412 1560 470 V770 Q1560 820 1460 822 H140 Q40 820 40 770Z" fill="#e8d5b5"/>
  <path d="M${WATER.x} 450 Q${WATER.x} 428 150 428 H1450 Q${WATER.x + WATER.w} 428 ${WATER.x + WATER.w} 470 V760 Q${WATER.x + WATER.w} 804 1450 804 H150 Q${WATER.x} 804 ${WATER.x} 760Z" fill="#8fcbe6"/>
  <path d="M150 520 h70 M520 500 h60 M980 640 h80 M300 700 h50 M1180 520 h60 M640 760 h70" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
  <ellipse cx="${ISLAND.x}" cy="${ISLAND.y + 10}" rx="70" ry="150" fill="#e8d5b5"/><ellipse cx="${ISLAND.x}" cy="${ISLAND.y}" rx="58" ry="140" fill="#6cba55"/>
  <path d="M${ISLAND.x} ${ISLAND.y + 40} V${ISLAND.y - 120}" stroke="#7a5230" stroke-width="12" stroke-linecap="round"/>
  <g fill="#7fc25e"><ellipse cx="${ISLAND.x}" cy="${ISLAND.y - 150}" rx="70" ry="50"/><ellipse cx="${ISLAND.x - 40}" cy="${ISLAND.y - 120}" rx="40" ry="34"/><ellipse cx="${ISLAND.x + 40}" cy="${ISLAND.y - 120}" rx="40" ry="34"/></g>`;
  return { back, front: reeds };
}

// The tap areas of the two bays, for "which side" answers.
export const bayArea = (side) => BAYS[side];
