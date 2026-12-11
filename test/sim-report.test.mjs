// The report of a parent's simulation (src/frame/sim-report.js): day by day, in words.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import { newChild } from '../src/frame/children.js';
import { newSim, simulateDay } from '../src/frame/sim-day.js';
import { simReport } from '../src/frame/sim-report.js';
import { stationName } from '../src/frame/model-text.js';
import { seeded } from '../tools/simulate.mjs';

test('the report lists every simulated day with its places, its answers and what became secure', async () => {
  const random = seeded(2);
  let s = newSim(newChild({ name: 'Mia', age: 5, minutes: 10 }, { id: 'c1', now: 0 }), { kind: 'knows', now: Date.parse('2027-01-04T08:00:00Z') });
  for (let i = 0; i < 4; i++) s = await simulateDay(model, s, { random });
  const r = simReport(model, s);
  assert.equal(r.name, 'Mia');
  assert.equal(r.kind, 'knows');
  assert.deepEqual(r.days.map((d) => d.n), [1, 2, 3, 4]);
  for (const [i, d] of r.days.entries()) {
    assert.ok(d.places.includes(stationName(model, 'crossroads')));
    assert.equal(d.answers.length, s.days[i].answers.length);
    assert.equal(d.newlySecure.length, s.days[i].newlySecure.length);
    for (const a of d.answers) {
      assert.equal(typeof a.text, 'string');
      assert.ok(a.skill && !a.skill.includes(':'), `skill without a name: ${a.skill}`);
    }
  }
});
