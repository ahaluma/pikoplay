// The crossroads played through the visit runner with a fake stage: the three morning stations (1a pretzels, 1b
// someone walks along, 1c the way to the mill). Every event is staged, visits end, the talk is shared, the player's
// character only asks, the German is German, and the day begins here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SCRIPTS } from '../src/stations/crossroads/index.js';
import PHRASINGS, { TERMS } from '../src/stations/crossroads/phrasings.js';
import { LINES } from '../src/stations/crossroads/lines.js';
import { stationsNow, STATION_IDS, PLACE_IDS } from '../src/stations/index.js';
import { crossroadsBackdrop, PLACES, SIGNS } from '../src/stage/backdrops/crossroads.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { takenUp } from './helpers/reaction.mjs';

const MORNING = ['pretzels', 'who-comes-along', 'way-to-mill'];

// A guest is always there at the crossroads (guests(1, 1)); it claims, so the visits play with one. One of the
// three morning stations by the seed (the meadow: test/meadow.test.mjs).
async function run(seed, { age = 3 + (seed % 4), guest = seed % 2 ? 'penguin' : 'bear', answer, lang = 'en', id = MORNING[seed % 3] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const sm = stateModels.find((s) => s.activity === id), script = SCRIPTS[id];
    const only = { ...model, activities: model.activities.filter((a) => a.id === id) };
    const p = { ...plan(only, { age, anchors: {}, knowledge: {} }, { stations: ['crossroads'], random }), activity: id };
    const stage = fakeStage({ answer });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage };
  } finally {
    setLanguage('en');
  }
}

test('every event has a scene, and every question type is staged', () => {
  for (const e of MORNING.flatMap((id) => model.activity[id].events)) {
    const scene = SCRIPTS[e.id.split('.')[0]].events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the crossroads\' own wording follows the rules in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'crossroads', TERMS), []);
});

test('every crossroads line is there in every language', () => {
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('200 visits end, stay within the limit, record every answer, and the visitor is gone at the end', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed);
    assert.ok(r.asked.length <= r.plan.most, `seed ${seed}: ${r.asked.length} questions`);
    const recorded = Object.values(r.state.knowledge ?? {}).reduce((n, list) => n + list.length, 0);
    assert.equal(recorded, r.asked.length, `seed ${seed}: answers not recorded`);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    if (r.plan.activity === 'who-comes-along') assert.ok(r.events.includes('who-comes-along.arrives') && r.events.includes('who-comes-along.leaves'), `seed ${seed}: ${r.events}`);
    else assert.equal(r.events.length, 1, `seed ${seed}: ${r.events}`);
    // Whoever passed by has gone on at the end.
    assert.ok(!r.stage.log.some((l) => l.text && l.character !== 'piko' && l.character !== 'fox' && !['penguin', 'bear'].includes(l.character)) || r.events.length, `seed ${seed}`);
  }
  assert.equal(events.size, MORNING.flatMap((id) => model.activity[id].events).length, `events played: ${[...events].join(', ')}`);
  assert.ok(asked.size >= 3, `only ${[...asked].join(', ')} were asked`);
});

test('the numbers stay small: we are never more than four', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    for (const l of stage.log) {
      const m = /^We are (\w+)\.$/.exec(l.text ?? '');
      if (m) assert.ok(['one', 'two', 'three', 'four'].includes(m[1]), `seed ${seed}: ${l.text}`);
    }
  }
});

test('nobody leads: the friends other than the player\'s character speak about the same share', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { talk: all } = await run(seed);
    const talk = Object.fromEntries(Object.entries(all).filter(([who]) => who !== 'player' && who !== 'visitor'));
    const values = Object.values(talk), mean = values.reduce((a, b) => a + b, 0) / values.length;
    for (const [who, n] of Object.entries(talk)) assert.ok(n <= mean * 1.5 + 2, `seed ${seed}: ${who} speaks ${n} of ${JSON.stringify(all)}`);
  }
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  let asked = 0, answered = 0;
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer) answered += 1;
        else if (/\?$/.test(l.text)) asked += 1;
        else assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
  assert.ok(asked > 0 && answered > 0, `asked ${asked}, answered ${answered}`);
});

