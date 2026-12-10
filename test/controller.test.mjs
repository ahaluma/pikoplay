import { test } from 'node:test';
import assert from 'node:assert/strict';
import { model as m } from '../content/model/index.js';
import {
  status, recordKnowledge, recordAnswer, known, goals, anchorStep, anchorState, plan, chooseQuestion, phrase,
  questionsFor, valuesFor, rememberVisit, chooseSetup,
} from '../src/core/controller.js';

const fixed = (x) => () => x;
const answers = (skill, list) => {
  let k = {};
  for (const [q, ok, day, how] of list) k = recordKnowledge(m, k, `${skill}:${q}`, ok, day, how);
  return k;
};

test('secure needs three of four correct on two days', () => {
  const k = answers('N16-5', [['apply', true, 'd1'], ['predict', true, 'd1'], ['apply', true, 'd2']]);
  assert.equal(status(m, k, 'N16-5'), 'secure');
  const oneDay = answers('N16-5', [['apply', true, 'd1'], ['predict', true, 'd1'], ['apply', true, 'd1']]);
  assert.equal(status(m, oneDay, 'N16-5'), 'practising');
});

test('secure needs two perspectives, one of them deep (review fix)', () => {
  const onlyOne = answers('N6-5', [['recognize', true, 'd1'], ['recognize', true, 'd1'], ['recognize', true, 'd2'], ['recognize', true, 'd2']]);
  assert.equal(status(m, onlyOne, 'N6-5'), 'practising');
  const twoShallow = answers('N4-5', [['do', true, 'd1'], ['do', true, 'd2'], ['do', true, 'd2']]);
  assert.equal(status(m, twoShallow, 'N4-5'), 'practising');
  const withDeep = answers('N6-5', [['recognize', true, 'd1'], ['recognize', true, 'd1'], ['apply', true, 'd2']]);
  assert.equal(status(m, withDeep, 'N6-5'), 'secure');
});

test('with two-choice answers it takes four of five', () => {
  const k = answers('N8-fewer-5', [['recognize', true, 'd1'], ['check', true, 'd1'], ['recognize', false, 'd2'], ['check', true, 'd2']]);
  assert.equal(status(m, k, 'N8-fewer-5'), 'practising');
  const more = recordKnowledge(m, k, 'N8-fewer-5:predict', true, 'd3');
  assert.equal(status(m, more, 'N8-fewer-5'), 'secure');
});

test('slow answers do not count, rushed and self-corrected mistakes do not make a skill shaky', () => {
  const slow = answers('N16-5', [['apply', true, 'd1'], ['predict', true, 'd1', { slow: true }], ['apply', true, 'd2']]);
  assert.equal(status(m, slow, 'N16-5'), 'practising');
  const shaky = answers('N16-5', [['apply', false, 'd1'], ['apply', false, 'd1']]);
  assert.equal(status(m, shaky, 'N16-5'), 'shaky');
  const rushed = answers('N16-5', [['apply', false, 'd1'], ['apply', false, 'd1', { rushed: true }]]);
  assert.equal(status(m, rushed, 'N16-5'), 'practising');
  const self = answers('N16-5', [['apply', false, 'd1'], ['apply', false, 'd1', { fixed: true }]]);
  assert.equal(status(m, self, 'N16-5'), 'practising');
});

test('an answer lands on exactly the skill of the question asked (no more/fewer mix-up)', () => {
  const s = recordAnswer(m, {}, { question: 'N8-fewer-5:check', correct: true, day: 'd1' });
  assert.deepEqual(Object.keys(s.knowledge), ['N8-fewer-5']);
  assert.throws(() => recordAnswer(m, {}, { question: 'N8@5', correct: true, day: 'd1' }));
});

test('age assumes core skills two years below; knowledge and anchors correct it both ways', () => {
  const four = known(m, { age: 5 });
  assert.ok(four.has('N1-more') && !four.has('N1-fewer'));
  const probe = { count: { low: -1, high: 0 } };
  assert.ok(!known(m, { age: 6, anchors: probe }).has('N6-3'));
  const shaky = answers('N1-more', [['recognize', false, 'd1'], ['recognize', false, 'd1']]);
  assert.ok(!known(m, { age: 5, knowledge: shaky }).has('N1-more'));
});

