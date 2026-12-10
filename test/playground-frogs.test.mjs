// The frog pond at the playground played through the visit runner with a fake stage: every event is staged,
// visits end with Pip at home and dived, Pip hops to the pad the child taps and on to the right one, the numbers
// stay inside the pads (0 to 5, or 0 to 10), the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/playground/frog-pond.js';
import { SCRIPTS } from '../src/stations/playground/index.js';
import PHRASINGS, { TERMS } from '../src/stations/playground/pond-phrasings.js';
import { LINES } from '../src/stations/playground/pond-lines.js';
import { playgroundBackdrop } from '../src/stage/backdrops/playground.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { startsCheck } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'frog-pond');
const activity = model.activity['frog-pond'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, range = seed % 2 ? 10 : 5, first = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'frog-pond', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const positions = [];
    const watched = {
      ...script,
      events: Object.fromEntries(Object.entries(script.events).map(([id, e]) => [id, { ...e, reveal: async (ctx, r) => { await e.reveal(ctx, r); positions.push(ctx.v.pip); } }])),
      end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, things: [...stage.things.keys()] }; },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: guests ? 'bear' : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, positions };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('the frog pond is a script of the playground, and every event stages its questions', () => {
  assert.equal(SCRIPTS['frog-pond'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the pond\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'frog-pond', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the pond part of the backdrop has the pads from 0 to 10 and from 0 to 5', () => {
  const b = playgroundBackdrop('pond');
  for (const k of ['piko', 'player', 'guest']) assert.ok(seatOf(b.layout, k), k);
  for (const p of ['pad:0', 'pad:10', 'pad5:0', 'pad5:5', 'buzz', 'wind:0', 'wind:1']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['pad:11', 'pad5:6']) assert.equal(b.place(p, b.layout), null, p);
  assert.ok(b.place('pad:1', b.layout).x < b.place('pad:2', b.layout).x, 'the numbers grow to the right');
});

test('200 visits end with Pip at home and dived, and every question is asked somewhere', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    assert.equal(r.after.pip, r.after.home, `seed ${seed}: Pip is not home`);
    assert.ok(r.after.dived, `seed ${seed}: they did not dive`);
    for (const t of ['pip', 'frog-mum']) assert.ok(!r.after.things.includes(t), `seed ${seed}: ${t} is still there`);
    for (const p of r.positions) assert.ok(p >= 0 && p <= r.after.home, `seed ${seed}: Pip on ${p}`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['N10:predict', 'N15:apply', 'N20:do', 'N9-fewer:predict', 'N9-more:predict']);
});

test('the numbers stay on the pads: up to 5 for the youngest, up to 10 later', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const range = seed % 2 ? 10 : 5;
    const { answers } = await run(seed, { range });
    for (const a of answers) if (typeof a.expected === 'number') assert.ok(a.expected >= 0 && a.expected <= range, `seed ${seed}: ${a.question} ${a.expected}`);
  }
});

test('Pip hops to the pad the child taps; then we read the numbers together and he hops on to the right one', async () => {
  let shown = 0, asked = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked: q } = await run(seed, { answer: WRONG, first: 'N20:do', age: 5 });
    if (!q.includes('N20:do')) continue;
    asked += 1;
    const text = said(stage);
    if (text.some(startsCheck) && text.some((t) => /^(Shall we|Let's) read the numbers together/.test(t)) && text.some((t) => /^Here is the \w+\. \w+ sits on the \w+\.$/.test(t))) shown += 1;
  }
  assert.ok(asked > 0, 'N20:do never asked');
  assert.ok(shown > 0, 'nobody read the pad');
});

test('Pip is tired: he hops the child\'s number; then the guest asks how far it still is, then we count pad by pad', async () => {
  let short = 0, past = 0, padByPad = 0;
  for (let seed = 1; seed <= 120; seed++) {
    // The child says the last card the first time, and again when asked how far.
    const { stage, asked: q, after } = await run(seed, { answer: WRONG, first: seed % 2 ? 'N15-5:apply' : 'N15-10:apply', age: 6 });
    if (!q.some((x) => model.question[x].type === 'N15:apply')) continue;
    assert.equal(after.pip, after.home, `seed ${seed}: Pip is not home`);
    const text = said(stage);
    const off = text.findIndex((t) => /^(He's not home yet\.|Oops, he hopped right past\.)$/.test(t));
    if (off < 0) continue;
    if (/not home/.test(text[off])) short += 1; else past += 1;
    const far = text.findIndex((t, i) => i > off && /^How far is (it still|it to his home)\?$/.test(t));
    assert.ok(far > off, `seed ${seed}: ${text.slice(off).join(' | ')}`);
    if (text.some((t) => /pad by pad/.test(t))) padByPad += 1;
    assert.ok(text.some((t) => /^(One more hop|\w+ more hops)\. Pip is home\.$/.test(t)), `seed ${seed}: no result`);
  }
  assert.ok(short + past > 5 && padByPad > 0, `short ${short}, past ${past}, pad by pad ${padByPad}`);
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|hop|pads?|Let us)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