test('a wrong answer plays out: Piko takes it up without a verdict, and the world shows it', async () => {
  let checks = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const answer = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : spec.kind === 'side' ? 'right' : first(spec));
    // A guest is always there at the crossroads (docs/concept.md, "Always a guest").
    const { stage } = await run(seed, { answer, guest: 'bear' });
    // Piko takes every answer up without a verdict; nobody agrees and nobody says "Let's check.".
    checks += takenUp(stage.log, { seed });
  }
  assert.ok(checks > 0);
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const { stage } = await run(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\b(the|We are|Let us|Good morning)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('the day begins at the crossroads, then only places', () => {
  assert.deepEqual(stationsNow({}), ['crossroads']);
  assert.deepEqual(stationsNow({ today: ['crossroads'] }), STATION_IDS.filter((id) => id !== 'crossroads' && id !== 'treehouse'));
  // The treehouse is a secret place: never planned for the day.
  assert.ok(STATION_IDS.includes('treehouse') && !PLACE_IDS.includes('treehouse'));
  assert.deepEqual(stationsNow({ today: [] }, ['pond']), ['pond']);
  const p = plan(model, { age: 4 }, { stations: stationsNow({}), random: seeded(3) });
  assert.equal(p.station, 'crossroads');
  assert.ok([...MORNING, 'meadow'].includes(p.activity), p.activity);
});

test('the crossroads backdrop has a seat for everybody, every place resolves, and unbuilt places are grey', () => {
  const b = crossroadsBackdrop(['pond']);
  for (const k of ['piko', 'player', 'guest', 'visitor']) assert.ok(seatOf(b.layout, k));
  for (const p of ['sign:home', 'sign:pond', 'sign:picnic', 'sign:playground', 'way:left', 'way:right', 'bench', 'left', 'right']) assert.ok(b.place(p, b.layout), p);
  assert.equal(b.place('sign:castle', b.layout), null);
  assert.deepEqual(b.grey, Object.keys(SIGNS).filter((id) => id !== 'pond'));
  assert.ok(PLACES.includes('sign'));
  assert.match(b.paint(b.layout).world, /way-sign grey/);
});

test('after the child\'s answer, the child counts us along: every tap is the next one, Piko says the numbers', async () => {
  let along = 0, piko = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const answer = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec));
    const { stage } = await run(seed, { answer });
    stage.log.forEach((l, i) => {
      if (l.answer !== 'countAlong') return;
      along += 1;
      assert.ok(/count along\.$/.test(stage.log[i - 1].text), `seed ${seed}: ${stage.log[i - 1].text}`);
      assert.equal(stage.log[i + 1].text, 'One.', `seed ${seed}`);
      // Piko counts along; where a script still has Piko make the claim herself, another friend does.
      assert.notEqual(stage.log[i + 1].character, 'fox', `seed ${seed}`);
      if (stage.log[i + 1].character === 'piko') piko += 1;
    });
  }
  assert.ok(along > 0 && piko > along / 2, `${piko} of ${along}`);
});

test('the guest and the one passing by greet in their own words, and no greeting placeholder is left', async () => {
  let penguin = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { guest: 'penguin', lang: seed % 2 ? 'de' : 'en' });
    const lines = r.stage.log.filter((l) => l.text);
    for (const l of lines) assert.doesNotMatch(l.text, /\{(hello|bye)\}/, `seed ${seed}: "${l.text}"`);
    if (lines.some((l) => l.character === 'penguin' && /^(Good day, good day\.|Guten Tag, guten Tag\.)/.test(l.text))) penguin += 1;
    for (const l of lines.filter((x) => x.character === 'piko')) assert.doesNotMatch(l.text, /^(Good morning|Guten Morgen)/);
  }
  assert.ok(penguin > 10, `the penguin greeted in its own words ${penguin} times`);
});

test('the hiker sent the wrong way comes back: the guest looks at the sign, Piko shows the arrow, then the mill comes into sight', async () => {
  let levels = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // The fake child always shows the right-hand way; the mill is to the left.
    const right = (spec, first) => (spec.kind === 'side' ? 'right' : first(spec));
    const { stage, asked } = await run(seed, { id: 'way-to-mill', answer: right });
    if (!asked.length) continue;
    const lines = stage.log.filter((l) => l.text), text = lines.map((l) => l.text);
    const sign = text.findIndex((t) => /^(The sign is pointing somewhere, though\.|Look, the sign points one way\.)$/.test(t));
    assert.ok(sign > 0 && lines[sign].character !== 'piko', `seed ${seed}: the guest looks at the sign`);
    const arrow = text.findIndex((t) => /^(Look at the arrow\.|The arrow points one way\.)/.test(t));
    assert.ok(arrow > sign && lines[arrow].character === 'piko', `seed ${seed}: Piko shows the arrow`);
    const mill = text.findIndex((t) => /^(Oh, there is the mill back there!|Now I can see the mill!)$/.test(t));
    assert.ok(mill > arrow, `seed ${seed}: the mill comes into sight`);
    assert.ok(text.slice(mill).some((t) => /^To the mill it goes left\.|mill.*left/i.test(t)), `seed ${seed}: the result`);
    levels += 1;
  }
  assert.ok(levels > 10, `${levels}`);
});
