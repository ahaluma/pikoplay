// The controller (docs/controller.md): chooses, from the data model (content/model/), the activity and with it
// the station, the setup, the question and its phrasing. It works from the child's age, the anchor probe and
// the knowledge state (the latest answers per skill), plus what the world remembers. Pure: everything comes in
// as arguments, nothing is written, randomness comes from outside.
//
// Five steps, each simple on its own:
//   1. known           what the child can already do: from age, corrected by anchor probe and knowledge
//   2. goals           what comes next: started skills first, then open skills close to the child's age,
//                      plus one open anchor question per ladder
//   3. rankActivities  the activities (and so the stations) where most goals can come up
//   4. chooseSetup     knob values such that the goals can really be asked in the state tree
//   5. chooseQuestion  in a situation, the question for the child; phrase: how it sounds for its age
//
// The child is the same small object everywhere: { age, anchors, knowledge, countsTo }.
import { allRequired, phrasingsFor } from '../../content/model/index.js';
import stateModels from '../../content/model/states/index.js';
import { tree } from './state-tree.js';
import { newProbe, done, middleStep, recordStep } from './anchor-probe.js';
import { ageGroup } from './age-group.js';
import { RANGES } from './ranges.js';
import { whoAsks, whoClaims } from './cast.js';
import { taskPlan, recordTask, upOf } from './main-task.js';

// Core skills this many years below the child's age count as known without asking.
export const AGE_GAP = 2;
// New goals lie at most this many years above the child's age (if there are none, all open ones count).
export const GOAL_AHEAD = 1;
// This many goals count when ranking activities, the first the most.
export const GOALS = 5;
// What an open anchor question is worth when ranking activities.
export const ANCHOR_WEIGHT = 10;
// How long the memory keeps a knob value (memory entry "knobs").
export const KEEP_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

// The knowledge state: for each skill the latest answers, nothing more.
//   knowledge[skill] = [{ ok: 1|0, p: 'recognize', day: '2026-12-08' }, …]   at most REMEMBER, newest last
// Plus, only where it applies, four marks:
//   two: 1     the question had only two possible answers (yes/no, two cards): guessing succeeds half the time
//   slow: 1    correct, but slow (after the whole time frame)
//   fixed: 1   wrong, but corrected by the child itself
//   rushed: 1  wrong and rushed: faster than half the child's own pace, tapped rather than thought
export const REMEMBER = 8;
// Secure: of the latest four answers at least three correct, on at least two days. If at least half of them
// had only two possible answers, it takes four of five, because guessing succeeds half of the time (pure
// guessing gets three of four in almost every third case). Slow answers do not count as correct.
// New in PikoPlay (review): the counted correct answers must come from at least two perspectives, and one of
// them must be deep (predict, check or apply). A correct answer is not yet understanding.
export const SECURE = { of: 4, correct: 3, days: 2, perspectives: 2 };
export const SECURE_TWO = { of: 5, correct: 4, days: 2, perspectives: 2 };
// Shaky: the latest two real mistakes in a row. Rushed taps do not count, and whoever corrected themselves
// made no real mistake. Then the skill is no longer known.
export const SHAKY = 2;

const zm = Object.fromEntries(stateModels.map((sm) => [sm.activity, sm]));
const pick = (list, random) => list[Math.floor(random() * list.length)];

// ---------- 1. What the child knows

// Lookups per model: requirements and dependants do not change while the model is the same.
const cache = new WeakMap();
function cached(m, kind, id, compute) {
  if (!cache.has(m)) cache.set(m, { req: new Map(), dep: new Map() });
  const c = cache.get(m)[kind];
  if (!c.has(id)) c.set(id, compute());
  return c.get(id);
}
const requiredOf = (m, id) => cached(m, 'req', id, () => allRequired(m, id));
const dependantsOf = (m, id) => cached(m, 'dep', id, () => {
  const out = new Set();
  const open = [id];
  while (open.length) {
    const x = open.pop();
    for (const s of m.skills) if (s.requires.includes(x) && !out.has(s.id)) { out.add(s.id); open.push(s.id); }
  }
  return out;
});

