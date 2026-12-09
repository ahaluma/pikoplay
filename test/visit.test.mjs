// The pond played through the visit runner with a fake stage: every event is staged, visits end, no question
// comes twice, answers are recorded, and every answer is taken up without a verdict.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit, fill } from '../src/play/visit.js';
import { STAGE_API } from '../src/stage/script-stage.js';
import script from '../src/stations/pond/feed-ducks.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import TALK_EN from '../content/lang/en/talk.js';
import TALK_DE from '../content/lang/de/talk.js';
import { takenUp, isTakeUp, VERDICT } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');
const activity = model.activity['feed-ducks'];

// Every question of the activity, in an order of its own for each seed: a child for whom all of them are open.
const ALL = activity.events.flatMap((e) => e.questions);
const shuffled = (seed) => { const r = seeded(seed * 31 + 7); return [...ALL].map((q) => [r(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q); };

async function run(seed, { age = 3 + (seed % 4), guest = seed % 2 ? 'penguin' : null, answer, brought = [], questions = null, open = false } = {}) {
  const random = seeded(seed);
  const state = { profile: { age } };
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { random });
  if (open) questions = shuffled(seed);
  if (questions) Object.assign(p, { questions, anchorQuestions: [] });
  const stage = fakeStage({ answer });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest }, state, day: '2027-01-01', random, brought });
  return { ...r, plan: p, stage };
}

test('every event of feeding the ducks has a scene, and every question type is staged or explained', () => {
  for (const e of activity.events) {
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
    assert.ok(![...r.stage.things.keys()].some((id) => /^bread-/.test(id)), `seed ${seed}: things left over`);
    // Children for whom every question is open, in their own order: the questions of the pond all come up.
    const o = await run(seed, { open: true, guest: 'penguin' });
    assert.equal(new Set(o.asked).size, o.asked.length, `seed ${seed}: a question twice`);
    for (const q of o.asked) asked.add(model.question[q].type);
  }
  // One more duck, one fewer and how many pieces after one landed need a small pond and one duck landing; they
  // are played in their own tests (one-then-more.test.mjs and the landing test below).
  const rare = ['N9-more:recognize', 'N9-fewer:recognize', 'N9-more:apply'];
  const types = new Set(ALL.map((q) => model.question[q].type).filter((t) => !rare.includes(t)));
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
  assert.ok(asked > 0 && answered > 0, `asked ${asked}, answered ${answered}`);
});

test('a duck lands before the feeding: how many pieces now? The child\'s number is put out, and it is not asked again', async () => {
  let asked = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const random = seeded(seed);
    const p = plan(model, { age: 6, anchors: {}, knowledge: {} }, { random, stations: ['pond'] });
    if (p.activity !== 'feed-ducks') continue;
    // Two ducks, and the child practises one more up to 3 by using it; the other bread questions are open too.
    Object.assign(p, { anchorQuestions: [], questions: ['N9-more-3:apply', 'N8-same-3:apply', 'N5-3:apply'], setup: { ...p.setup, ducks: 2, bread: 2, range: 3 } });
    // The "child" says the highest card: one piece too many.
    const stage = fakeStage({ answer: (spec, first) => (spec.kind === 'number' ? spec.options.at(-1) : first(spec)) });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: 'penguin' }, state: { profile: { age: 6 } }, day: '2027-01-01', random });
    const at = r.asked.indexOf('N9-more-3:apply');
    if (at < 0) continue;
    asked += 1;
    assert.ok(r.events.indexOf('feed-ducks.land') < r.events.indexOf('feed-ducks.bread'), `seed ${seed}: asked after the feeding`);
    // How many pieces we need is not asked a second time in the bread scene.
    assert.ok(!r.asked.slice(at + 1).some((q) => /^(N8-same|N5)-\d+:apply$/.test(q)), `seed ${seed}: ${r.asked}`);
    // Four pieces for three ducks: one is left over, the guest notices, and Piko says the result.
    assert.ok(stage.log.some((l) => /^Oh, there's a piece left over\.|^Look, one is still lying there\./.test(l.text ?? '')), `seed ${seed}: the child's number was not put out`);
    assert.ok(stage.log.some((l) => l.text === 'Three ducks, three pieces. One is left over.'), `seed ${seed}: no result`);
  }
  assert.ok(asked > 5, `asked ${asked} times`);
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
  // The plan sets no number; a visit to the pond has three or four scenes, and each asks one question at most.
  // "How many ducks?" and "How many pieces?" are one problem: a visit asks one of them (feed-ducks.js, breadWanted).
  assert.equal(plan(model, { age: 4, anchors: {}, knowledge: {} }, { random: seeded(1) }).most, Infinity);
  assert.ok(most >= 3, `at most ${most} questions in a visit`);
});

test('after the child\'s answer Piko takes it up the same way, right or wrong: nobody agrees, nobody says "Let\'s check."', async () => {
  const lines = { right: new Set(), wrong: new Set() };
  let taken = 0, results = 0, numbers = 0;
  for (let seed = 1; seed <= 60; seed++) {
    for (const wrong of [false, true]) {
      // The "child" answers the first option, or one that does not fit.
      const answer = wrong ? (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec)) : null;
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

test('under five there is no landing scene, and only the easy diving question (docs/concept.md)', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const age = 3 + (seed % 4);
    const r = await run(seed, { age });
    const types = r.asked.map((q) => model.question[q].type);
    if (age < 5) {
      assert.ok(!r.events.includes('feed-ducks.land'), `seed ${seed}, age ${age}: ducks landed`);
      assert.ok(!types.some((t) => /^N(15|7|8-more|16|17):/.test(t)), `seed ${seed}, age ${age}: ${types.join(', ')}`);
      assert.ok(!r.stage.log.some((l) => /in all|How many (ducks )?are left|more (just )?landed|flew/.test(l.text ?? '')), `seed ${seed}, age ${age}`);
    }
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
  for (const [id, scene] of Object.entries(script.events)) {
    for (const type of Object.keys(scene.questions ?? {})) {
      if (!type.endsWith(':check')) continue;
      assert.match(scene.questions[type].toString(), /claim:/, `${id} ${type}: no claim`);
    }
  }
});

test('the order follows the story: crumbs to dive for only after the feeding, and no duck flies away hungry', async () => {
  for (let seed = 1; seed <= 200; seed++) {
    const { events, stage } = await run(seed, { age: 5 + (seed % 2) });
    const at = (id) => events.indexOf(`feed-ducks.${id}`);
    if (at('dive') >= 0) assert.ok(at('bread') >= 0 && at('bread') < at('dive'), `seed ${seed}: ${events.join(' ')}`);
    const texts = stage.log.map((l) => l.text ?? (l.answer === 'feed' ? '<feeding>' : ''));
    const fed = texts.indexOf('<feeding>');
    texts.forEach((t, i) => { if (/fl(ew|y|ies|ying) (away|off)|look full|had enough/.test(t)) assert.ok(fed >= 0 && i > fed, `seed ${seed}: "${t}" before the feeding`); });
    texts.forEach((t, i) => { if (/enough bread\.$|want bread too/.test(t)) assert.ok(fed < 0 || i < texts.indexOf('<feeding>'), `seed ${seed}: "${t}" after the feeding`); });
  }
});
