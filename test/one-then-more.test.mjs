// Somebody comes or goes (decided 9 December 2026, a rule for every station): first one (one more, one fewer),
// later more than one (adding, taking away). Thorough runs through the stations where something comes or goes:
// a question about one more or one fewer always says "one", a question about adding or taking away never has
// only one come or go.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { playVisit } from '../src/play/visit.js';
import { newRun, thoroughPlan, afterVisit } from '../src/core/thorough.js';
import { wantsOne } from '../src/stations/story.js';
import pond from '../src/stations/pond/feed-ducks.js';
import whoComesAlong from '../src/stations/crossroads/who-comes-along.js';
import bakeCake from '../src/stations/home/bake-cake.js';
import layTable from '../src/stations/home/lay-table.js';
import frogPond from '../src/stations/playground/frog-pond.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const SCRIPTS = { 'feed-ducks': pond, 'who-comes-along': whoComesAlong, 'bake-cake': bakeCake, 'lay-table': layTable, 'frog-pond': frogPond };
const ONE = /^N9-(more|fewer)-/, MORE = /^N1[67]-/;
// The events where something comes or goes.
const EVENTS = ['feed-ducks.land', 'who-comes-along.arrives', 'who-comes-along.leaves', 'bake-cake.new-carton', 'bake-cake.crack', 'lay-table.doorbell', 'frog-pond.forward', 'frog-pond.back'];
// Pip's hops name the pad he sits on, which may be the 1: only the questions about one hop are checked there.
const PADS = ['frog-pond.forward', 'frog-pond.back'];

async function answersOf(age, seed) {
  const random = seeded(seed);
  let run = newRun(model, { age, stations: ['pond', 'crossroads', 'home', 'playground'], now: 1 });
  const out = [];
  let p;
  while ((p = thoroughPlan(model, run, { random }))) {
    if (!SCRIPTS[p.activity]) { run = afterVisit(model, run, p, {}, 2); continue; }
    const sm = stateModels.find((s) => s.activity === p.activity);
    const r = await playVisit({ model, sm, plan: p, script: SCRIPTS[p.activity], stage: fakeStage(), cast: { player: 'smiley', guest: p.setup.guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random });
    out.push(...r.state.answers ?? []);
    run = afterVisit(model, run, p, r.state, 2);
    assert.ok(out.length < 5000);
  }
  return out;
}

test('one more and one fewer say one; adding and taking away bring more than one', async () => {
  const seen = { one: 0, more: 0 };
  for (const age of [4, 5, 6]) {
    for (const a of await answersOf(age, age * 7)) {
      if (!EVENTS.includes(a.event)) continue;
      if (ONE.test(a.question)) { seen.one += 1; assert.match(a.text, /\b(one|One|eins|Eins|eine|Eine|einer|ein Ei|ein Blatt)\b/, `${a.question}: ${a.text}`); }
      if (MORE.test(a.question) && !PADS.includes(a.event)) { seen.more += 1; assert.doesNotMatch(a.text, /\b1\b/, `${a.question}: ${a.text}`); }
    }
  }
  assert.ok(seen.one > 0 && seen.more > 0, JSON.stringify(seen));
});

test('the plan decides: the question about one comes first when the plan wants it first', () => {
  const ctx = (questions, asked = []) => ({ model, plan: { questions }, asked });
  assert.equal(wantsOne(ctx(['N9-more-3:recognize', 'N16-3:apply']), 'feed-ducks.land', ['N9-more', 'N9-fewer'], ['N16', 'N17']), true);
  assert.equal(wantsOne(ctx(['N16-3:apply', 'N9-more-3:recognize']), 'feed-ducks.land', ['N9-more', 'N9-fewer'], ['N16', 'N17']), false);
  assert.equal(wantsOne(ctx(['N9-more-3:recognize', 'N16-3:apply'], ['N9-more-3:recognize']), 'feed-ducks.land', ['N9-more', 'N9-fewer'], ['N16', 'N17']), false);
  assert.equal(wantsOne(ctx(['N6-3:recognize']), 'feed-ducks.land', ['N9-more', 'N9-fewer'], ['N16', 'N17']), null);
});