// The state of all anchor ladders; a missing ladder starts fresh. The ladders share steps (Count to 20) and
// build on each other (whoever counts to 10 says the number words to 10). So what one ladder knows holds for
// the other: a step is known when a known step requires it, and not known when it requires an unknown step.
export function anchorState(m, anchors = {}) {
  const raw = Object.fromEntries(m.anchors.map((l) => [l.id, anchors[l.id] ?? newProbe(l)]));
  const yes = new Set(), no = new Set();
  for (const l of m.anchors) {
    for (const s of l.steps.slice(0, raw[l.id].low + 1)) { yes.add(s); for (const r of requiredOf(m, s)) yes.add(r); }
    for (const s of l.steps.slice(raw[l.id].high)) { no.add(s); for (const d of dependantsOf(m, s)) no.add(d); }
  }
  return Object.fromEntries(m.anchors.map((l) => {
    let { low, high } = raw[l.id];
    l.steps.forEach((s, i) => { if (yes.has(s) && i > low && i < high) low = i; });
    l.steps.forEach((s, i) => { if (no.has(s) && i < high && i > low) high = i; });
    return [l.id, { low, high }];
  }));
}

// The step to ask next: of the open steps, the one closest to the child's age (the hardest step the age
// suggests). So the probe starts at the age and moves one step up or down, instead of giving a three-year-old
// Count to 20 at once. Without age it asks the middle.
// countsTo is the parents' optional hint ("counts safely to 10"). It only replaces the start: the probe begins
// at the hardest step in that range. Nothing counts as known because of it; the first answer decides.
export function anchorStep(m, ladder, probe, age = null, countsTo = null) {
  if (done(probe)) return null;
  const rangeOfStep = (s) => m.skill[s].range ?? RANGES.at(-1);
  let at;
  if (RANGES.includes(countsTo)) at = ladder.steps.reduce((i, s, j) => (rangeOfStep(s) <= countsTo ? j : i), 0);
  else if (typeof age === 'number') at = ladder.steps.reduce((i, s, j) => (m.skill[s].age <= age ? j : i), 0);
  else return middleStep(ladder, probe);
  return ladder.steps[Math.min(Math.max(at, probe.low + 1), probe.high - 1)];
}

// How a skill stands: 'new' (no answer), 'secure', 'shaky' or 'practising'.
export function status(m, knowledge = {}, skill) {
  const a = knowledge[skill] ?? [];
  if (!a.length) return 'new';
  const rule = a.slice(-SECURE.of).filter((x) => x.two).length * 2 >= SECURE.of ? SECURE_TWO : SECURE;
  const counted = a.slice(-rule.of).filter((x) => x.ok && !x.slow);
  const perspectives = new Set(counted.map((x) => x.p));
  const deep = [...perspectives].some((p) => m.perspective[p]?.deep);
  if (counted.length >= rule.correct && new Set(counted.map((x) => x.day)).size >= rule.days
    && perspectives.size >= rule.perspectives && deep) return 'secure';
  const real = a.filter((x) => !x.rushed);
  if (real.length >= SHAKY && real.slice(-SHAKY).every((x) => !x.ok && !x.fixed)) return 'shaky';
  return 'practising';
}

// Records an answer in the knowledge state (every scored question, anchor questions too). Returns a new state.
//   how  { slow, fixed, rushed }: how the answer came (see the marks above)
//   level  on a ladder (main-task.js): 0 the main task, 1 … the level below it the answer was given on
export function recordKnowledge(m, knowledge, questionId, correct, day, { slow = false, fixed = false, rushed = false, level = null } = {}) {
  const q = m.question[questionId];
  if (!q) throw new Error(`Unknown question ${questionId}`);
  const entry = { ok: correct ? 1 : 0, p: q.perspective, day };
  if (m.answerForm[q.answer]?.two) entry.two = 1;
  if (correct && slow) entry.slow = 1;
  if (!correct && fixed) entry.fixed = 1;
  if (!correct && rushed) entry.rushed = 1;
  if (typeof level === 'number') entry.lv = level;
  return { ...knowledge, [q.skill]: [...(knowledge[q.skill] ?? []), entry].slice(-REMEMBER) };
}

