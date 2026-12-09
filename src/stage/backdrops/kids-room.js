// The kids' room at home, taken over 1:1 from Eulentour (js/quer/kulissen/kinderzimmer.js and zuhause.js). This
// file only paints and does not touch the DOM.
//
// On the left stands a loft bed with a ladder. Under the bed hangs a curtain; somebody can hide behind it. Beside
// it stands a dressing table (the girl's room) or a police station (the boy's room). On top of the bed stands a
// princess castle or a knight's castle. Over the bed a world map with animals is stuck on the wall, with a
// compass, balloons and an eagle. In the shelf: at the top a crown, a hairdressing head and a bead necklace, or a
// twisting cube, trading cards and a sports car; the books in the middle; at the bottom for both a story box,
// headphones, a telephone and the tin of picture cards. A plush kangaroo with a baby in its pouch sits on the
// shelf. In front on the left a dollhouse or an airport, with a plate of bricks before it. In front on the right a
// pool with a palm tree or a car park. On the right wall the window with its long curtain and the door to the
// kitchen; on the floor the round blue rug, the tent and the big chest. Behind the window curtain, in the chest,
// behind the tent and under the loft bed somebody can hide (HIDEOUTS).
//
// Places in fields, Q pixels per field (src/stage/backdrops/grid.js, the same grid as Eulentour's).
import { Q } from './grid.js';

// The wall ends here; the friends stand on the floor at ROOM_FLOOR.
export const ROOM_WALL = 3.7, ROOM_FLOOR = 4.55;
// The hiding places: x and y are where the hider stands (Eulentour VERSTECKE).
export const HIDEOUTS = { curtain: { x: 16.3, y: 4.3 }, chest: { x: 18.3, y: 5.75 }, tent: { x: 11.0, y: 4.25 }, bed: { x: 1.85, y: 3.9 } };
const DOOR_AT = 18.6, CHEST_Y = 6.3, TENT_FLOOR = 4.62;
// The two versions differ in a few colours.
const COLOURS = {
  girl: { boy: false, wall: '#e6f1ea', skirting: '#c3d6c9', curtain: '#f2b6a0', fold: '#d98a70' },
  boy: { boy: true, wall: '#e3eef8', skirting: '#b9cde0', curtain: '#9fcf8a', fold: '#6fa85a' },
};

// The loft bed: posts left and right, the mattress on top, the ladder beside it on the left, the curtain under it.
export const LOFT_BED = { x0: 0.75, x1: 5.9, top: 1.0, mattress: 1.8, under: 2.45, floor: 4.3, pillows: [1.45, 2.6], curtain: [0.95, 2.75], ladder: [0.12, 0.6] };

const at = (x, y, inner, s = 1) => `<g transform="translate(${x * Q} ${y * Q})${s === 1 ? '' : ` scale(${s})`}">${inner}</g>`;
const round = 'stroke-linejoin="round" stroke-linecap="round"';
const wood = '#b98a5a', woodEdge = '#8a6248';

// ---------- For both

