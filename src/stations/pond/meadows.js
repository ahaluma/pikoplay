// The two meadows by the path past the pond, both on our side of the ditch: a few flowers on one, many on the
// other (at least twice as many). Shared by the flowers by the path (pick-flowers.js, where are more?) and
// across the meadow (cross-meadow.js, where are fewer?).
import { PICTURES as P, SIZE } from './ditch-scene.js';

// Left and right in front of the path.
export const MEADOW = { left: { x: 150, y: 385, rx: 105, ry: 55 }, right: { x: 400, y: 385, rx: 95, ry: 55 } };
export const SIDES = ['left', 'right'];
export const other = (side) => SIDES.find((s) => s !== side);
export const flowerId = (side, i) => `flower-${side}-${i}`;
// The picture of flower i on a side, and the same flower trodden flat.
export const flowerPicture = (side, i) => P.flower(i + (side === 'left' ? 0 : 3));
export const FLAT = '<g transform="translate(0 14) rotate(80)"><path d="M0 0 V-22" stroke="#5f9a3c" stroke-width="3" stroke-linecap="round"/><circle cy="-24" r="6" fill="#e8b7c8" opacity=".8"/></g>';

// Plants both meadows (a few on one side, two or three; many on the other, six to eight and at least twice as
// many) and puts a tappable mark on each. Returns { more, fewer, count, left: { side: [flower ids] } }.
export async function plantMeadows(ctx) {
  const { stage } = ctx;
  const few = 2 + Math.floor(ctx.random() * 2), many = Math.max(2 * few, 6 + Math.floor(ctx.random() * 3));
  const more = ctx.random() < 0.5 ? 'left' : 'right';
  const count = { [more]: many, [other(more)]: few };
  const v = { more, fewer: other(more), count, left: { left: [], right: [] } };
  for (const side of SIDES) {
    const m = MEADOW[side], n = count[side], cols = Math.min(4, n);
    for (let i = 0; i < n; i++) {
      const col = i % cols, row = Math.floor(i / cols);
      const at = { x: m.x - m.rx + 24 + (cols > 1 ? (col * (2 * m.rx - 48)) / (cols - 1) : m.rx - 24) + (row % 2) * 18, y: m.y - m.ry + 22 + row * 34 };
      await stage.add(flowerId(side, i), flowerPicture(side, i), at, { size: SIZE.flower, layer: 'things' });
      v.left[side].push(flowerId(side, i));
    }
    await stage.add(`meadow-${side}`, '', m, { size: [m.rx, m.ry], layer: 'front' });
  }
  return v;
}