// An answer to an anchor question moves the probe on. Answers to other questions do not change it.
export function recordAnchor(m, anchors, questionId, correct) {
  const skill = m.question[questionId]?.skill;
  const state = anchorState(m, anchors);
  for (const l of m.anchors) if (l.question[skill] === questionId) state[l.id] = recordStep(l, state[l.id], skill, correct);
  return state;
}

// Records a scored answer of the running game in the child's stored state (state.knowledge, state.anchors).
// Stations always report the model question they asked; there is nothing to translate or guess.
export function recordAnswer(m, state, { question, correct, day, slow = false, fixed = false, rushed = false, level = null }) {
  return {
    ...state,
    knowledge: recordKnowledge(m, state.knowledge ?? {}, question, correct, day, { slow, fixed, rushed, level }),
    anchors: recordAnchor(m, state.anchors ?? {}, question, correct),
  };
}

// Records how a visit on a ladder ended (p.task from plan): solved on level `solvedAt`. The state is kept per task
// type (state.tasks), so the next activity of the same type starts where this one left off.
export function recordTaskVisit(state, task, solvedAt) {
  if (!task) return state;
  const tasks = state.tasks ?? {};
  return { ...state, tasks: { ...tasks, [task.type]: recordTask(tasks[task.type], task, solvedAt) } };
}

// The child as the controller sees it, from the stored state of the game.
export const childOf = (state) => ({
  age: state?.profile?.age ?? null, anchors: state?.anchors ?? {}, knowledge: state?.knowledge ?? {}, countsTo: state?.profile?.countsTo ?? null,
  tasks: state?.tasks ?? {},
});

// What the child knows (a set of skill ids). Three sources, each later one stronger than the earlier:
//   1. Age: core skills at least AGE_GAP years below the age, if their requirements are too.
//   2. Anchor probe: known steps and their requirements are added; unknown steps and all built on them go.
//   3. Knowledge: secure skills and their requirements are added; shaky ones and all built on them go.
export function known(m, { age = null, anchors = {}, knowledge = {} } = {}) {
  const yes = new Set();
  const add = (id) => { yes.add(id); for (const r of requiredOf(m, id)) yes.add(r); };
  const remove = (id) => { yes.delete(id); for (const d of dependantsOf(m, id)) yes.delete(d); };
  if (typeof age === 'number') {
    for (const s of m.skills) if (s.core && s.age <= age - AGE_GAP && s.requires.every((r) => yes.has(r))) yes.add(s.id);
  }
  const probe = anchorState(m, anchors);
  for (const l of m.anchors) l.steps.slice(0, probe[l.id].low + 1).forEach(add);
  for (const l of m.anchors) l.steps.slice(probe[l.id].high).forEach(remove);
  for (const s of Object.keys(knowledge)) if (m.skill[s] && status(m, knowledge, s) === 'secure') add(s);
  for (const s of Object.keys(knowledge)) if (m.skill[s] && status(m, knowledge, s) === 'shaky') remove(s);
  return yes;
}

// ---------- 2. What comes next

// Open: not known yet, but all requirements are.
export function open(m, knows) {
  return m.skills.filter((s) => !knows.has(s.id) && s.requires.every((r) => knows.has(r)));
}

// The goals: open skills. First what the child is already practising, so it stays with it; then new ones,
// youngest age first, at most GOAL_AHEAD years above the child's age; last what is shaky right now, so it
// rests until something new had its turn. Plus the anchor questions: for each ladder whose border is not
// found yet, the question for the next step (anchorStep).
export function goals(m, { age = null, anchors = {}, knowledge = {}, countsTo = null } = {}) {
  const knows = known(m, { age, anchors, knowledge });
  const RANK = { practising: 0, new: 1, shaky: 2 };
  const rank = (s) => RANK[status(m, knowledge, s.id)] ?? 0;
  const all = open(m, knows).sort((a, b) => rank(a) - rank(b) || a.age - b.age || a.id.localeCompare(b.id));
  const near = typeof age === 'number' ? all.filter((s) => status(m, knowledge, s.id) !== 'new' || s.age <= age + GOAL_AHEAD) : all;
  const skills = (near.length ? near : all).map((s) => s.id);
  const probe = anchorState(m, anchors);
  const anchorQuestions = m.anchors.filter((l) => !done(probe[l.id])).map((l) => l.question[anchorStep(m, l, probe[l.id], age, countsTo)]);
  return { knows, skills, anchorQuestions: [...new Set(anchorQuestions)], knowledge };
}

