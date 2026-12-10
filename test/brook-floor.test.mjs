// The floor of the bridge played through the visit runner with a fake stage: every event is staged, visits end,
// the floor is whole before anybody walks across, as many boards come as the child says, the child's character
// goes to the board the child taps, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/brook/mend-floor.js';
import { SCRIPTS } from '../src/stations/brook/index.js';
import { LINES } from '../src/stations/brook/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'mend-floor');
const activity = model.activity['mend-floor'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, hole = 2 + (seed % 4) } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['brook'], random });
    Object.assign(p, {
      activity: 'mend-floor', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range: 3, hole },
      questions: activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q),
    });
    const stage = fakeStage({ answer });
    let floor = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); floor = { hole: ctx.floor.hole, open: ctx.floor.hole.filter((i) => !ctx.floor.laid[i]), loose: ctx.floor.loose.length }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, floor };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);

test('the brook plays the floor, and every event stages its questions', () => {
  assert.equal(SCRIPTS['mend-floor'], script);
  assert.ok(model.station.brook.setup.activities.includes('mend-floor'));
  for (const e of activity.events) {
    for (const q of e.questions) assert.ok(script.events[e.id]?.questions?.[model.question[q].type], `${e.id}: ${q}`);
  }
});

test('200 visits end, ask every question somewhere, and the floor is whole before going across', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const wrong = seed % 3 === 0;
    const answer = wrong ? (spec, first) => (spec.kind === 'number' ? spec.options.at(-1) : spec.kind === 'pick' ? spec.ids.at(-1) : first(spec)) : undefined;
    const r = await run(seed, { answer });
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    assert.deepEqual(r.floor.open, [], `seed ${seed}`);
    assert.equal(r.floor.loose, 0, `seed ${seed}`);
    assert.ok(r.floor.hole.length >= 2 && r.floor.hole.every((i) => i >= 1 && i < 8), `seed ${seed}: ${r.floor.hole}`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['M1:predict', 'M5:predict', 'N11:apply', 'N18:predict']);
});

test('as many boards come as the child says: a hole is left, or boards are left over', async () => {
  let few = 0, many = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const tooFew = seed % 2 === 0;
    const answer = (spec, first) => (spec.kind === 'number' ? (tooFew ? spec.options[0] : spec.options.at(-1)) : first(spec));
    const { stage, asked, plan: p } = await run(seed, { answer, hole: 3 });
    if (!asked.some((q) => q.startsWith('M5'))) continue;
    const text = said(stage);
    const i = text.findIndex((t) => /^I'll get (one|two|three|four|five|six|seven) boards?\.$/.test(t));
    assert.ok(i >= 0, `seed ${seed}: ${text.join(' | ')}`);
    if (text.some((t) => LINES.en.noticeHole.includes(t))) few += 1;
    if (text.some((t) => /left over\. (It goes|They go) back into the box\.$/.test(t))) many += 1;
    assert.ok(text.includes('Three boards fit in.') || text[i] === "I'll get three boards.", `seed ${seed} (${p.setup.hole})`);
  }
  assert.ok(few > 0 && many > 0, `few ${few}, many ${many}`);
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|Let us|boards?|floor)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