// The world map as a wall sticker over the bed: two pieces of land with trees, a polar bear and a moose.
function worldMap() {
  const tree = (x, y) => `<path d="M${x} ${y} l-6 12 h12Z" fill="#3f9a5a"/><path d="M${x} ${y + 12} v4" stroke="#7d4a22" stroke-width="2"/>`;
  const polarBear = `<g transform="translate(118 30)"><ellipse cx="0" cy="0" rx="16" ry="9" fill="#fff" stroke="#9fb4c8" stroke-width="2"/><circle cx="15" cy="-5" r="6.5" fill="#fff" stroke="#9fb4c8" stroke-width="2"/><circle cx="14" cy="-11" r="2.2" fill="#fff" stroke="#9fb4c8" stroke-width="1.5"/>
    <circle cx="18" cy="-6" r="1.2" fill="#2b1a10"/><circle cx="21" cy="-4" r="1.3" fill="#2b1a10"/><path d="M-10 7 v6 M-3 8 v5 M5 8 v5 M11 7 v6" stroke="#9fb4c8" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const moose = `<g transform="translate(206 26)"><ellipse cx="0" cy="2" rx="15" ry="8" fill="#9b6a3e" stroke="#6d4524" stroke-width="2"/><path d="M12 -2 L19 -12 L26 -9 L22 -2Z" fill="#9b6a3e" stroke="#6d4524" stroke-width="2" ${round}/>
    <path d="M18 -12 q-6 -10 -12 -8 M18 -12 q-1 -10 -6 -14 M20 -12 q6 -10 12 -8 M20 -12 q2 -9 7 -12" fill="none" stroke="#6d4524" stroke-width="2.4" stroke-linecap="round"/><circle cx="22" cy="-8" r="1.3" fill="#2b1a10"/><path d="M-9 8 v9 M-3 9 v8 M5 9 v8 M10 8 v9" stroke="#6d4524" stroke-width="3" stroke-linecap="round"/></g>`;
  return at(0.95, 0.12, `<path d="M6 34 Q0 14 22 10 Q40 0 70 8 Q96 2 112 14 Q140 8 150 22 Q160 40 138 46 Q100 52 70 46 Q30 52 14 46 Q2 44 6 34Z" fill="#bfe1f5" stroke="#7fb4d8" stroke-width="2.5"/>
    <path d="M164 20 Q170 6 196 8 Q222 2 236 14 Q250 26 240 40 Q222 50 196 46 Q170 46 166 36Z" fill="#d6eefa" stroke="#7fb4d8" stroke-width="2.5"/>
    ${tree(40, 18)}${tree(54, 22)}${tree(70, 16)}${tree(180, 18)}${tree(232, 20)}<circle cx="88" cy="26" r="5" fill="#fff" opacity=".9"/><circle cx="98" cy="30" r="3" fill="#fff" opacity=".9"/>${polarBear}${moose}`, 0.74);
}

function compass() {
  return at(11.25, 0.8, `<circle r="26" fill="#f6fbff" stroke="#3f78b5" stroke-width="3"/><circle r="20" fill="none" stroke="#9cc3e6" stroke-width="2"/>
    <path d="M0 -24 L6 -6 L0 0 L-6 -6Z" fill="#e2574c"/><path d="M0 24 L6 6 L0 0 L-6 6Z" fill="#3f78b5"/><path d="M24 0 L6 6 L0 0 L6 -6Z M-24 0 L-6 6 L0 0 L-6 -6Z" fill="#f2c230" stroke="#a9843c" stroke-width="1"/><circle r="3" fill="#2b3a55"/>`);
}

// Two balloons and an eagle hang on the wall.
const balloon = (x, y, a, b) => at(x, y, `<path d="M0 -18 Q16 -18 16 -2 Q16 10 4 18 H-4 Q-16 10 -16 -2 Q-16 -18 0 -18Z" fill="${a}" stroke="#5f6770" stroke-width="2"/><path d="M0 -18 Q-6 0 -4 18 M0 -18 Q6 0 4 18" fill="none" stroke="${b}" stroke-width="4"/>
  <path d="M-4 18 L-4 24 M4 18 L4 24" stroke="#5f6770" stroke-width="1.5"/><rect x="-5" y="24" width="10" height="7" rx="2" fill="#b98a5a" stroke="#8a6248" stroke-width="1.5"/>`);

const eagle = (x, y) => at(x, y, `<path d="M-26 -2 Q-14 -14 -2 -4 Q10 -14 26 -2 Q12 -6 4 4 L0 10 L-4 4 Q-12 -6 -26 -2Z" fill="#6d4524" stroke="#4a2c14" stroke-width="1.5" ${round}/><circle cx="0" cy="-7" r="4.5" fill="#fff" stroke="#b9b0a4" stroke-width="1"/><path d="M3 -7 l4 2 l-4 1Z" fill="#f2c230"/>`);

// At the bottom of the shelf: the story box with ears, headphones, a telephone with a dial and the tin of picture cards.
function shelfBottom() {
  const floor = 3.82;
  const storyBox = at(7.35, floor, `<rect x="-17" y="-34" width="34" height="34" rx="6" fill="#4fb3a9" stroke="#2f7f78" stroke-width="2.5"/><path d="M-11 -34 v-6 h6 v6 M5 -34 v-6 h6 v6" fill="#4fb3a9" stroke="#2f7f78" stroke-width="2.5"/><rect x="-8" y="-37" width="16" height="4" rx="2" fill="#2f7f78"/><circle cx="0" cy="-15" r="5" fill="#2f7f78" opacity=".5"/>`);
  const headphones = at(8.15, floor, `<path d="M-13 -8 V-18 Q-13 -34 0 -34 Q13 -34 13 -18 V-8" fill="none" stroke="#8e9ba8" stroke-width="4"/><rect x="-18" y="-16" width="9" height="16" rx="4" fill="#5f8fc0" stroke="#3f6a98" stroke-width="2"/><rect x="9" y="-16" width="9" height="16" rx="4" fill="#5f8fc0" stroke="#3f6a98" stroke-width="2"/>`);
  const telephone = at(9.0, floor, `<path d="M-20 0 L-14 -20 H14 L20 0Z" fill="#e2574c" stroke="#a8352c" stroke-width="2.5" ${round}/><path d="M-18 -24 Q0 -34 18 -24 L14 -20 H-14Z" fill="#f2c230" stroke="#a9843c" stroke-width="2" ${round}/>
    <circle cx="0" cy="-10" r="8" fill="#fff" stroke="#a8352c" stroke-width="2"/><circle cx="0" cy="-10" r="2" fill="#a8352c"/><circle cx="0" cy="-15" r="1.4" fill="#a8352c"/><circle cx="5" cy="-11" r="1.4" fill="#a8352c"/><circle cx="-5" cy="-11" r="1.4" fill="#a8352c"/>`);
  const tin = at(9.85, floor, `<path d="M-20 -22 V-4 Q-20 2 0 2 Q20 2 20 -4 V-22Z" fill="#8cc152" stroke="#5f8f2e" stroke-width="2.5"/><ellipse cx="0" cy="-22" rx="20" ry="6" fill="#b6dd84" stroke="#5f8f2e" stroke-width="2.5"/>
    <circle cx="-9" cy="-11" r="3.5" fill="#e2574c"/><path d="M0 -15 l3 6 h-6Z" fill="#f2c230"/><rect x="7" y="-14" width="6" height="6" rx="1" fill="#5f8fc0"/>`);
  return storyBox + headphones + telephone + tin;
}

// On top of the shelf: the plush kangaroo with a horn and a baby in its pouch, two little animal figures beside it.
function onShelf() {
  const kangaroo = at(9.75, 0.8, `<path d="M-10 -40 Q-16 -58 -8 -60 Q-2 -52 -4 -40Z M10 -40 Q16 -58 8 -60 Q2 -52 4 -40Z" fill="#f2a24a" stroke="#c47a1e" stroke-width="2"/><path d="M-7 -44 Q-10 -54 -7 -56 M7 -44 Q10 -54 7 -56" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="0" cy="-18" rx="21" ry="20" fill="#f2a24a" stroke="#c47a1e" stroke-width="2.5"/><path d="M-3 -38 L0 -52 L3 -38Z" fill="#f2c230" stroke="#a9843c" stroke-width="1.2"/>
    <circle cx="-8" cy="-26" r="4.5" fill="#2b1a10"/><circle cx="8" cy="-26" r="4.5" fill="#2b1a10"/><circle cx="-7" cy="-27.5" r="1.4" fill="#fff"/><circle cx="9" cy="-27.5" r="1.4" fill="#fff"/>
    <circle cx="0" cy="-12" r="7" fill="#f7c38a" stroke="#c47a1e" stroke-width="1.5"/><circle cx="-2.5" cy="-13" r="1.2" fill="#2b1a10"/><circle cx="2.5" cy="-13" r="1.2" fill="#2b1a10"/>
    <path d="M-14 -8 Q0 4 14 -8 Q12 2 0 4 Q-12 2 -14 -8Z" fill="#e8c34a" stroke="#a9843c" stroke-width="1.8"/>`, 0.72);
  const elephant = at(7.25, 0.8, `<ellipse cx="0" cy="-9" rx="11" ry="8" fill="#a9b4bf" stroke="#6f7c88" stroke-width="2"/><circle cx="10" cy="-13" r="6" fill="#a9b4bf" stroke="#6f7c88" stroke-width="2"/><path d="M15 -11 q4 6 1 10" fill="none" stroke="#6f7c88" stroke-width="3" stroke-linecap="round"/><path d="M-7 -2 v4 M6 -2 v4" stroke="#6f7c88" stroke-width="3.5"/>`);
  const lion = at(7.85, 0.8, `<ellipse cx="0" cy="-8" rx="10" ry="7" fill="#e8b04a" stroke="#a9843c" stroke-width="2"/><circle cx="9" cy="-14" r="7.5" fill="#b8732c"/><circle cx="9" cy="-14" r="4.5" fill="#e8b04a"/><path d="M-6 -1 v3 M5 -1 v3" stroke="#a9843c" stroke-width="3"/>`);
  return kangaroo + elephant + lion;
}

// ---------- The girl's room

// The top shelf: a crown, a hairdressing head and a bead necklace.
function shelfGirl() {
  const floor = 1.52;
  const crown = at(7.4, floor, `<path d="M-16 0 V-16 L-9 -8 L0 -20 L9 -8 L16 -16 V0Z" fill="#f2c230" stroke="#a9843c" stroke-width="2" ${round}/><circle cx="0" cy="-8" r="3" fill="#e05a8a"/><circle cx="-9" cy="-5" r="2" fill="#5fb0e0"/><circle cx="9" cy="-5" r="2" fill="#5fb0e0"/>`);
  const head = at(8.5, floor, `<path d="M-14 0 Q-14 -10 0 -10 Q14 -10 14 0Z" fill="#f4a6c0" stroke="#c97489" stroke-width="2"/><path d="M-13 -22 Q-16 -40 0 -40 Q16 -40 13 -22 L14 -4 Q10 -14 9 -24 H-9 Q-10 -14 -14 -4Z" fill="#f6dc7a" stroke="#c9a23a" stroke-width="1.8"/>
    <circle cx="0" cy="-24" r="10" fill="#f3d2b3" stroke="#c9a27c" stroke-width="1.5"/><circle cx="-3.5" cy="-25" r="1.4" fill="#2b5aa8"/><circle cx="3.5" cy="-25" r="1.4" fill="#2b5aa8"/><path d="M-3 -19 Q0 -17 3 -19" fill="none" stroke="#d9667a" stroke-width="1.5" stroke-linecap="round"/><path d="M-10 -33 Q0 -40 10 -33" fill="none" stroke="#e8c45a" stroke-width="3"/>`);
  let beads = '';
  ['#e05a8a', '#f2c230', '#5fb0e0', '#8cc152', '#b48be0', '#e05a8a', '#f2c230'].forEach((f, i) => { beads += `<circle cx="${-18 + i * 6}" cy="${-4 - Math.sin((i / 6) * Math.PI) * 12}" r="3.6" fill="${f}" stroke="#fff" stroke-width="1"/>`; });
  return crown + head + at(9.6, floor, beads);
}

// The pink dressing table under the loft bed: a round mirror with a crown, a drawer, hair clips on top.
function dressingTable() {
  return at(4.65, 4.28, `<path d="M-40 -52 V-4 M40 -52 V-4" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-40 -52 V-4 M40 -52 V-4" stroke="#e7c2cf" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <path d="M-46 -60 H46 Q50 -60 50 -55 V-46 Q50 -42 46 -42 H-46 Q-50 -42 -50 -46 V-55 Q-50 -60 -46 -60Z" fill="#e0457f" stroke="#a82a5a" stroke-width="2.5"/><rect x="-14" y="-56" width="28" height="11" rx="3" fill="#f7a8c4" stroke="#a82a5a" stroke-width="1.5"/><circle cx="0" cy="-50" r="2.2" fill="#a82a5a"/>
    <ellipse cx="0" cy="-80" rx="17" ry="19" fill="#d7eef8" stroke="#e0457f" stroke-width="5"/><path d="M-7 -88 L3 -74" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M-10 -96 V-104 L-5 -99 L0 -106 L5 -99 L10 -104 V-96Z" fill="#f2c230" stroke="#a9843c" stroke-width="1.5" ${round}/>
    <path d="M-36 -62 l8 -3 M-26 -63 l7 2" stroke="#8cc152" stroke-width="3" stroke-linecap="round"/><path d="M24 -63 l9 -2" stroke="#5fb0e0" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="-64" r="3" fill="#f2c230"/>`);
}

// On top of the loft bed, behind the rail: a princess castle with two white towers, pink roofs and a gate with a heart.
function castle() {
  const tower = (x, h, heart) => {
    const o = -h;
    const pane = heart
      ? `<path d="M${x} ${o + 46} c-7 -5 -7 -12 -2 -12 c1 0 2 1 2 2 c0 -1 1 -2 2 -2 c5 0 5 7 -2 12Z" fill="#e0457f"/>`
      : `<path d="M${x - 5} ${o + 46} v-8 a5 5 0 0 1 10 0 v8Z" fill="#b48be0" stroke="#8a64b8" stroke-width="1.2"/>`;
    return `<rect x="${x - 14}" y="${o}" width="28" height="${h - 30}" fill="#fff8ee" stroke="#e2c9ad" stroke-width="2"/>${pane}
    <rect x="${x - 19}" y="${o + 14}" width="38" height="5" rx="2" fill="#f4a6c4" stroke="#d27a9e" stroke-width="1.5"/><path d="M${x - 15} ${o + 19} v6 M${x - 8} ${o + 19} v6 M${x} ${o + 19} v6 M${x + 8} ${o + 19} v6 M${x + 15} ${o + 19} v6 M${x - 17} ${o + 25} H${x + 17}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    <path d="M${x - 25} ${o + 2} Q${x - 14} ${o - 6} ${x - 9} ${o - 20} H${x + 9} Q${x + 14} ${o - 6} ${x + 25} ${o + 2} Q${x} ${o - 3} ${x - 25} ${o + 2}Z" fill="#ee7fae" stroke="#c45a88" stroke-width="2" ${round}/>
    <path d="M${x - 25} ${o + 2} Q${x} ${o - 3} ${x + 25} ${o + 2}" fill="none" stroke="#f2c230" stroke-width="3" stroke-linecap="round"/>
    <path d="M${x - 9} ${o - 20} L${x} ${o - 36} L${x + 9} ${o - 20}Z" fill="#f6a8c8" stroke="#c45a88" stroke-width="2" ${round}/><path d="M${x - 10} ${o - 20} H${x + 10}" stroke="#f2c230" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M${x} ${o - 36} v-8" stroke="#a9843c" stroke-width="2"/><circle cx="${x}" cy="${o - 36}" r="2.4" fill="#f2c230"/><path d="M${x} ${o - 44} l11 3 l-11 3Z" fill="#f08cb4"/>`;
  };
  const wall = `<rect x="-54" y="-30" width="108" height="30" fill="#f8cfe0" stroke="#d98aaa" stroke-width="2"/>
    <path d="M-54 -30 H54" stroke="#fff" stroke-width="4"/><path d="M-50 -30 v-7 M-42 -30 v-7 M-34 -30 v-7 M34 -30 v-7 M42 -30 v-7 M50 -30 v-7 M-52 -37 H-30 M30 -37 H52" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-10 0 V-14 a10 10 0 0 1 20 0 V0Z" fill="#c76a98" stroke="#a24a78" stroke-width="2"/><path d="M0 -15 c-5 -3.5 -5 -8 -1.5 -8 c.8 0 1.5 .7 1.5 1.4 c0 -.7 .7 -1.4 1.5 -1.4 c3.5 0 3.5 4.5 -1.5 8Z" fill="#f6d2e2"/>
    <path d="M22 0 Q26 -12 40 -14 Q50 -15 54 -22" fill="none" stroke="#f4a6c4" stroke-width="7" stroke-linecap="round"/><path d="M26 -4 h4 M30 -9 h4 M36 -12 h4 M44 -14 h4" stroke="#fff" stroke-width="1.5"/>`;
  return at(4.6, 1.82, `${tower(-32, 74, false)}${tower(32, 68, true)}${wall}`, 0.9);
}

