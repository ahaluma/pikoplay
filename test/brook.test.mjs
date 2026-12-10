// The brook played through the visit runner with a fake stage: every event is staged, visits end, the railing
// is whole in the end whatever the child does, every way it can be broken comes up, the player's character
// only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/brook/mend-railing.js';
import { SCRIPTS } from '../src/stations/brook/index.js';
import { STATION_IDS } from '../src/stations/index.js';
import { signsOf } from '../src/stations/crossroads/index.js';
import PHRASINGS, { TERMS } from '../src/stations/brook/phrasings.js';
import { LINES } from '../src/stations/brook/lines.js';
import { brookBackdrop, PLACES } from '../src/stage/backdrops/brook.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { startsCheck } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'mend-railing');
const activity = model.activity['mend-railing'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

// The child may get any question of the activity. watch: the railing as it is before going across.
async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, brought = [], first = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['brook'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'mend-railing', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range: 3 },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let railing = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); railing = { want: ctx.bridge.want, have: ctx.bridge.have.map((id) => (id ? ctx.bridge.colour[id] : null)), mode: ctx.bridge.mode }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random, brought });
    return { ...r, plan: p, stage, railing };
  } finally {
    setLanguage('en');
  }
}

const REPAIR = activity.events.find((e) => e.id === 'mend-railing.repair').questions;

test('the brook is a station, reached by the playground sign, and every event stages its questions', () => {
  assert.ok(STATION_IDS.includes('brook'));
  assert.ok(signsOf(STATION_IDS).includes('playground'));
  assert.equal(SCRIPTS['mend-railing'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the brook\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'brook', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the brook backdrop has a seat for everybody and every place resolves', () => {
  const b = brookBackdrop();
  for (const k of ['piko', 'player', 'guest']) assert.ok(seatOf(b.layout, k));
  for (const p of ['slat:0', 'slat:7', 'plan:3', 'box', 'mat:2', 'shelf:5', 'deck:start', 'deck:middle', 'across', 'left', 'right']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['slat:8', 'mat:3', 'shelf:6', 'deck:end']) assert.equal(b.place(p, b.layout), null, p);
  assert.ok(PLACES.includes('slat'));
  assert.match(b.paint(b.layout).world, /<rect/);
});

test('every repair question is asked when it comes first, and the railing is whole in the end', async () => {
  for (const q of REPAIR) {
    for (let seed = 1; seed <= 6; seed++) {
      const r = await run(seed, { first: q, age: 6 });
      assert.ok(r.asked.includes(q), `${q} seed ${seed}: asked ${r.asked}`);
      assert.deepEqual(r.railing.have, r.railing.want, `${q} seed ${seed}`);
    }
  }
});

test('200 visits end, ask every question somewhere, and leave the railing whole', async () => {
  const asked = new Set(), events = new Set(), modes = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const wrong = seed % 3 === 0;
    const answer = wrong ? (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'picture' ? spec.options.at(-1).value : first(spec)) : undefined;
    const r = await run(seed, { answer });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    modes.add(r.railing.mode);
    assert.deepEqual(r.railing.have, r.railing.want, `seed ${seed}`);
    assert.deepEqual([...r.stage.things.keys()].filter((id) => /^(gap:|part-|plan:)/.test(id)), [], `seed ${seed}: left behind`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...modes].sort(), ['continue', 'continue-long', 'copy', 'gap', 'swapped', 'transfer']);
  assert.ok(asked.size >= 12, [...asked].join(', '));
});

test('a slat the child puts in stays until somebody checks; then it is swapped', async () => {
  let swapped = 0;
  // The child puts every slat into the first gap it can: often the wrong colour.
  const answer = (spec, first) => {
    if (spec.kind !== 'feed' || !spec.targets().some((t) => t.startsWith('gap:'))) return first(spec);
    while (!spec.until() && spec.things().length && spec.targets().length) spec.onFeed(spec.things()[0], spec.targets()[0]);
    return true;
  };
  for (let seed = 1; seed <= 40; seed++) {
    const { stage, railing, asked } = await run(seed, { answer, first: ['P2:do', 'P3:do', 'P4:do', 'P6:do'][seed % 4], age: 6 });
    const said = stage.log.filter((l) => l.text).map((l) => l.text);
    assert.deepEqual(railing.have, railing.want, `seed ${seed}`);
    if (said.some(startsCheck)) swapped += 1;
    assert.ok(asked.length > 0);
  }
  assert.ok(swapped > 0);
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|Let us|slats?|red|blue|yellow|green|purple)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('which slat wobbles: the child taps a slat; a wrong one is tried and holds, then the child counts from the first with Piko', async () => {
  const q = activity.events.find((e) => e.id === 'mend-railing.wobble').questions[0];
  let held = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // The fake child taps the first slat, which never wobbles (the loose one is the second to the fifth).
    const r = await run(seed, { first: q });
    const texts = r.stage.log.filter((l) => l.text).map((l) => l.text);
    const i = texts.findIndex((t) => LINES.en.thisHolds.includes(t));
    if (i < 0) continue;
    held += 1;
    assert.equal(texts[i + 1], LINES.en.countFromLeft, `seed ${seed}: ${texts.slice(i, i + 3)}`);
    assert.equal(texts[i + 2], 'First.', `seed ${seed}: ${texts.slice(i, i + 3)}`);
  }
  assert.ok(held > 0);
});
