// The state tree of an activity (docs/model.md#state-models). Walks every path of a state model
// (content/model/states/) and merges states that are the same for the world. Pure: reads data, writes nothing.
//
// The tree describes the world, not who is asked: whether a question goes to the child or to the group is
// decided while playing (at most limit.questions to the child). An answer never branches, because the effect
// of an event never depends on the answer (merge).
import { rangeOf } from './ranges.js';

// The events possible in a state.
export function possibleEvents(sm, s) {
  const inPart = sm.events.filter((e) => e.part === s.part);
  return inPart.filter((e) => e.when(s));
}

// The situation: what is possible, and which model questions can be asked in it, already in the fitting
// number range. A question without a range always fits; Count to 20 (N21) needs range 20.
export function situation(model, sm, s) {
  const events = possibleEvents(sm, s);
  const questions = [];
  for (const e of events) {
    if (e.kind !== 'question') continue;
    const list = model.activity[sm.activity].events.find((x) => x.id === e.id)?.questions ?? [];
    const n = e.number?.(s) ?? null;
    const range = n === null ? null : rangeOf(n);
    for (const q of list) {
      const skill = model.skill[model.question[q].skill];
      const inRange = skill.range === null ? (skill.id !== 'N21' || range === 20) : skill.range === range;
      if (inRange && (sm.fits?.(s, skill) ?? true)) questions.push(q);
    }
  }
  return { events: events.map((e) => e.id), questions };
}

// The successors of a state: [{ event, kind, state }].
export function successors(sm, s) {
  return possibleEvents(sm, s).flatMap((e) => [].concat(e.then(s)).map((n) => ({ event: e.id, kind: e.kind, state: n })));
}

// Walks the tree from a start state, merging over sm.key.
//   nodes   key → { part, questions (situation), events }
//   edges   [{ from, to, event, kind }], without duplicates
//   raw     how many states there would be without merging
export function tree(model, sm, start, { end = 'end' } = {}) {
  const nodes = new Map(), edges = new Map(), raw = new Set();
  const open = [start];
  while (open.length) {
    const s = open.pop();
    const exact = JSON.stringify(s);
    if (raw.has(exact)) continue;
    raw.add(exact);
    const k = sm.key(s);
    const sit = situation(model, sm, s);
    if (!nodes.has(k)) nodes.set(k, { key: k, part: s.part, ...sit, example: s });
    else for (const q of sit.questions) if (!nodes.get(k).questions.includes(q)) nodes.get(k).questions.push(q);
    if (s.part === end) continue;
    for (const n of successors(sm, s)) {
      const nk = sm.key(n.state);
      edges.set(`${k}→${nk}→${n.event}`, { from: k, to: nk, event: n.event, kind: n.kind });
      open.push(n.state);
    }
  }
  return { start: sm.key(start), nodes, edges: [...edges.values()], raw: raw.size };
}

// Checks a tree: no dead end, no circle, every path reaches the end, and no path has more questions than
// sm.mostQuestions (limit). Returns { errors, skills, events, depth, questions }.
export function checkTree(model, sm, t, { end = 'end' } = {}) {
  const errors = [];
  const out = new Map();
  for (const e of t.edges) (out.get(e.from) ?? out.set(e.from, []).get(e.from)).push(e);
  for (const [k, n] of t.nodes) if (n.part !== end && !out.get(k)?.length) errors.push(`${sm.activity}: dead end in ${k}.`);
  const memo = new Map();
  const longest = (k, weight, path = new Set()) => {
    const id = `${k}#${weight.name}`;
    if (memo.has(id)) return memo.get(id);
    if (path.has(k)) { errors.push(`${sm.activity}: circle through ${k}.`); return 0; }
    path.add(k);
    const d = Math.max(0, ...(out.get(k) ?? []).map((e) => weight(e) + longest(e.to, weight, path)));
    path.delete(k);
    memo.set(id, d);
    return d;
  };
  const step = () => 1, question = (e) => (e.kind === 'question' ? 1 : 0);
  const questions = longest(t.start, question);
  if (questions > (sm.mostQuestions ?? Infinity)) errors.push(`${sm.activity}: up to ${questions} questions on one path, allowed are ${sm.mostQuestions}.`);
  const skills = new Set();
  for (const n of t.nodes.values()) for (const q of n.questions) skills.add(model.question[q].skill);
  return { errors, skills, events: new Set(t.edges.map((e) => e.event)), depth: longest(t.start, step), questions };
}

// Checks all state models against the data model: the activity exists, samples lie inside the knobs' ranges,
// every tree has no dead end or circle, every event occurs, every named question can be asked somewhere.
export function checkStateModels(model, stateModels) {
  const errors = [], notes = [];
  const covered = new Set(stateModels.map((sm) => sm.activity));
  for (const a of model.activities) if (!covered.has(a.id)) errors.push(`Activity ${a.id}: no state model.`);
  for (const sm of stateModels) {
    const a = model.activity[sm.activity];
    if (!a) { errors.push(`State model ${sm.activity}: unknown activity.`); continue; }
    const knob = Object.fromEntries(model.station[a.station].setup.knobs.map((k) => [k.id, k]));
    const seen = new Set(), asked = new Set();
    for (const sample of sm.samples) {
      for (const [k, v] of Object.entries(sample)) {
        const kn = knob[k];
        if (!kn) errors.push(`State model ${sm.activity}: knob ${k} is not in the setup.`);
        else if (kn.values ? !kn.values.includes(v) : v < kn.from || v > kn.to) errors.push(`State model ${sm.activity}: ${k} ${v} is outside the setup.`);
      }
      const t = tree(model, sm, sm.start(sample));
      const r = checkTree(model, sm, t);
      errors.push(...r.errors);
      for (const e of r.events) seen.add(e);
      for (const n of t.nodes.values()) for (const q of n.questions) asked.add(q);
    }
    for (const e of a.events) if (!seen.has(e.id)) notes.push(`State model ${sm.activity}: event ${e.id} occurs in no state.`);
    const never = [...new Set(a.events.flatMap((e) => e.questions).filter((q) => !asked.has(q)))];
    if (never.length) notes.push(`State model ${sm.activity}: never possible: ${never.join(', ')}.`);
  }
  return { errors, notes };
}