// The questions for a skill: first perspectives in which the child has no correct answer yet, then the easier
// ones (do and recognize before predict and check, apply last).
export function questionsFor(m, skill, knowledge = {}) {
  const succeeded = new Set((knowledge[skill] ?? []).filter((x) => x.ok).map((x) => x.p));
  const value = (q) => (succeeded.has(m.question[q].perspective) ? 10 : 0) + m.perspective[m.question[q].perspective].rank;
  return (m.questionsOf[skill] ?? []).slice().sort((a, b) => value(a) - value(b));
}

// ---------- 3. Which activity, which station

const questionsIn = (a) => new Set(a.events.flatMap((e) => e.questions));

// The value of an activity: anchor questions count a lot, goals by their rank (the first GOALS points, then fewer).
export function activityValue(m, a, g) {
  const inside = questionsIn(a);
  let value = g.anchorQuestions.some((q) => inside.has(q)) ? ANCHOR_WEIGHT : 0;
  g.skills.slice(0, GOALS).forEach((s, i) => { if (questionsFor(m, s, g.knowledge).some((q) => inside.has(q))) value += GOALS - i; });
  return value;
}

// Ranks the activities. stations: where it can go (default: all places). memory.today: stations visited today;
// memory.last: the activity last played per station. Both are avoided while there is something else. On equal
// value: the less visited station, then chance.
export function rankActivities(m, g, { stations = null, memory = {}, random = Math.random } = {}) {
  const allowed = stations ?? m.stations.filter((s) => s.kind === 'place').map((s) => s.id);
  const today = new Set(memory.today ?? []);
  const last = memory.last ?? {};
  const visits = memory.visits ?? {};
  let list = m.activities.filter((a) => allowed.includes(a.station) && zm[a.id]);
  const notToday = list.filter((a) => !today.has(a.station));
  if (notToday.length) list = notToday;
  const notLast = list.filter((a) => last[a.station] !== a.id);
  if (notLast.length) list = notLast;
  return list
    .map((a) => ({ a, value: activityValue(m, a, g), visits: visits[a.station] ?? 0, lot: random() }))
    .sort((x, y) => y.value - x.value || x.visits - y.visits || x.lot - y.lot)
    .map((x) => x.a);
}

// ---------- 4. The setup

// The range it should be about: that of the first anchor question or goal the activity asks. Small numbers
// first (docs/concept.md, "Small numbers first"): a goal without a range of its own (seeing at once, sorting,
// …) is practised in the smallest range, 3, even if the child counts much further. Only a skill marked
// `large` (counting to 20, estimating) takes the largest range in which the child already finds how many.
export function targetRange(m, a, g) {
  const inside = questionsIn(a);
  for (const q of g.anchorQuestions) if (inside.has(q)) return m.skill[m.question[q].skill].range ?? 20;
  const largest = () => [...RANGES].reverse().find((r) => g.knows.has(r === 20 ? 'N21' : `N6-${r}`)) ?? 3;
  for (const s of g.skills) {
    if (!questionsFor(m, s, g.knowledge).some((q) => inside.has(q))) continue;
    const sk = m.skill[s];
    return sk.range ?? (sk.large ? largest() : RANGES[0]);
  }
  return RANGES[0];
}

