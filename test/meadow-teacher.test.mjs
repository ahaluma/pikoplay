// At the pasture with Piko as teacher: the farmer lets more out (N16, since 10 December 2026) and puts the child's
// number as chalk lines on the shed wall, some go back in (N17), and are all there? (the hidden ones get their
// pieces by the shed). Every answer plays out, Piko says the result; only the guest claims, right about half the
// time, and names its own mistake only after the world has shown it.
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
    // The number word sequence is probed already, so the pasture's plan is not the race.
    const p = plan(model, { age, anchors: { 'number-words': { low: 2, high: 3 } }, knowledge: {} }, { stations: ['pasture'], random });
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
  const RESULT = /^((One was|\w+ were) out, \w+ (came out|flew over)\. \w+ (sheep|cows|blackbirds)\.|(One was|\w+ were) there, \w+ (went in|flew away)\. (One is|\w+ are) left\.|One (sheep|cow|blackbird), one (piece|berry)\.|\w+ (sheep|cows|blackbirds), \w+ (pieces|berries)\. One for each\.|\w+ here, \w+ (behind the shed|in the tree)\. \w+ (sheep|cows|blackbirds)\.|\w+ and \w+ more\. \w+ (sheep|cows|blackbirds)\.|\w+ lines, \w+ (sheep|cows)\. All are in\.)$/;
  let endings = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said } = await visit(seed);
    said.forEach((l, i) => {
      if (!['number', 'yesno', 'countAlong', 'putOut'].includes(l.answer) || /count along\.$/.test(said[i - 1]?.text ?? '')) return;
      // The result follows the answer; when the farmer lets more out (a ladder) it may come only after
      // the levels below, at most three more answers later.
      const rest = said.slice(i + 1);
      const at = rest.findIndex((x) => x.text && RESULT.test(x.text));
      assert.ok(at >= 0, `seed ${seed}: no result after "${said[i - 1]?.text}"`);
      assert.ok(rest.slice(0, at).filter((x) => x.answer && x.answer !== 'feed').length <= 3, `seed ${seed}: the result comes late after "${said[i - 1]?.text}"`);
      assert.equal(rest[at].character, 'piko', `seed ${seed}: "${rest[at].text}"`);
      endings += 1;
    });
  }
  assert.ok(endings > 200, `endings ${endings}`);
});

test('hiding, and the farmer\'s lines: each has its practical problem and its visible ending', async () => {
  const seen = { hide: 0, lines: 0 };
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
      // Lines and animals do not match: the guest notices, and the farmer wipes the lines off before they are
      // written again.
      if (/than lines!$|more lines than|lines aren't enough|too many lines/.test(t)) {
        seen.lines += 1;
        assert.equal(said[i].character, 'bear');
        const rest = texts.slice(i);
        const wiped = rest.findIndex((x) => /wipe it off|Off it comes/.test(x));
        const written = rest.findIndex((x, j) => j > wiped && /^(There|Done)\.$/.test(x));
        assert.ok(wiped > 0 && written > wiped, `seed ${seed}: ${rest.slice(0, 8).join(' | ')}`);
      }
    });
    assert.ok(!stage.log.some((l) => /Let's check/.test(l.text ?? '')));
  }
  assert.ok(seen.hide > 5 && seen.lines > 5, JSON.stringify(seen));
});

test('when the child went along with a wrong claim, the world shows it and the guest names its mistake only after the count', async () => {
  let seen = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const { said } = await visit(seed, { answer: (spec, first) => (spec.kind === 'yesno' ? true : spec.kind === 'number' ? spec.options[1] : first(spec)) });
    said.forEach((l, i) => {
      if (!/^(Oh, I miscounted\.|Oops, I counted wrong\.|Oh, that wasn't enough after all\.|Oops, I only guessed\.)$/.test(l.text ?? '')) return;
      seen += 1;
      // The world has shown it first: lines and animals do not match, or a hidden one waits.
      const before = said.slice(0, i).reverse();
      const notice = before.findIndex((x) => /yet!$|(on the fence|by the shed|under the tree)\.$|than lines!$|more lines than|lines aren't enough|too many lines/.test(x.text ?? ''));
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

test('the ones going into the shed are not told goodbye in the middle of the visit', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const { said } = await visit(seed);
    const texts = said.map((l) => l.text ?? '');
    const last = texts.length - 4;
    texts.forEach((t, i) => assert.ok(i >= last || !/^Bye, (sheep|cows|blackbirds)!$/.test(t), `seed ${seed}: "${t}" at ${i} of ${texts.length}`));
  }
});
