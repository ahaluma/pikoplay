// Simulated children play the built activities through the controller, visit after visit, day after day.
// It checks the rules (does a child get questions, does it move on, does the probe find its border), not
// whether real children learn: a simulated child is an assumption, not a measurement.
//
//   node tools/simulate.mjs              a short report for children aged 3 to 6
//   node tools/simulate.mjs --play [--days 7] [--kind learning] [--minutes 10] [--seed 1]
//                                        plays real days for simulated children aged 3 to 6, through every
//                                        station's own script, without pictures (src/frame/sim-day.js), and
//                                        prints a line per day; errors of a station show with their place
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { situation, successors } from '../src/core/state-tree.js';
import { plan, chooseQuestion, recordAnswer, recordTaskVisit, rememberVisit, status, known, anchorState } from '../src/core/controller.js';
import { done } from '../src/core/anchor-probe.js';

const sm = Object.fromEntries(stateModels.map((s) => [s.activity, s]));

// A small seeded random generator, so that runs repeat.
export function seeded(seed = 1) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2 ** 32; };
}

// One visit: walks one path of the activity's state tree and answers the questions the controller chooses.
//   answer(question) => true | false   how the child answers
// stations: the stations the controller may choose from (default: every place).
export function visit(state, memory, { day, now, answer, random, stations = null }) {
  const p = plan(model, { ...childFrom(state) }, { memory, now, random, stations });
  const model_ = sm[p.activity];
  let s = model_.start(p.setup);
  const asked = [];
  // A ladder (content/model/main-tasks.js): from the start level down while the answer does not fit; the lowest
  // level always ends solved.
  if (p.task && model.mainTask[p.activity]?.played) {
    let solvedAt = p.task.levels.at(-1).level;
    for (const lv of p.task.levels) {
      if (!lv.question) { solvedAt = lv.level; break; }
      asked.push(lv.question);
      const ok = answer(lv.question);
      state = recordAnswer(model, state, { question: lv.question, correct: ok, day, level: lv.level });
      if (ok) { solvedAt = lv.level; break; }
    }
    state = recordTaskVisit(state, p.task, solvedAt);
    return { state, memory: rememberVisit(model, memory, p, now), plan: p, asked };
  }
  while (s.part !== 'end') {
    const q = chooseQuestion(p, situation(model, model_, s), { asked });
    if (q) { asked.push(q); state = recordAnswer(model, state, { question: q, correct: answer(q), day }); }
    const next = successors(model_, s);
    s = next[Math.floor(random() * next.length)].state;
  }
  return { state, memory: rememberVisit(model, memory, p, now), plan: p, asked };
}

const childFrom = (state) => ({ age: state.profile.age, anchors: state.anchors ?? {}, knowledge: state.knowledge ?? {}, tasks: state.tasks ?? {} });

// Plays `days` days with `visits` visits each. skill: how likely the child answers correctly (0 to 1).
export function simulate({ age, skill = 0.9, days = 20, visits = 2, seed = 1, stations = null }) {
  const random = seeded(seed);
  let state = { profile: { age } }, memory = {};
  let questions = 0;
  for (let d = 0; d < days; d++) {
    const day = new Date(Date.UTC(2027, 0, 1 + d)).toISOString().slice(0, 10);
    memory = { ...memory, today: [] };
    for (let v = 0; v < visits; v++) {
      const r = visit(state, memory, { day, now: Date.parse(day) + v, answer: () => random() < skill, random, stations });
      ({ state, memory } = r);
      questions += r.asked.length;
    }
  }
  const secure = Object.keys(state.knowledge ?? {}).filter((s) => status(model, state.knowledge, s) === 'secure');
  const probe = anchorState(model, state.anchors);
  return { state, questions, secure, known: known(model, childFrom(state)), anchorsDone: model.anchors.filter((l) => done(probe[l.id])).map((l) => l.id) };
}

// Real days for a simulated child of each age, as a parent's simulation plays them.
async function playDays({ days = 7, kind = 'learning', minutes = 10, seed = 1 }) {
  const { newChild } = await import('../src/frame/children.js');
  const { newSim, simulateDay, daySummary } = await import('../src/frame/sim-day.js');
  for (const age of [3, 4, 5, 6]) {
    const random = seeded(seed);
    let s = newSim(newChild({ name: 'Sim', age, minutes }, { id: `sim${age}`, now: Date.parse('2027-01-04') }), { kind, now: Date.parse('2027-01-04T08:00:00Z') });
    console.log(`age ${age}, ${kind}, ${minutes} minutes a day`);
    for (let d = 0; d < days; d++) {
      s = await simulateDay(model, s, { random });
      const x = daySummary(s.days.at(-1));
      console.log(`  day ${x.n}: ${x.minutes} min, ${x.places.join(' ')}; ${x.fitted} of ${x.questions} answers fitted${x.silent ? `, ${x.silent} without answer` : ''}; ${x.secure} skills secure (+${x.newlySecure}), ${x.practising} practising, ${x.shaky} shaky`);
      for (const e of s.days.at(-1).errors) console.log(`    error in ${e.where}: ${e.error.split('\n')[0]}`);
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}` && process.argv.includes('--play')) {
  const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : fallback; };
  await playDays({ days: Number(arg('days', 7)), kind: arg('kind', 'learning'), minutes: Number(arg('minutes', 10)), seed: Number(arg('seed', 1)) });
} else if (import.meta.url === `file://${process.argv[1]}`) {
  for (const age of [3, 4, 5, 6]) {
    const r = simulate({ age });
    console.log(`age ${age}: ${r.questions} questions in 20 days, ${r.secure.length} skills secure, ${r.known.size} known, anchors done: ${r.anchorsDone.join(', ') || 'none'}`);
  }
}