// Possible values of a learning knob for a range: the numbers that belong to it (up to 5 means 4 or 5), inside
// the station's range, smallest first (small numbers first). If none fits, the nearest value at the edge.
export function valuesFor(k, range) {
  if (k.values) return [k.values.find((v) => typeof v === 'number' && v >= range) ?? k.values.at(-1)];
  const below = RANGES[RANGES.indexOf(range) - 1] ?? 0;
  const from = Math.max(k.from, below + 1), to = Math.min(k.to, range);
  if (from > to) return [range < k.from ? k.from : k.to];
  const mid = Math.round((from + to) / 2);
  return [...new Set([from, mid, to])];
}

// A value the memory still keeps: at most KEEP_DAYS old and inside the range.
function kept(k, entry, now) {
  if (!entry || now - entry.time > KEEP_DAYS * DAY) return undefined;
  const v = entry.value;
  return (k.values ? k.values.includes(v) : v >= k.from && v <= k.to) ? v : undefined;
}

// The questions this setup makes possible in the activity (all paths of the state tree).
export function possibleQuestions(m, a, values) {
  const t = tree(m, zm[a.id], zm[a.id].start(values));
  const out = new Set();
  for (const n of t.nodes.values()) for (const q of n.questions) out.add(q);
  return out;
}

// Sets all knobs of the station:
//   range              the target range (or the next one the station has)
//   learning: true     values in the target range; the state tree decides which makes most goals possible
//   memory: true       otherwise the kept value, if there is one
//   guests             inside the range of station and activity
//   all others         chance inside the range
// Returns { values, range, possible }; possible are the questions this setup allows.
// range: a fixed target range (the ladder of a main task decides it) instead of the one the goals suggest.
export function chooseSetup(m, a, g, { memory = {}, now = 0, random = Math.random, range: wantedRange = null } = {}) {
  const station = m.station[a.station];
  const range = wantedRange ?? targetRange(m, a, g);
  const keep = memory.knobs ?? {};
  const fixed = {}, free = [];
  for (const k of station.setup.knobs) {
    const old = k.memory ? kept(k, keep[`${station.id}.${k.id}`], now) : undefined;
    if (k.id === 'range') fixed.range = k.values.find((v) => v >= range) ?? k.values.at(-1);
    else if (k.learning) free.push({ k, values: valuesFor(k, range) });
    else if (old !== undefined) fixed[k.id] = old;
    else if (k.id === 'guests') {
      const from = Math.max(k.from, a.guests?.[0] ?? k.from), to = Math.min(k.to, a.guests?.[1] ?? k.to);
      fixed.guests = from + Math.floor(random() * (to - from + 1));
    } else fixed[k.id] = k.values ? pick(k.values, random) : k.from + Math.floor(random() * (k.to - k.from + 1));
  }
  // All learning knobs move together: first the smallest value in the range, then the middle, then the largest.
  const wanted = new Set([...g.anchorQuestions, ...g.skills.flatMap((s) => questionsFor(m, s, g.knowledge))]);
  let best = null;
  const n = Math.max(1, ...free.map((x) => x.values.length));
  for (let i = 0; i < n; i++) {
    const values = { ...fixed };
    for (const { k, values: v } of free) values[k.id] = v[Math.min(i, v.length - 1)];
    const possible = possibleQuestions(m, a, values);
    const hits = [...possible].filter((q) => wanted.has(q)).length;
    if (!best || hits > best.hits) best = { values, range: fixed.range ?? range, possible, hits };
  }
  return best;
}

// ---------- All together: the plan for the next visit

