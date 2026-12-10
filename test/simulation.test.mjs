import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../tools/simulate.mjs';

test('simulated children of every age get questions and secure skills at the pond', () => {
  for (const age of [3, 4, 5, 6]) {
    const r = simulate({ age, days: 20, stations: ['pond'] });
    // The pond is kept simple: a three-year-old has done most of it within the first week or two.
    assert.ok(r.questions > 10, `age ${age}: ${r.questions} questions`);
    assert.ok(r.secure.length >= 1, `age ${age}: nothing secure`);
    // Feeding the ducks is a ladder (content/model/main-tasks.js): every age reaches the main task within the weeks,
    // and the range grows once it is secure. Whoever solves the main task needs no placement for counting.
    // The range grows only once the main task is secure, so a grown range shows it was reached; the very last
    // visit may still have ended one level lower, when the child needed help that day.
    const ducks = r.state.tasks?.['one-each'];
    assert.ok(ducks?.last <= 1, `age ${age}: the main task was never near (${ducks?.last})`);
    assert.ok(ducks.range >= 5, `age ${age}: the range never grew, so the main task was never secure (${ducks.range})`);
  }
});

// The picnic no longer trains counting on its own (the flow of 10 December 2026: the plates are always three,
// and the tray is counted only from six), so it is played together with the pond, as on a real day.
test('simulated children from four get questions when the picnic is one of their places', () => {
  for (const age of [4, 5, 6]) {
    const r = simulate({ age, days: 20, stations: ['pond', 'picnic'] });
    assert.ok(r.questions > 10, `age ${age}: ${r.questions} questions`);
  }
});

test('a child that only guesses becomes secure far less often', () => {
  const total = (skill) => Array.from({ length: 10 }, (_, i) => simulate({ age: 4, skill, days: 20, seed: i + 1 }).secure.length).reduce((a, b) => a + b);
  const guessing = total(0.5), sure = total(0.95);
  assert.ok(guessing < sure * 0.7, `${guessing} vs ${sure}`);
});
