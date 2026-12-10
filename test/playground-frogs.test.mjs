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

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, range = seed % 2 ? 10 : 5, first = null, frogName = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'frog-pond', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all, frogName,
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
    assert.ok(!r.after.fly && !r.after.leaf, `seed ${seed}: a fly or a leaf is left`);
    for (const t of ['pip', 'frog-mum', 'fly', 'leaf']) assert.ok(!r.after.things.includes(t), `seed ${seed}: ${t} is still there`);
    for (const p of r.positions) assert.ok(p >= 0 && p <= r.after.home, `seed ${seed}: Pip on ${p}`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['N10:do', 'N10:predict', 'N10:recognize', 'N15:apply', 'N15:recognize', 'N16:predict', 'N17:predict', 'N20:do', 'N20:recognize', 'N3:check', 'N9-fewer:predict', 'N9-more:predict']);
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

test('as many hops as the child says: Pip falls short or hops too far, and then reaches the fly', async () => {
  let played = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { stage, asked: q } = await run(seed, { answer: WRONG, first: 'N15-5:recognize', age: 6, range: 5 });
    if (!q.some((x) => model.question[x].type === 'N15:recognize')) continue;
    const text = said(stage);
    if (text.some((t) => /^(He's not there yet\.|Oops, too far\.)$/.test(t)) && text.some((t) => /^Snap!/.test(t))) played += 1;
  }
  assert.ok(played > 0, 'the child\'s hops never played out');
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
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|hop|pads?|Let us|fly|leaf)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('the baby frog\'s names: AB first, the phases come slowly, two right answers crack the pattern', async () => {
  const { frogName, planName, rememberName, phaseOf, NAMES } = await import('../src/core/frog-name.js');
  const random = seeded(4);
  let e = frogName(null, 5, random);
  assert.equal(e.pattern, 'AB');
  const phases = [], names = [];
  for (let v = 0; v < 8; v++) {
    const p = planName(e, random);
    phases.push(p.phase); names.push(p.today);
    e = rememberName(e, { today: p.today, phase: p.phase }, 5, random).state;
  }
  assert.deepEqual(phases.slice(0, 4), ['sure', 'sure', 'doubt', 'doubt']);
  assert.ok(phases.includes('hunch') && phases.includes('suspicion'), phases.join(' '));
  assert.equal(names[0], names[2]);
  assert.notEqual(names[0], names[1]);
  assert.equal(phaseOf(e), 'guess');
  for (const n of names) assert.ok(NAMES.includes(n));
  // Two right answers in the guess phase, and there are new names.
  const old = [...e.names];
  let cracked = false;
  for (let k = 0; k < 2; k++) ({ state: e, cracked } = rememberName(e, { today: planName(e, random).today, phase: 'guess', right: true }, 5, random));
  assert.ok(cracked);
  assert.ok(e.names.every((n) => !old.includes(n)), 'new names');
  assert.equal(e.cracked, 1);
});

test('at the pond the name of the day is said, and in the guess phase the guest claims it: is that right?', async () => {
  const { frogName, rememberName, planName } = await import('../src/core/frog-name.js');
  // A state in the guess phase.
  const random = seeded(9);
  let e = frogName(null, 5, random);
  for (let v = 0; v < 8; v++) { const p = planName(e, random); e = rememberName(e, { today: p.today, phase: p.phase }, 5, random).state; }
  let asked = 0, checked = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { guests: 1, frogName: e, first: 'P3:check', age: 5, answer: seed % 2 ? undefined : WRONG });
    const text = said(r.stage);
    const today = planName(e, () => 0).today;
    assert.ok(text.some((t) => t.includes(today)), `seed ${seed}: today's name is said`);
    assert.ok(!text.some((t) => t.includes('{baby}')), `seed ${seed}`);
    if (r.answers.some((a) => a.question === 'P3:check')) asked += 1;
    if (text.some((t) => /^One time \w+, the next time \w+\. That's what I call him\.$/.test(t))) checked += 1;
    assert.equal(r.plan.frogName.visits, e.visits + 1, 'the visit is counted');
  }
  assert.equal(asked, 40);
  assert.ok(checked > 5, `checked ${checked}`);
  // Without a guest nobody claims, and the player's character only asks.
  const alone = await run(3, { guests: 0, frogName: e, first: 'P3:check', age: 5 });
  assert.ok(!alone.answers.some((a) => a.question === 'P3:check'));
  // Through every phase, with and without a guest: the player's character only asks before the first question.
  let f = null;
  for (let v = 0; v < 9; v++) {
    for (const guests of [0, 1]) {
      const r = await run(20 + v, { guests, frogName: f, age: 5, lang: v % 2 ? 'de' : 'en' });
      const lines = r.stage.log.filter((l) => l.text);
      const firstAnswer = r.stage.log.findIndex((l) => l.answer);
      for (const l of r.stage.log.slice(0, firstAnswer).filter((x) => x.text && x.character === 'fox')) assert.match(l.text, /\?$/, `visit ${v}: "${l.text}"`);
      for (const l of lines) assert.doesNotMatch(l.text, /\{|\}/);
      if (guests) f = r.plan.frogName;
    }
  }
  assert.ok(f.visits === 9);
});
