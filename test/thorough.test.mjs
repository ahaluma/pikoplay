// A parent plays it themselves (src/core/thorough.js): every question the chosen age can get comes up, there
// is no question limit, nothing is kept for any child, and the report lists what came up by skill.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { playVisit } from '../src/play/visit.js';
import { newRun, thoroughPlan, afterVisit, notReached, openCount, wantedQuestions, MOST_VISITS } from '../src/core/thorough.js';
import { runReport } from '../src/frame/run-report.js';
import { emptyData, keepRun, cleanData, MAX_RUNS } from '../src/frame/storage.js';
import { STATION_IDS } from '../src/stations/index.js';
import pond from '../src/stations/pond/feed-ducks.js';
import diveDucks from '../src/stations/pond/dive-ducks.js';
import shareCrumbs from '../src/stations/pond/share-crumbs.js';
import pickFlowers from '../src/stations/pond/pick-flowers.js';
import shareSnack from '../src/stations/picnic/share-snack.js';
import pourJuice from '../src/stations/picnic/pour-juice.js';
import pretzels from '../src/stations/crossroads/pretzels.js';
import whoComesAlong from '../src/stations/crossroads/who-comes-along.js';
import wayToMill from '../src/stations/crossroads/way-to-mill.js';
import mendRailing from '../src/stations/brook/mend-railing.js';
import mendFloor from '../src/stations/brook/mend-floor.js';
import railingBundles from '../src/stations/brook/railing-bundles.js';
import { SLIDE_SCRIPTS } from '../src/stations/playground/queue-slide.js';
import { VAN_SCRIPTS } from '../src/stations/playground/ice-cream-van.js';
import frogPond from '../src/stations/playground/frog-pond.js';
import { SEESAW_SCRIPTS } from '../src/stations/playground/seesaw-sandpit.js';
import bakeCake from '../src/stations/home/bake-cake.js';
import layTable from '../src/stations/home/lay-table.js';
import tidyRoom from '../src/stations/home/tidy-room.js';
import hideSeek from '../src/stations/home/hide-seek.js';
import shapeBox from '../src/stations/home/shape-box.js';
import buildStairs from '../src/stations/home/build-stairs.js';
import softShapes from '../src/stations/home/soft-shapes.js';
import softPatterns from '../src/stations/home/soft-patterns.js';
import crossDitch from '../src/stations/pond/cross-ditch.js';
import meadow, { allThere } from '../src/stations/pasture/meadow.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { layout as crossroadsLayout } from '../src/stage/backdrops/crossroads.js';
import { layout as pondLayout } from '../src/stage/backdrops/pond.js';
import { layout as ditchLayout } from '../src/stage/backdrops/ditch.js';
import { layout as meadowLayout } from '../src/stage/backdrops/meadow.js';
import { layout as picnicLayout } from '../src/stage/backdrops/picnic.js';
import { layout as brookLayout } from '../src/stage/backdrops/brook.js';
import { layout as playgroundLayout } from '../src/stage/backdrops/playground.js';
import { layout as homeLayout } from '../src/stage/backdrops/home.js';
import { layout as treehouseLayout } from '../src/stage/backdrops/treehouse.js';
import { seeded } from '../tools/simulate.mjs';

import tidyTreehouse from '../src/stations/treehouse/tidy-treehouse.js';
import bakeOrder from '../src/stations/home/bake-order.js';
import laySpoons from '../src/stations/home/lay-spoons.js';
import playTreehouse from '../src/stations/treehouse/play-treehouse.js';
const SCRIPTS = { 'tidy-treehouse': tidyTreehouse, 'play-treehouse': playTreehouse, 'feed-ducks': pond, 'dive-ducks': diveDucks, 'share-crumbs': shareCrumbs, 'pick-flowers': pickFlowers, 'share-snack': shareSnack, 'pour-juice': pourJuice, pretzels, 'who-comes-along': whoComesAlong, 'way-to-mill': wayToMill, 'mend-railing': mendRailing, 'mend-floor': mendFloor, 'railing-bundles': railingBundles, ...SLIDE_SCRIPTS, ...VAN_SCRIPTS, 'frog-pond': frogPond, ...SEESAW_SCRIPTS, 'bake-order': bakeOrder, 'bake-cake': bakeCake, 'lay-table': layTable, 'lay-spoons': laySpoons, 'tidy-room': tidyRoom, 'hide-seek': hideSeek, 'shape-box': shapeBox, 'build-stairs': buildStairs, 'soft-shapes': softShapes, 'soft-patterns': softPatterns, 'cross-ditch': crossDitch, meadow, 'all-there': allThere };

