// What the characters carry their things in: a backpack, or for the kangaroo its pouch. Seen from the front, a
// backpack peeks out on both sides of the body, and two straps run over the shoulders. Seen from behind, the
// whole backpack shows. Things come out of the backpack from behind the character, and out of the pouch in
// front of it. This file does not touch the DOM: it only returns SVG as text and places in drawing units.

// The kangaroo needs no backpack: it has its pouch (drawn in src/stage/figures.js).
export const POUCH = new Set(['kangaroo']);
export const hasPouch = (figure) => POUCH.has(figure);

// Backpack colours, cheerful and easy to tell apart.
export const PACK_COLOURS = ['#e24b4b', '#3b82c4', '#f2b134', '#4caf6a', '#9b5fc0', '#ef7f3a'];

// The main colour of each character, so its backpack never has nearly the same colour (an orange backpack would
// vanish on the fox).
const FUR = {
  piko: '#8a5a3c', hare: '#d9d4cc', bear: '#a86b3c', hedgehog: '#6b4a32', fox: '#e9782f', dino: '#5cbf5a', cat: '#f08a4b',
  squirrel: '#c4622d', frog: '#8fd14f', mouse: '#b9b4b0', penguin: '#1f2933', unicorn: '#fbf7ff', kangaroo: '#c98b55', smiley: '#ffd43b',
};
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const apart = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
// Whether a backpack in this colour stands out on the character.
export const standsOut = (figure, colour) => !FUR[figure] || apart(FUR[figure], colour) > 110;

// Each body as [middle y, half width, half height] in drawing units, the ellipse the straps lie on.
const BODY = {
  piko: [-118, 92, 116], hare: [-54, 52, 56], bear: [-60, 62, 62], hedgehog: [-48, 70, 50], fox: [-58, 52, 58],
  dino: [-58, 56, 60], cat: [-52, 46, 52], squirrel: [-46, 40, 46], frog: [-44, 54, 44], mouse: [-36, 34, 36],
  penguin: [-62, 52, 62], unicorn: [-62, 50, 62], kangaroo: [-76, 54, 76], smiley: [-80, 58, 42],
};
const body = (figure) => BODY[figure] ?? [-60, 50, 60];

const darker = (hex, f = 0.72) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('')}`;

// The backpack seen from the front. behind: goes under the body; straps: over the body, under the head.
export function packFront(figure, colour) {
  if (hasPouch(figure)) return { behind: '', straps: '' };
  const [cy, rx, ry] = body(figure), dark = darker(colour);
  const w = rx * 1.2, top = cy - ry * 0.85, h = ry * 1.35;
  const behind = `<g class="pack"><rect x="${-w}" y="${top}" width="${2 * w}" height="${h}" rx="${rx * 0.35}" fill="${colour}" stroke="${dark}" stroke-width="4"/></g>`;
  // The smiley's body is its face: the backpack only peeks out, without straps over the face.
  if (figure === 'smiley') return { behind, straps: '' };
  const sw = Math.max(7, rx * 0.16);
  const strap = (s) => `M${s * rx * 0.42} ${cy - ry * 0.86} Q${s * rx * 0.62} ${cy - ry * 0.2} ${s * rx * 0.8} ${cy + ry * 0.42}`;
  const straps = `<g class="pack-straps" fill="none" stroke="${colour}" stroke-width="${sw}" stroke-linecap="round"><path d="${strap(-1)}"/><path d="${strap(1)}"/></g>`;
  return { behind, straps };
}

// The backpack seen from behind, over the back of the character: bag, lid and a front pocket.
export function packBack(figure, colour) {
  if (hasPouch(figure)) return '';
  const [cy, rx, ry] = body(figure), dark = darker(colour);
  const w = rx * 0.78, top = cy - ry * 0.8, h = ry * 1.3;
  return `<g class="pack-back"><rect x="${-w}" y="${top}" width="${2 * w}" height="${h}" rx="${w * 0.4}" fill="${colour}" stroke="${dark}" stroke-width="4"/>
    <path d="M${-w} ${top + h * 0.32} Q0 ${top + h * 0.12} ${w} ${top + h * 0.32} L${w} ${top + w * 0.4} Q0 ${top - h * 0.06} ${-w} ${top + w * 0.4}Z" fill="${dark}"/>
    <rect x="${-w * 0.6}" y="${top + h * 0.55}" width="${w * 1.2}" height="${h * 0.32}" rx="${w * 0.2}" fill="${dark}" opacity=".55"/></g>`;
}

// Where things come out, in drawing units from the character's feet: from behind the shoulder out of the
// backpack (the thing first hides behind the body), or out of the pouch in front of the belly.
export function opening(figure) {
  if (hasPouch(figure)) return { x: 0, y: -48, front: true };
  const [cy, rx, ry] = body(figure);
  return { x: rx * 0.5, y: cy - ry * 0.45, front: false };
}
