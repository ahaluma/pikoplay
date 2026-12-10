// The thorough run (docs/frame.md#playing-it-yourself): a parent plays the stations themselves, for a chosen
// age, until every question that age can get has been asked once. No play time, no question limit per visit,
// and nothing counts for any child. Afterwards the parents' area shows a report of the run.
//
// Pure, like the controller: everything comes in as arguments, randomness comes from outside. It reads only
// the data model and the state models, so every station that is registered takes part by itself.
//
// A run:
//   { id, age, stations, started, finished, todo, answers }
//   todo     [{ station, activity, wanted, missed, visits }]  wanted: question ids not asked yet in this run;
//            missed: { question: visits that aimed at it and did not get to ask it }
//   answers  [{ question, text, correct, value, expected, none, slow, activity, day }]  every answer, in order
import stateModels from '../../content/model/states/index.js';
import { chooseSetup, possibleQuestions, valuesFor, GOAL_AHEAD } from './controller.js';
import { RANGES } from './ranges.js';
import { ageGroup } from './age-group.js';

// Some questions come only on some paths (a check after an answer that did not fit) or not at all for an age
// (ducks landing before five). A question is given up after this many visits that aimed at it in vain, and an
// activity is done when every wanted question was asked or given up, or after this many visits in all.
export const MISSES = 3;
export const MOST_VISITS = 15;

const hasStates = new Set(stateModels.map((sm) => sm.activity));

// The questions an activity can ask a child of this age: every question of its events whose skill starts at
// most GOAL_AHEAD years above the age, every number range included, smallest skills first.
export function wantedQuestions(m, activity, age) {
  const a = m.activity[activity];
  const all = [...new Set(a.events.flatMap((e) => e.questions))];
  const skill = (q) => m.skill[m.question[q].skill];
  return all
    .filter((q) => skill(q).age <= age + GOAL_AHEAD)
    .sort((x, y) => skill(x).age - skill(y).age || (skill(x).range ?? 0) - (skill(y).range ?? 0));
}

// A new run over the given stations (registered ones, in their order) for a child of this age.
export function newRun(m, { age, stations, now = Date.now(), id = `r${now.toString(36)}` }) {
  const todo = [];
  for (const station of stations) {
    for (const a of m.activities.filter((x) => x.station === station && hasStates.has(x.id))) {
      todo.push({ station, activity: a.id, wanted: wantedQuestions(m, a.id, age), missed: {}, visits: 0 });
    }
  }
  return { id, age, stations: [...stations], started: now, finished: null, todo, answers: [] };
}

// The questions of an activity still worth aiming at: not asked and not given up, those missed least first.
const aims = (t) => t.wanted.filter((q) => (t.missed[q] ?? 0) < MISSES)
  .map((q, i) => [q, (t.missed[q] ?? 0) * 1000 + i]).sort((x, y) => x[1] - y[1]).map(([q]) => q);
const open = (t) => t.visits < MOST_VISITS && aims(t).length > 0;

// The activity that comes next, or null when the run is through. stations: only among these (the places behind
// the sign chosen at the signpost, when the run is played as a day).
export const nextActivity = (run, stations = null) => run.todo.find((t) => open(t) && (!stations || stations.includes(t.station))) ?? null;

// The stations that still have a question to ask in the run.
export const openStations = (run) => [...new Set(run.todo.filter(open).map((t) => t.station))];

// How many questions are still open in the run (for the counter between visits).
export const openCount = (run) => run.todo.filter(open).reduce((n, t) => n + aims(t).length, 0);