// The dollhouse, opened: the bedroom and the bathroom upstairs, the kitchen downstairs.
function dollhouse() {
  return at(1.35, 6.05, `<path d="M-64 -64 L0 -104 L64 -64Z" fill="#e2574c" stroke="#a8352c" stroke-width="3" ${round}/><rect x="-58" y="-64" width="116" height="64" fill="#fff3dc" stroke="#c9a474" stroke-width="3"/>
    <path d="M-58 -32 H58 M0 -64 V-32" stroke="#c9a474" stroke-width="3"/>
    <rect x="-50" y="-48" width="30" height="12" rx="3" fill="#5f8fc0"/><rect x="-50" y="-52" width="10" height="6" rx="2" fill="#fff"/>
    <ellipse cx="30" cy="-40" rx="16" ry="6" fill="#bfe6f5" stroke="#8e9ba8" stroke-width="2"/><rect x="12" y="-58" width="8" height="10" rx="2" fill="#fff" stroke="#8e9ba8" stroke-width="1.5"/>
    <rect x="-50" y="-22" width="34" height="22" fill="#a6d07a" stroke="#6f9a46" stroke-width="2"/><rect x="-6" y="-14" width="30" height="5" rx="2" fill="#c9a474"/><path d="M0 -9 v9 M18 -9 v9" stroke="#8a6248" stroke-width="2.5"/><rect x="32" y="-28" width="18" height="28" fill="#cfd8de" stroke="#8e9ba8" stroke-width="2"/>`);
}

