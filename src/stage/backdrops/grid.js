// What every backdrop shares: the grid, the views for a screen, the sky and the meadow. This file does not
// touch the DOM.
//
// All places are in scene units. The content is 20 fields wide and 9 high; a field has the side Q. The view
// fills the screen. At the bottom a bar stays free for cards, thumbs and next.
export const Q = 60;
export const WIDTH = 20, HEIGHT = 9, BAR = 1.35;

// The side of a field in pixels: the largest value at which everything fits in width and height. Pure.
export const fieldSide = (width, height) => Math.min(width / WIDTH, height / HEIGHT);

// The views of the scene for a screen, each as [x, y, width, height]. 'wide' and 'near' are the same here;
// a backdrop may add closer ones. bar: the height of the bar in pixels. Pure.
export function views(width, height) {
  const k = fieldSide(width, height), w = (width / k) * Q, h = (height / k) * Q;
  const all = [(WIDTH * Q - w) / 2, HEIGHT * Q - h, w, h];
  return { near: all, wide: all, side: k, bar: BAR * k };
}

// A place as { x, y, rx, ry } from fields.
export const cell = (x, y, rx = 0.6, ry = 0.5) => ({ x: x * Q, y: y * Q, rx: rx * Q, ry: ry * Q });

// Flowers on the meadow, the same for the same seed. free(x, y): may a flower stand at this field?
export function flowers(seed, free, size = 1, n = 80, horizon = 1.5 * Q) {
  let s = seed, out = '';
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647, colours = ['#fff', '#ffd23f', '#ff8fb3', '#b48cff'];
  for (let i = 0; i < n; i += 1) {
    const x = (r() * 44 - 12) * Q, y = horizon + 20 + r() * 9 * Q, g = (0.35 + r() * 0.3) * size;
    if (!free(x / Q, y / Q)) continue;
    out += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${g.toFixed(2)})"><path d="M0 0V-18" stroke="#3f8a33" stroke-width="3"/><g fill="${colours[Math.floor(r() * 4)]}"><circle cx="-6" cy="-20" r="6"/><circle cx="6" cy="-20" r="6"/><circle cx="0" cy="-26" r="6"/><circle cx="0" cy="-14" r="6"/></g><circle cx="0" cy="-20" r="4" fill="#f2b23a"/></g>`;
  }
  return out;
}

// Sky with sun and a cloud, hills, and the meadow from the horizon down.
export const sky = (horizon) => `<rect x="-6000" y="-6000" width="12000" height="${horizon + 6000}" fill="url(#sky)"/>
  <circle cx="${3 * Q}" cy="${horizon - 0.6 * Q}" r="${Q}" fill="url(#sun)"/><circle cx="${3 * Q}" cy="${horizon - 0.6 * Q}" r="${Q * 0.45}" fill="#ffd23f"/>
  <g class="cloud"><g fill="#fff" transform="translate(0 ${horizon - 2.4 * Q}) scale(.5)"><ellipse cx="200" cy="120" rx="80" ry="34"/><ellipse cx="250" cy="100" rx="60" ry="40"/><ellipse cx="150" cy="110" rx="50" ry="30"/></g></g>
  <path d="M-6000 ${horizon + 10} Q-300 ${horizon - 60} 300 ${horizon - 14} T1500 ${horizon - 26} T6000 ${horizon} V${horizon + 60} H-6000Z" fill="#a9d98f"/>
  <rect x="-6000" y="${horizon}" width="12000" height="9000" fill="url(#meadow)"/>`;
