// Everything PikoPlay keeps, on this device only (docs/frame.md#storage). One entry in localStorage under
// KEY. Nothing is imported from Eulentour: every child starts fresh.
//
// Pure apart from the store, which comes in as an argument (localStorage in the browser, a fake in tests).
import { cleanChild, MAX_CHILDREN } from './children.js';

export const KEY = 'pikoplay';
export const VERSION = 1;
export const BACKUP_KIND = 'pikoplay-backup';

// language: the website and the parents' area on this device (src/frame/i18n.js); null: the browser's.
export const DEFAULT_SETTINGS = { minutes: 10, language: null };

export function emptyData() {
  return { version: VERSION, children: [], settings: { ...DEFAULT_SETTINGS } };
}

// What is usable in data read from somewhere (storage or a backup file), or null if it is not PikoPlay data.
export function cleanData(data) {
  if (!data || typeof data !== 'object' || data.version !== VERSION || !Array.isArray(data.children)) return null;
  return {
    ...emptyData(),
    children: data.children.map(cleanChild).filter(Boolean).slice(0, MAX_CHILDREN),
    settings: { ...DEFAULT_SETTINGS, ...(data.settings ?? {}) },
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
