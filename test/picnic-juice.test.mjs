// The juice at the picnic played through the visit runner with a fake stage: every event is staged, visits
// end, every answer plays out (as many cups come out as the child says, the cup chosen for later is tried),
// in the end everybody has the same juice, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/picnic/pour-juice.js';
import { SCRIPTS } from '../src/stations/picnic/index.js';
import { JUICE_LINES } from '../src/stations/picnic/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { takenUp } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'pour-juice');
const activity = model.activity['pour-juice'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

// The child may get any question of the activity; the cups the friends have are read from the stage.
async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, brought = [] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['picnic'], random });
    Object.assign(p, {
      activity: 'pour-juice', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range: 3 },
      questions: activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q),
    });
    const stage = fakeStage({ answer });
    let juice = null;
    const watched = { ...script, end: async (ctx) => { juice = structuredClone(ctx.juice); await script.end(ctx); } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random, brought });
    return { ...r, plan: p, stage, juice };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);

test('the picnic plays the juice, and every event has a scene that stages its questions', () => {
  assert.equal(SCRIPTS['pour-juice'], script);
  assert.ok(model.station.picnic.setup.activities.includes('pour-juice'));
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('every juice line is there in every language', () => {
  const keys = Object.keys(JUICE_LINES.en).sort();
  for (const [code, lines] of Object.entries(JUICE_LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('200 visits end, ask every question somewhere, and leave everybody with the same juice and no cup behind', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed);
    assert.ok(r.asked.length <= r.plan.most, `seed ${seed}: ${r.asked.length} questions`);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    // Before drinking: a cup for everybody, all with the same juice.
    const cups = r.plan.setup.guests + 2;
    assert.equal(Object.keys(r.juice.mine).length, cups, `seed ${seed}: cups ${JSON.stringify(r.juice.mine)}`);
    const sips = new Set(Object.values(r.juice.mine).map((id) => r.juice.cups[id].sips));
    assert.equal(sips.size, 1, `seed ${seed}: ${JSON.stringify(r.juice.cups)}`);
    assert.deepEqual([...r.stage.things.keys()].filter((id) => id.startsWith('cup-')), [], `seed ${seed}: cups left`);
    if (r.plan.group === 'little') assert.ok(!r.events.some((e) => /pour-over|tall-wide/.test(e)), `seed ${seed}: ${r.events}`);
  }
  assert.equal(events.size, activity.events.length, `events played: ${[...events].join(', ')}`);
  assert.deepEqual([...asked].sort(), ['M4:apply', 'M4:check', 'M4:predict', 'M4:recognize', 'N8-same:apply']);
});

test('as many cups come out as the child says; the guest notices, we count us, and the result comes after every answer', async () => {
  let fewer = 0, more = 0, fits = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const pick = seed % 3;
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[pick] : first(spec));
    const { stage, asked, plan: p } = await run(seed, { answer, guests: 1 });
    if (!asked.some((q) => q.startsWith('N8-same'))) continue;
    const n = p.setup.guests + 2, text = said(stage);
    const i = text.findIndex((t) => /^I will take \w+ cups? out of the basket\.$/.test(t));
    const k = ['one', 'two', 'three', 'four', 'five'].indexOf(/take (\w+)/.exec(text[i])[1]) + 1;
    const end = text.findIndex((t, j) => j > i && /^Three of us, three cups\.$/.test(t));
    assert.ok(end > i, `seed ${seed}: ${text.join(' | ')}`);
    const part = text.slice(i, end);
    if (k < n) {
      fewer += 1;
      assert.ok(part.includes("I don't have a cup yet."), `seed ${seed}: ${part.join(' | ')}`);
      assert.ok(part.includes('One.') && part.some((t) => /^I will get (one|two) more\.$/.test(t)), `seed ${seed}`);
    } else if (k > n) {
      more += 1;
      assert.ok(part.some((t) => /left over\.$/.test(t)) && part.some((t) => /back into the basket\.$/.test(t)), `seed ${seed}: ${part.join(' | ')}`);
    } else fits += 1;
  }
  assert.ok(fewer > 0 && more > 0 && fits > 0, `fewer ${fewer}, more ${more}, fits ${fits}`);
});

test('every answer plays out: the cup picked is poured from, the band goes where the child said, the cup for later is always tried', async () => {
  let grew = 0, band = 0, tried = 0, checks = 0;
  for (let seed = 1; seed <= 80; seed++) {
    // Always the wrong one: "as high" when pouring over, the cup for later, the cup with less.
    const answer = (spec, first) => {
      if (spec.kind === 'yesno') return seed % 2 === 0;
      if (spec.kind === 'picture') return 'same';
      if (spec.kind === 'pick') return spec.ids.at(-1) === 'bottle' ? spec.ids[0] : spec.ids[seed % 2];
      return first(spec);
    };
    const { stage } = await run(seed, { answer, age: 5 + (seed % 2), guests: 1 });
    checks += takenUp(stage.log, { seed });
    const text = said(stage);
    if (text.includes("Then I'll pour some over from that one.")) {
      const i = text.indexOf("Then I'll pour some over from that one.");
      assert.ok(text.slice(i).some((t) => /^Now (we all have the same|it is fair)\.$/.test(t)), `seed ${seed}: ${text.slice(i).join(' | ')}`);
      if (text.slice(i).some((t) => /even emptier/.test(t))) grew += 1;
    }
    if (text.includes("I'll put the rubber band there.")) {
      band += 1;
      assert.ok(text.includes("The juice doesn't reach the band!"), `seed ${seed}`);
      assert.ok(text.includes("It's lower now. But it's still the same juice."), `seed ${seed}`);
    }
    if (text.includes('The cup.') || text.includes('The bottle.')) {
      tried += 1;
      assert.ok(text.includes("It doesn't all fit!") && text.includes("The bottle holds more. Let's take the bottle."), `seed ${seed}`);
    }
    assert.ok(!text.some((t) => /Let us look closely|Let's check/.test(t)), `seed ${seed}`);
  }
  assert.ok(checks > 0 && grew > 0 && band > 0 && tried > 0, `checks ${checks}, grew ${grew}, band ${band}, tried ${tried}`);
});

test('tall and wide: the guest\'s claim is right about half the time, and the cups always end side by side', async () => {
  let claims = [];
  let right = 0, all = 0, wentAlong = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const answer = (spec, first) => (spec.kind === 'yesno' ? seed % 3 > 0 : first(spec));
    const r = await run(seed, { answer, age: 5 + (seed % 2), guests: 1 });
    const text = said(r.stage);
    const i = text.findIndex((t) => /^(Mine is higher|Look, mine is higher)/.test(t));
    if (i < 0) continue;
    all += 1;
    if (/same\.$/.test(text[i])) right += 1;
    for (const l of r.stage.log) if (l.text === text[i]) assert.equal(l.character, 'bear', `seed ${seed}`);
    assert.ok(text.slice(i).includes("Now both are just as high. It's the same juice."), `seed ${seed}: ${text.slice(i).join(' | ')}`);
    if (text.slice(i).includes('Here, some more for you.')) {
      wentAlong += 1;
      assert.ok(text.slice(i).includes('Oh, now you have more. My cup was only thinner.'), `seed ${seed}`);
    }
    claims = r.claims;
  }
  assert.ok(all > 50, `only ${all}`);
  assert.ok(right / all > 0.35 && right / all < 0.65, `right ${right} of ${all}`);
  assert.ok(wentAlong > 0);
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

test('the juice is brought in turn, the player\'s character too', async () => {
  let brought = [];
  const who = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    const r = await run(seed, { guests: 0, brought });
    brought = r.brought;
    who.add(brought.filter((b) => b.item === 'juice').at(-1).who);
  }
  assert.deepEqual([...who].sort(), ['piko', 'player']);
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|Let us|cups?|juice)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
