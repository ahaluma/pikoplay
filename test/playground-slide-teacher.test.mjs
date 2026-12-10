// The slide with Piko as teacher (plans/playground-teacher-report.md, decided 10 December 2026; split into
// stations 8a to 8c by the flow of 10 December 2026): who is first is called and slides, the guest brings the
// child's number of mats, the child joins where the child taps, and everybody slides in order. Every answer ends
// with its result, said by Piko. The shoe, the tower, the fallen block and the hat higher up are struck.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SLIDE_SCRIPTS } from '../src/stations/playground/queue-slide.js';
import { LINES } from '../src/stations/playground/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const SLIDES = ['slide-turn', 'slide-mats'];
const EN = LINES.en;
const GUEST = 'bear';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

// first: an event whose questions come first in the plan. wrong: the child answers with the last option.
async function visit(seed, { event = null, id = event ? event.split('.')[0] : SLIDES[seed % 2], wrong = seed % 2 === 0, lang = 'en', range = [3, 5, 10][seed % 3] } = {}) {
  setLanguage(lang);
  const sm = stateModels.find((s) => s.activity === id), activity = model.activity[id], script = SLIDE_SCRIPTS[id];
  try {
    const random = seeded(seed);
    const age = 3 + (seed % 4);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const firsts = event ? [...activity.events.find((e) => e.id === event).questions].sort(() => random() - 0.5) : [];
    Object.assign(p, {
      activity: id, group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests: 1, range, waiting: 2 + (seed % 3) },
      questions: [...firsts, ...all.filter((q) => !firsts.includes(q))],
    });
    const answer = wrong ? (spec, first) => (spec.kind === 'number' ? spec.options.at(-1) : spec.kind === 'pick' ? spec.ids.at(-1) : first(spec)) : undefined;
    const stage = fakeStage({ answer });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, stage, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

const RESULT = {
  'slide-turn.front': (t) => /^[\w ]+ was right at the top\. [\w ]+ was first\.$/.test(t),
  'slide-mats.mats': (t) => /^(One child, one mat|\w+ children, \w+ mats)\.$/.test(t),
  'slide-mats.come': (t) => /^(One child, one mat|\w+ children, \w+ mats)\.$/.test(t),
  'slide-mats.go': (t) => /^(One child, one mat|\w+ children, \w+ mats)\.$/.test(t),
};

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log, { seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every question of the first part ends with its result, said by Piko, whatever was answered', async () => {
  for (const [event, isResult] of Object.entries(RESULT)) {
    let seen = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const { said, answers } = await visit(seed, { event });
      const asked = answers.filter((a) => a.event === event).length;
      if (!asked) continue;
      seen += 1;
      // The mats share their result sentence: at 8c, each of its questions is followed by one; the ladder of the
      // first mats (src/stations/one-each.js) ends with one, however many levels it went down.
      const results = said.filter((l) => l.text && isResult(l.text));
      if (event === 'slide-mats.mats') assert.ok(results.length >= 1, `${event} seed ${seed}`);
      else if (event.startsWith('slide-mats.')) assert.ok(results.length >= asked, `${event} seed ${seed}`);
      else assert.equal(results.length, asked, `${event} seed ${seed}`);
      for (const r of results) assert.equal(r.character, 'piko', `${event} seed ${seed}`);
    }
    assert.ok(seen > 4, `${event} seen ${seen}`);
  }
});

// What was said from the child's question up to the result that ends it.
function windowOf(said, a, isResult) {
  const from = said.findIndex((l) => l.text === a.text);
  const to = said.findIndex((l, i) => i > from && l.text && isResult(l.text));
  return said.slice(from, to < 0 ? said.length : to + 1);
}

test('the guest calls whoever the child taps first; if it is not the one at the top, the places are counted from the top', async () => {
  let counted = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { said, answers } = await visit(seed, { event: 'slide-turn.front', wrong: true });
    if (!answers.some((a) => a.event === 'slide-turn.front' && !a.correct && !a.none)) continue;
    const text = said.map((l) => l.text);
    const at = text.findIndex((t) => /^Oh, there's still somebody above/.test(t ?? ''));
    assert.ok(at > 0, `seed ${seed}`);
    assert.equal(said[at].character, GUEST);
    assert.ok(said.slice(at).some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    counted += 1;
  }
  assert.ok(counted > 5, `counted ${counted}`);
});

test('the guest brings the child\'s number of mats; a child without one or a mat left over is noticed and the children counted', async () => {
  let noticed = 0;
  for (const event of ['slide-mats.mats', 'slide-mats.come', 'slide-mats.go']) {
    for (let seed = 1; seed <= 80; seed++) {
      const { said, answers } = await visit(seed, { event });
      const a = answers.find((x) => x.event === event);
      if (!a) continue;
      const part = windowOf(said, a, RESULT[event]);
      const off = part.findIndex((l) => /(has|have) no mat yet\.$|left over\.$|lying there\.$/.test(l.text ?? ''));
      if (a.correct) { assert.equal(off, -1, `${event} seed ${seed}`); continue; }
      assert.ok(off > 0, `${event} seed ${seed}`);
      assert.equal(part[off].character, GUEST);
      // The first mats are a ladder (src/stations/one-each.js): after the notice the visit goes one level down,
      // to the number or to counting; one goes or comes: the children are counted.
      const down = event === 'slide-mats.mats' ? ['number', 'countAlong'] : ['countAlong'];
      assert.ok(part.slice(off).some((l) => down.includes(l.answer)), `${event} seed ${seed}`);
      noticed += 1;
    }
  }
  assert.ok(noticed > 10, `noticed ${noticed}`);
});

test('in German the slide is German, with no placeholder left', async () => {
  for (const event of [...Object.keys(RESULT), 'slide-turn.join', 'slide-turn.move-up']) {
    for (let seed = 1; seed <= 20; seed++) {
      const { stage } = await visit(seed, { event, lang: 'de' });
      for (const l of stage.log.filter((x) => x.text)) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|mats?|step|block|tower|slid|self|you)\b/, `${event} seed ${seed}: "${l.text}"`);
    }
  }
});