// In front on the right: a small pool with figures and a palm tree.
function pool() {
  return at(18.0, 7.32, `<ellipse cx="0" cy="0" rx="62" ry="15" fill="#5fc3e4" stroke="#2f8fb8" stroke-width="4"/><path d="M-40 -2 q10 -5 20 0 q10 5 20 0 M8 3 q10 -5 20 0" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>
    <circle cx="-26" cy="-4" r="6" fill="#f3d2b3" stroke="#c9a27c" stroke-width="1.5"/><path d="M-32 -6 Q-26 -14 -20 -6" fill="#6d4524"/><circle cx="14" cy="-3" r="6" fill="#c98d62" stroke="#8a5a2c" stroke-width="1.5"/><path d="M8 -5 Q14 -13 20 -5" fill="#2b1a10"/>
    <ellipse cx="-2" cy="2" rx="8" ry="4" fill="#f2c230" stroke="#c47a1e" stroke-width="1.5"/>
    <g transform="translate(76 8)"><path d="M0 0 Q-4 -30 2 -56" fill="none" stroke="#9b6a3e" stroke-width="6" stroke-linecap="round"/><path d="M2 -56 Q-22 -62 -34 -44 Q-16 -54 2 -54 Q-12 -40 -16 -26 Q-2 -42 4 -54 Q22 -48 26 -30 Q16 -46 4 -56 Q24 -66 34 -54 Q18 -60 2 -56Z" fill="#4caf50" stroke="#2e7d32" stroke-width="2" ${round}/></g>`);
}

