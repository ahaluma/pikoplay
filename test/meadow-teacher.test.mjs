// At the pasture with Piko as teacher (coming and going, and are all there? since the flow of 10 December 2026) (plans/crossroads-teacher-report.md, B, decided 9 December 2026): every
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
import { SCRIPTS } from '../src/stations/pasture/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const KINDS = ['sheep', 'cows', 'blackbirds'];

// Every fourth visit is "are all there?" (the farmer's sheep or cows), the others coming and going.
async function visit(seed, { claims = [], lang = 'en', answer = null, id = seed % 4 === 0 ? 'all-there' : 'meadow' } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed), r0 = seeded(seed * 13 + 1);
    const age = 3 + (seed % 4);
    const sm = stateModels.find((s) => s.activity === id), script = SCRIPTS[id];
    const ASKED = model.activity[id].events.flatMap((e) => e.questions);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['pasture'], random });
    Object.assign(p, {
      activity: id, most: 6, anchorQuestions: [], questions: [...ASKED].sort(() => r0() - 0.5),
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
      // The result follows the answer; at the feeding (a ladder, src/stations/one-each.js) it may come only after
      // the levels below, at most three more answers later.
      const rest = said.slice(i + 1);
      const at = rest.findIndex((x) => x.text && RESULT.test(x.text));
      assert.ok(at >= 0, `seed ${seed}: no result after "${said[i - 1]?.text}"`);
      assert.ok(rest.slice(0, at).filter((x) => x.answer && x.answer !== 'feed').length <= 3, `seed ${seed}: the result comes late after "${said[i - 1]?.text}"`);
      assert.equal(rest[at].character, 'piko', `seed ${seed}: "${rest[at].text}"`);
      endings += 1;
    });
  }
  assert.ok(endings > 250, `endings ${endings}`);
});

test('hiding and bringing animals out: each has its practical problem and its visible ending', async () => {
  const seen = { hide: 0, out: 0 };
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
      // The guest put out too many pieces: the child lets animals out.
      if (/^Oops, I put out /.test(t)) {
        seen.out += 1;
        assert.equal(said[i].character, 'bear');
        assert.ok(said.slice(i).some((x) => x.answer === 'putOut'), `seed ${seed}: the child lets them out`);
      }
    });
    assert.ok(!stage.log.some((l) => /Let's check/.test(l.text ?? '')));
  }
  assert.ok(seen.hide > 5 && seen.out > 5, JSON.stringify(seen));
});

test('when the child went along with a wrong claim, the world shows it and the guest names its mistake only after the count', async () => {
  let seen = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const { said } = await visit(seed, { answer: (spec, first) => (spec.kind === 'yesno' ? true : spec.kind === 'number' ? spec.options[1] : first(spec)) });
    said.forEach((l, i) => {
      if (!/^(Oh, I miscounted\.|Oops, I counted wrong\.|Oh, that wasn't enough after all\.|Oops, I only guessed\.)$/.test(l.text ?? '')) return;
      seen += 1;
      // The world has shown it first: one waits, or a piece is left. Coming and going count before; at the feeding
      // the guest names it straight away, and the levels below follow.
      const before = said.slice(0, i).reverse();
      const notice = before.findIndex((x) => /yet!$|(on the fence|by the shed|under the tree)\.$/.test(x.text ?? ''));
      const answer = before.findIndex((x) => x.answer === 'yesno');
      assert.ok(notice >= 0 && answer > notice, `seed ${seed}: the claim, the world shows it, then the mistake`);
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

test('when more come out of the door for pieces left over, the count goes on with them and ends with the total', async () => {
  let seen = 0;
  // The child lets out only one animal, so pieces are left over.
  const once = async (spec, first) => (spec.kind === 'putOut' ? (await spec.onPut?.(), 1) : first(spec));
  for (let seed = 1; seed <= 300; seed++) {
    const { said } = await visit(seed, { answer: once });
    const texts = said.map((l) => l.text ?? '');
    texts.forEach((t, i) => {
      if (!/still waiting at the door\.$/.test(t)) return;
      const r = texts.findIndex((x, j) => j > i && /^\w+ (sheep|cows?|blackbirds?), \w+ (pieces?|berry|berries)\. One for each\.$/.test(x));
      if (r < 0) return;
      const total = texts[r].split(' ')[0];
      // Before the result, Piko says the total the count ended with ("Three cows."), not only the count before.
      assert.ok(texts.slice(i, r).some((x) => new RegExp(`^${total} (sheep|cows?|blackbirds?)\\.$`).test(x)), `seed ${seed}: ${texts.slice(i - 4, r + 1).join(' | ')}`);
      seen += 1;
    });
  }
  assert.ok(seen > 3, `seen ${seen}`);
});

test('the ones going into the shed are not told goodbye in the middle of the visit', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const { said } = await visit(seed);
    const texts = said.map((l) => l.text ?? '');
    const last = texts.length - 4;
    texts.forEach((t, i) => assert.ok(i >= last || !/^Bye, (sheep|cows|blackbirds)!$/.test(t), `seed ${seed}: "${t}" at ${i} of ${texts.length}`));
  }
});
