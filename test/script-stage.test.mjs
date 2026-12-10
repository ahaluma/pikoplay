// The script stage on the real stage behaves like the fake stage of the tests where scripts rely on it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ScriptStage } from '../src/stage/script-stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';

test('where() of a thing that is not on the stage is undefined, on the real and on the fake stage', () => {
  // Scripts add a place only once: `if (!ctx.stage.where?.('rail')) await ctx.stage.add('rail', …)`. On the real
  // stage this threw, and the pretzels, the pasture, the mats, the ice-cream van, laying the table and tidying the
  // treehouse stopped right after their first lines (10 December 2026).
  const real = new ScriptStage({}, { backdrop: null, toStage: (p) => p });
  assert.equal(real.where('rail'), undefined);
  assert.equal(fakeStage().where('rail'), undefined);
  real.things.set('rail', { at: { x: 1, y: 2 } });
  assert.deepEqual(real.where('rail'), { x: 1, y: 2 });
});
