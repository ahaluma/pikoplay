// The pond's three small stations (feeding, diving, two ducks sharing) played through the visit runner with a fake stage: every event is staged, visits end, no question
// comes twice, answers are recorded, and every answer is taken up without a verdict.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit, fill } from '../src/play/visit.js';
import { STAGE_API } from '../src/stage/script-stage.js';
import script from '../src/stations/pond/feed-ducks.js';
import diveDucks from '../src/stations/pond/dive-ducks.js';
import shareCrumbs from '../src/stations/pond/share-crumbs.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import TALK_EN from '../content/lang/en/talk.js';
import TALK_DE from '../content/lang/de/talk.js';
import { takenUp, isTakeUp, VERDICT } from './helpers/reaction.mjs';

const SCRIPTS = { 'feed-ducks': script, 'dive-ducks': diveDucks, 'share-crumbs': shareCrumbs };
const IDS = Object.keys(SCRIPTS);
const questionsOf = (id) => model.activity[id].events.flatMap((e) => e.questions);
const ALL = IDS.flatMap(questionsOf);

// Every question of the activity, in an order of its own for each seed: a child for whom all of them are open.
const shuffled = (seed, id) => { const r = seeded(seed * 31 + 7); return [...questionsOf(id)].map((q) => [r(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q); };

// One visit to one of the pond's small stations; they take turns by seed unless one is named.
async function run(seed, { age = 3 + (seed % 4), guest = seed % 2 ? 'penguin' : null, answer, brought = [], questions = null, open = false, activity = IDS[seed % 3] } = {}) {
  const random = seeded(seed);
  const state = { profile: { age } };
  const sm = stateModels.find((s) => s.activity === activity), script = SCRIPTS[activity];
  const p = { ...plan(model, { age, anchors: {}, knowledge: {} }, { random, stations: ['pond'] }), activity };
  p.setup = { ...p.setup, ducks: p.setup.ducks ?? 4 };
  if (open) questions = shuffled(seed, activity);
  if (questions) Object.assign(p, { questions, anchorQuestions: [] });
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest }, state, day: '2027-01-01', random, brought });
  return { ...r, plan: p, stage };
}

test('every event at the pond has a scene, and every question type is staged or explained', () => {
  for (const id of IDS) for (const e of model.activity[id].events) {
    const script = SCRIPTS[id];
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) {
      const type = model.question[q].type;
      assert.ok(scene.questions?.[type] || script.unstaged[type], `${e.id}: ${type} is neither staged nor explained`);
    }
  }
});

test('the fake stage offers exactly what the real stage offers', () => {
  assert.deepEqual(Object.keys(fakeStage()).filter((k) => !['log', 'things'].includes(k)).sort(), [...STAGE_API].sort());
});

test('200 visits end, ask no question twice and record every answer', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed);
    assert.ok(r.asked.length <= r.plan.most, `seed ${seed}: ${r.asked.length} questions`);
    assert.equal(new Set(r.asked).size, r.asked.length, `seed ${seed}: a question twice`);
    const recorded = Object.values(r.state.knowledge ?? {}).reduce((n, list) => n + list.length, 0);
    assert.equal(recorded, r.asked.length, `seed ${seed}: answers not recorded`);
    // At the end the board is empty and only ducks are left on the water.
    assert.ok(![...r.stage.things.keys()].some((id) => /^(bread|crumb)-/.test(id)), `seed ${seed}: things left over`);
    // Children for whom every question is open, in their own order: the questions of the pond all come up.
    const o = await run(seed, { open: true, guest: 'penguin' });
    assert.equal(new Set(o.asked).size, o.asked.length, `seed ${seed}: a question twice`);
    for (const q of o.asked) asked.add(model.question[q].type);
  }
  const types = new Set(ALL.map((q) => model.question[q].type));
  for (const t of types) assert.ok(asked.has(t), `${t} was never asked`);
});

test('the player\'s character only asks or says the child\'s answer, never "Let\'s check." (docs/concept.md)', async () => {
  let asked = 0, answered = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    stage.log.forEach((l, i) => {
      if (!l.text || l.character !== 'fox') return;
      const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
      if (afterAnswer) answered += 1;
      else if (/\?$/.test(l.text)) asked += 1;
      else assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
    });
  }
  // Since 10 December 2026 nobody asks the group, so at the pond the player's character may ask nothing at all.
  assert.ok(answered > 0, `asked ${asked}, answered ${answered}`);
});

test('feeding the ducks is a ladder: it starts on one level and goes down, as help, only while the bread does not fit', async () => {
  const levelOf = (q) => (/^N8-same-\d+:(apply|check)$/.test(q) ? 0 : /^N6-\d+:recognize$/.test(q) ? 1 : /^N4-\d+:do$/.test(q) ? 2 : -1);
  let down = 0, once = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const r = await run(seed, { activity: 'feed-ducks', open: true, guest: 'penguin' });
    const levels = r.asked.map(levelOf);
    assert.ok(levels.every((l) => l >= 0), `seed ${seed}: ${r.asked}`);
    for (let i = 1; i < levels.length; i++) assert.ok(levels[i] > levels[i - 1], `seed ${seed}: ${r.asked}`);
    // A solution that fits ends the ladder: whatever was asked last was answered, and nothing came after.
    if (levels.length > 1) down += 1;
    if (levels.length === 1) once += 1;
    assert.ok(r.solvedAt >= levels[0], `seed ${seed}: solved on ${r.solvedAt}`);
  }
  assert.ok(down > 20 && once > 20, `down ${down}, once ${once}`);
});

