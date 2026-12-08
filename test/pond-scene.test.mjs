// Ducks on the pond keep space between them, also when more land later (src/stations/pond/scene.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { water, farOut, SIZE } from '../src/stations/pond/scene.js';

const closest = (ps) => {
  let d = Infinity;
  for (let i = 0; i < ps.length; i++) for (let j = 0; j < i; j++) d = Math.min(d, Math.hypot(ps[i].x - ps[j].x, ps[i].y - ps[j].y));
  return d;
};
const width = SIZE.duck[0] * 2;

test('ducks are spread over the pond with room between them', () => {
  for (let n = 2; n <= 12; n++) {
    for (let seed = 1; seed <= 20; seed++) {
      const ps = water(n, seed);
      assert.equal(ps.length, n);
      assert.ok(closest(ps) >= width * 1.1, `${n} ducks, seed ${seed}: only ${Math.round(closest(ps))} apart`);
    }
  }
});

test('ducks that land later find room away from the others', () => {
  for (let n = 2; n <= 10; n++) {
    const here = water(n, n);
    const all = [...here, ...water(2, n + 5, here)];
    assert.ok(closest(all) >= width, `${n} + 2 ducks: only ${Math.round(closest(all))} apart`);
  }
});

test('ducks leaving swim side by side, without covering each other', () => {
  for (let n = 1; n <= 12; n++) assert.ok(n === 1 || closest(farOut(n)) >= width, `${n}`);
});
