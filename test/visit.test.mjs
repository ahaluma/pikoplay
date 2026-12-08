// The pond played through the visit runner with a fake stage: every event is staged, visits end, the
// controller's limit holds, answers are recorded, and everybody gets a fair share of the talk.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit, fill } from '../src/play/visit.js';
import { STAGE_API } from '../src/stage/script-stage.js';
import script from '../src/stations/pond/feed-ducks.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');
const activity = model.activity['feed-ducks'];

async function run(seed, { age = 3 + (seed % 4), guest = seed % 2 ? 'penguin' : null, answer } = {}) {
  const random = seeded(seed);
  const state = { profile: { age } };
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { random });
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest }, state, day: '2027-01-01', random });
  return { ...r, plan: p, stage };
}

test('every event of feeding the ducks has a scene, and every question type is staged or explained', () => {
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) {
      const type = model.question[q].type;
      assert.ok(scene.questions?.[type] || script.unstaged[type], `${e.id}: ${type} is neither staged nor explained`);
    }
  }
});

test('the fake stage offers exactly what the real stage offers', () => {
  assert.deepEqual(Object.keys(fakeStage()).filter((k) => !['log', 'things'].includes(k)).sort(), [...STAGE_API].sort());
});

test('200 visits end, stay within the limit and record every answer', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed);
    assert.ok(r.asked.length <= r.plan.most, `seed ${seed}: ${r.asked.length} questions`);
    assert.equal(new Set(r.asked).size, r.asked.length, `seed ${seed}: a question twice`);
    const recorded = Object.values(r.state.knowledge ?? {}).reduce((n, list) => n + list.length, 0);
    assert.equal(recorded, r.asked.length, `seed ${seed}: answers not recorded`);
    for (const q of r.asked) asked.add(model.question[q].type);
    // At the end the board is empty and only ducks are left on the water.
    assert.ok(![...r.stage.things.keys()].some((id) => /^(bread|heap|duckling|mother)-/.test(id)), `seed ${seed}: things left over`);
  }
  assert.ok(asked.size >= 5, `only ${[...asked].join(', ')} were asked`);
});

test('nobody leads: the friends other than the player\'s character speak about the same share', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { talk: all } = await run(seed);
    const talk = Object.fromEntries(Object.entries(all).filter(([who]) => who !== 'player'));
    const values = Object.values(talk), mean = values.reduce((a, b) => a + b, 0) / values.length;
    for (const [who, n] of Object.entries(talk)) assert.ok(n <= mean * 1.5 + 2, `seed ${seed}: ${who} speaks ${n} of ${JSON.stringify(all)}`);
  }
});

test('the player\'s character only asks questions or says "Let\'s check." (docs/concept.md)', async () => {
  let asked = 0, checked = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    for (const l of stage.log.filter((x) => x.text && x.character === 'fox')) {
      assert.ok(/\?$/.test(l.text) || l.text === "Let's check.", `seed ${seed}: the player's character said "${l.text}"`);
      if (l.text === "Let's check.") checked += 1; else asked += 1;
    }
  }
  assert.ok(asked > 0 && checked > 0, `asked ${asked}, checked ${checked}`);
});

test('the player\'s character never answers a group question in the child\'s place', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    const lines = stage.log;
    for (let i = 1; i < lines.length; i++) {
      if (/(Yes, that is right|I do not think so|is missing|are missing)/.test(lines[i].text ?? '') && /\?$/.test(lines[i - 1].text ?? '')) {
        assert.notEqual(lines[i].character, 'fox', `seed ${seed}: the player's character answered "${lines[i].text}"`);
      }
    }
  }
});

test('fill puts in the values and speaks of one duck, not one ducks', () => {
  assert.equal(fill('{n} {things} on the pond.', { n: 1, things: 'ducks' }, script.words.en.singular), '1 duck on the pond.');
  assert.equal(fill('{who} says: {k} are hidden.', { who: 'Piko', k: 1 }), 'Piko says: 1 is hidden.');
  assert.throws(() => fill('{n} and {m}', { n: 1 }), /Missing placeholder/);
});