// The seats of the backdrop each activity plays on (the stations' index.js), so a character without a seat
// fails here as it does on the real stage.
const ROOM = { 'bake-order': 'kitchen', 'bake-cake': 'kitchen', 'lay-table': 'dining', 'lay-spoons': 'dining', 'tidy-room': 'bedroom', 'hide-seek': 'bedroom', 'shape-box': 'bedroom', 'build-stairs': 'jumping', 'soft-shapes': 'jumping', 'soft-patterns': 'jumping' };
const BY_STATION = { crossroads: crossroadsLayout, pasture: meadowLayout, picnic: picnicLayout, brook: brookLayout, playground: playgroundLayout, treehouse: treehouseLayout };
export function seatsOf(activity) {
  if (ROOM[activity]) return homeLayout(ROOM[activity]).seats;
  if (['pick-flowers', 'cross-ditch'].includes(activity)) return ditchLayout().seats;
  const station = model.activity[activity].station;
  return (station === 'pond' ? pondLayout : BY_STATION[station])().seats;
}

// A player who answers by chance, as a parent trying things out might.
const chance = (random) => (spec, first) => {
  if (['number', 'picture'].includes(spec.kind) && spec.options?.length) {
    const o = spec.options[Math.floor(random() * spec.options.length)];
    return o?.value ?? o;
  }
  if (spec.kind === 'yesno') return random() < 0.5;
  return first(spec);
};

