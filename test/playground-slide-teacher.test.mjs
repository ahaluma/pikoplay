// Queueing at the slide with Piko as teacher, first part (plans/playground-teacher-report.md, A1 to A6, decided 10
// December 2026): who is first is called and slides, the shoe goes to whoever the child names, the guest builds its
// tower of the child's number of blocks, the guest brings the child's number of mats, and the fallen block stays
// where the child put it until the child moves it. Every answer ends with its result, said by Piko.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/playground/queue-slide.js';
import { LINES } from '../src/stations/playground/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'queue-slide');
const activity = model.activity['queue-slide'];
const EN = LINES.en;
const GUEST = 'bear';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');

// first: an event whose questions come first in the plan. wrong: the child answers with the last option.
async function visit(seed, { event = null, wrong = seed % 2 === 0, lang = 'en', range = [3, 5, 10][seed % 3] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const age = 3 + (seed % 4);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const firsts = event ? activity.events.find((e) => e.id === event).questions : [];
    Object.assign(p, {
      activity: 'queue-slide', group: GROUP(age), most: 5, anchorQuestions: [],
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
  'queue-slide.front': (t) => /^[\w ]+ was right at the top\. [\w ]+ was first\.$/.test(t),
  'queue-slide.which-step': (t) => /^[\w ]+ is on the \w+ step\. It's [\w ]+'s shoe\.$/.test(t),
  'queue-slide.blocks': (t) => /^[\w ]+'s step has \w+ blocks?\. The tower has \w+ too\.$/.test(t),
  'queue-slide.next-step': (t) => /^\w+ blocks and one more\. The next step has \w+\.$/.test(t),
  'queue-slide.come': (t) => /^(One child, one mat|\w+ children, \w+ mats)\.$/.test(t),
  'queue-slide.go': (t) => /^(One child, one mat|\w+ children, \w+ mats)\.$/.test(t),
  'queue-slide.fallen': (t) => /^The \w+ step has \w+ again\. Now every step is right\.$/.test(t),
};

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log, { seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every question of the first part ends with its result, said by Piko, whatever was answered', async () => {
  for (const [event, isResult] of Object.entries(RESULT)) {
    let seen = 0;
    // Who is on the third step shares its question with who is first, so it is asked less often.
    const seeds = event === 'queue-slide.which-step' ? 300 : 60;
    for (let seed = 1; seed <= seeds; seed++) {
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

test('the guest calls whoever the child taps first; if it is not the one at the top, the places are counted from the top', async () => {
  let counted = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { said, answers } = await visit(seed, { event: 'queue-slide.front', wrong: true });
    if (!answers.some((a) => a.event === 'queue-slide.front' && !a.correct && !a.none)) continue;
    const text = said.map((l) => l.text);
    const at = text.findIndex((t) => /^Oh, there's still somebody above/.test(t ?? ''));
    assert.ok(at > 0, `seed ${seed}`);
    assert.equal(said[at].character, GUEST);
    assert.ok(said.slice(at).some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    counted += 1;
  }
  assert.ok(counted > 5, `counted ${counted}`);
});

test('the guest builds the child\'s number of blocks; a tower too low or too high is noticed and the step counted together', async () => {
  let noticed = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { said, answers } = await visit(seed, { event: 'queue-slide.blocks' });
    const a = answers.find((x) => x.event === 'queue-slide.blocks');
    if (!a) continue;
    const text = said.map((l) => l.text);
    const from = text.findIndex((t) => /^Then I'll take (one block|\w+ blocks)\.$/.test(t ?? ''));
    const to = text.findIndex((t) => RESULT['queue-slide.blocks'](t ?? ''));
    assert.ok(from > 0 && to > from, `seed ${seed}`);
    const off = text.slice(0, to).findIndex((t, i) => i > from && /^I'm (lower|higher) than/.test(t ?? ''));
    if (a.correct) { assert.equal(off, -1, `seed ${seed}`); continue; }
    assert.ok(off > 0, `seed ${seed}`);
    assert.equal(said[off].character, GUEST);
    assert.ok(said.slice(off).some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    noticed += 1;
  }
  assert.ok(noticed > 5, `noticed ${noticed}`);
});

test('the guest brings the child\'s number of mats; a child without one or a mat left over is noticed and the children counted', async () => {
  let noticed = 0;
  for (const event of ['queue-slide.come', 'queue-slide.go']) {
    for (let seed = 1; seed <= 80; seed++) {
      const { said, answers } = await visit(seed, { event });
      const a = answers.find((x) => x.event === event);
      if (!a) continue;
      const text = said.map((l) => l.text);
      const off = text.findIndex((t) => /has no mat yet\.$|left over\.$/.test(t ?? ''));
      if (a.correct) { assert.equal(off, -1, `${event} seed ${seed}`); continue; }
      assert.ok(off > 0, `${event} seed ${seed}`);
      assert.equal(said[off].character, GUEST);
      assert.ok(said.slice(off).some((l) => l.answer === 'countAlong'), `${event} seed ${seed}`);
      noticed += 1;
    }
  }
  assert.ok(noticed > 10, `noticed ${noticed}`);
});

test('a block on the wrong step: the guest notices, the step is counted together, and the child gets to move it', async () => {
  let moved = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { said, answers } = await visit(seed, { event: 'queue-slide.fallen', range: seed % 2 ? 10 : 5 });
    const a = answers.find((x) => x.event === 'queue-slide.fallen');
    if (!a || a.correct) continue;
    const text = said.map((l) => l.text);
    const off = text.findIndex((t) => EN.oneTooManyHere.includes(t));
    assert.ok(off > 0, `seed ${seed}`);
    assert.equal(said[off].character, GUEST);
    const rest = said.slice(off);
    assert.ok(rest.some((l) => l.answer === 'countAlong'), `seed ${seed}`);
    assert.ok(rest.some((l) => l.answer === 'feed'), `seed ${seed}: the child did not get to move it`);
    moved += 1;
  }
  assert.ok(moved > 5, `moved ${moved}`);
});

test('in German the slide is German, with no placeholder left', async () => {
  for (const event of [...Object.keys(RESULT), 'queue-slide.join', 'queue-slide.neighbours', 'queue-slide.higher', 'queue-slide.move-up']) {
    for (let seed = 1; seed <= 20; seed++) {
      const { stage } = await visit(seed, { event, lang: 'de' });
      for (const l of stage.log.filter((x) => x.text)) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|mats?|step|block|tower|slid|self|you)\b/, `${event} seed ${seed}: "${l.text}"`);
    }
  }
});

// ---------- The second part (A7 to A10): joining, the hats, sliding in order

const RESULT2 = {
  'queue-slide.join': (t) => /^Now you're standing (in the \w+ place|in front of [\w ]+|between [\w ]+ and [\w ]+)\.$/.test(t),
  'queue-slide.neighbours': (t) => /^[\w ]+ is standing (in front of|behind) you\. It's [\w ]+'s hat\.$/.test(t),
  'queue-slide.higher': (t) => /^[\w ]+ is \w+ steps? higher than [\w ]+\.$/.test(t),
  'queue-slide.move-up': (t) => /^([\w ]+ slid \w+|You slid \w+|[\w ]+ was in the \w+ place and slid \w+)\.$/.test(t),
};

test('joining, the hats and sliding in order end with their result, said by Piko, whatever was answered', async () => {
  for (const [event, isResult] of Object.entries(RESULT2)) {
    let seen = 0;
    const seeds = event === 'queue-slide.higher' ? 300 : 80;
    for (let seed = 1; seed <= seeds; seed++) {
      const { said, answers } = await visit(seed, { event, range: event === 'queue-slide.higher' ? [5, 10][seed % 2] : undefined });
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

test('the last scene always comes: everybody slides in order, and nothing is played after it', async () => {
  for (let seed = 1; seed <= 100; seed++) {
    const { events } = await visit(seed);
    assert.equal(events.at(-1), 'queue-slide.move-up', `seed ${seed}: ${events.join(', ')}`);
    assert.ok(events.includes('queue-slide.join'), `seed ${seed}`);
  }
});

test('only the guest claims, right about half the time, and a wrong place claim is found out by sliding', async () => {
  const right = { 'S2:check': [0, 0], 'N11:check': [0, 0] };
  let foundOut = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const { said, answers } = await visit(seed, { event: seed % 2 ? 'queue-slide.move-up' : 'queue-slide.neighbours', wrong: false });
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