test('the anchor probe starts near the age or the parents\' hint', () => {
  const l = m.anchor.count;
  const p = anchorState(m).count;
  assert.equal(anchorStep(m, l, p, 3), 'N6-3');
  assert.equal(anchorStep(m, l, p, 4), 'N6-5');
  assert.equal(anchorStep(m, l, p, 3, 10), 'N6-10');
  assert.equal(anchorStep(m, l, p, null), 'N6-5');
});

test('goals: practising first, then new close to the age; anchor questions alongside', () => {
  const k = answers('N2', [['recognize', true, 'd1']]);
  const g = goals(m, { age: 3, knowledge: k });
  assert.equal(g.skills[0], 'N2');
  assert.ok(g.anchorQuestions.includes('N6-3:recognize'));
  for (const s of g.skills) assert.ok(m.skill[s].age <= 4 || s === 'N2', s);
});

test('questions for a skill: perspectives without a correct answer first', () => {
  const k = answers('N16-5', [['apply', true, 'd1']]);
  const qs = questionsFor(m, 'N16-5', k);
  assert.equal(qs.at(-1), 'N16-5:apply');
  assert.equal(qs[0], 'N16-5:do');
});

test('learning knobs take values of the target range', () => {
  assert.deepEqual(valuesFor({ from: 1, to: 20 }, 5), [4, 5]);
  assert.deepEqual(valuesFor({ from: 1, to: 10 }, 20), [10]);
  assert.deepEqual(valuesFor({ values: [3, 5, 10] }, 4), [5]);
});

test('the controller sets up the pond so that the goals can be asked', () => {
  // Feeding the ducks is a ladder (content/model/main-tasks.js): at 4 it starts on saying the number, up to 3.
  const p = plan(m, { age: 4 }, { stations: ['pond'], random: fixed(0.5) });
  assert.equal(p.activity, 'feed-ducks');
  assert.equal(p.range, 3);
  assert.equal(p.task.start, 1);
  assert.ok(p.setup.ducks >= 2 && p.setup.ducks <= 3, JSON.stringify(p.setup));
  assert.ok(p.anchorQuestions.length + p.questions.length > 0);
  assert.equal(p.group, 'middle');
});

test('the memory keeps knobs believable for a week', () => {
  const a = m.activity['feed-ducks'];
  const g = goals(m, { age: 4 });
  const memory = { knobs: { 'pond.guests': { value: 1, time: 0 } } };
  assert.equal(chooseSetup(m, a, g, { memory, now: 1000, random: fixed(0) }).values.guests, 1);
  const p = plan(m, { age: 4 }, { stations: ['pond'], random: fixed(0.5) });
  const after = rememberVisit(m, {}, p, 5);
  assert.deepEqual(after.today, ['pond']);
  assert.equal(after.last.pond, 'feed-ducks');
  assert.equal(after.knobs['pond.ducks'].value, p.setup.ducks);
});

test('no question twice in a visit, anchors first; a plan made by hand may cap them', () => {
  const p = { most: 2, anchorQuestions: ['N6-5:recognize'], questions: ['N4-5:do', 'N6-5:apply'] };
  const sit = { questions: ['N4-5:do', 'N6-5:recognize', 'N6-5:apply'] };
  assert.equal(chooseQuestion(p, sit), 'N6-5:recognize');
  assert.equal(chooseQuestion(p, sit, { asked: ['N6-5:recognize'] }), 'N4-5:do');
  assert.equal(chooseQuestion(p, sit, { asked: ['a', 'b'] }), null);
});

test('phrase: the sentence fits the age, Piko asks, only the guest claims (by role)', () => {
  const r = phrase(m, 'N16-5:check', { group: 'little', present: ['player', 'piko', 'guest'], random: fixed(0) });
  assert.ok(m.question['N16-5:check'].phrasings.little.includes(r.sentence));
  assert.equal(r.asks, 'piko');
  assert.equal(r.claims, 'guest');
  // The question is about what Piko did: the guest asks.
  assert.equal(phrase(m, 'N6-5:recognize', { present: ['player', 'piko', 'guest'], notAsking: 'piko', random: fixed(0) }).asks, 'guest');
  // Without a guest nobody present may claim: Piko never does.
  const alone = phrase(m, 'N16-5:check', { present: ['player', 'piko'], random: fixed(0) });
  assert.equal(alone.asks, 'piko');
  assert.equal(alone.claims, null);
  const varied = phrase(m, 'N6-5:recognize', { last: m.question['N6-5:recognize'].phrasings.middle[0], random: fixed(0) });
  assert.equal(varied.sentence, m.question['N6-5:recognize'].phrasings.middle[1]);
});