async function playRun(age, seed, stations = STATION_IDS) {
  const random = seeded(seed);
  let run = newRun(model, { age, stations, now: 1 });
  const plans = [], said = [];
  let p;
  while ((p = thoroughPlan(model, run, { random }))) {
    plans.push(p);
    const sm = stateModels.find((s) => s.activity === p.activity);
    const stage = fakeStage({ answer: chance(random), seats: seatsOf(p.activity) });
    const r = await playVisit({ model, sm, plan: p, script: SCRIPTS[p.activity], stage, cast: { player: 'smiley', guest: p.setup.guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random });
    run = afterVisit(model, run, p, r.state, 2);
    said.push(...stage.log.filter((l) => l.text).map((l) => ({ ...l, activity: p.activity })));
    assert.ok(plans.length < 200, 'the run ends');
  }
  return { run, plans, said };
}

test('a run wants only questions of its activities, for skills at most a year above the age', () => {
  for (const age of [3, 4, 5, 6]) {
    const run = newRun(model, { age, stations: STATION_IDS });
    for (const t of run.todo) {
      const inside = new Set(model.activity[t.activity].events.flatMap((e) => e.questions));
      for (const q of t.wanted) {
        assert.ok(inside.has(q), `${q} is not asked in ${t.activity}`);
        assert.ok(model.skill[model.question[q].skill].age <= age + 1, `${q} is too far ahead for ${age}`);
      }
    }
  }
  assert.ok(wantedQuestions(model, 'feed-ducks', 6).length > wantedQuestions(model, 'feed-ducks', 3).length);
});

test('a run has no question limit, and every plan aims at questions still wanted', async () => {
  const { plans } = await playRun(5, 3);
  for (const p of plans) {
    assert.equal(p.most, Infinity);
    assert.equal(p.thorough, true);
  }
});

test('a run ends for every age, plays every registered place, and asks most of what the age can get', async () => {
  for (const age of [3, 4, 5, 6]) {
    const { run } = await playRun(age, age * 11);
    assert.ok(run.finished, `age ${age}: the run is not finished`);
    assert.equal(openCount(run), 0);
    for (const t of run.todo) assert.ok(t.visits <= MOST_VISITS);
    const asked = new Set(run.answers.map((a) => a.question));
    const wanted = run.todo.reduce((n, t) => n + t.wanted.length, 0) + asked.size;
    const withQuestions = newRun(model, { age, stations: STATION_IDS }).todo.filter((t) => t.wanted.length).map((t) => t.activity);
    assert.deepEqual([...new Set(run.answers.map((a) => a.activity))].sort(), withQuestions.sort(), `age ${age}: not every activity was played`);
    // What cannot come (ducks landing before five, a check that only follows an answer that did not fit) is
    // listed in the report as not reached; the rest comes. Since one more and adding share a scene (one comes
    // first, later more, 9 December 2026), a scene like the ducks landing holds more questions, so a little less
    // of it comes within the visits of a run.
    assert.ok(asked.size / wanted >= (age < 5 ? 0.6 : 0.67), `age ${age}: only ${asked.size} of ${wanted} questions came up`);
    assert.equal(asked.size + notReached(run).length, wanted);
  }
});

test('every answer of a run is recorded with the sentence that was said', async () => {
  const { run } = await playRun(4, 5, ['pond']);
  assert.ok(run.answers.length > 0);
  for (const a of run.answers) {
    assert.ok(model.question[a.question], a.question);
    assert.equal(typeof a.text, 'string');
    assert.ok(a.text.length > 0);
    assert.equal(typeof a.correct, 'boolean');
  }
});

test('the report sorts the answers by skill and says in words how they fitted', async () => {
  const { run } = await playRun(5, 8, ['pond']);
  const r = runReport(model, run);
  assert.equal(r.asked, run.answers.length);
  assert.equal(r.skills.reduce((n, s) => n + s.answers.length, 0), run.answers.length);
  for (const s of r.skills) assert.ok(['fits', 'mixed', 'not', 'none'].includes(s.how));
  assert.ok(r.places.some((p) => p.station === 'pond' && p.tip));
  for (const s of r.notReached) assert.ok(!r.skills.some((x) => x.skill === s.skill && x.answers.some((a) => s.perspectives.includes(a.perspective))));
});

test('runs are kept apart from the children, at most five, and survive a reload', () => {
  let d = emptyData();
  for (let i = 0; i < MAX_RUNS + 2; i++) d = keepRun(d, newRun(model, { age: 4, stations: ['pond'], id: `r${i}` }));
  assert.equal(d.runs.length, MAX_RUNS);
  assert.equal(d.runs.at(-1).id, `r${MAX_RUNS + 1}`);
  assert.deepEqual(d.children, []);
  assert.deepEqual(cleanData(JSON.parse(JSON.stringify(d))).runs.map((r) => r.id), d.runs.map((r) => r.id));
  assert.deepEqual(cleanData({ version: 1, children: [] }).runs, []);
});

test('a run starts each ladder on its main task, so the problem comes before the help below it', async () => {
  // A plan made by hand starts on the highest level whose question it lists. It started on the first one listed,
  // the help ("Count the ducks."), so the main task with 5 and 10 came only after six visits of help alone.
  for (const seed of [1, 2, 3]) {
    const { run } = await playRun(6, seed, ['pond']);
    const ducks = run.answers.filter((a) => a.activity === 'feed-ducks');
    for (const range of [3, 5, 10]) {
      const first = ducks.find((a) => new RegExp(`-${range}:`).test(a.question));
      assert.match(first?.question ?? '', /^N8-same-/, `seed ${seed}, range ${range}: the first question was ${first?.question}`);
    }
  }
});

test('nobody asks the group: the player\'s character asks no maths, and nobody but the player agrees or doubts', async () => {
  // What does not go to the child, Piko does aloud; a claim of the guest is tried out (decided 10 December 2026).
  // Before, the player's character asked "The hare says 6 are left. Is that right?" and Piko said "Yes, that's right."
  for (const age of [3, 6]) {
    const { said } = await playRun(age, age * 7);
    for (const l of said) {
      if (l.character === 'smiley') continue;
      assert.ok(!/that's right|I think so too|stimmt|finde ich auch/i.test(l.text), `${l.activity}: ${l.character} said "${l.text}"`);
    }
    assert.ok(!said.some((l) => l.character === 'smiley' && /says .*\. Is that right\?$/.test(l.text)), 'the player\'s character asked about a claim');
  }
});
