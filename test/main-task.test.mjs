// The ladder of a main task (content/model/main-tasks.js, src/core/main-task.js, plans/hauptaufgabe-stufen-konzept.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { model as m, checkMainTasks, buildModel } from '../content/model/index.js';
import { recordKnowledge, plan, recordTaskVisit, recordAnswer } from '../src/core/controller.js';
import { byAge, questionIn, rangeOf, startLevel, viewOf, below, always, taskPlan, recordTask, upOf } from '../src/core/main-task.js';

const ducks = m.mainTask['feed-ducks'];
const fixed = (x) => () => x;
// The main task secure in a range: three of four without going down, on two days, from both views.
const secure = (range) => {
  let k = {};
  for (const [p, day] of [['apply', 'd1'], ['check', 'd1'], ['apply', 'd2']]) k = recordKnowledge(m, k, `N8-same-${range}:${p}`, true, day, { level: 0 });
  return k;
};

test('the model has the pond ladder and the check finds nothing wrong', () => {
  assert.ok(ducks);
  assert.deepEqual(checkMainTasks(m), []);
});

test('age tables: the last row the child has reached', () => {
  assert.equal(byAge(ducks.entry, 3), 2);
  assert.equal(byAge(ducks.entry, 3.9), 2);
  assert.equal(byAge(ducks.entry, 4), 1);
  assert.equal(byAge(ducks.entry, 5.5), 1);
  assert.equal(byAge(ducks.entry, 6), 0);
  assert.equal(byAge(ducks.entry, null), 2);
});

test('question types get the range of the visit', () => {
  assert.equal(questionIn(m, 'N6:recognize', 5), 'N6-5:recognize');
  assert.equal(questionIn(m, 'N12:do', 5), 'N12:do');
  assert.equal(questionIn(m, null, 5), null);
});

test('first visit: the entry level and range of the age', () => {
  assert.equal(startLevel(ducks, {}, 3), 2);
  assert.equal(startLevel(ducks, {}, 4.5), 1);
  assert.equal(startLevel(ducks, {}, 6), 0);
  assert.equal(rangeOf(m, ducks, {}, { age: 3 }), 3);
  assert.equal(rangeOf(m, ducks, {}, { age: 4 }), 3);
  assert.equal(rangeOf(m, ducks, {}, { age: 5 }), 5);
  assert.equal(rangeOf(m, ducks, {}, { age: 6 }), 5);
});

test('climbing: one level above the level the last visit was solved on, at most the main task', () => {
  assert.equal(startLevel(ducks, { last: 2 }, 3), 1);
  assert.equal(startLevel(ducks, { last: 1 }, 3), 0);
  assert.equal(startLevel(ducks, { last: 0 }, 3), 0);
  // solved only after going down to level 3: the next visit starts on level 2
  assert.equal(startLevel(ducks, { last: 3 }, 6), 2);
});

test('fastest way up: three visits at 3, two at 4, at once from 6', () => {
  const visits = (age) => {
    let ts = {}, n = 0;
    while (true) {
      const p = taskPlan(m, ducks, ts, { age });
      n++;
      if (p.start === 0) return n;
      ts = recordTask(ts, p, p.start);
    }
  };
  assert.equal(visits(3), 3);
  assert.equal(visits(4), 2);
  assert.equal(visits(6), 1);
});

test('going down within a visit ends on the lowest level, which cannot go wrong', () => {
  assert.equal(below(ducks, 0), 1);
  assert.equal(below(ducks, 2), 3);
  assert.equal(below(ducks, 3), null);
  assert.equal(always(ducks, 3), true);
  assert.equal(always(ducks, 2), false);
  assert.equal(always(ducks, 0), false);
});

test('the plan lists every level from the start down, with its question in the range', () => {
  const p = taskPlan(m, ducks, {}, { age: 4 });
  assert.equal(p.start, 1);
  assert.deepEqual(p.levels.map((l) => l.question), ['N6-3:recognize', 'N4-3:do', null]);
  const top = taskPlan(m, ducks, {}, { age: 6 });
  assert.deepEqual(top.levels.map((l) => l.level), [0, 1, 2, 3]);
  assert.equal(top.levels[0].question, 'N8-same-5:apply');
});