// ---------- The boy's room

// The top shelf: a twisting cube, trading cards and a sports car.
function shelfBoy() {
  const floor = 1.52;
  const colours = ['#e2574c', '#f2c230', '#5f8fc0', '#8cc152', '#fff', '#f2a03a', '#5f8fc0', '#e2574c', '#8cc152'];
  let cube = '';
  colours.forEach((f, i) => { cube += `<rect x="${-15 + (i % 3) * 10}" y="${-31 + Math.floor(i / 3) * 10}" width="9" height="9" rx="1.5" fill="${f}"/>`; });
  cube = at(7.4, floor, `<rect x="-17" y="-33" width="34" height="33" rx="4" fill="#2b2f36"/>${cube}`);
  let cards = '';
  for (let i = 0; i < 4; i += 1) cards += `<rect x="${-14 + i * 2}" y="${-38 + i * 2}" width="26" height="36" rx="3" fill="${['#9fd3f0', '#f6d77a', '#f4a6b8', '#fff'][i]}" stroke="#5f6770" stroke-width="1.5" transform="rotate(${-8 + i * 5} 0 -18)"/>`;
  cards = at(8.5, floor, `${cards}<circle cx="0" cy="-22" r="7" fill="#e2574c" stroke="#5f6770" stroke-width="1.5"/><path d="M-7 -22 h14" stroke="#5f6770" stroke-width="1.5"/><circle cx="0" cy="-22" r="2.4" fill="#fff" stroke="#5f6770" stroke-width="1.2"/>`);
  const sportsCar = at(9.6, floor, `<path d="M-26 -4 V-10 Q-26 -14 -20 -15 L-8 -22 H6 L16 -15 Q26 -14 26 -9 V-4Z" fill="#e2574c" stroke="#a8352c" stroke-width="2" ${round}/><path d="M-6 -20 H4 L12 -15 H-12Z" fill="#bfe6f5"/><path d="M-26 -12 h-4" stroke="#a8352c" stroke-width="3"/>
    <circle cx="-14" cy="-4" r="5.5" fill="#3a4148"/><circle cx="14" cy="-4" r="5.5" fill="#3a4148"/><circle cx="-14" cy="-4" r="2" fill="#cfd8de"/><circle cx="14" cy="-4" r="2" fill="#cfd8de"/>`);
  return cube + cards + sportsCar;
}

// The police station under the loft bed: a house with a sign and a tower with a blue light, a police car in front.
function policeStation() {
  return at(4.6, 4.25, `<rect x="-48" y="-62" width="64" height="62" fill="#fff" stroke="#5f6770" stroke-width="2.5"/><rect x="-50" y="-70" width="68" height="10" rx="3" fill="#3f78b5" stroke="#2b5a8c" stroke-width="2"/>
    <rect x="-40" y="-56" width="48" height="12" rx="2" fill="#3f78b5"/><text x="-16" y="-46.5" font-size="9" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">POLIZEI</text>
    <rect x="-38" y="-38" width="14" height="14" fill="#bfe6f5" stroke="#5f6770" stroke-width="1.5"/><rect x="-14" y="-30" width="18" height="30" fill="#8e9ba8" stroke="#5f6770" stroke-width="1.5"/>
    <rect x="22" y="-84" width="20" height="84" fill="#fff" stroke="#5f6770" stroke-width="2.5"/><rect x="18" y="-90" width="28" height="8" rx="2" fill="#3f78b5"/><rect x="26" y="-100" width="12" height="10" rx="3" fill="#5fb0f0" stroke="#2b5a8c" stroke-width="1.5"/>
    <g transform="translate(-6 2)"><path d="M-18 -2 V-9 Q-18 -12 -13 -12 L-8 -18 H6 L11 -12 Q16 -12 16 -8 V-2Z" fill="#fff" stroke="#5f6770" stroke-width="2" ${round}/><path d="M-18 -7 H16" stroke="#3f78b5" stroke-width="3"/><rect x="-3" y="-22" width="6" height="4" rx="1" fill="#3f78b5"/><circle cx="-10" cy="-1" r="4" fill="#3a4148"/><circle cx="9" cy="-1" r="4" fill="#3a4148"/></g>`);
}

