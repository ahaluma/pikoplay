// Feeding the ducks with Piko as teacher (plans/pond-teacher-report.md, decided 9 December 2026): every question
// is tried out in the world and ends with the result said aloud; the guest makes every claim, right about half
// the time, notices what does not fit and names its own mistake only afterwards; Piko never claims.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import feedDucks from '../src/stations/pond/feed-ducks.js';
import diveDucks from '../src/stations/pond/dive-ducks.js';
import shareCrumbs from '../src/stations/pond/share-crumbs.js';
import { LINES } from '../src/stations/pond/lines.js';
import { thingPicture, BREAD_SHAPES } from '../src/stage/things.js';
import { heard } from './helpers/heard.mjs';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const SCRIPTS = { 'feed-ducks': feedDucks, 'dive-ducks': diveDucks, 'share-crumbs': shareCrumbs };
const EN = heard(LINES.en);

// A child for whom every question is open, in an order of its own; yes or no by chance. The three small
// stations at the pond take turns by seed, unless one is named.
async function visit(seed, { claims = [], answer = null, activity = Object.keys(SCRIPTS)[seed % 3] } = {}) {
  const script = SCRIPTS[activity], sm = stateModels.find((s) => s.activity === activity);
  const ALL = model.activity[activity].events.flatMap((e) => e.questions);
  const random = seeded(seed);
  const age = 3 + (seed % 4);
  const p = { ...plan(model, { age, anchors: {}, knowledge: {} }, { random, stations: ['pond'] }), activity };
  p.setup = { ...p.setup, ducks: p.setup.ducks ?? 4 };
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

test('feeding the ducks always ends with every duck fed and Piko\'s result, the same sentence whatever happened', async () => {
  for (let seed = 1; seed <= 150; seed++) {
    const { said, stage } = await visit(seed, { activity: 'feed-ducks' });
    const last = said.filter((l) => /^\w+ ducks?, \w+ pieces?\. One for each\.$/.test(l.text ?? ''));
    assert.equal(last.length, 1, `seed ${seed}: ${last.length} results`);
    assert.equal(last[0].character, 'piko', `seed ${seed}`);
    assert.ok(![...stage.things.keys()].some((id) => /^bread-/.test(id)), `seed ${seed}: bread left over at the end`);
  }
});

test('every hand-out of bread for the diving ducks ends with the result, the same sentence whatever was answered', async () => {
  let endings = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said, stage } = await visit(seed, { activity: 'dive-ducks' });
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
  assert.ok(endings > 70, `endings ${endings}`);
});

test('the guest notices what does not fit, the child counts with Piko, and the guest names its own mistake only afterwards', async () => {
  let noticed = 0, mistakes = 0;
  const notice = new Set([...EN.noticeWaiting(1), ...EN.noticeWaiting(2), ...EN.noticeLeft(1), ...EN.noticeLeft(2)]);
  const named = new Set(Object.values(EN.mistake).flat());
  for (let seed = 1; seed <= 150; seed++) {
    // A child who always says yes, so the guest's wrong claims go through and the world shows them.
    const { said } = await visit(seed, { activity: seed % 2 ? 'feed-ducks' : 'dive-ducks', answer: (spec, first) => (spec.kind === 'yesno' ? true : first(spec)) });
    said.forEach((l, i) => {
      if (notice.has(l.text)) {
        noticed += 1;
        assert.equal(l.character, 'penguin', `seed ${seed}`);
      }
      if (named.has(l.text)) {
        mistakes += 1;
        assert.equal(l.character, 'penguin', `seed ${seed}`);
        // Only after the world showed it: the guest noticed a waiting duck or a piece left over, or the ducks or the
        // divers were counted just before.
        const before = said.slice(Math.max(0, i - 3), i).map((x) => x.text ?? '');
        assert.ok(before.some((t) => notice.has(t) || /^\w+ (ducks?|dived)\.$|^\w+ pieces?\.$|ducks?\.$/.test(t)), `seed ${seed}: "${l.text}" before the world showed it: ${before.join(' | ')}`);
      }
    });
  }
  assert.ok(noticed > 20, `noticed ${noticed}`);
  assert.ok(mistakes > 10, `mistakes ${mistakes}`);
});

