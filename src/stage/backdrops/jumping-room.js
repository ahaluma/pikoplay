// The jumping room at home (docs/station-plans.md, home): a room with a soft floor and lots of soft blocks. This
// file only paints and does not touch the DOM.
//
// The wall is warm, with soft pads along the bottom and a garland of little flags. A window lets in the light.
// The floor is made of soft mats in bright colours. In the corner on the left lies a heap of soft blocks: cubes,
// cuboids, a sphere, a cylinder, a cone and a roof. On the right stands the high soft platform, a deck on soft
// pillars with a dark gap under it (blocks roll in there). In front of it lies the big jumping mat, where everybody
// lands. The friends stand and land on these, so everything is painted behind them.
//
// Places in fields, Q pixels per field (src/stage/backdrops/grid.js).
import { Q } from './grid.js';

export const JUMP_WALL = 4.3;
// The platform: from, to, its top (where the friends sit), the bottom of the deck, the floor.
export const PLATFORM = { from: 13.4, to: 19.8, top: 2.2, deck: 3.55, floor: 4.75 };
// The jumping mat in front of the platform: its top face and how thick it is.
export const MAT = { from: 13.9, to: 19.6, top: 5.65, bottom: 7.15, thick: 0.4 };

const round = 'stroke-linejoin="round" stroke-linecap="round"';

// A soft block lying in the heap: kind, place in fields, colour and its darker edge, size factor.
function softBlock(kind, x, y, fill, edge, s = 1) {
  const g = (inner) => `<g transform="translate(${x * Q} ${y * Q}) scale(${s})">${inner}</g>`;
  const line = `stroke="${edge}" stroke-width="3" ${round}`;
  if (kind === 'cube') return g(`<path d="M-24 0 V-40 L-12 -50 H28 V-10 L16 0Z" fill="${fill}" ${line}/><path d="M-24 -40 H16 L28 -50 M16 -40 V0" fill="none" ${line}/>`);
  if (kind === 'cuboid') return g(`<path d="M-44 0 V-26 L-34 -34 H46 V-8 L36 0Z" fill="${fill}" ${line}/><path d="M-44 -26 H36 L46 -34 M36 -26 V0" fill="none" ${line}/>`);
  if (kind === 'sphere') return g(`<circle cx="0" cy="-24" r="24" fill="${fill}" ${line}/><path d="M-10 -36 Q-4 -42 4 -40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`);
  if (kind === 'cylinder') return g(`<path d="M-20 -48 V-6 A20 7 0 0 0 20 -6 V-48" fill="${fill}" ${line}/><ellipse cx="0" cy="-48" rx="20" ry="7" fill="${fill}" ${line}/>`);
  if (kind === 'cone') return g(`<path d="M0 -54 L22 -6 A22 7 0 0 1 -22 -6Z" fill="${fill}" ${line}/>`);
  return g(`<path d="M-34 0 L-20 -36 L12 -36 L30 0Z" fill="${fill}" ${line}/><path d="M-20 -36 L-4 0 M12 -36 L30 0" fill="none" ${line}/><path d="M-34 0 H30" ${line}/>`);
}

// The wall: warm paint, a window, a garland, soft pads along the bottom.
function wall() {
  const w = JUMP_WALL * Q;
  let pads = '', flags = '';
  for (let x = -2; x < 22; x += 1.6) pads += `<rect x="${x * Q + 4}" y="${w - 1.1 * Q}" width="${1.6 * Q - 8}" height="${1.1 * Q - 6}" rx="16" fill="#ffd9a8" stroke="#e8b06a" stroke-width="3"/>`;
  const colours = ['#e2574c', '#f2c230', '#5fb0e0', '#8cc152', '#b48be0'];
  for (let i = 0; i < 14; i += 1) {
    const x = (0.6 + i * 0.9) * Q, y = 0.55 * Q + Math.sin((i / 13) * Math.PI) * 0.35 * Q;
    flags += `<path d="M${x - 16} ${y} L${x + 16} ${y} L${x} ${y + 30}Z" fill="${colours[i % 5]}" stroke="#fff" stroke-width="2" ${round}/>`;
  }
  return `<rect x="-6000" y="-2000" width="12000" height="${2000 + w}" fill="#fbe9d0"/>${pads}
  <path d="M${0.2 * Q} ${0.5 * Q} Q${6.4 * Q} ${1.25 * Q} ${12.6 * Q} ${0.5 * Q}" fill="none" stroke="#a8742a" stroke-width="3"/>${flags}
  <g transform="translate(${7.4 * Q} ${1.25 * Q})"><rect x="0" y="0" width="${2.6 * Q}" height="${1.6 * Q}" rx="10" fill="#bfe6f5" stroke="#fff" stroke-width="9"/><path d="M${1.3 * Q} 0 V${1.6 * Q} M0 ${0.8 * Q} H${2.6 * Q}" stroke="#fff" stroke-width="6"/></g>`;
}