// On top of the loft bed, behind the rail: a knight's castle of grey stone, two towers with flags, a drawbridge.
function knightsCastle() {
  const stone = '#bdb7ac', joint = '#8d867a';
  const battlements = (x0, x1, y) => {
    let d = `M${x0} ${y}`;
    for (let x = x0; x + 8 <= x1 + 0.5; x += 8) d += ` v-6 h4 v6 h4`;
    return `<path d="${d} H${x1} V${y}Z" fill="${stone}" stroke="${joint}" stroke-width="2" ${round}/>`;
  };
  const stones = (x0, x1, y0, y1) => {
    let d = '';
    for (let y = y0 + 9, i = 0; y < y1; y += 9, i += 1) {
      d += `M${x0 + 2} ${y} H${x1 - 2} `;
      for (let x = x0 + (i % 2 ? 6 : 12); x < x1 - 3; x += 12) d += `M${x} ${y} v-9 `;
    }
    return `<path d="${d}" stroke="${joint}" stroke-width="1" opacity=".55"/>`;
  };
  const tower = (x, h, colour) => `<rect x="${x - 15}" y="${-h}" width="30" height="${h}" fill="${stone}" stroke="${joint}" stroke-width="2"/>${stones(x - 15, x + 15, -h, 0)}${battlements(x - 17, x + 17, -h)}
    <rect x="${x - 17}" y="${-h}" width="34" height="5" fill="${stone}" stroke="${joint}" stroke-width="2"/><path d="M${x - 3} ${-h + 28} v-10 a3 3 0 0 1 6 0 v10Z" fill="#3a3f47"/>
    <path d="M${x} ${-h - 6} v-22" stroke="#6d4524" stroke-width="2.2"/><path d="M${x} ${-h - 28} h15 l-4 5 l4 5 h-15Z" fill="${colour}" stroke="#4a2c14" stroke-width="1"/>`;
  const wall = `<rect x="-36" y="-44" width="72" height="44" fill="${stone}" stroke="${joint}" stroke-width="2"/>${stones(-36, 36, -44, 0)}${battlements(-36, 36, -44)}
    <path d="M-13 0 V-18 a13 13 0 0 1 26 0 V0Z" fill="#3a3f47"/><path d="M-13 -6 V-18 a13 13 0 0 1 26 0 V-6" fill="none" stroke="#7d5a3a" stroke-width="2"/><path d="M-8 -28 V-8 M-3 -31 V-8 M3 -31 V-8 M8 -28 V-8 M-12 -22 H12 M-13 -14 H13" stroke="#8e9ba8" stroke-width="1.6"/>
    <path d="M-15 0 L-19 8 H19 L15 0Z" fill="#9b6a3e" stroke="#6d4524" stroke-width="2" ${round}/><path d="M-12 -20 L-17 2 M12 -20 L17 2" stroke="#5f6770" stroke-width="1.2" stroke-dasharray="2 1.5"/>
    <path d="M18 -38 h14 v9 q0 9 -7 12 q-7 -3 -7 -12Z" fill="#3f78b5" stroke="#2b5a8c" stroke-width="1.5"/><path d="M25 -38 v21 M18 -30 h14" stroke="#f2c230" stroke-width="2.2"/>`;
  return at(4.6, 1.82, `${tower(-36, 78, '#e2574c')}${tower(36, 70, '#3f78b5')}${wall}`, 0.9);
}

// In front on the left: an airport on a grey plate, with a runway, a tower and a big plane.
function airport() {
  return at(1.35, 6.05, `<path d="M-66 0 L-56 -26 H66 L70 0Z" fill="#a9b1b9" stroke="#6f7c88" stroke-width="2.5" ${round}/><path d="M-50 -12 H62" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
    <rect x="40" y="-86" width="16" height="62" fill="#e8edf2" stroke="#6f7c88" stroke-width="2"/><path d="M34 -98 H62 L58 -84 H38Z" fill="#9fd3f0" stroke="#3f6a98" stroke-width="2" ${round}/><path d="M36 -98 H60" stroke="#3f6a98" stroke-width="4"/>
    <g transform="translate(-10 -46)"><path d="M-52 4 Q-56 -6 -42 -8 H34 Q52 -8 56 2 Q52 10 34 10 H-44 Q-52 10 -52 4Z" fill="#fff" stroke="#6f7c88" stroke-width="2.5"/><path d="M-50 -6 L-58 -26 H-46 L-34 -8Z" fill="#2f5a8c" stroke="#203f66" stroke-width="2" ${round}/>
      <path d="M-8 6 L-24 30 H-12 L14 6Z" fill="#e8edf2" stroke="#6f7c88" stroke-width="2" ${round}/><path d="M42 -4 Q50 -4 52 0 H42Z" fill="#bfe6f5"/><path d="M-30 0 H30" stroke="#8cc152" stroke-width="3" stroke-dasharray="5 5"/><ellipse cx="-4" cy="20" rx="7" ry="4" fill="#8cc152" stroke="#5f8f2e" stroke-width="1.5"/></g>`);
}

// In front on the right: a car park with a sports car, a tow truck and a bus.
function carPark() {
  const wheel = (x) => `<circle cx="${x}" cy="0" r="5" fill="#3a4148"/><circle cx="${x}" cy="0" r="1.8" fill="#cfd8de"/>`;
  const sports = `<g transform="translate(-50 2)"><path d="M-20 0 V-6 Q-20 -9 -15 -10 L-6 -16 H4 L12 -10 Q20 -9 20 -5 V0Z" fill="#e2574c" stroke="#a8352c" stroke-width="2" ${round}/><path d="M-4 -14 H3 L9 -10 H-9Z" fill="#bfe6f5"/>${wheel(-11)}${wheel(11)}</g>`;
  const towTruck = `<g transform="translate(6 2)"><rect x="-22" y="-14" width="22" height="14" rx="3" fill="#f2c230" stroke="#a9843c" stroke-width="2"/><rect x="-6" y="-24" width="16" height="24" rx="3" fill="#f2c230" stroke="#a9843c" stroke-width="2"/><rect x="-2" y="-20" width="9" height="7" rx="1.5" fill="#bfe6f5"/>
    <path d="M-16 -14 L-28 -30 M-28 -30 v8" fill="none" stroke="#5f6770" stroke-width="3" stroke-linecap="round"/><rect x="0" y="-28" width="6" height="4" rx="1" fill="#f2a03a"/>${wheel(-14)}${wheel(4)}</g>`;
  const bus = `<g transform="translate(58 2)"><rect x="-26" y="-24" width="52" height="22" rx="5" fill="#5f8fc0" stroke="#3f6a98" stroke-width="2"/><path d="M-20 -19 h8 v7 h-8Z M-8 -19 h8 v7 h-8Z M4 -19 h8 v7 h-8Z M16 -19 h6 v7 h-6Z" fill="#bfe6f5"/>${wheel(-15)}${wheel(15)}</g>`;
  return at(18.45, 7.42, `<rect x="-84" y="-14" width="168" height="22" rx="5" fill="#a9b1b9" stroke="#6f7c88" stroke-width="2.5"/><path d="M-28 -14 v22 M28 -14 v22" stroke="#fff" stroke-width="3"/>${sports}${towTruck}${bus}`);
}

