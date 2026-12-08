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

test('feeding: the waiting ducks stand in a row at the bank, and a fed duck swims out, clear of that row', async () => {
  const { atBank, AT_BANK, OUT_AGAIN, water, GAP } = await import('../src/stations/pond/scene.js');
  for (let n = 1; n <= 10; n++) {
    const row = atBank(n);
    assert.equal(row.length, n);
    assert.ok(row.every((p) => p.y === AT_BANK && p.x >= 100 && p.x <= 1430), `row of ${n} on the water`);
    for (let i = 1; i < n; i++) assert.ok(row[i].x - row[i - 1].x >= 120, `row of ${n}: room between the ducks`);
    for (const p of water(n, n, row, OUT_AGAIN)) assert.ok(p.y >= OUT_AGAIN && p.y - AT_BANK >= GAP * 0.7, 'fed ducks are away from the bank');
  }
});
