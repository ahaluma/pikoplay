// The pond played through the visit runner with a fake stage: every event is staged, visits end, the
// no question comes twice, answers are recorded, and everybody gets a fair share of the talk.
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
const AGREE = TALK_EN.agree;

const sm = stateModels.find((s) => s.activity === 'feed-ducks');
const activity = model.activity['feed-ducks'];

async function run(seed, { age = 3 + (seed % 4), guest = seed % 2 ? 'penguin' : null, answer, brought = [], questions = null } = {}) {
  const random = seeded(seed);
  const state = { profile: { age } };
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { random });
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
    for (const q of r.asked) asked.add(model.question[q].type);
    // At the end the board is empty and only ducks are left on the water.
    assert.ok(![...r.stage.things.keys()].some((id) => /^bread-/.test(id)), `seed ${seed}: things left over`);
  }
  assert.ok(asked.size >= 5, `only ${[...asked].join(', ')} were asked`);
});

test('nobody leads: the friends other than the player\'s character speak about the same share', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { talk: all } = await run(seed);
    const talk = Object.fromEntries(Object.entries(all).filter(([who]) => who !== 'player'));
    const values = Object.values(talk), mean = values.reduce((a, b) => a + b, 0) / values.length;
    for (const [who, n] of Object.entries(talk)) assert.ok(n <= mean * 1.5 + 2, `seed ${seed}: ${who} speaks ${n} of ${JSON.stringify(all)}`);
  }
});

test('the player\'s character only asks, says "Let\'s check." or says the child\'s answer (docs/concept.md)', async () => {
  let asked = 0, checked = 0, answered = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed);
    stage.log.forEach((l, i) => {
      if (!l.text || l.character !== 'fox') return;
      const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
      if (afterAnswer) answered += 1;
      else if (l.text === "Let's check.") checked += 1;
      else if (/\?$/.test(l.text)) asked += 1;
      else assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
    });
  }
  assert.ok(asked > 0 && checked > 0 && answered > 0, `asked ${asked}, checked ${checked}, answered ${answered}`);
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
    // Four pieces for three ducks: one is left over, and somebody says so.
    assert.ok(stage.log.some((l) => l.text === 'One piece is left over.'), `seed ${seed}: the child's number was not put out`);
  }
  assert.ok(asked > 5, `asked ${asked} times`);
});

test('no fixed number of questions to the child, and never one question straight after another', async () => {
  let most = 0;
  const all = activity.events.flatMap((e) => e.questions);
  for (let seed = 1; seed <= 120; seed++) {
    // A child for whom every question of the activity is open: only that decides how many it gets.
    const { asked, stage } = await run(seed, { questions: all });
    most = Math.max(most, asked.length);
    // Between two questions the child answers in words (doing something is not a question) the situation changes: something happens on the stage, or a friend
    // says something that is neither a question nor the reaction to the answer.
    const turns = stage.log.map((l, i) => (['number', 'picture', 'yesno', 'side', 'pick'].includes(l.answer) ? i : -1)).filter((i) => i >= 0);
    const reaction = [TALK_EN.agree, TALK_EN.letsCheck, TALK_EN.countAlong].flat();
    for (let k = 1; k < turns.length; k++) {
      const between = stage.log.slice(turns[k - 1] + 1, turns[k]);
      const changed = between.some((l) => (l.text ? l.character !== 'fox' && !/\?$/.test(l.text) && !reaction.includes(l.text) && !/^\w+\.$/.test(l.text) : !l.answer));
      assert.ok(changed, `seed ${seed}: one question straight after another`);
    }
  }
  // The plan sets no number; a visit to the pond has three or four scenes, and each asks one question at most.
  assert.equal(plan(model, { age: 4, anchors: {}, knowledge: {} }, { random: seeded(1) }).most, Infinity);
  assert.ok(most >= 3, `at most ${most} questions in a visit`);
});