// The plan: station, activity, setup and the questions the child should get (anchor questions first, then
// goals), as far as the setup allows them. An activity in which none of the goals is possible is skipped.
//   child   { age, anchors, knowledge, countsTo }
//   memory  { today, last, visits, knobs }
export function plan(m, child = {}, { stations = null, memory = {}, now = 0, random = Math.random } = {}) {
  const g = goals(m, child);
  // Levels up of a main task (the ducks diving) come only from their age and once the main task below is secure.
  const ups = new Set((m.mainTasks ?? []).flatMap((t) => (t.played ? (t.up ?? []).filter((u) => u.activity).map((u) => u.activity) : [])));
  const upNow = new Set((m.mainTasks ?? []).flatMap((t) => upOf(m, t, child)));
  let first = null;
  const ranked = rankActivities(m, g, { stations, memory, random });
  const allowed = ranked.filter((a) => !ups.has(a.id) || upNow.has(a.id));
  for (const a of allowed.length ? allowed : ranked) {
    // An activity with a main task: its ladder decides the level the visit starts on, and, once its station
    // plays the ladder (mt.played), the range too.
    const mt = m.mainTask?.[a.id];
    const task = mt ? taskPlan(m, mt, child.tasks?.[mt.type], child) : null;
    const setup = chooseSetup(m, a, g, { memory, now, random, range: mt?.played ? task.range : null });
    const p = {
      station: a.station, activity: a.id, setup: setup.values, range: setup.range,
      anchorQuestions: g.anchorQuestions.filter((q) => setup.possible.has(q)),
      questions: g.skills.flatMap((s) => questionsFor(m, s, g.knowledge)).filter((q) => setup.possible.has(q)),
      // No fixed number of questions to the child (docs/concept.md, "Not one question after another"): only
      // what the child is learning decides. Every scene asks at most one, and the situation changes in between.
      most: Infinity,
      group: ageGroup(child.age),
    };
    if (task) {
      // The ladder asks its own questions, from the start level down; the plan lists them first.
      p.task = task;
      if (mt.played) p.questions = [...new Set([...task.levels.map((l) => l.question).filter(Boolean), ...p.questions])];
    }
    first ??= p;
    if (p.anchorQuestions.length || p.questions.length) return p;
  }
  return first;
}

// What the world remembers after a visit: the activity per station and the knobs with memory: true.
export function rememberVisit(m, memory, p, now) {
  const knobs = { ...(memory.knobs ?? {}) };
  for (const k of m.station[p.station].setup.knobs) {
    if (k.memory && p.setup[k.id] !== undefined) knobs[`${p.station}.${k.id}`] = { value: p.setup[k.id], time: now };
  }
  return {
    ...memory,
    today: [...(memory.today ?? []), p.station],
    last: { ...(memory.last ?? {}), [p.station]: p.activity },
    visits: { ...(memory.visits ?? {}), [p.station]: (memory.visits?.[p.station] ?? 0) + 1 },
    knobs,
  };
}

// ---------- 5. The question in a situation

// Which question the child gets now. situation: from state-tree.js (the questions possible now).
// asked: the questions the child already had in this visit. None twice; a plan made by hand may cap them (most). An anchor
// question comes first, then the goals in their order. null: this situation belongs to the group.
export function chooseQuestion(p, sit, { asked = [] } = {}) {
  if (asked.length >= (p.most ?? Infinity)) return null;
  const possible = new Set(sit.questions.filter((q) => !asked.includes(q)));
  return p.anchorQuestions.find((q) => possible.has(q)) ?? p.questions.find((q) => possible.has(q)) ?? null;
}

// How the question sounds: one of the equally hard phrasings of the age group (not the one said last), who asks
// and, in check questions, who claims. Both follow from the role (cast.js): Piko asks where she may, and only
// the guest claims. out.claims is null when nobody present may claim (no guest).
//   present  characters in the scene, e.g. ['player', 'piko', 'guest']
//   last     the phrasing of this question type said last (memory, variety)
// own: the station's own wording for the question type, in this language (content/model/index.js, phrasingsFor).
// notAsking: who must not ask (the one the question is about: nobody names themselves).
export function phrase(m, questionId, { group = 'middle', present = ['player', 'piko'], last = null, random = Math.random, language = 'en', own = null, notAsking = null } = {}) {
  const q = m.question[questionId];
  const all = phrasingsFor(q, group, language, own);
  const others = all.filter((s) => s !== last);
  const out = { question: questionId, type: q.type, group, sentence: pick(others.length ? others : all, random) };
  out.asks = whoAsks(q.asks.filter((c) => present.includes(c)), { notAsking });
  if (q.claims) out.claims = whoClaims(q.claims.filter((c) => present.includes(c)));
  return out;
}
