// The report of a parent's simulation (src/frame/sim-day.js, docs/frame.md#simulation): day by day, what the
// simulated child met, how it answered and how its skills went. In words, never as a score. Pure apart from the
// language that holds.
import { skillName, stationName } from './model-text.js';
import { daySummary } from './sim-day.js';

// { name, kind, started, days }
//   days  [{ n, date, minutes, places, questions, fitted, silent, errors, secure, practising, shaky,
//            newlySecure, answers }]   places and newlySecure as names; answers as the run report has them
//            ({ text, value, expected, correct, slow, none, skill }), in the order they came
export function simReport(m, sim) {
  return {
    name: sim.name, kind: sim.kind, started: sim.started,
    days: sim.days.map((day) => {
      const x = daySummary(day);
      return {
        ...x,
        places: x.places.map((s) => stationName(m, s)),
        newlySecure: day.newlySecure.map((s) => skillName(m, s)),
        answers: day.answers.map((a) => ({
          text: a.text, value: a.value, expected: a.expected, correct: a.correct, slow: a.slow, none: a.none,
          skill: skillName(m, m.question[a.question]?.skill),
        })),
      };
    }),
  };
}