test('no fixed number of questions to the child, and never one question straight after another', async () => {
  let most = 0;
  for (let seed = 1; seed <= 120; seed++) {
    // A child for whom every question of the activity is open: only that decides how many it gets.
    const { asked, stage } = await run(seed, { open: true });
    most = Math.max(most, asked.length);
    // Between two questions the child answers in words (doing something is not a question) the situation changes: something happens on the stage, or a friend
    // says something that is neither a question nor the reaction to the answer.
    const turns = stage.log.map((l, i) => (['number', 'picture', 'yesno', 'side', 'pick'].includes(l.answer) ? i : -1)).filter((i) => i >= 0);
    const reaction = (t) => isTakeUp(t) || t.endsWith(TALK_EN.countAlong);
    for (let k = 1; k < turns.length; k++) {
      const between = stage.log.slice(turns[k - 1] + 1, turns[k]);
      const changed = between.some((l) => (l.text ? l.character !== 'fox' && !/\?$/.test(l.text) && !reaction(l.text) && !/^\w+\.$/.test(l.text) : !l.answer));
      assert.ok(changed, `seed ${seed}: one question straight after another`);
    }
  }
  // The plan sets no number. Since the flow of 10 December 2026 a visit is one small station with one problem,
  // so the child's sub-task is usually a single question.
  assert.equal(plan(model, { age: 4, anchors: {}, knowledge: {} }, { random: seeded(1) }).most, Infinity);
  assert.ok(most >= 1, `at most ${most} questions in a visit`);
});

test('after the child\'s answer Piko takes it up the same way, right or wrong: nobody agrees, nobody says "Let\'s check."', async () => {
  const lines = { right: new Set(), wrong: new Set() };
  let taken = 0, results = 0, numbers = 0;
  // 300 visits: with fewer, a take-up line can by chance follow only one kind of answer.
  for (let seed = 1; seed <= 300; seed++) {
    for (const wrong of [false, true]) {
      // The "child" answers the first option, or one that does not fit (a yes or a no by turns, so that a "yes"
      // can miss too).
      const answer = wrong ? (spec, first) => (spec.kind === 'yesno' ? seed % 2 === 0 : spec.kind === 'number' ? spec.options.at(-1) : first(spec)) : null;
      const { stage, answers } = await run(seed, { answer, open: seed % 2 === 0 });
      taken += takenUp(stage.log, { seed });
      const said = stage.log.filter((l) => l.text || l.answer);
      // Which line followed an answer that fitted, and one that did not: the same lines can come after both.
      let k = 0;
      said.forEach((l, i) => {
        if (!isTakeUp(l.text)) return;
        const a = answers.filter((x) => !x.none)[k++];
        if (a) lines[a.correct ? 'right' : 'wrong'].add(l.text.replace(/(then|Okay,|All right,) [a-z-]+\./, '$1 N.'));
      });
      // After a number answer, the right number is said before the next question: the result, the same after a
      // right answer and after a wrong one that was counted again.
      // Number and yes/no answers in the order they were given (other answers, such as picking a bag or putting
      // bread out, are left out on both sides).
      const qs = said.map((l, i) => (['number', 'yesno'].includes(l.answer) && said[i + 1]?.character === 'fox' ? i : -1)).filter((i) => i >= 0);
      answers.filter((a) => !a.none && ['number', 'boolean'].includes(typeof a.expected)).forEach((a, j) => {
        if (typeof a.expected !== 'number' || qs[j] === undefined) return;
        numbers += 1;
        const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
        const after = said.slice(qs[j] + 2, qs[j + 1] ?? said.length).filter((l) => l.text && l.character !== 'fox' && !isTakeUp(l.text) && !/^\w+\.$/.test(l.text));
        if (after.some((l) => new RegExp(`\\b(${a.expected}|${words[a.expected]})\\b`, 'i').test(l.text))) results += 1;
      });
    }
  }
  assert.ok(taken > 50, `taken up ${taken}`);
  for (const t of lines.right) assert.ok(lines.wrong.has(t), `"${t}" only after right answers`);
  for (const t of lines.wrong) assert.ok(lines.right.has(t), `"${t}" only after wrong answers`);
  assert.equal(results, numbers, `the result is said after ${results} of ${numbers} number answers`);
  // Taking up sounds different from time to time, in both languages the same number of ways.
  for (const kind of ['number', 'other', 'doubt']) assert.equal(TALK_DE.takeUp[kind].length, TALK_EN.takeUp[kind].length);
  assert.ok(!TALK_EN.agree && !TALK_EN.letsCheck && !TALK_DE.agree && !TALK_DE.letsCheck);
});

