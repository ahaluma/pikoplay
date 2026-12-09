// What every backdrop shares: the grid, the views for a screen, the sky and the meadow. This file does not
// touch the DOM.
//
// All places are in scene units. The content is 20 fields wide and 9 high; a field has the side Q. The view
// fills the screen. At the bottom a bar stays free for cards, thumbs and next.
export const Q = 60;
export const WIDTH = 20, HEIGHT = 9, BAR = 1.35;

// The side of a field in pixels: the largest value at which everything fits in width and height. Pure.
export const fieldSide = (width, height) => Math.min(width / WIDTH, height / HEIGHT);

// The whole content as a focus: [left, top, right, bottom] in fields.
export const WHOLE = [0, 0, WIDTH, HEIGHT];

// The part of the scene for a screen of width × height pixels that shows the focus as big as possible, as
// [x, y, width, height] in scene units. focus: [left, top, right, bottom] in fields, the place of action that
// must show; the bar lies over its bottom. The rest of the screen is filled around it, inside the content where
// the screen allows (the whole content for a focus on everything, as before). Pure.
export function frame(width, height, [left, top, right, bottom] = WHOLE) {
  const k = Math.min(width / (right - left), height / (bottom - top)), w = (width / k) * Q, h = (height / k) * Q;
  const across = WIDTH * Q - w, x = ((left + right) / 2) * Q - w / 2;
  return [across >= 0 ? Math.max(0, Math.min(across, x)) : across / 2, Math.max(bottom * Q - h, Math.min(0, HEIGHT * Q - h)), w, h];
}

// The views of the scene for a screen, each as [x, y, width, height]. bar: the height of the bar in pixels,
// always measured on the whole content, so cards and buttons keep their size when a scene comes closer.
//   focus.wide   the place of action of the scene (default: everything); 'near' is the same
//   focus.<name> a closer view a script rides to with view(name), such as the sandpit
// Pure.
export function views(width, height, focus = {}) {
  const k = fieldSide(width, height), all = frame(width, height, focus.wide ?? WHOLE);
  const named = Object.fromEntries(Object.entries(focus).filter(([n]) => n !== 'wide').map(([n, f]) => [n, frame(width, height, f)]));
  return { ...named, near: all, wide: all, side: k, bar: BAR * k };
}

// The views function of a backdrop with this focus (see views).
export const focused = (focus) => (width, height) => views(width, height, focus);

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