// The floor of soft mats, in rows of bright squares, a little in perspective.
function floor() {
  const w = JUMP_WALL * Q, colours = ['#a9daf2', '#bfe3a6', '#ffe19a', '#f8c0cf'];
  let tiles = '';
  const rows = [JUMP_WALL, 5.3, 6.5, 7.9, 9.6];
  for (let r = 0; r < rows.length - 1; r += 1) {
    const y0 = rows[r] * Q, y1 = rows[r + 1] * Q, spread = 1 + r * 0.06;
    for (let c = -4; c < 14; c += 1) {
      const xa = (10 + (c * 2 - 10) * spread) * Q, xb = (10 + ((c + 1) * 2 - 10) * spread) * Q;
      const xc = (10 + ((c + 1) * 2 - 10) * (spread + 0.06)) * Q, xd = (10 + (c * 2 - 10) * (spread + 0.06)) * Q;
      tiles += `<path d="M${xa} ${y0} L${xb} ${y0} L${xc} ${y1} L${xd} ${y1}Z" fill="${colours[(c + r + 8) % 4]}" stroke="#fff" stroke-width="3"/>`;
    }
  }
  return `<rect x="-6000" y="${w}" width="12000" height="3000" fill="#a9daf2"/>${tiles}<path d="M-6000 ${w} H6000" stroke="#e8b06a" stroke-width="8"/>`;
}

// The heap of soft blocks in the corner on the left.
function heap() {
  return softBlock('cuboid', 1.3, 4.65, '#5fb0e0', '#3a7fb0') + softBlock('cube', 0.7, 4.0, '#e2574c', '#a8352c', 0.9)
    + softBlock('cylinder', 2.55, 4.7, '#8cc152', '#5f8f2e') + softBlock('roof', 1.5, 3.95, '#f2c230', '#a9843c', 0.8)
    + softBlock('sphere', 3.35, 4.85, '#f59ab0', '#c4607a', 0.9) + softBlock('cone', 2.6, 3.9, '#b48be0', '#7f5ab0', 0.8)
    + softBlock('cube', 4.25, 4.9, '#ffd166', '#c99a2e', 0.7);
}

// The platform on soft pillars with a dark gap under the deck, and the thick jumping mat in front of it.
function platform() {
  const p = PLATFORM, m = MAT, x0 = p.from * Q, x1 = p.to * Q;
  let stripes = '';
  for (let x = p.from + 0.5; x < p.to - 0.3; x += 0.8) stripes += `M${x * Q} ${(p.top + 0.3) * Q} V${(p.deck - 0.15) * Q} `;
  const pillar = (x) => `<rect x="${x * Q - 26}" y="${p.deck * Q - 4}" width="52" height="${(p.floor - p.deck) * Q + 4}" rx="12" fill="#f2a03a" stroke="#c47a1e" stroke-width="3"/>`;
  const mx0 = m.from * Q, mx1 = m.to * Q, my0 = m.top * Q, my1 = m.bottom * Q, t = m.thick * Q;
  return `<rect x="${x0 + 20}" y="${(p.deck - 0.1) * Q}" width="${x1 - x0 - 40}" height="${(p.floor - p.deck + 0.1) * Q}" fill="#5a4a6a"/>
  ${pillar(p.from + 0.45)}${pillar((p.from + p.to) / 2)}${pillar(p.to - 0.45)}
  <rect x="${x0}" y="${p.top * Q}" width="${x1 - x0}" height="${(p.deck - p.top) * Q}" rx="18" fill="#f58a5a" stroke="#c45a34" stroke-width="4"/>
  <path d="${stripes}" stroke="#ffb48e" stroke-width="10" stroke-linecap="round"/>
  <rect x="${x0 + 6}" y="${p.top * Q - 14}" width="${x1 - x0 - 12}" height="22" rx="11" fill="#ffd0b0" stroke="#c45a34" stroke-width="3"/>
  <path d="M${mx0 + 30} ${my0} H${mx1 - 30} Q${mx1} ${my0} ${mx1} ${my0 + 30} V${my1 - 20} Q${mx1} ${my1} ${mx1 - 30} ${my1} H${mx0 + 30} Q${mx0} ${my1} ${mx0} ${my1 - 20} V${my0 + 30} Q${mx0} ${my0} ${mx0 + 30} ${my0}Z" fill="#3f78b5" stroke="#2b5a8c" stroke-width="4"/>
  <path d="M${mx0} ${my1 - 20} V${my1 - 20 + t} Q${mx0} ${my1 + t} ${mx0 + 30} ${my1 + t} H${mx1 - 30} Q${mx1} ${my1 + t} ${mx1} ${my1 - 20 + t} V${my1 - 20}" fill="#2b5a8c" stroke="#1f4570" stroke-width="4"/>
  <rect x="${mx0 + 24}" y="${my0 + 16}" width="${mx1 - mx0 - 48}" height="${my1 - my0 - 32}" rx="18" fill="none" stroke="#9fc6ee" stroke-width="4" stroke-dasharray="14 12"/>`;
}

// The jumping room as SVG text: { world, front }. Nothing stands in front of the friends here.
export function paintJumpingRoom() {
  return { world: `${wall()}${floor()}${heap()}${platform()}`, front: '' };
}
