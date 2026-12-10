// The ladder of a main task (content/model/main-tasks.js, plans/hauptaufgabe-stufen-konzept.md). Pure: everything
// comes in as arguments, nothing is written.
//
// Levels are numbered from the top: 0 is the main task, 1, 2, 3 … the levels below it.
//
// The child's state of a ladder is kept per task type (state.tasks[type]):
//   range    the number range the main task is played in now
//   last     the level the latest visit was solved on (null before the first visit)
//   visits   visits so far
//   mains    visits that started on the main task (every second one, the guest tries it first)
//   low      visits in a row that needed level 2 or lower (two of them take the range one step back)
import { status } from './controller.js';

// The value of an age table [[from age, value], …]: the last row whose age the child has reached; the first row
// without an age.
export function byAge(table, age) {
  if (typeof age !== 'number') return table[0][1];
  return table.reduce((v, [from, x]) => (age >= from ? x : v), table[0][1]);
}

// The model question of a question type in a range: 'N6:recognize' in range 5 is 'N6-5:recognize'. A skill without
// a range (N12) keeps its question. null for a level that is not scored.
export function questionIn(m, type, range) {
  if (!type) return null;
  const [family, perspective] = type.split(':');
  const ranged = `${family}-${range}:${perspective}`;
  if (m.question[ranged]) return ranged;
  return m.question[type] ? type : null;
}

// The skill of the main task in a range: its state decides whether the range is known.
export const mainSkill = (m, task, range) => m.question[questionIn(m, task.main.apply, range)]?.skill ?? null;

// Whether the main task is secure in a range: the latest answers to it, all without going down. Answers after
// going down are recorded for the level they were given on, so they never count here.
export const secureIn = (m, task, knowledge, range) => {
  const s = mainSkill(m, task, range);
  return Boolean(s) && status(m, knowledge, s) === 'secure';
};

// The number range of the next visit: the stored one (or the start of the age), then one step up for every range
// in which the main task is already secure, at most up to the top of the age.
export function rangeOf(m, task, ts = {}, { age = null, knowledge = {} } = {}) {
  const top = byAge(task.top, age);
  const allowed = task.ranges.filter((r) => r <= top);
  let range = ts.range ?? byAge(task.start, age);
  if (!allowed.includes(range)) range = allowed.reduce((v, r) => (r <= range ? r : v), allowed[0]);
  while (secureIn(m, task, knowledge, range) && allowed[allowed.indexOf(range) + 1]) range = allowed[allowed.indexOf(range) + 1];
  return range;
}

// The level the next visit starts on: in the first visit the entry level of the age, then one above the level the
// latest visit was solved on, at most the main task.
export function startLevel(task, ts = {}, age = null) {
  if (ts.last == null) return Math.min(byAge(task.entry, age), task.down.length);
  return Math.max(0, ts.last - 1);
}

// Who does the main task first: the child ('apply'), or, about every second visit on the main task, the guest, and
// the child checks ('check').
export const viewOf = (task, ts = {}) => (task.main.check && (ts.mains ?? 0) % 2 === 1 ? 'check' : 'apply');

// The question of a level in a range (0: the main task in its view).
export function levelQuestion(m, task, level, range, view = 'apply') {
  if (level === 0) return questionIn(m, task.main[view] ?? task.main.apply, range);
  return questionIn(m, task.down[level - 1]?.question, range);
}

// The level that comes as help after a solution on `level` did not fit, or null when there is none below.
export const below = (task, level) => (level < task.down.length ? level + 1 : null);

// Whether a level always ends solved (the lowest, which cannot go wrong).
export const always = (task, level) => level > 0 && Boolean(task.down[level - 1]?.always);

// The variants above the main task this child may get now: old enough, and the main task secure up to `after`.
export function upOf(m, task, { age = null, knowledge = {} } = {}) {
  return (task.up ?? []).filter((u) => typeof age === 'number' && age >= u.age && secureIn(m, task, knowledge, u.after)).map((u) => u.activity ?? u.event);
}

// The plan of a visit on this ladder: range, start level, view, and the question of every level from the start down.
export function taskPlan(m, task, ts = {}, child = {}) {
  const range = rangeOf(m, task, ts, child);
  const start = startLevel(task, ts, child.age);
  const view = start === 0 ? viewOf(task, ts) : 'apply';
  const levels = [];
  for (let l = start; l <= task.down.length; l++) levels.push({ level: l, question: levelQuestion(m, task, l, range, view), always: always(task, l) });
  return { type: task.type, activity: task.activity, range, ranges: task.ranges, start, view, levels, up: upOf(m, task, child) };
}

// The state of the ladder after a visit that started on `p.start` and was solved on `solvedAt`.
export function recordTask(ts = {}, p, solvedAt) {
  const low = solvedAt >= 2 ? (ts.low ?? 0) + 1 : 0;
  let range = p.range;
  const out = { range, last: solvedAt, visits: (ts.visits ?? 0) + 1, mains: (ts.mains ?? 0) + (p.start === 0 ? 1 : 0), low };
  if (low >= 2 && p.ranges) {
    const i = p.ranges.indexOf(range);
    if (i > 0) { range = p.ranges[i - 1]; out.range = range; out.low = 0; }
  }
  return out;
}
