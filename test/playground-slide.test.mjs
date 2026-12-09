// The slide at the playground played through the visit runner with a fake stage: every event is staged, visits
// end with everybody slid, the child's character goes to the place the child taps, the numbers stay small, the
// player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/playground/queue-slide.js';
import { SCRIPTS } from '../src/stations/playground/index.js';
import { STATION_IDS } from '../src/stations/index.js';
import { signsOf } from '../src/stations/crossroads/index.js';
import PHRASINGS, { TERMS, EVENT_PHRASINGS, EVENT_TERMS } from '../src/stations/playground/phrasings.js';
import { LINES } from '../src/stations/playground/lines.js';
import { playgroundBackdrop, PLACES, KIDS } from '../src/stage/backdrops/playground.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'queue-slide');
const activity = model.activity['queue-slide'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

// The child may get any question of the activity. first: this question comes first in the plan.
async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, waiting = 2 + (seed % 3), first = null, range = waiting >= 4 ? 5 : 3 } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'queue-slide', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range, waiting },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { line: [...ctx.q.line], kids: ctx.q.kids.length, down: [...ctx.q.down], n: ctx.q.n, stacks: ctx.q.stacks.map((x) => x.length) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);

test('the playground is a station with its own sign, and every event stages its questions', () => {
  assert.ok(STATION_IDS.includes('playground'));
  assert.ok(signsOf(STATION_IDS).includes('playground'));
  assert.equal(SCRIPTS['queue-slide'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the playground\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'playground', TERMS), []);
  for (const [event, own] of Object.entries(EVENT_PHRASINGS)) assert.deepEqual(checkOwnPhrasings(model, own, event, EVENT_TERMS[event]), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the playground backdrop has a seat for everybody and every place resolves', () => {
  const b = playgroundBackdrop();
  for (const k of ['piko', 'player', 'guest', ...Array.from({ length: KIDS }, (_, i) => `kid${i}`)]) assert.ok(seatOf(b.layout, k), k);
  for (const p of ['line:0', 'line:9', 'wide:7', 'ladder', 'top', 'bottom', 'away', 'left', 'right', 'step:3:1', 'step:10:10', 'block:5:5:4', 'tower:5:2', 'below:3:0', 'fallen:10']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['line:10', 'wide:8', 'slide', 'step:4:1', 'step:5:0', 'step:5:6', 'block:5:2:6', 'below:5:8', 'step:5']) assert.equal(b.place(p, b.layout), null, p);
  // The steps climb to the platform: each one higher than the one before, the top one at the platform.
  for (const n of [3, 5, 10]) {
    for (let i = 2; i <= n; i++) assert.ok(b.place(`step:${n}:${i}`, b.layout).y < b.place(`step:${n}:${i - 1}`, b.layout).y);
    assert.ok(Math.abs(b.place(`step:${n}:${n}`, b.layout).y - b.place('top', b.layout).y) < 1);
  }
  assert.ok(PLACES.includes('line'));
  assert.match(b.paint(b.layout).world, /<path/);
});

test('200 visits end, ask every question somewhere, and everybody slides in the end', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const wrong = seed % 3 === 0;
    const answer = wrong ? (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'picture' ? spec.options.at(-1).value : spec.kind === 'number' ? spec.options.at(-1) : first(spec)) : undefined;
    const r = await run(seed, { answer });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    assert.deepEqual(r.after.line, [], `seed ${seed}: still waiting`);
    assert.equal(r.after.down.length, 2 + (seed % 2), `seed ${seed}: not everybody slid`);
    assert.ok(r.after.kids <= KIDS, `seed ${seed}: ${r.after.kids} children`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['N11:check', 'N11:do', 'N11:recognize', 'N16:apply', 'N17:apply', 'N19:recognize', 'N6:recognize', 'N9-fewer:recognize', 'N9-more:predict', 'N9-more:recognize', 'P4:recognize', 'S2:check', 'S2:do', 'S2:recognize']);
});

test('the steps: as many as the range, step i has i blocks, and a block that fell off ends on its step', async () => {
  let fell = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const range = [3, 5, 10][seed % 3];
    // The child puts the fallen block on the first step, mostly the wrong one.
    const r = await run(seed, { range, waiting: range === 10 ? 4 : 2 + (seed % 3) });
    assert.equal(r.after.n, range);
    assert.deepEqual(r.after.stacks.slice(1), Array.from({ length: range }, (_, i) => i + 1), `seed ${seed}`);
    if (r.events.includes('queue-slide.fallen')) fell += 1;
  }
  assert.ok(fell > 0, 'no block fell');
});

test('one comes or goes when the child practises one more, more than one for adding and taking away', async () => {
  for (let seed = 1; seed <= 80; seed++) {
    const { answers } = await run(seed);
    for (const a of answers) {
      const t = model.question[a.question].type;
      if (t === 'N9-more:recognize' || t === 'N9-fewer:recognize') assert.match(a.text, /\b(one|1)\b/i, `seed ${seed}: ${a.text}`);
      if (t === 'N16:apply' || t === 'N17:apply') assert.doesNotMatch(a.text, /\b1 (go|come)/, `seed ${seed}: ${a.text}`);
    }
  }
});

test('the numbers stay small: at most five wait, and the places asked are up to the fifth', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const { answers } = await run(seed);
    for (const a of answers) {
      if (typeof a.expected === 'number') assert.ok(a.expected <= 5, `seed ${seed}: ${a.question} ${a.expected}`);
    }
  }
});

test('the child\'s character goes to the place the child taps; then somebody counts from the top', async () => {
  let counted = 0, asked = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // The child taps the place at the front, which is taken.
    const answer = (spec, first) => (spec.kind === 'pick' && spec.ids[0]?.startsWith('place:') ? spec.ids[0] : first(spec));
    const { stage, asked: q } = await run(seed, { answer, first: 'N11:do', age: 6 });
    if (!q.includes('N11:do')) continue;
    asked += 1;
    const text = said(stage);
    if (text.includes("Let's check.") && text.includes('First.') && text.some((t) => /^Here is the (second|third|fourth|fifth) place\.$/.test(t))) counted += 1;
  }
  assert.ok(asked > 0, 'N11:do never asked');
  assert.ok(counted > 0, 'nobody counted from the top');
});

test('the player\'s character only asks, says "Let\'s check." or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || ["Let's check.", 'Das prüfen wir.'].includes(l.text) || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|Let us|line|place|first|waiting)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('ordinal questions are answered by tapping somebody, and sometimes the one asked about is the child itself', async () => {
  let me = 0;
  for (let seed = 1; seed <= 120; seed++) {
    // The child taps its own character whenever it can.
    const answer = (spec, first) => (spec.kind === 'pick' && spec.ids.includes('fox') ? 'fox' : first(spec));
    const r = await run(seed, { answer, waiting: 4 });
    assert.ok(!r.stage.log.some((l) => l.answer === 'words'), `seed ${seed}`);
    if (r.stage.log.some((l) => l.character === 'fox' && l.text === 'Me.')) me += 1;
  }
  assert.ok(me > 0);
});