// ---------- Behind the characters and in front of them

// Behind: the wall stickers, the shelf, under and on top of the bed, the dollhouse or the airport on the left.
function back(boy) {
  const shared = `${worldMap()}${compass()}${balloon(6.38, 0.75, '#f2a03a', '#e2574c')}${balloon(12.2, 1.55, '#9fd3f0', '#f2c230')}${eagle(6.38, 1.9)}${onShelf()}${shelfBottom()}`;
  return boy ? `${shared}${shelfBoy()}${knightsCastle()}${policeStation()}${airport()}` : `${shared}${shelfGirl()}${castle()}${dressingTable()}${dollhouse()}`;
}

// The bricks: a green plate with two towers of coloured bricks.
function bricks() {
  const stone = (x, y, f, r) => `<rect x="${x}" y="${y}" width="30" height="14" rx="2" fill="${f}" stroke="${r}" stroke-width="2"/><rect x="${x + 4}" y="${y - 4}" width="8" height="4" rx="1" fill="${f}" stroke="${r}" stroke-width="1.5"/><rect x="${x + 18}" y="${y - 4}" width="8" height="4" rx="1" fill="${f}" stroke="${r}" stroke-width="1.5"/>`;
  const tower1 = [['#e2574c', '#a8352c'], ['#f2c230', '#a9843c'], ['#5f8fc0', '#3f6a98'], ['#8cc152', '#5f8f2e']].map(([f, r], i) => stone(-52, -26 - i * 14, f, r)).join('');
  const tower2 = [['#5f8fc0', '#3f6a98'], ['#e2574c', '#a8352c']].map(([f, r], i) => stone(8, -26 - i * 14, f, r)).join('');
  return at(1.4, 7.45, `<path d="M-66 -12 H66 L72 0 H-72Z" fill="#6fbf6a" stroke="#3f8a3c" stroke-width="2.5" ${round}/>${tower1}${tower2}${stone(30, -6, '#f2a03a', '#c47a1e')}`);
}

// In front: the loft bed with ladder, pillows, rail and curtain; the bricks; the pool or the car park on the right.
function bedFront(c) {
  const H = LOFT_BED, y = (v) => v * Q, x = (v) => v * Q;
  let slats = '', folds = '', rungs = '';
  for (let v = H.x0 + 0.45; v < H.x1 - 0.2; v += 0.55) slats += `<rect x="${x(v) - 5}" y="${y(H.top) + 6}" width="10" height="${y(H.mattress - H.top) - 6}" rx="3" fill="${wood}" stroke="${woodEdge}" stroke-width="2"/>`;
  for (let v = H.curtain[0] + 0.3; v < H.curtain[1]; v += 0.35) folds += `M${x(v)} ${y(H.under)} V${y(H.floor) - 6} `;
  for (let v = H.top + 0.45; v < H.floor; v += 0.55) rungs += `M${x(H.ladder[0])} ${y(v)} H${x(H.ladder[1])} `;
  const bed = `<rect x="${x(H.curtain[0])}" y="${y(H.under)}" width="${x(H.curtain[1] - H.curtain[0])}" height="${y(H.floor - H.under) - 4}" rx="6" fill="${c.curtain}" stroke="${c.fold}" stroke-width="3"/><path d="${folds}" stroke="${c.fold}" stroke-width="2" opacity=".7"/>
  <rect x="${x(H.pillows[0])}" y="${y(H.mattress) - 26}" width="${0.65 * Q}" height="28" rx="11" fill="#fff" stroke="#c9c2b4" stroke-width="3"/><rect x="${x(H.pillows[1])}" y="${y(H.mattress) - 26}" width="${0.65 * Q}" height="28" rx="11" fill="#fff" stroke="#c9c2b4" stroke-width="3"/>
  ${slats}<rect x="${x(H.x0)}" y="${y(H.top)}" width="${x(H.x1 - H.x0)}" height="12" rx="6" fill="${wood}" stroke="${woodEdge}" stroke-width="3"/>
  <rect x="${x(H.x0) + 10}" y="${y(H.mattress)}" width="${x(H.x1 - H.x0) - 20}" height="${y(0.4)}" rx="8" fill="#8fb8e0" stroke="#5f8fc0" stroke-width="3"/>
  <rect x="${x(H.x0)}" y="${y(H.mattress + 0.38)}" width="${x(H.x1 - H.x0)}" height="${y(H.under - H.mattress - 0.38)}" rx="5" fill="#f4efe6" stroke="#c9b48a" stroke-width="3"/>
  <rect x="${x(H.x0) - 8}" y="${y(H.top) - 6}" width="16" height="${y(H.floor - H.top) + 6}" rx="6" fill="${wood}" stroke="${woodEdge}" stroke-width="3"/><rect x="${x(H.x1) - 8}" y="${y(H.top) - 6}" width="16" height="${y(H.floor - H.top) + 6}" rx="6" fill="${wood}" stroke="${woodEdge}" stroke-width="3"/>
  <path d="M${x(H.ladder[0])} ${y(H.top) - 10} V${y(H.floor)} M${x(H.ladder[1])} ${y(H.top) - 10} V${y(H.floor)}" stroke="${woodEdge}" stroke-width="8" stroke-linecap="round"/><path d="M${x(H.ladder[0])} ${y(H.top) - 10} V${y(H.floor)} M${x(H.ladder[1])} ${y(H.top) - 10} V${y(H.floor)}" stroke="${wood}" stroke-width="4" stroke-linecap="round"/><path d="${rungs}" stroke="${woodEdge}" stroke-width="5" stroke-linecap="round"/>`;
  return `${bed}${bricks()}${c.boy ? carPark() : pool()}`;
}

