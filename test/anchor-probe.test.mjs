import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newProbe, done, middleStep, recordStep } from '../src/core/anchor-probe.js';

const ladder = { steps: ['a', 'b', 'c', 'd'] };

test('the probe narrows the border from the middle', () => {
  let p = newProbe(ladder);
  assert.equal(middleStep(ladder, p), 'c');
  p = recordStep(ladder, p, 'c', false);
  assert.equal(middleStep(ladder, p), 'b');
  p = recordStep(ladder, p, 'b', true);
  assert.ok(done(p));
  assert.deepEqual(p, { low: 1, high: 2 });
  assert.equal(middleStep(ladder, p), null);
});

test('an answer outside the open span changes nothing', () => {
  const p = { low: 1, high: 3 };
  assert.deepEqual(recordStep(ladder, p, 'a', false), p);
  assert.deepEqual(recordStep(ladder, p, 'x', true), p);
});
