// On the meadow with Piko as teacher (plans/crossroads-teacher-report.md, B, decided 9 December 2026): every
// animal gets one piece of the apple (one berry), the child's number is how many go on the fence (by the shed for
// the hidden ones), the animals come and eat, and Piko says the result after every answer; only the guest claims,
// right about half the time, and names its own mistake only after the count. When the guest put out too many,
// the child lets animals out until every piece has one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/crossroads/meadow.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'meadow');
const KINDS = ['sheep', 'cows', 'blackbirds'];
const ASKED = model.activity.meadow.events.flatMap((e) => e.questions);

async function visit(seed, { claims = [], lang = 'en', answer = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed), r0 = seeded(seed * 13 + 1);
    const age = 3 + (seed % 4);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['crossroads'], random });
    Object.assign(p, {
      activity: 'meadow', most: 6, anchorQuestions: [], questions: [...ASKED].sort(() => r0() - 0.5),
      setup: { ...p.setup, guests: 1, animals: 2 + (seed % 7), kind: KINDS[seed % 3] },
    });
    const stage = fakeStage({ answer: answer ?? ((spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : first(spec))) });
    const pictures = [];
    const change = stage.change.bind(stage);
    stage.change = (id, svg) => { pictures.push(svg); return change(id, svg); };
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random, claims });
    return { ...r, stage, pictures, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

function newOnes(before, after) {
  for (let k = Math.min(before.length, after.length); k >= 0; k--) {
    const tail = before.slice(before.length - k);
    if (after.slice(0, k).every((x, i) => x === tail[i])) return after.slice(k);
  }
  return after;
}

test('the guest\'s claims are right about half the time over the visits, never three alike in a row', async () => {
  let claims = [];
  const heard = [];
  for (let seed = 1; seed <= 300; seed++) {
    const r = await visit(seed, { claims });
    heard.push(...newOnes(claims, r.claims));
    claims = r.claims;
  }
  assert.ok(heard.length > 80, `only ${heard.length} claims`);
  const share = heard.filter(Boolean).length / heard.length;
  assert.ok(share > 0.4 && share < 0.6, `right ${share}`);
  for (let i = 2; i < heard.length; i++) assert.ok(!(heard[i] === heard[i - 1] && heard[i] === heard[i - 2]), `three alike at ${i}`);
});

test('only the guest claims, and asks the child for help; Piko never claims', async () => {
  let n = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said } = await visit(seed);
    said.forEach((l, i) => {
      if (l.answer !== 'yesno') return;
      n += 1;
      assert.equal(said[i - 2].character, 'bear', `seed ${seed}: "${said[i - 2].text}"`);
      assert.equal(said[i - 1].character, 'bear', `seed ${seed}: "${said[i - 1].text}"`);
    });
  }
  assert.ok(n > 60, `claims ${n}`);
});

test('every answer plays out at the fence and ends with Piko\'s result, the same sentence whatever was answered', async () => {
  const RESULT = /^(One (sheep|cow|blackbird), one (piece|berry)\.|\w+ (sheep|cows|blackbirds), \w+ (pieces|berries)\. One for each\.|\w+ here, \w+ (behind the shed|in the tree)\. \w+ (sheep|cows|blackbirds)\.|\w+ and \w+ more\. \w+ (sheep|cows|blackbirds)\.)$/;
  let endings = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said } = await visit(seed);
    said.forEach((l, i) => {
      if (!['number', 'yesno', 'countAlong', 'putOut'].includes(l.answer) || /count along\.$/.test(said[i - 1]?.text ?? '')) return;
      const rest = said.slice(i + 1);
      const next = rest.findIndex((x) => ['number', 'yesno', 'putOut'].includes(x.answer) || (x.answer === 'countAlong' && !/count along\.$/.test(rest[rest.indexOf(x) - 1]?.text ?? '')));
      const until = next < 0 ? rest : rest.slice(0, next);
      const result = until.find((x) => x.text && RESULT.test(x.text));
      assert.ok(result, `seed ${seed}: no result after "${said[i - 1]?.text}"`);
      assert.equal(result.character, 'piko', `seed ${seed}: "${result.text}"`);
      endings += 1;
    });
  }
  assert.ok(endings > 300, `endings ${endings}`);
});