test('the divers always come back up, the bread comes only then, and Piko brings it together at the end', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { said } = await visit(seed, { activity: 'dive-ducks' });
    const texts = said.map((l) => l.text ?? '');
    const back = texts.findIndex((t) => EN.allBack.includes(t));
    assert.ok(back > 0, `seed ${seed}: they never came back up`);
    assert.ok(said.some((l) => /^\w+ on top, \w+ under the water\. \w+ ducks\.$/.test(l.text ?? '') && l.character === 'piko'), `seed ${seed}: no summary`);
  }
});

test('two ducks share: every visit ends with both heaps the same, the same sentence whatever happened', async () => {
  let unfair = 0;
  for (let seed = 1; seed <= 80; seed++) {
    // Half the children share everything onto one duck, so the world has to show it and the child evens it out.
    const lopsided = seed % 2 === 0;
    const { said, stage } = await visit(seed, { activity: 'share-crumbs', answer: (spec, first) => {
      if (spec.kind === 'yesno') return seed % 3 === 0;
      if (spec.kind === 'feed' && spec.targets().length === 2) {
        // One for you, one for you; or everything to the first duck.
        return (async () => { for (let i = 0; !spec.until(); i++) await spec.onFeed(spec.things()[0], spec.targets()[lopsided ? 0 : i % 2]); return true; })();
      }
      return first(spec);
    } });
    const texts = said.map((l) => l.text ?? '');
    if (texts.some((t) => EN.noticeMore.includes(t))) unfair += 1;
    const result = said.find((l) => /^Two ducks, \w+ crumbs? each\.( \w+ (is|are) left over\.)?$/.test(l.text ?? ''));
    assert.ok(result, `seed ${seed}: no result`);
    assert.equal(result.character, 'piko');
    assert.ok(![...stage.things.keys()].some((id) => /^crumb-/.test(id)), `seed ${seed}: crumbs left lying about`);
  }
  assert.ok(unfair > 20, `unfair ${unfair}`);
});

test('two ducks share unfairly: the guest notices, the child shares again, then taking turns, then Piko gives the first round', async () => {
  let levels = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // The child puts every crumb on the first duck, every time.
    const { said } = await visit(seed, { activity: 'share-crumbs', answer: (spec, first) => {
      if (spec.kind === 'feed' && spec.targets().length === 2) return (async () => { while (!spec.until() && spec.things().length) await spec.onFeed(spec.things()[0], spec.targets()[0]); return true; })();
      return first(spec);
    } });
    const texts = said.map((l) => l.text ?? '');
    const asked = said.some((l) => l.answer === 'feed');
    const notice = texts.findIndex((t) => EN.noticeMore.includes(t));
    const turns = texts.findIndex((t) => EN.takeTurns.includes(t));
    const round = texts.findIndex((t) => EN.firstRound.includes(t));
    if (!asked || turns < 0) continue;
    assert.ok(notice >= 0 && notice < turns && turns < round, `seed ${seed}: ${notice} ${turns} ${round}`);
    assert.equal(said.find((l) => EN.firstRound.includes(l.text)).character, 'piko');
    levels += 1;
  }
  assert.ok(levels > 5, `levels ${levels}`);
});

test('the crumbs share out exactly before 5, and from 5 an odd number leaves one over sometimes', async () => {
  const left = { young: 0, old: 0 };
  for (let seed = 1; seed <= 80; seed++) {
    const { said } = await visit(seed, { activity: 'share-crumbs' });
    const r = said.find((l) => /^Two ducks, \w+ crumbs? each\./.test(l.text ?? ''));
    if (/left over/.test(r.text)) left[3 + (seed % 4) >= 5 ? 'old' : 'young'] += 1;
  }
  assert.equal(left.young, 0);
  assert.ok(left.old > 5, `${left.old}`);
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