// ---------- The second part (A7, A10): joining (the level up), sliding in order

const RESULT2 = {
  'slide-turn.join': (t) => /^Now you're standing (in the \w+ place|in front of [\w ]+|between [\w ]+ and [\w ]+)\.$/.test(t),
  'slide-turn.move-up': (t) => /^([\w ]+ slid \w+|You slid \w+|[\w ]+ was in the \w+ place and slid \w+)\.$/.test(t),
};

test('joining and sliding in order end with their result, said by Piko, whatever was answered', async () => {
  for (const [event, isResult] of Object.entries(RESULT2)) {
    let seen = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const { said, answers } = await visit(seed, { event });
      const asked = answers.filter((a) => a.event === event).length;
      if (!asked) continue;
      seen += 1;
      const results = said.filter((l) => l.text && isResult(l.text));
      assert.equal(results.length, asked, `${event} seed ${seed}`);
      for (const r of results) assert.equal(r.character, 'piko', `${event} seed ${seed}`);
    }
    assert.ok(seen > 4, `${event} seen ${seen}`);
  }
});

test('every station plays the scene it must: sliding in order last at 8, counting the line at 8c', async () => {
  const MUST = { 'slide-turn': 'slide-turn.move-up', 'slide-mats': 'slide-mats.mats' };
  for (let seed = 1; seed <= 100; seed++) {
    const id = SLIDES[seed % 2];
    const { events } = await visit(seed, { id });
    assert.ok(events.includes(MUST[id]), `seed ${seed}: ${events.join(', ')}`);
    if (id === 'slide-turn') assert.equal(events.at(-1), 'slide-turn.move-up', `seed ${seed}: ${events.join(', ')}`);
  }
});

test('only the guest claims, right about half the time, and a wrong place claim is found out by sliding', async () => {
  const right = { 'N11:check': [0, 0] };
  let foundOut = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const { said, answers } = await visit(seed, { event: 'slide-turn.move-up', wrong: false });
    for (const a of answers) {
      const type = model.question[a.question].type;
      if (!(type in right)) continue;
      right[type][a.expected ? 0 : 1] += 1;
      const claim = said.findIndex((l) => l.answer === 'yesno');
      assert.equal(said[claim - 2]?.character ?? said[claim - 1].character, GUEST, `seed ${seed}`);
      if (type === 'N11:check' && !a.expected) {
        assert.ok(said.some((l) => [...EN.notYet, ...EN.already].includes(l.text)), `seed ${seed}`);
        foundOut += 1;
      }
    }
  }
  for (const [type, [yes, no]] of Object.entries(right)) {
    assert.ok(yes + no > 20, `${type}: ${yes + no}`);
    const share = yes / (yes + no);
    assert.ok(share > 0.3 && share < 0.7, `${type}: right ${yes} of ${yes + no}`);
  }
  assert.ok(foundOut > 5, `found out ${foundOut}`);
});

test('who slides second: after a tap that does not fit, the guest asks who is at the front, then Piko points at the first and the child counts on', async () => {
  let first = 0, second = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { said, answers } = await visit(seed, { event: 'slide-turn.move-up', wrong: true });
    const a = answers.find((x) => x.event === 'slide-turn.move-up' && model.question[x.question].type === 'N11:recognize');
    if (!a || a.correct || a.none) continue;
    const text = said.map((l) => l.text);
    const ask = text.findIndex((t) => EN.whoFront.includes(t));
    assert.ok(ask > 0, `seed ${seed}: ${text.filter(Boolean).join(' | ')}`);
    assert.equal(said[ask].character, GUEST);
    first += 1;
    const here = text.findIndex((t, i) => i > ask && /is right at the front\. We count on from there\.$/.test(t ?? ''));
    if (here < 0) continue;
    assert.equal(said[here].character, 'piko');
    assert.ok(said.slice(here).some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    second += 1;
  }
  assert.ok(first > 5 && second > 0, `first ${first}, second ${second}`);
});
