// The same child twice on the home screen and in the parents' area: a double tap on "Add" sent the form twice.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, save, emptyData, KEY } from '../src/frame/storage.js';
import { newChild, addChild, nameTaken, addPlayTime } from '../src/frame/children.js';

const memoryStore = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
};
const kid = (name, id) => newChild({ name }, { id, now: 1 });

test('adding a child with a name already taken changes nothing', () => {
  let d = addChild(emptyData(), kid('Mia', 'a'));
  d = addChild(d, kid('Mia', 'b'));
  d = addChild(d, kid(' mia ', 'c'));
  assert.deepEqual(d.children.map((c) => c.id), ['a']);
  d = addChild(d, kid('Leo', 'd'));
  assert.equal(d.children.length, 2);
});

test('a name is taken by another child, not by the child being edited', () => {
  const d = addChild(addChild(emptyData(), kid('Mia', 'a')), kid('Leo', 'b'));
  assert.ok(nameTaken(d, 'MIA'));
  assert.ok(!nameTaken(d, 'Mia', 'a'));
  assert.ok(nameTaken(d, 'Leo', 'a'));
  assert.ok(!nameTaken(d, 'Ben'));
});

test('stored twins that never played are dropped when loading; a played twin stays', () => {
  const store = memoryStore();
  const played = addPlayTime({ children: [kid('Mia', 'b')] }, 'b', 60000).children[0];
  save({ ...emptyData(), children: [kid('Mia', 'a'), played, kid('Leo', 'c'), kid('Leo', 'd')] }, store);
  assert.deepEqual(load(store).children.map((c) => c.id), ['b', 'c']);
});

test('twins that both played stay for the parents to choose', () => {
  const store = memoryStore();
  const p1 = addPlayTime({ children: [kid('Mia', 'a')] }, 'a', 1000).children[0];
  const p2 = addPlayTime({ children: [kid('Mia', 'b')] }, 'b', 1000).children[0];
  save({ ...emptyData(), children: [p1, p2] }, store);
  assert.equal(load(store).children.length, 2);
  assert.ok(store.getItem(KEY));
});
