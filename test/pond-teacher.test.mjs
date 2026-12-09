// Feeding the ducks with Piko as teacher (plans/pond-teacher-report.md, decided 9 December 2026): every question
// is tried out in the world and ends with the result said aloud; the guest makes every claim, right about half
// the time, notices what does not fit and names its own mistake only afterwards; Piko never claims.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import script from '../src/stations/pond/feed-ducks.js';
import { LINES } from '../src/stations/pond/lines.js';
import { thingPicture, BREAD_SHAPES } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');
const ALL = model.activity['feed-ducks'].events.flatMap((e) => e.questions);
const EN = LINES.en;

// A child for whom every question is open, in an order of its own; yes or no by chance.
async function visit(seed, { claims = [], answer = null } = {}) {
  const random = seeded(seed);
  const age = 3 + (seed % 4);
  const p = plan(model, { age, anchors: {}, knowledge: {} }, { random });
  const r0 = seeded(seed * 13 + 1);
  Object.assign(p, { questions: [...ALL].sort(() => r0() - 0.5), anchorQuestions: [] });
  const stage = fakeStage({ answer: answer ?? ((spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : first(spec))) });
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: 'penguin' }, state: { profile: { age } }, day: '2027-01-01', random, claims });
  return { ...r, stage, said: stage.log.filter((l) => l.text || l.answer) };
}

test('the guest\'s claims are right about half the time over the visits, never three alike in a row', async () => {
  let claims = [];
  const heard = [];
  for (let seed = 1; seed <= 300; seed++) {
    // The memory comes back from the visit and goes into the next one, as the frame does.
    const r = await visit(seed, { claims });
    heard.push(...newOnes(claims, r.claims));
    claims = r.claims;
    assert.ok(claims.length <= 10, `seed ${seed}`);
  }
  assert.ok(heard.length > 60, `only ${heard.length} claims`);
  const share = heard.filter(Boolean).length / heard.length;
  assert.ok(share > 0.4 && share < 0.6, `right ${share}`);
  for (let i = 2; i < heard.length; i++) assert.ok(!(heard[i] === heard[i - 1] && heard[i] === heard[i - 2]), `three alike at ${i}`);
});

// The claims a visit added to the memory (it keeps the last ten).
function newOnes(before, after) {
  for (let k = Math.min(before.length, after.length); k >= 0; k--) {
    const tail = before.slice(before.length - k);
    if (after.slice(0, k).every((x, i) => x === tail[i])) return after.slice(k);
  }
  return after;
}

test('only the guest claims, and asks the child for help; Piko never claims', async () => {
  let n = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said } = await visit(seed);
    said.forEach((l, i) => {
      if (l.answer !== 'yesno') return;
      const ask = said[i - 1], claim = said[i - 2];
      n += 1;
      assert.equal(claim.character, 'penguin', `seed ${seed}: "${claim.text}"`);
      assert.equal(ask.character, 'penguin', `seed ${seed}: "${ask.text}"`);
    });
  }
  assert.ok(n > 40, `claims ${n}`);
});

test('every hand-out of bread or crumbs ends with the result, the same sentence whatever was answered', async () => {
  let endings = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said, stage } = await visit(seed);
    said.forEach((l, i) => {
      if (l.answer !== 'feed' || said[i - 1]?.answer === 'feed' || said[i - 1]?.answer === 'putOut') return;
      // The first feeding of a hand-out: its result follows before the next question.
      const rest = said.slice(i + 1);
      const next = rest.findIndex((x) => ['number', 'yesno', 'pick', 'countAlong', 'putOut'].includes(x.answer) && !/^(Shall we count|Can you get)/.test(rest[rest.indexOf(x) - 1]?.text ?? ''));
      const upTo = rest.slice(0, next < 0 ? rest.length : next + 1);
      const result = upTo.find((x) => /^\w+ ducks?, \w+ (pieces?|crumbs?)\. (One for each|\w+ (is|are) left over)\.$/.test(x.text ?? ''));
      assert.ok(result, `seed ${seed}: no result after the feeding`);
      assert.equal(result.character, 'piko', `seed ${seed}`);
      endings += 1;
    });
    assert.ok(![...stage.things.keys()].some((id) => /^bread-/.test(id)), `seed ${seed}: bread left over at the end`);
  }
  assert.ok(endings > 150, `endings ${endings}`);
});

test('the guest notices what does not fit, the child counts with Piko, and the guest names its own mistake only afterwards', async () => {
  let noticed = 0, mistakes = 0;
  const notice = new Set([...EN.noticeWaiting(1), ...EN.noticeWaiting(2), ...EN.noticeLeft(1), ...EN.noticeLeft(2)]);
  const named = new Set(Object.values(EN.mistake).flat());
  for (let seed = 1; seed <= 150; seed++) {
    // A child who always says yes, so the guest's wrong claims go through and the world shows them.
    const { said } = await visit(seed, { answer: (spec, first) => (spec.kind === 'yesno' ? true : first(spec)) });
    said.forEach((l, i) => {
      if (notice.has(l.text)) {
        noticed += 1;
        assert.equal(l.character, 'penguin', `seed ${seed}`);
      }
      if (named.has(l.text)) {
        mistakes += 1;
        assert.equal(l.character, 'penguin', `seed ${seed}`);
        // Only after the world showed it: the ducks or the divers were counted just before.
        const before = said.slice(Math.max(0, i - 3), i).map((x) => x.text ?? '');
        assert.ok(before.some((t) => /^\w+ (ducks?|dived)\.$|^\w+ pieces?\.$|ducks?\.$/.test(t)), `seed ${seed}: "${l.text}" before anything was counted: ${before.join(' | ')}`);
      }
    });
  }
  assert.ok(noticed > 20, `noticed ${noticed}`);
  assert.ok(mistakes > 10, `mistakes ${mistakes}`);
});

test('the divers always come back up, and the number that dived is said at the end', async () => {
  let dives = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { events, said } = await visit(seed);
    if (!events.includes('feed-ducks.dive')) continue;
    dives += 1;
    assert.ok(said.some((l) => /dived\. Now (it's|they're all) back up\.$|under the water\. \w+ ducks?\.$|^\w+ ducks?, \w+ crumbs?\./.test(l.text ?? '')), `seed ${seed}: no ending of the diving`);
  }
  assert.ok(dives > 50, `dives ${dives}`);
});

test('"More on top or under the water?" is no longer asked at the pond', () => {
  const dive = model.activity['feed-ducks'].events.find((e) => e.id === 'feed-ducks.dive');
  assert.ok(!dive.questions.some((q) => model.question[q].type === 'N8-more:recognize'));
  assert.equal(script.events['feed-ducks.dive'].questions['N8-more:recognize'], undefined);
});

test('the bread is cut in geometric shapes, flat and solid, and nobody talks about the shapes', () => {
  assert.deepEqual(BREAD_SHAPES, ['circle', 'square', 'triangle', 'rectangle', 'cube', 'cuboid']);
  const pictures = BREAD_SHAPES.map((_, i) => thingPicture('bread', i));
  assert.equal(new Set(pictures).size, BREAD_SHAPES.length);
  // A bag shows as many pieces as are in it.
  for (const k of [1, 4, 11]) assert.equal((thingPicture('bread-bag', k).match(/scale\(\.8\)/g) ?? []).length, k);
  for (const l of Object.values(LINES)) {
    const all = JSON.stringify(l, (_, v) => (typeof v === 'function' ? String(v) : v));
    assert.doesNotMatch(all, /circle|square|triangle|rectangle|cube|cuboid|Kreis|Quadrat|Dreieck|Rechteck|Würfel|Quader/i);
  }
});
