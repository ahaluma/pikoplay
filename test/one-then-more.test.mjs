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
import bakeCake from '../src/stations/home/bake-cake.js';
import layTable from '../src/stations/home/lay-table.js';
import frogPond from '../src/stations/playground/frog-pond.js';
import meadow from '../src/stations/pasture/meadow.js';
import { SLIDE_SCRIPTS } from '../src/stations/playground/queue-slide.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const SCRIPTS = { 'feed-ducks': pond, 'bake-cake': bakeCake, 'lay-table': layTable, 'frog-pond': frogPond, meadow, 'slide-mats': SLIDE_SCRIPTS['slide-mats'] };
const HELP = ['Is that right?', 'What do you think?', 'Am I right?', 'Stimmt das?', 'Was meinst du?', 'Hab ich recht?'];
const ONE = /^N9-(more|fewer)-/, MORE = /^N1[67]-/;
// The events where something comes or goes.
const EVENTS = ['slide-mats.come', 'slide-mats.go', 'meadow.several-come', 'meadow.several-go'];

async function answersOf(age, seed) {
  const random = seeded(seed);
  let run = newRun(model, { age, stations: ['pond', 'crossroads', 'home', 'playground', 'pasture'], now: 1 });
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
      // The guest's own claim is said before, and the child is asked only for help ("Is that right?").
      if (HELP.includes(a.text)) continue;
      if (ONE.test(a.question)) { seen.one += 1; assert.match(a.text, /\b(one|One|eins|Eins|eine|Eine|einer|ein Ei|ein Blatt)\b/, `${a.question}: ${a.text}`); }
      // At the meadow the animals there before may be one ("There was 1 cow, and 3 more came."): there only "1 more"
      // must not be said.
      const one = a.event.startsWith('meadow.') ? /\b(1|one) (more|fewer)\b|\b(1|One) (came|went|joined|left)\b/ : /\b1\b/;
      if (MORE.test(a.question)) { seen.more += 1; assert.doesNotMatch(a.text, one, `${a.question}: ${a.text}`); }
    }
  }
  assert.ok(seen.one > 0 && seen.more > 0, JSON.stringify(seen));
});

test('the plan decides: the question about one comes first when the plan wants it first', () => {
  // No event of the model holds both one more and adding since hopping forward at the frog pond was struck, so a
  // small model of its own: one scene with both.
  const own = { activity: { hop: { events: [{ id: 'hop.forward', questions: ['N9-more-5:predict', 'N16-5:predict'] }] } } };
  const ctx = (questions, asked = []) => ({ model: own, plan: { questions }, asked });
  assert.equal(wantsOne(ctx(['N9-more-5:predict', 'N16-5:predict']), 'hop.forward', ['N9-more', 'N9-fewer'], ['N16', 'N17']), true);
  assert.equal(wantsOne(ctx(['N16-5:predict', 'N9-more-5:predict']), 'hop.forward', ['N9-more', 'N9-fewer'], ['N16', 'N17']), false);
  assert.equal(wantsOne(ctx(['N9-more-5:predict', 'N16-5:predict'], ['N9-more-5:predict']), 'hop.forward', ['N9-more', 'N9-fewer'], ['N16', 'N17']), false);
  assert.equal(wantsOne(ctx(['N6-3:recognize']), 'hop.forward', ['N9-more', 'N9-fewer'], ['N16', 'N17']), null);
});
