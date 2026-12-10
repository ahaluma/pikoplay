// A station's lines as they are heard: without pointing marks ({@name}, src/stage/pointer.js), so tests can
// compare them with what the fake stage logs. Strings, lists, objects and functions that return them.
import { plain } from '../../src/stage/pointer.js';

export function heard(v) {
  if (typeof v === 'string') return plain(v);
  if (Array.isArray(v)) return v.map(heard);
  if (typeof v === 'function') return (...a) => heard(v(...a));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, heard(x)]));
  return v;
}
