// The simulated child of a parent's simulation (src/play/sim-child.js) plays every station through the
// stations' own play(), on the quiet stage (src/stations/stage-for.js): every visit ends, a child who knows
// fits far more often than one who guesses, and a learning child gets better with practice.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import { newRun, thoroughPlan, afterVisit } from '../src/core/thorough.js';
import { STATION_IDS, loadStation } from '../src/stations/index.js';
import { newSimChild, simAnswer, chance, choose, KINDS } from '../src/play/sim-child.js';
import { seeded } from '../tools/simulate.mjs';

// Plays every activity of every station once or more, as a thorough run plans them, with a simulated child.
async function playAll(age, kind, seed) {
  const random = seeded(seed);
  const child = newSimChild(kind);
  const answer = simAnswer(model, child, { age, random });
  let run = newRun(model, { age, stations: STATION_IDS, now: 1 });
  let p, visits = 0;
  while ((p = thoroughPlan(model, run, { random }))) {
    const station = await loadStation(p.station);
    assert.ok(station, `${p.station} loads`);
    const r = await station.play({
      root: null, model, plan: p, random, day: '2027-01-04',
      child: { id: 'sim', name: 'Sim', state: { profile: { age, character: 'smiley' } }, memory: {} },
      sim: { quiet: true, answer },
    });
    run = afterVisit(model, run, p, r.state, 2);
    visits += 1;
    assert.ok(visits < 300, 'the run ends');
  }
  return { answers: run.answers, run, child };
}

const share = (answers) => answers.filter((a) => a.correct).length / Math.max(1, answers.length);

test('a simulated child plays every station for every age, and every visit ends', async () => {
  for (const age of [3, 4, 5, 6]) {
    const { answers, run } = await playAll(age, 'learning', age);
    assert.ok(run.finished, `age ${age}: the run did not end`);
    const played = new Set(answers.map((a) => a.activity));
    for (const t of newRun(model, { age, stations: STATION_IDS }).todo.filter((x) => x.wanted.length)) {
      assert.ok(played.has(t.activity), `age ${age}: ${t.activity} asked nothing`);
    }
  }
});

test('a child who knows fits far more often than one who guesses', async () => {
  const knows = await playAll(5, 'knows', 7);
  const guesses = await playAll(5, 'guesses', 7);
  assert.ok(share(knows.answers) > 0.7, `knows: ${share(knows.answers)}`);
  assert.ok(share(guesses.answers) < share(knows.answers) - 0.25, `guesses ${share(guesses.answers)} vs knows ${share(knows.answers)}`);
});

test('a hesitant child sometimes gives no answer, and the visit goes on', async () => {
  const { answers } = await playAll(4, 'hesitant', 3);
  assert.ok(answers.some((a) => a.none), 'never silent');
  assert.ok(answers.some((a) => !a.none), 'always silent');
});

test('a learning child knows what lies below its age, rarely what lies above, and gets better with practice', () => {
  const child = newSimChild('learning');
  const easy = Object.values(model.question).find((q) => model.skill[q.skill].age <= 3);
  const hard = Object.values(model.question).find((q) => model.skill[q.skill].age >= 6);
  assert.ok(chance(model, child, easy.id, 5) > 0.9);
  assert.ok(chance(model, child, hard.id, 4) < 0.3);
  const before = chance(model, child, hard.id, 5);
  child.practice[hard.skill] = 6;
  assert.ok(chance(model, child, hard.id, 5) > before);
  assert.deepEqual(KINDS.includes(newSimChild('nonsense').kind) && newSimChild('nonsense').kind, 'learning');
});

test('a wrong number is mostly one off, and a fitting one is the one that fits', () => {
  const random = seeded(5);
  const spec = { kind: 'number', options: [2, 3, 4, 5, 6, 7], correct: 5 };
  for (let i = 0; i < 20; i++) assert.equal(choose(spec, 'fit', random), 5);
  const wrong = Array.from({ length: 200 }, () => choose(spec, 'miss', random));
  assert.ok(wrong.every((v) => v !== 5));
  assert.ok(wrong.filter((v) => v === 4 || v === 6).length > 120);
  // A choice nobody told the stage the solution of (the signpost) is the child's own.
  const sign = { kind: 'pick', ids: ['sign:a', 'sign:b'] };
  assert.ok(['sign:a', 'sign:b'].includes(choose(sign, 'miss', random)));
});