// ---------- The room

const box = (x0, y0, x1, y1, f) => `<rect x="${x0 * Q}" y="${y0 * Q}" width="${(x1 - x0) * Q}" height="${(y1 - y0) * Q}" rx="8" fill="${f}" stroke="${woodEdge}" stroke-width="3"/>`;

// The wall with the shelf and the window, the floor with planks, the door to the kitchen, the round rug.
function wall(c) {
  const w = ROOM_WALL * Q;
  let planks = '', boards = '';
  for (let y = ROOM_WALL + 0.9; y < 9; y += 0.9) planks += `M-6000 ${y * Q} H6000 `;
  for (const y of [1.55, 2.6]) boards += `M${6.85 * Q} ${y * Q} H${10.35 * Q} `;
  return `<rect x="-6000" y="-2000" width="12000" height="${2000 + w}" fill="${c.wall}"/><rect x="-6000" y="${w}" width="12000" height="3000" fill="#dcb98a"/>
  <path d="${planks}" stroke="#c9a474" stroke-width="2"/><path d="M-6000 ${w} H6000" stroke="${c.skirting}" stroke-width="10"/>
  ${box(6.8, 0.8, 10.4, ROOM_WALL + 0.15, '#f1dcb6')}<path d="${boards}" stroke="${woodEdge}" stroke-width="6"/>
  <rect x="${13.45 * Q}" y="${0.6 * Q}" width="${1.95 * Q}" height="${1.7 * Q}" rx="6" fill="#bfe6f5" stroke="#fff" stroke-width="8"/><path d="M${14.425 * Q} ${0.6 * Q} v${1.7 * Q} M${13.45 * Q} ${1.45 * Q} h${1.95 * Q}" stroke="#fff" stroke-width="5"/>
  <path d="M${13.25 * Q} ${0.42 * Q} H${17.0 * Q}" stroke="${woodEdge}" stroke-width="7" stroke-linecap="round"/>
  <rect x="${(DOOR_AT - 1.0) * Q}" y="${w - 206}" width="${2.0 * Q}" height="206" rx="6" fill="${woodEdge}"/>
  <ellipse cx="${9.8 * Q}" cy="${6.3 * Q}" rx="${7.6 * Q}" ry="${1.45 * Q}" fill="#b7d3e8" stroke="#8fb4d0" stroke-width="6"/><ellipse cx="${9.8 * Q}" cy="${6.3 * Q}" rx="${6.7 * Q}" ry="${1.1 * Q}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" opacity=".7"/>
  ${back(c.boy)}`;
}

// In front of the characters: the loft bed with the curtain under it, the long window curtain, the tent and the
// big chest. Whoever stands behind them is hidden.
function roomFront(c) {
  const h = HIDEOUTS, vx = h.curtain.x * Q, kx = h.chest.x * Q, ky = CHEST_Y * Q;
  let folds = '';
  for (let j = 1; j < 4; j += 1) folds += `M${vx - 34 + j * 17} ${0.5 * Q} V${4.02 * Q} `;
  return `${bedFront(c)}
  <rect x="${vx - 36}" y="${0.5 * Q}" width="72" height="${3.52 * Q}" rx="6" fill="${c.curtain}" stroke="${c.fold}" stroke-width="3"/><path d="${folds}" stroke="${c.fold}" stroke-width="2" opacity=".7"/>
  <g transform="translate(${h.tent.x * Q} ${TENT_FLOOR * Q})"><path d="M-8 -168 L6 -150 M8 -168 L-6 -150" stroke="${woodEdge}" stroke-width="5" stroke-linecap="round"/><path d="M0 -156 L50 0 H-50Z" fill="#f6d77a" stroke="#c9a23a" stroke-width="4" stroke-linejoin="round"/><path d="M0 -156 L-26 -76 M0 -156 L26 -76" stroke="#c9a23a" stroke-width="2" opacity=".6"/><path d="M-35 -44 H35 M-43 -22 H43" stroke="#e8794a" stroke-width="5" opacity=".8"/><path d="M0 -70 L20 0 H-20Z" fill="#8a5a2c"/></g>
  <rect x="${kx - 50}" y="${ky - 44}" width="100" height="72" rx="8" fill="#c98548" stroke="#7d4a22" stroke-width="4"/><path d="M${kx - 50} ${ky - 22} h100" stroke="#7d4a22" stroke-width="3"/><rect x="${kx - 9}" y="${ky - 28}" width="18" height="14" rx="3" fill="#f2c230" stroke="#a9843c" stroke-width="2"/>`;
}

// The kids' room as SVG text: { world, front }. boy: the boy's room, otherwise the girl's (as in Eulentour, the
// girl's room when the parents gave no sex).
export function paintKidsRoom(boy = false) {
  const c = COLOURS[boy ? 'boy' : 'girl'];
  return { world: wall(c), front: roomFront(c) };
}