test('after the child\'s answer: right, a friend agrees; wrong, "Let\'s check." and somebody else checks', async () => {
  let agreed = 0, checks = 0;
  const ways = new Set();
  for (let seed = 1; seed <= 60; seed++) {
    for (const wrong of [false, true]) {
      // The "child" answers the first option, or one that does not fit.
      const answer = wrong ? (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec)) : null;
      const { stage } = await run(seed, { answer });
      const said = stage.log.filter((l) => l.text);
      said.forEach((l, i) => {
        if (l.character !== 'fox' || /\?$/.test(l.text) || l.text === "Let's check.") return;
        const next = said[i + 1];
        if (!next) return;
        if (AGREE.includes(next.text)) { agreed += 1; ways.add(next.text); assert.ok(!l.text.toLowerCase().includes(next.text.toLowerCase().replace(/\.$/, '')), `"${l.text}" answered with "${next.text}"`); assert.notEqual(next.character, 'fox'); }
        if (next.text === "Let's check.") {
          checks += 1;
          const then = said[i + 2];
          // Never the player's character after its own answer. With two friends, the one who says it does not
          // check; with Piko alone, Piko says it and the child counts along.
          assert.notEqual(next.character, 'fox', `seed ${seed}: the player's character says "Let's check." to its own answer`);
          const two = new Set(said.map((x) => x.character)).size > 2;
          if (then && two) assert.notEqual(then.character, next.character, `seed ${seed}: the one who says "Let's check." checks too: "${then.text}"`);
        }
      });
    }
  }
  assert.ok(agreed > 0 && checks > 0, `agreed ${agreed}, checks ${checks}`);
  // Agreeing sounds different from time to time, in both languages the same number of ways.
  assert.ok(ways.size >= 3, [...ways].join(' '));
  assert.equal(TALK_DE.agree.length, AGREE.length);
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

test('a claim is said by the one who makes it before anybody asks about it, and nobody judges or checks their own', async () => {
  let claims = 0, alone = 0;
  for (let seed = 1; seed <= 200; seed++) {
    for (const guest of ['penguin', null]) {
      const { stage } = await run(seed, { guest });
      const said = stage.log.filter((l) => l.text || l.answer);
      said.forEach((l, i) => {
        if (!/Is that right\?$/.test(l.text ?? '')) return;
        claims += 1;
        const claim = said[i - 1];
        assert.ok(claim?.text && !/\?$/.test(claim.text), `seed ${seed}: no claim before "${l.text}"`);
        assert.notEqual(claim.character, 'fox', `seed ${seed}: the player's character claimed "${claim.text}"`);
        // Only the claimant alone may ask about their own words, and then with nothing but "Is that right?".
        if (l.character === claim.character) { alone += 1; assert.equal(l.text, 'Is that right?', `seed ${seed}`); assert.equal(guest, null); }
        else assert.match(l.text, /\b(says|thinks|claims|is sure|counts|looks|works|watched|saw|put|adds)\b/, `seed ${seed}: "${l.text}" does not name who`);
        // Whoever answers, agrees, says "Let's check." or counts next is somebody else (unless Piko is alone).
        const after = said.slice(i + 1, i + 5).filter((x) => x.text && !/\?$/.test(x.text));
        if (guest) for (const x of after.slice(0, 3)) {
          if (/^(Yes, that is right|Yes, that's right|Hmm, I do not think so|I don't think so|I think so too|Let us count|Let's count)/.test(x.text)) assert.notEqual(x.character, claim.character, `seed ${seed}: ${x.character} judges their own claim "${claim.text}" with "${x.text}"`);
        }
      });
    }
  }
  assert.ok(claims > 50 && alone > 0, `claims ${claims}, alone ${alone}`);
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
    const fed = texts.lastIndexOf('<feeding>');
    texts.forEach((t, i) => { if (/fl(ew|y|ies|ying) (away|off)|look full|had enough/.test(t)) assert.ok(fed >= 0 && i > fed, `seed ${seed}: "${t}" before the feeding`); });
    texts.forEach((t, i) => { if (/enough bread\.$|want bread too/.test(t)) assert.ok(fed < 0 || i < texts.indexOf('<feeding>'), `seed ${seed}: "${t}" after the feeding`); });
  }
});