test('about every second visit on the main task, the guest tries it first', () => {
  assert.equal(viewOf(ducks, { mains: 0 }), 'apply');
  assert.equal(viewOf(ducks, { mains: 1 }), 'check');
  assert.equal(viewOf(ducks, { mains: 2 }), 'apply');
  const p = taskPlan(m, ducks, { last: 0, mains: 1 }, { age: 6 });
  assert.equal(p.view, 'check');
  assert.equal(p.levels[0].question, 'N8-same-5:check');
  // below the main task the child always does it itself
  assert.equal(taskPlan(m, ducks, { last: 2, mains: 1 }, { age: 6 }).view, 'apply');
});

test('the range grows when the main task is secure, up to the top of the age', () => {
  assert.equal(rangeOf(m, ducks, { range: 3 }, { age: 4, knowledge: secure(3) }), 5);
  // at 4 the top is 5, so up to 10 does not come
  assert.equal(rangeOf(m, ducks, { range: 5 }, { age: 4, knowledge: { ...secure(3), ...secure(5) } }), 5);
  assert.equal(rangeOf(m, ducks, { range: 5 }, { age: 5, knowledge: { ...secure(3), ...secure(5) } }), 10);
});

test('answers after going down do not count for the main task', () => {
  let k = {};
  for (const [q, day] of [['N6-3:recognize', 'd1'], ['N4-3:do', 'd1'], ['N6-3:recognize', 'd2']]) k = recordKnowledge(m, k, q, true, day, { level: 1 });
  assert.equal(rangeOf(m, ducks, { range: 3 }, { age: 4, knowledge: k }), 3);
  assert.equal(k['N6-3'][0].lv, 1);
});

test('two visits in a row on level 2 or lower take the range one step back', () => {
  const p = taskPlan(m, ducks, { range: 5, last: 0 }, { age: 5 });
  let ts = recordTask({ range: 5, last: 0 }, p, 2);
  assert.equal(ts.range, 5);
  ts = recordTask(ts, taskPlan(m, ducks, ts, { age: 5 }), 3);
  assert.equal(ts.range, 3);
  assert.equal(ts.low, 0);
});

test('the diving ducks come above the main task from 5, once it is secure up to 5', () => {
  const k = { ...secure(3), ...secure(5) };
  assert.deepEqual(upOf(m, ducks, { age: 5, knowledge: k }), ['dive-ducks']);
  assert.deepEqual(upOf(m, ducks, { age: 4.5, knowledge: k }), []);
  assert.deepEqual(upOf(m, ducks, { age: 5, knowledge: secure(3) }), []);
});

test('the controller plans the pond with its ladder, and the state is kept per task type', () => {
  const child = { age: 3, anchors: {}, knowledge: {}, tasks: {} };
  const p = plan(m, child, { stations: ['pond'], random: fixed(0) });
  assert.equal(p.activity, 'feed-ducks');
  assert.equal(p.task.type, 'one-each');
  assert.equal(p.task.start, 2);
  assert.equal(p.range, 3);
  let state = recordAnswer(m, {}, { question: 'N4-3:do', correct: true, day: 'd1', level: 2 });
  state = recordTaskVisit(state, p.task, 2);
  assert.equal(state.tasks['one-each'].last, 2);
  assert.equal(state.knowledge['N4-3'][0].lv, 2);
  // the next visit starts one level higher
  const next = plan(m, { ...child, knowledge: state.knowledge, tasks: state.tasks }, { stations: ['pond'], random: fixed(0) });
  if (next.task) assert.equal(next.task.start, 1);
});

test('the check finds a level that is not below the main task, and a lowest level that can go wrong', () => {
  const bad = buildModel({
    ...m, mainTasks: [{ ...ducks, down: [{ question: 'N12:do' }, { question: 'N4:do' }] }],
  });
  const errors = checkMainTasks(bad);
  assert.ok(errors.some((e) => /level 1 \(N12:do\) is not below/.test(e)), errors.join('\n'));
  assert.ok(errors.some((e) => /lowest level must always end solved/.test(e)), errors.join('\n'));
  const entry = checkMainTasks(buildModel({ ...m, mainTasks: [{ ...ducks, entry: [[0, 3]] }] }));
  assert.ok(entry.some((e) => /nobody starts on the lowest level/.test(e)), entry.join('\n'));
});
