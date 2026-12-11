// A parent's simulation of a child's days (src/frame/sim-day.js): on a copy of the child, day after day, as
// the game plays a child's day, without pictures.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import { newChild, addChild, removeChild } from '../src/frame/children.js';
import { emptyData, cleanData, keepSim, simById, simsOf, removeSim, MAX_SIMS } from '../src/frame/storage.js';
import { newSim, simulateDay, daySummary, nextDate, MOST_VISITS } from '../src/frame/sim-day.js';
import { DAY_START, TREEHOUSE } from '../src/stations/index.js';
import { KINDS } from '../src/play/sim-child.js';
import { seeded } from '../tools/simulate.mjs';

const START = Date.parse('2027-01-04T08:00:00Z');
const kid = (age = 4, minutes = 10) => newChild({ name: 'Mia', age, minutes }, { id: `c${age}`, now: START });

async function days(child, n, { kind = 'learning', seed = 1 } = {}) {
  const random = seeded(seed);
  let s = newSim(child, { kind, now: START });
  for (let i = 0; i < n; i++) s = await simulateDay(model, s, { random });
  return s;
}

test('a simulation plays on a copy: the child stays as it was', async () => {
  const child = kid(4);
  const before = JSON.stringify(child);
  const s = await days(child, 2);
  assert.equal(JSON.stringify(child), before);
  assert.equal(s.child, child.id);
  assert.ok(Object.keys(s.state.knowledge ?? {}).length > 0, 'the copy learned nothing');
});

test('every simulated day is a whole day: the morning, at least two places, the goodbye, and the next date', async () => {
  for (const age of [3, 4, 5, 6]) {
    for (const kind of KINDS) {
      const s = await days(kid(age, 10), 3, { kind, seed: age * 7 + KINDS.indexOf(kind) });
      s.days.forEach((d, i) => {
        assert.deepEqual(d.errors, [], `age ${age}, ${kind}, day ${d.n}: ${d.errors.map((e) => `${e.where}: ${e.error}`).join('\n')}`);
        assert.equal(d.date, i ? nextDate(s.days[i - 1].date) : '2027-01-04');
        assert.equal(d.visits[0].station, DAY_START, `age ${age}, ${kind}: the day did not begin at the crossroads`);
        const places = new Set(d.visits.map((v) => v.station).filter((x) => x !== DAY_START && x !== TREEHOUSE));
        assert.ok(places.size >= 2 || d.visits.some((v) => v.station === 'home'), `age ${age}, ${kind}, day ${d.n}: only ${[...places]}`);
        assert.ok(d.visits.length <= MOST_VISITS, `age ${age}, ${kind}: ${d.visits.length} visits`);
        assert.ok(d.answers.length > 0, `age ${age}, ${kind}, day ${d.n}: no question`);
      });
      assert.ok(s.memory.outing.ended, 'the day ended without goodbye');
    }
  }
});

test('a day takes about the play time of the child', async () => {
  const s = await days(kid(5, 10), 5, { seed: 3 });
  for (const d of s.days) {
    // A visit plays to its end, and the day may end early at home.
    assert.ok(d.played < 20 * 60000, `day ${d.n}: ${daySummary(d).minutes} minutes`);
  }
  const long = s.days.filter((d) => d.played >= 9 * 60000).length;
  assert.ok(long >= 2, 'the days are far shorter than the play time');
});

test('over the days skills become secure, more for a child who knows than for one who guesses', async () => {
  const secure = async (kind) => {
    let n = 0;
    for (const seed of [1, 2, 3]) n += (await days(kid(4, 15), 8, { kind, seed })).days.at(-1).secure.length;
    return n;
  };
  const knows = await secure('knows'), guesses = await secure('guesses');
  assert.ok(knows > 0, 'nothing became secure');
  assert.ok(guesses < knows, `${guesses} vs ${knows}`);
});

test('a day summary says how many questions, how many fitted and what became secure', async () => {
  const s = await days(kid(5), 1);
  const sum = daySummary(s.days[0]);
  assert.equal(sum.n, 1);
  assert.equal(sum.questions, s.days[0].answers.length);
  assert.ok(sum.fitted <= sum.questions);
  assert.ok(sum.places.includes(DAY_START));
});

test('simulations are kept with the data, the latest few, and go with their child', async () => {
  const child = kid(4);
  let d = addChild(emptyData(), child);
  const s = await days(child, 1);
  for (let i = 0; i < MAX_SIMS + 2; i++) d = keepSim(d, { ...s, id: `s${i}` });
  assert.equal(d.sims.length, MAX_SIMS);
  assert.equal(simById(d, `s${MAX_SIMS + 1}`).days.length, 1);
  assert.equal(simsOf(d, child.id)[0].id, `s${MAX_SIMS + 1}`);
  const clean = cleanData(JSON.parse(JSON.stringify(d)));
  assert.equal(clean.sims.length, MAX_SIMS);
  assert.equal(cleanData({ ...d, sims: [{ id: 'x' }] }).sims.length, 0);
  assert.equal(removeSim(d, `s${MAX_SIMS + 1}`).sims.length, MAX_SIMS - 1);
  assert.equal(removeChild(d, child.id).sims.length, 0);
});
