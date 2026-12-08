// The report of a thorough run (src/core/thorough.js, docs/frame.md#playing-it-yourself): what a parent who
// played the stations themselves sees afterwards, built like the learning report of a child (report.js), by
// skill. Each question shows the sentence that was said, the answer and whether it fitted, in words, never
// as a score. Pure apart from the language that holds.
import { notReached } from '../core/thorough.js';
import { skillName, activityTip, stationName } from './model-text.js';

// { age, started, finished, asked, skills, notReached, places }
//   skills      [{ skill, name, how, answers }] in the order they first came up; how: 'fits' (every answer
//               fitted), 'mixed', 'not' (none fitted), 'none' (nothing answered)
//               answers: [{ text, value, expected, correct, slow, none, perspective }]
//   notReached  [{ skill, name, perspectives }] wanted but never asked: the station could not stage them for
//               this age, or the story did not get there. While the run is open: still to come.
//   places      [{ station, name, tip }] the stations played, with the everyday idea of each activity
export function runReport(m, run) {
  const bySkill = new Map();
  for (const x of run.answers) {
    const q = m.question[x.question];
    if (!q) continue;
    if (!bySkill.has(q.skill)) bySkill.set(q.skill, []);
    bySkill.get(q.skill).push({ text: x.text, value: x.value, expected: x.expected, correct: x.correct, slow: x.slow, none: x.none, perspective: q.perspective });
  }
  const how = (answers) => {
    const given = answers.filter((a) => !a.none);
    if (!given.length) return 'none';
    if (given.every((a) => a.correct)) return 'fits';
    return given.some((a) => a.correct) ? 'mixed' : 'not';
  };
  const skills = [...bySkill].map(([skill, answers]) => ({ skill, name: skillName(m, skill), how: how(answers), answers }));
  const missing = new Map();
  for (const { question } of notReached(run)) {
    const q = m.question[question];
    if (!q || bySkill.has(q.skill) && bySkill.get(q.skill).some((a) => a.perspective === q.perspective)) continue;
    if (!missing.has(q.skill)) missing.set(q.skill, new Set());
    missing.get(q.skill).add(q.perspective);
  }
  const played = [...new Set(run.answers.map((x) => x.activity).filter((a) => m.activity[a]))];
  const places = played.map((a) => ({ station: m.activity[a].station, name: stationName(m, m.activity[a].station), tip: activityTip(m, a) }));
  return {
    age: run.age, started: run.started, finished: run.finished, asked: run.answers.length,
    skills,
    notReached: [...missing].map(([skill, ps]) => ({ skill, name: skillName(m, skill), perspectives: [...ps] })),
    places,
  };
}
