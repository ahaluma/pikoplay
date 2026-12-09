// Helpers for the story lines of a station (docs/stations.md, "The story around the questions"). A station's
// lines.js holds, per language, strings, lists (one is picked), tables by age group, functions of numbers and
// conversations. These helpers pick and say them. New stations use them; the pond still has its own copy.
import { language, SOURCE } from '../core/languages.js';

// The next simpler age group, for a table that has no line for the child's group.
const SIMPLER = { school: 'big', big: 'middle', middle: 'little' };

// The lines of a station in the language that holds.
export const linesFor = (LINES) => LINES[language()] ?? LINES[SOURCE];

// {Look|Look}: the form for one listener or several. {guest}, {visitor}, ...: values from `vars`.
export function fillLine(ctx, t, vars = {}) {
  return t
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_, one, more) => (ctx.roles.length > 2 ? more : one))
    .replace(/\{(\w+)\}/g, (all, k) => (vars[k] === undefined ? all : String(vars[k])));
}

// A story line: a string, a list or a table by age group.
export function text(ctx, LINES, key, vars = {}) {
  return lineOf(ctx, linesFor(LINES)[key], vars, key);
}
// The same for a line given itself (a string, a list or a table by age group), not by its key.
export function lineOf(ctx, v, vars = {}, key = '') {
  if (v && !Array.isArray(v) && typeof v === 'object') {
    let g = ctx.plan.group ?? 'middle';
    while (g && !v[g]) g = SIMPLER[g];
    v = v[g] ?? v.middle;
  }
  if (Array.isArray(v)) v = ctx.pick(v);
  if (typeof v !== 'string') throw new Error(`No story line ${key}`);
  return fillLine(ctx, v, vars);
}

// A short conversation: a list of turns [slot, line]. Slots: 'a' the given friend, 'b' another friend ('b?' is
// left out when there is none, and 'b' is then 'a' again), 'p' the player's character (which only asks), and
// any other slot the name of a role in the scene ('guest', 'visitor'). except: roles that are not 'b'.
export async function talk(ctx, LINES, key, { a = ctx.friend(), vars = {}, except = [] } = {}) {
  const b = ctx.roles.filter((r) => r !== 'player' && r !== a && !except.includes(r))[0] ?? null;
  for (const [slot, line] of ctx.pick(linesFor(LINES)[key])) {
    if (slot === 'b?' && !b) continue;
    const who = slot === 'p' ? 'player' : slot === 'a' ? a : slot === 'b' || slot === 'b?' ? b ?? a : slot;
    await ctx.say(who, fillLine(ctx, line, vars));
  }
}

// Three number cards around n, never below `min`; where n sits among them comes from `shift`.
export function numberCards(n, shift, { min = 0, max = 20 } = {}) {
  let start = Math.max(min, n - shift);
  if (start + 2 > max) start = Math.max(min, max - 2);
  return [start, start + 1, start + 2];
}

// Somebody comes or goes (decided 9 December 2026, a rule for every station): first one (one more, one fewer),
// later more than one (adding, taking away). wantsOne(ctx, event, one, many) says which the child's plan wants
// first among the questions of the event still open: true for one of the families `one` (such as ['N9-more']),
// false for one of `many` (['N16']), null when it wants none of them. The controller puts the questions in order
// (a child practising one more gets that question, not adding).
export function wantsOne(ctx, event, one, many) {
  const own = ctx.model.activity[event.split('.')[0]]?.events.find((e) => e.id === event)?.questions ?? [];
  const of = (q, families) => families.some((f) => q.startsWith(`${f}-`) || q.startsWith(`${f}:`));
  const first = (ctx.plan.questions ?? []).find((q) => own.includes(q) && !ctx.asked?.includes(q) && (of(q, one) || of(q, many)));
  return first ? of(first, one) : null;
}
// How many come or go: 1 when the child practises one more, otherwise `more` (2 or more), at most `most`.
export function oneOrMore(ctx, event, one, many, more = 2, most = more) {
  const w = wantsOne(ctx, event, one, many);
  const k = w === true ? 1 : w === false ? more : ctx.random() < 0.5 ? 1 : more;
  return Math.max(1, Math.min(k, most));
}