test('hiding, what changed and bringing animals out: each has its practical problem and its visible ending', async () => {
  const seen = { hide: 0, changed: 0, out: 0 };
  for (let seed = 1; seed <= 200; seed++) {
    const { said, stage } = await visit(seed);
    const texts = said.map((l) => l.text ?? '');
    texts.forEach((t, i) => {
      // The hidden ones get theirs by the shed or under the tree, and are always counted.
      if (/get a (piece|berry) too\.$|mustn't miss out\.$/.test(t)) {
        seen.hide += 1;
        const rest = said.slice(i);
        const put = rest.findIndex((x) => /^Then I'll put \w+ (pieces?|berry|berries) (by the shed|under the tree)\.$/.test(x.text ?? ''));
        const count = rest.findIndex((x) => x.answer === 'countAlong');
        const result = rest.findIndex((x) => /here, \w+ (behind the shed|in the tree)\./.test(x.text ?? ''));
        assert.ok(put > 0 && count > put && result > count, `seed ${seed}: hide ending`);
      }
      // The ones that came while we looked away have straw (a leaf) and still need a piece; counting on.
      if (/haven't had (a piece|any apple|a berry) yet\.$/.test(t)) {
        seen.changed += 1;
        const rest = said.slice(i);
        const before = rest.findIndex((x) => /^Before, there (was|were) \w+\.$/.test(x.text ?? ''));
        const result = rest.findIndex((x) => /^\w+ and \w+ more\./.test(x.text ?? ''));
        assert.ok(before > 0 && result > before, `seed ${seed}: changed ending`);
      }
      // The guest put out too many pieces: the child lets animals out.
      if (/^Oops, I put out /.test(t)) {
        seen.out += 1;
        assert.equal(said[i].character, 'bear');
        assert.ok(said.slice(i).some((x) => x.answer === 'putOut'), `seed ${seed}: the child lets them out`);
      }
    });
    assert.ok(!stage.log.some((l) => /Let's check/.test(l.text ?? '')));
  }
  assert.ok(seen.hide > 5 && seen.changed > 5 && seen.out > 5, JSON.stringify(seen));
});

test('when the child went along with a wrong claim, the world shows it and the guest names its mistake only after the count', async () => {
  let seen = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const { said } = await visit(seed, { answer: (spec, first) => (spec.kind === 'yesno' ? true : spec.kind === 'number' ? spec.options[1] : first(spec)) });
    said.forEach((l, i) => {
      if (!/^(Oh, I (miscounted|left one out|skipped one|counted one twice)\.|Oops, I counted (wrong|one two times)\.)$/.test(l.text ?? '')) return;
      seen += 1;
      const before = said.slice(0, i).reverse();
      const count = before.findIndex((x) => x.answer === 'countAlong');
      const notice = before.findIndex((x) => /yet!$|(on the fence|by the shed|under the tree)\.$/.test(x.text ?? ''));
      assert.ok(count >= 0 && notice > count, `seed ${seed}: noticed, counted, then the mistake`);
    });
  }
  assert.ok(seen > 10, `${seen}`);
});

test('nobody agrees, says "Let\'s check." or praises, and the German is German', async () => {
  for (let seed = 1; seed <= 80; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await visit(seed, { lang });
      for (const l of stage.log.filter((x) => x.text && x.character !== 'fox')) {
        assert.doesNotMatch(l.text, /I think so too|That's right|Let's check|Das glaube ich auch|Das stimmt\.|Das prüfen wir|Wir zählen nach|Well done|Super/, `seed ${seed}: "${l.text}"`);
        if (lang === 'de') assert.doesNotMatch(l.text, /\{|\}|undefined|\b(the|pieces|berries|sheep)\b/, `seed ${seed}: "${l.text}"`);
      }
    }
  }
});

test('the ones that came while we looked away have straw on their backs (a leaf for a blackbird)', async () => {
  const { animalPicture } = await import('../src/stage/animals.js');
  for (const kind of KINDS) assert.notEqual(animalPicture(kind, { straw: true }), animalPicture(kind));
  let seen = 0;
  for (let seed = 1; seed <= 200 && !seen; seed++) {
    const { pictures, said } = await visit(seed);
    if (!said.some((l) => /haven't had (a piece|any apple|a berry) yet\.$/.test(l.text ?? ''))) continue;
    seen += 1;
    assert.ok(pictures.some((svg) => /e2b93b|6fae3c/.test(svg)), `seed ${seed}: no straw on the stage`);
  }
  assert.ok(seen, 'no visit with what changed');
});
