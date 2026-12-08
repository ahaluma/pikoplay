// Small helpers of the stage: build SVG, read switches from the address, seeded chance, movement.
// Only place, fly and walk touch elements; everything else is pure.
export const NS = 'http://www.w3.org/2000/svg';

export function svg(tag, attrs = {}, inner = '') {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (inner) e.innerHTML = inner;
  return e;
}

// Switches in the address, for development and tests:
//   ?fast   every wait shrinks to 3 %     ?mute   no speech; sentences show in the caption instead
//   ?seed=7 fixed chance                  ?patient  in a fast run, waiting for the player is not shortened
//   ?guest=fox  the guest of the preview, ?guest=none  no guest
export function switches(search = '') {
  const p = new URLSearchParams(search);
  const fast = p.has('fast');
  return {
    fast, tempo: fast ? 0.03 : 1, mute: p.has('mute'), patient: p.has('patient'),
    seed: Number(p.get('seed')) || null, guest: p.get('guest'),
  };
}

// Chance with a fixed start: the same seed gives the same sequence.
export function seeded(seed) {
  let a = Math.abs(Math.floor(seed)) % 2147483647 || 7;
  return () => (a = (a * 16807) % 2147483647) / 2147483647;
}

// The beat of the stage. tempo 1 is real time, 0.03 a fast run. pauses stretches or shortens movements and
// pauses, waiting the time until somebody helps (both may later follow the child's own pace).
// PLAY_SPEED: all movements and pauses run this much faster (1.2 = 20 % faster). The time a child has for an
// action (waiting, hints like the glow and the pointing hand) stays the same: thinkTime().
export const PLAY_SPEED = 1.2;
export const beat = { tempo: 1, pauses: 1, waiting: 1 };
export const duration = (ms) => (ms * beat.tempo * beat.pauses) / PLAY_SPEED;
export const thinkTime = (ms) => ms * beat.tempo * beat.pauses;
export const wait = (ms) => new Promise((r) => setTimeout(r, duration(ms)));

// An element stands at x, y with size s. The values stay on the element, so every movement starts there.
export function place(el, x, y, s = Number(el.dataset.s) || 1) {
  el.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  el.dataset.x = x;
  el.dataset.y = y;
  el.dataset.s = s;
}

export const positionOf = (el) => ({ x: Number(el.dataset.x), y: Number(el.dataset.y), s: Number(el.dataset.s) || 1 });

export async function play(el, frames, options) {
  if (!el.animate) return;
  try {
    await el.animate(frames, options).finished;
  } catch {
    // cancelled: the element is already at its goal
  }
}

// In an arc from here to there. Ends only when the element has arrived.
export async function fly(el, x, y, ms = 700, arc = 120) {
  const { x: x0, y: y0, s } = positionOf(el);
  const mx = (x0 + x) / 2, my = Math.min(y0, y) - arc;
  place(el, x, y, s);
  await play(el, [
    { transform: `translate(${x0}px,${y0}px) scale(${s})` },
    { transform: `translate(${mx}px,${my}px) scale(${s})`, offset: 0.5 },
    { transform: `translate(${x}px,${y}px) scale(${s})` }], { duration: duration(ms), easing: 'ease-in-out' });
}

// Walking: small hops instead of gliding.
export async function walk(el, x, y, ms = 1500) {
  const { x: x0, y: y0, s } = positionOf(el);
  const steps = 12, frames = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    frames.push({ transform: `translate(${x0 + (x - x0) * t}px,${y0 + (y - y0) * t - (i % 2 ? 16 : 0)}px) scale(${s})` });
  }
  place(el, x, y, s);
  await play(el, frames, { duration: duration(ms) });
}

// A short hop on the spot.
export function hop(el) {
  el?.firstElementChild?.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: duration(450) });
}