// The plan for the next visit, in the controller's format (plan() in controller.js), or null when the run is
// through. The setup is chosen so that most of the questions still wanted become possible, smallest numbers
// first; every one of them may be asked (no limit), and the visit prefers the events that can ask them
// (thorough: true, src/play/visit.js). stations: only an activity of these.
export function thoroughPlan(m, run, { memory = {}, now = 0, random = Math.random, stations = null } = {}) {
  const t = nextActivity(run, stations);
  if (!t) return null;
  const a = m.activity[t.activity];
  const wanted = aims(t);
  const skills = [...new Set(wanted.map((q) => m.question[q].skill))];
  // Setups to choose from: every number range, each with the learning knobs at their smallest, middle and
  // largest value in it (valuesFor); the other knobs as the controller sets them. The setup is aimed at the
  // first wanted question one of them makes possible, and among those it takes the one that makes most wanted
  // questions possible. A question no setup makes possible is given up after the visit (unreachable).
  const base = chooseSetup(m, a, { knows: new Set(), anchorQuestions: [], skills, knowledge: {} }, { memory, now, random });
  const knobs = m.station[a.station].setup.knobs;
  const ranges = knobs.find((k) => k.id === 'range')?.values ?? RANGES;
  const candidates = [];
  for (const r of ranges) {
    for (let i = 0; i < 3; i++) {
      const values = { ...base.values };
      for (const k of knobs) {
        if (k.id === 'range') values.range = r;
        else if (k.learning) { const v = valuesFor(k, r); values[k.id] = v[Math.min(i, v.length - 1)]; }
      }
      candidates.push({ values, range: r, possible: possibleQuestions(m, a, values) });
    }
  }
  const lead = wanted.find((q) => candidates.some((c) => c.possible.has(q)));
  const unreachable = wanted.filter((q) => !candidates.some((c) => c.possible.has(q)));
  const hits = (c) => wanted.filter((q) => c.possible.has(q)).length;
  const setup = lead
    ? candidates.filter((c) => c.possible.has(lead)).reduce((best, c) => (hits(c) > hits(best) ? c : best))
    : base;
  return {
    station: t.station, activity: t.activity, setup: setup.values, range: setup.range,
    anchorQuestions: [],
    questions: wanted.filter((q) => setup.possible.has(q)),
    most: Infinity,
    group: ageGroup(run.age),
    thorough: true,
    unreachable,
  };
}

// The run after a visit of the plan's activity. visit: { answers, events } as the station's returned state
// holds them (playVisit records both in a thorough run): every answer, and the events that were played.
// A question counts as asked once it was put to the player, answered or not.
//
// A miss is a wanted question the visit had its chance for and did not ask: none of its events came up (the
// story went another way, or the station leaves the event out for this age), or one came up and asked nothing
// or something that stood behind it in the plan. One that only lost its turn to a question before it in the
// plan is not missed: one event asks one question.
export function afterVisit(m, run, p, { answers = [], events = [] } = {}, now = Date.now()) {
  const asked = new Set(answers.map((x) => x.question));
  const at = new Map(answers.filter((x) => x.event).map((x) => [x.event, p.questions.indexOf(x.question)]));
  const eventsOf = (q) => m.activity[p.activity].events.filter((e) => e.questions.includes(q)).map((e) => e.id);
  const missedNow = (q, i) => {
    const played = eventsOf(q).filter((e) => events.includes(e));
    return !played.length || played.some((e) => !at.has(e) || at.get(e) < 0 || at.get(e) > i);
  };
  const todo = run.todo.map((t) => {
    if (t.activity !== p.activity) return t;
    const wanted = t.wanted.filter((q) => !asked.has(q));
    const missed = { ...t.missed };
    p.questions.forEach((q, i) => { if (!asked.has(q) && missedNow(q, i)) missed[q] = (missed[q] ?? 0) + 1; });
    for (const q of p.unreachable ?? []) if (!asked.has(q)) missed[q] = MISSES;
    return { ...t, wanted, missed, visits: t.visits + 1 };
  });
  const next = { ...run, todo, answers: [...run.answers, ...answers.map((x) => ({ ...x, activity: p.activity }))] };
  return nextActivity(next) ? next : { ...next, finished: now };
}

// The questions that were wanted but never came (the station could not stage them for this age).
export const notReached = (run) => run.todo.flatMap((t) => t.wanted.map((q) => ({ question: q, activity: t.activity })));
