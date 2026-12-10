// The crossroads as a still picture for the website (index.html): the same backdrop the day begins with
// (src/stage/backdrops/crossroads.js), with the friends standing on the path and the guest by the bench. A
// string of SVG, no DOM, so a test can draw it.
import { crossroadsBackdrop, PICTURE } from '../stage/backdrops/crossroads.js';
import { WIDTH, HEIGHT, Q } from '../stage/backdrops/grid.js';
import { DRAWING, SCALE } from '../stage/figures.js';

const DEFS = `<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient>
  <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78c460"/><stop offset="1" stop-color="#58a646"/></linearGradient>
  <radialGradient id="sun"><stop offset=".55" stop-color="#ffe066"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
</defs>`;

// friends: { piko, player, guest } by seat of the crossroads layout. built: the places whose sign is coloured.
export function crossroadsPicture({ friends = { piko: 'piko', player: 'smiley', guest: 'fox', visitor: 'bear' }, built = [], label = '' } = {}) {
  const b = crossroadsBackdrop(built), L = b.layout;
  const { world } = b.paint(L);
  const stand = Object.entries(friends).filter(([seat, c]) => L.seats[seat] && DRAWING[c]).map(([seat, c]) => {
    const { x, y } = L.seats[seat], s = L.scale * (SCALE[c] ?? 1);
    return `<g transform="translate(${x} ${y}) scale(${s.toFixed(3)})"><ellipse cy="4" rx="70" ry="12" fill="#0002"/>${DRAWING[c]()}</g>`;
  }).join('');
  // The picture fills its box: sky, meadow and path reach past the edges, so a wide box shows more of them.
  return `<svg class="scene" viewBox="${1.4 * Q} ${0.2 * Q} ${(WIDTH - 1.6) * Q} ${7.4 * Q}" preserveAspectRatio="xMidYMax meet" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${DEFS}${world}${stand}</svg>`;
}

// One sign of the signpost, alone: a board with a point and its picture. grey: the place is not built yet.
export function signPicture(id, { points = 'right', grey = false } = {}) {
  const r = points === 'right' ? 1 : -1, w = 81, h = 48, t = 22;
  const outline = `M${r * w} 0 L${r * (w - t)} ${-h} H${-r * w} V${h} H${r * (w - t)}Z`;
  const [wood, edge, inside] = grey ? ['#c8c8c8', '#9a9a9a', '#ededed'] : ['#c9955c', '#8a6248', '#fffdf8'];
  return `<svg class="sign" viewBox="-88 -55 176 110" aria-hidden="true"><path d="${outline}" fill="${wood}" stroke="${edge}" stroke-width="5" stroke-linejoin="round"/><path d="${outline}" fill="${inside}" transform="scale(.86)"/>
    <g transform="translate(${-r * 8} 0)"${grey ? ' opacity=".35"' : ''}>${PICTURE[id] ?? ''}</g></svg>`;
}
