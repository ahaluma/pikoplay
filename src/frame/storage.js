// Everything PikoPlay keeps, on this device only (docs/frame.md#storage). One entry in localStorage under
// KEY: { version, children, settings, runs, sims }. Nothing is imported from Eulentour: every child starts fresh.
//
// Pure apart from the store, which comes in as an argument (localStorage in the browser, a fake in tests).
import { cleanChild, withoutTwins, MAX_CHILDREN } from './children.js';

export const KEY = 'pikoplay';
export const VERSION = 1;
export const BACKUP_KIND = 'pikoplay-backup';

// language: the website and the parents' area on this device (src/frame/i18n.js); null: the browser's.
export const DEFAULT_SETTINGS = { minutes: 10, language: null };

// The thorough runs parents played themselves (src/core/thorough.js), the latest MAX_RUNS, oldest first.
export const MAX_RUNS = 5;
// The parents' simulations of a child (src/frame/sim-day.js), the latest MAX_SIMS, oldest first.
export const MAX_SIMS = 5;

export function emptyData() {
  return { version: VERSION, children: [], settings: { ...DEFAULT_SETTINGS }, runs: [], sims: [] };
}

// A run as stored, or null if it is not one.
export function cleanRun(r) {
  if (!r || typeof r !== 'object' || typeof r.id !== 'string' || typeof r.age !== 'number') return null;
  if (!Array.isArray(r.todo) || !Array.isArray(r.answers) || !Array.isArray(r.stations)) return null;
  return r;
}

// The data with a run added or replaced (by id); only the latest MAX_RUNS stay.
export function keepRun(data, run) {
  const others = (data.runs ?? []).filter((r) => r.id !== run.id);
  return { ...data, runs: [...others, run].slice(-MAX_RUNS) };
}

export function removeRun(data, id) {
  return { ...data, runs: (data.runs ?? []).filter((r) => r.id !== id) };
}

export const runById = (data, id) => (data.runs ?? []).find((r) => r.id === id) ?? null;

// A simulation as stored, or null if it is not one.
export function cleanSim(s) {
  if (!s || typeof s !== 'object' || typeof s.id !== 'string' || typeof s.child !== 'string') return null;
  if (!s.state?.profile || !Array.isArray(s.days) || !s.sim || typeof s.date !== 'string') return null;
  return s;
}

// The data with a simulation added or replaced (by id); only the latest MAX_SIMS stay.
export function keepSim(data, sim) {
  const others = (data.sims ?? []).filter((s) => s.id !== sim.id);
  return { ...data, sims: [...others, sim].slice(-MAX_SIMS) };
}

export function removeSim(data, id) {
  return { ...data, sims: (data.sims ?? []).filter((s) => s.id !== id) };
}

export const simById = (data, id) => (data.sims ?? []).find((s) => s.id === id) ?? null;
// The simulations of one child, newest first.
export const simsOf = (data, child) => (data.sims ?? []).filter((s) => s.child === child).reverse();

// What is usable in data read from somewhere (storage or a backup file), or null if it is not PikoPlay data.
export function cleanData(data) {
  if (!data || typeof data !== 'object' || data.version !== VERSION || !Array.isArray(data.children)) return null;
  return {
    ...emptyData(),
    children: withoutTwins(data.children.map(cleanChild).filter(Boolean)).slice(0, MAX_CHILDREN),
    settings: { ...DEFAULT_SETTINGS, ...(data.settings ?? {}) },
    runs: (Array.isArray(data.runs) ? data.runs : []).map(cleanRun).filter(Boolean).slice(-MAX_RUNS),
    sims: (Array.isArray(data.sims) ? data.sims : []).map(cleanSim).filter(Boolean).slice(-MAX_SIMS),
  };
}

// Loads the data. Unreadable data is kept under `${KEY}-unreadable` before the game starts fresh, so a parent
// or a developer can still look at it.
export function load(store = globalThis.localStorage) {
  let text = null;
  try {
    text = store.getItem(KEY);
    if (text == null) return emptyData();
    const data = cleanData(JSON.parse(text));
    if (data) return data;
  } catch {
    // unreadable: kept below
  }
  try { store.setItem(`${KEY}-unreadable`, text); } catch { /* no room: the game goes on */ }
  return emptyData();
}

export function save(data, store = globalThis.localStorage) {
  try {
    store.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false; // private mode or full: the game goes on but remembers nothing
  }
}

// Changes the stored data in one step: reads it fresh, so two open tabs (game and parents' area) do not
// overwrite each other's children.
export function update(change, store = globalThis.localStorage) {
  const data = change(load(store));
  save(data, store);
  return data;
}

// "Delete everything": every key PikoPlay wrote on this device.
export function clearAll(store = globalThis.localStorage) {
  for (const k of [KEY, `${KEY}-unreadable`]) {
    try { store.removeItem(k); } catch { /* nothing there */ }
  }
}

// ---------- Backup as a file. The browser can empty its storage (Safari after some weeks without a visit,
// "clear browsing data"). A file survives that and moves to a new device.

export function backupText(data, now = new Date()) {
  return JSON.stringify({ kind: BACKUP_KIND, saved: now.toISOString(), data });
}

export function backupName(data, now = new Date()) {
  const names = data.children.map((c) => c.name.replace(/[^\p{L}\p{N}-]/gu, '')).filter(Boolean).join('-');
  return `pikoplay-${names || 'backup'}-${now.toISOString().slice(0, 10)}.json`;
}

// Reads a backup file. null if it is not from PikoPlay or holds no child.
export function readBackup(text) {
  try {
    const file = JSON.parse(text);
    if (file?.kind !== BACKUP_KIND) return null;
    const data = cleanData(file.data);
    return data?.children.length ? data : null;
  } catch {
    return null;
  }
}
