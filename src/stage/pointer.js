// The pointer: every character points at what it is talking about, in its own colour, so the child sees what
// "this one" and "that one" mean and who says it (docs/stage.md#the-pointer). A dotted arc runs from the
// speaker's head to the thing, a small tip at its end, and a ring with a light fill lies around the thing.
//
// It is never golden and never a hand: gold (glow, ring) and the pointing hand stay the sign for "you may tap
// or move this". The pointer only says "I mean this".
//
// Pure: no DOM. The stage (src/stage/stage.js) puts the shape into the scene.

// One colour per character. Smiley points in black like its sunglasses: yellow would look like the tap help.
export const POINTER_COLOUR = {
  piko: '#7c4dff',
  polarbear: '#2f8fd8',
  bear: '#6b3e1f',
  kangaroo: '#139b96',
  dino: '#2e9e44',
  unicorn: '#e255a8',
  fox: '#e0561b',
  hare: '#a8703c',
  cat: '#6f7378',
  squirrel: '#a8321c',
  hedgehog: '#6f7d1f',
  penguin: '#1f3c88',
  frog: '#8ccf3f',
  mouse: '#9aa3ad',
  smiley: '#222222',
};

// The colours of the tap help (css/stage.css: --ring, --gold). No pointer may look like them.
export const TAP_COLOURS = ['#ffd23f', '#f2b23a'];

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
// How far two colours lie apart, plain distance in RGB (0 the same, about 441 black to white).
export function colourDistance(a, b) {
  const [p, q] = [rgb(a), rgb(b)];
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}

// The way of the pointer, in stage units. from: the speaker's head { x, y, rx, ry }; to: the thing
// { x, y, rx, ry }. The arc leaves the head on the side of the thing, rises a little and ends just above the
// ring, so it never covers the thing itself.
export function pointerPath(from, to) {
  const side = Math.sign(to.x - from.x) || 1;
  const start = { x: from.x + side * (from.rx ?? 30) * 0.6, y: from.y };
  const ring = { rx: (to.rx ?? 30) + 20, ry: (to.ry ?? 30) + 16 };
  const end = { x: to.x, y: to.y - ring.ry - 6 };
  const far = Math.hypot(end.x - start.x, end.y - start.y);
  const bend = { x: (start.x + end.x) / 2, y: Math.min(start.y, end.y) - Math.min(160, far * 0.3) };
  return { start, end, bend, ring };
}

// The pointer as SVG text. A white seam under every line keeps it visible on grass, water and wood.
export function pointerShape(from, to, colour) {
  const { start, end, bend, ring } = pointerPath(from, to);
  const arc = `M${r(start.x)} ${r(start.y)} Q${r(bend.x)} ${r(bend.y)} ${r(end.x)} ${r(end.y - 16)}`;
  const tip = `M${r(end.x - 14)} ${r(end.y - 20)} L${r(end.x)} ${r(end.y)} L${r(end.x + 14)} ${r(end.y - 20)}Z`;
  const oval = `cx="${r(to.x)}" cy="${r(to.y)}" rx="${r(ring.rx)}" ry="${r(ring.ry)}"`;
  return `<path class="pointer-arc" d="${arc}" stroke="#fff" stroke-width="11" stroke-dasharray="2 16" stroke-linecap="round" fill="none"/>`
    + `<path class="pointer-arc" d="${arc}" stroke="${colour}" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round" fill="none"/>`
    + `<ellipse ${oval} fill="${colour}" fill-opacity=".14" stroke="#fff" stroke-width="10"/>`
    + `<ellipse ${oval} fill="none" stroke="${colour}" stroke-width="6"/>`
    + `<path d="${tip}" fill="${colour}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
}

const r = (n) => Math.round(n * 10) / 10;

// ---------- Pointing in time with the words
//
// A line marks where it points: {@a} before the words that mean the thing, for example
// "{@long}This one is long, and {@short}this one is short." The mark is never spoken. From a mark on, the
// speaker's pointer stands on that thing; the script says which thing each name means
// (ctx.say(role, text, { at: { long: id, short: id } })). The speaker speaks the line piece by piece, because
// the word boundaries of the device voice are unreliable on iPhone and iPad.
const MARK = /\{@(\w+)\}/g;

// The line without its marks, as it is heard and shown in the caption.
export const plain = (text) => String(text).replace(MARK, '').replace(/ {2,}/g, ' ').trim();

// The line in pieces: [{ text, at }], at the name of the thing pointed at while the piece is spoken, or null
// before the first mark. Pieces without words are left out.
export function pieces(text) {
  const out = [];
  let at = null, from = 0;
  const s = String(text);
  for (const m of s.matchAll(MARK)) {
    out.push({ text: s.slice(from, m.index), at });
    at = m[1];
    from = m.index + m[0].length;
  }
  out.push({ text: s.slice(from), at });
  return out.map((p) => ({ ...p, text: p.text.trim() })).filter((p) => /\p{L}|\p{N}/u.test(p.text));
}

// The names a line points at, in order.
export const marks = (text) => [...String(text).matchAll(MARK)].map((m) => m[1]);

// A line with a word that points at a thing and no mark: the language's grammar names those words
// (content/lang/<code>/grammar.js, pointing). tools/check.mjs lists such lines, so no place is forgotten.
export const needsMark = (text, pointing) => Boolean(pointing?.test(plain(text))) && marks(text).length === 0;
