import { test } from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { checkStateModels, tree, situation } from '../src/core/state-tree.js';

const ducks = stateModels.find((s) => s.activity === 'feed-ducks');

test('every built activity has a state model without dead ends or circles', () => {
  assert.deepEqual(checkStateModels(model, stateModels), { errors: [], notes: [] });
});

test('merging keeps the tree small', () => {
  // States with the same key are one node. At the mats one may go home or not (an event left out or played); with
  // a key that only looks at the part and the position, both ways meet again.
  const mats = stateModels.find((s) => s.activity === 'slide-mats');
  const slide = { ...mats, key: (s) => [s.part, s.pos].join('|') };
  const t = tree(model, slide, slide.start(slide.samples[1]));
  assert.ok(t.nodes.size < t.raw, `${t.nodes.size} nodes from ${t.raw} states`);
});

test('the situation offers questions only in the fitting number range', () => {
  const s = { ...ducks.start({ ducks: 4, bread: 4 }), part: 'run', order: 0, pos: 0 };
  const sit = situation(model, ducks, s);
  assert.ok(sit.questions.includes('N6-5:recognize'));
  assert.ok(!sit.questions.includes('N6-3:recognize'));
  assert.ok(!sit.questions.includes('N6-10:recognize'));
});

