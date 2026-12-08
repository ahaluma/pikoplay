import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../tools/simulate.mjs';

test('simulated children of every age get questions and secure skills at the pond', () => {
  for (const age of [3, 4, 5, 6]) {
    const r = simulate({ age, days: 20, stations: ['pond'] });
    // The pond is kept simple: a three-year-old has done most of it within the first week or two.
    assert.ok(r.questions > 10, `age ${age}: ${r.questions} questions`);
    assert.ok(r.secure.length >= 1, `age ${age}: nothing secure`);
    assert.ok(r.anchorsDone.includes('count'), `age ${age}: counting border not found`);
  }
});

test('simulated children from four get questions at the picnic', () => {
  for (const age of [4, 5, 6]) {
    const r = simulate({ age, days: 20, stations: ['picnic'] });
    assert.ok(r.questions > 10, `age ${age}: ${r.questions} questions`);
  }
});

test('a child that only guesses becomes secure far less often', () => {
  const total = (skill) => Array.from({ length: 10 }, (_, i) => simulate({ age: 4, skill, days: 20, seed: i + 1 }).secure.length).reduce((a, b) => a + b);
  const guessing = total(0.5), sure = total(0.95);
  assert.ok(guessing < sure * 0.7, `${guessing} vs ${sure}`);
});
