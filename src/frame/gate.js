// The parents' gate (docs/frame.md#parents-gate): a written multiplication that small children do not read
// or solve and adults solve at once. Once solved, the parents' area stays open for a few minutes in this
// browser tab session. Pure apart from the store (sessionStorage), which comes in as an argument.
export const OPEN_MS = 5 * 60 * 1000;
const KEY = 'pikoplay.gate';

// Two numbers from 3 to 9: quick in the head, without the easy rows of 1 and 2. random gives [0, 1).
export function gateTask(random = Math.random) {
  const a = 3 + Math.floor(random() * 7), b = 3 + Math.floor(random() * 7);
  return { a, b, answer: a * b };
}

// Only digits count.
export const solves = (task, input) => /\d/.test(String(input ?? '')) && Number(String(input).replace(/\D/g, '')) === task.answer;

export function isOpen(store = globalThis.sessionStorage, now = Date.now()) {
  try { return Number(store.getItem(KEY)) > now; } catch { return false; }
}

export function open(store = globalThis.sessionStorage, now = Date.now()) {
  try { store.setItem(KEY, String(now + OPEN_MS)); } catch { /* the gate asks again next time */ }
}

export function close(store = globalThis.sessionStorage) {
  try { store.removeItem(KEY); } catch { /* nothing to close */ }
}