test('the player\'s character never answers a group question in the child\'s place', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    const lines = stage.log;
    for (let i = 1; i < lines.length; i++) {
      if (/(Yes, that is right|Yes, that's right|I do not think so|I don't think so|is missing|are missing)/.test(lines[i].text ?? '') && /\?$/.test(lines[i - 1].text ?? '')) {
        assert.notEqual(lines[i].character, 'fox', `seed ${seed}: the player's character answered "${lines[i].text}"`);
      }
    }
  }
});

test('fill puts in the values and speaks of one duck, not one ducks', () => {
  assert.equal(fill('{n} {things} on the pond.', { n: 1, things: 'ducks' }, script.words.en.singular), '1 duck on the pond.');
  assert.equal(fill('{n} {things}.', { n: 1, things: 'crumbs' }, shareCrumbs.words.en.singular), '1 crumb.');
  assert.equal(fill('{who} says: {k} are hidden.', { who: 'Piko', k: 1 }), 'Piko says: 1 is hidden.');
  assert.throws(() => fill('{n} and {m}', { n: 1 }), /Missing placeholder/);
});

test('no question comes from nowhere: the story gives a reason before each question to the child (docs/concept.md)', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    let since = [];
    for (const l of stage.log) {
      if (l.answer && !['number', 'picture', 'yesno', 'side', 'pick'].includes(l.answer)) since = [];
      else if (l.answer) {
        // The question itself, and before it something the friends said or did that leads to it.
        assert.ok(since.length >= 2, `seed ${seed}: a question without a lead-in: ${JSON.stringify(since)}`);
        since = [];
      } else if (l.text) since.push(l.text);
    }
  }
});

test('bringing the bread rotates through everybody, the player\'s character too, and never twice in a row', async () => {
  let brought = [];
  for (let seed = 1; seed <= 30; seed++) ({ brought } = await run(seed, { guest: 'penguin', brought }));
  const all = [];
  let memory = [];
  for (let seed = 1; seed <= 30; seed++) {
    const r = await run(seed, { guest: 'penguin', brought: memory });
    memory = r.brought;
    all.push(memory.at(-1).who);
  }
  for (const who of ['player', 'piko', 'guest']) assert.ok(all.filter((w) => w === who).length >= 8, `${who}: ${all.join(' ')}`);
  all.forEach((w, i) => i && assert.notEqual(w, all[i - 1], all.join(' ')));
  assert.ok(brought.length <= 6, 'the memory keeps the last six');
});

test('no duck lands or flies away at the pond any more (one more and one fewer are at the slide)', async () => {
  for (let seed = 1; seed <= 90; seed++) {
    const r = await run(seed);
    assert.ok(!r.stage.log.some((l) => /more (just )?landed|flew|fly away|getting a visitor/i.test(l.text ?? '')), `seed ${seed}`);
  }
});

test('only the guest claims, says it before anybody asks about it, asks the child for help, and does not check it', async () => {
  let claims = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const { stage } = await run(seed, { guest: 'penguin', open: seed % 2 === 0 });
    const said = stage.log.filter((l) => l.text || l.answer);
    said.forEach((l, i) => {
      if (!said[i + 1]?.answer || said[i + 1].answer !== 'yesno' || l.character === 'fox') return;
      claims += 1;
      const claim = said[i - 1];
      assert.ok(claim?.text && !/\?$/.test(claim.text), `seed ${seed}: no claim before "${l.text}"`);
      assert.notEqual(claim.character, 'fox', `seed ${seed}: the player's character claimed "${claim.text}"`);
      // The guest asks for help with the guest's own claim, in a few words ("Penguin... Is that right?").
      if (claim.character === 'penguin') {
        assert.equal(l.character, 'penguin', `seed ${seed}`);
        assert.ok(TALK_EN.askHelp.some((h) => l.text.endsWith(h.charAt(0).toLowerCase() + h.slice(1)) || l.text.endsWith(h)), `seed ${seed}: "${l.text}"`);
      } else assert.match(l.text, /\b(says|thinks|claims|is sure|counts|looks|works|watched|saw|put|adds)\b/, `seed ${seed}: "${l.text}" does not name who`);
      // Whoever counts or shows next is somebody else.
      const after = said.slice(i + 2).filter((x) => x.text && x.character !== 'fox' && !/\?$/.test(x.text));
      for (const x of after.slice(1, 3)) if (/^(One|Let's count)/.test(x.text)) assert.notEqual(x.character, claim.character, `seed ${seed}: ${x.character} checks their own claim`);
    });
  }
  assert.ok(claims > 30, `claims ${claims}`);
});

test('every check question of the pond comes with the claim somebody says first', () => {
  for (const script of Object.values(SCRIPTS)) for (const [id, scene] of Object.entries(script.events)) {
    for (const type of Object.keys(scene.questions ?? {})) {
      if (!type.endsWith(':check')) continue;
      assert.match(scene.questions[type].toString(), /claim:/, `${id} ${type}: no claim`);
    }
  }
});
