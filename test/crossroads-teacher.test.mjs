// The morning at the signpost with Piko as teacher (plans/crossroads-teacher-report.md, A; the small stations
// 1a to 1c of plans/grober-verlauf-stationen.md): every question is tried out in the world (pretzels, the dewy
// bench, the way to the mill) and ends with the result said aloud; only the guest claims, right about half the
// time; the one passing by never claims, counts or answers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SCRIPTS } from '../src/stations/crossroads/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const MORNING = ['pretzels', 'who-comes-along', 'way-to-mill'];

// A child for whom every question is open, in an order of its own; answers by chance. One of the three morning
// stations by the seed, or the one asked for.
async function visit(seed, { claims = [], lang = 'en', answer = null, id = MORNING[seed % 3] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed), r0 = seeded(seed * 13 + 1);
    const age = 3 + (seed % 4);
    const sm = stateModels.find((s) => s.activity === id), script = SCRIPTS[id];
    const only = { ...model, activities: model.activities.filter((a) => a.id === id) };
    const p = plan(only, { age, anchors: {}, knowledge: {} }, { stations: ['crossroads'], random });
    Object.assign(p, { activity: id, questions: model.activity[id].events.flatMap((e) => e.questions).sort(() => r0() - 0.5), anchorQuestions: [], most: 6 });
    const stage = fakeStage({ answer: answer ?? ((spec, first) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'number' ? spec.options[Math.floor(r0() * spec.options.length)] : spec.kind === 'side' ? (r0() < 0.5 ? 'left' : 'right') : first(spec))) });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest: 'bear' }, state: { profile: { age } }, day: '2027-01-01', random, claims });
    return { ...r, stage, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

// The claims a visit added to the memory (it keeps the last ten).
function newOnes(before, after) {
  for (let k = Math.min(before.length, after.length); k >= 0; k--) {
    const tail = before.slice(before.length - k);
    if (after.slice(0, k).every((x, i) => x === tail[i])) return after.slice(k);
  }
  return after;
}

test('the guest\'s count of us is right about half the time over the visits, never three alike in a row', async () => {
  let claims = [];
  const heard = [];
  for (let seed = 1; seed <= 300; seed++) {
    const r = await visit(seed, { claims, id: 'pretzels' });
    heard.push(...newOnes(claims, r.claims));
    claims = r.claims;
  }
  // The guest tries the main task first about every second visit on it (src/stations/one-each.js).
  assert.ok(heard.length > 30, `only ${heard.length} claims`);
  const share = heard.filter(Boolean).length / heard.length;
  assert.ok(share > 0.4 && share < 0.6, `right ${share}`);
  for (let i = 2; i < heard.length; i++) assert.ok(!(heard[i] === heard[i - 1] && heard[i] === heard[i - 2]), `three alike at ${i}`);
});

test('only the guest claims, and asks the child for help; Piko and the one passing by never claim', async () => {
  let n = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const { said } = await visit(seed, { id: 'pretzels' });
    said.forEach((l, i) => {
      if (l.answer !== 'yesno') return;
      n += 1;
      assert.equal(said[i - 2].character, 'bear', `seed ${seed}: "${said[i - 2].text}"`);
      assert.equal(said[i - 1].character, 'bear', `seed ${seed}: "${said[i - 1].text}"`);
    });
  }
  assert.ok(n > 10, `claims ${n}`);
});

test('the one passing by never counts, claims or says how many we are', async () => {
  for (let seed = 1; seed <= 150; seed++) {
    const { stage, events } = await visit(seed, { lang: seed % 2 ? 'en' : 'de' });
    const visitors = new Set(stage.log.filter((l) => l.text && !['fox', 'bear', 'piko'].includes(l.character)).map((l) => l.character));
    for (const l of stage.log.filter((x) => x.text && visitors.has(x.character))) {
      assert.doesNotMatch(l.text, /^(One|Two|Three|Four|Five|Six|Eins|Zwei|Drei|Vier|Fünf|Sechs)\.$|of us|sind wir|\b(left|right|links|rechts)\b/, `seed ${seed}: ${l.character} said "${l.text}"`);
    }
    if (seed % 3 === 1) assert.ok(events.includes('who-comes-along.arrives'));
  }
});

test('every answer plays out and ends with the result, the same sentence whatever was answered', async () => {
  const RESULT = /^(There (are|is) \w+ of us, \w+ (pretzels\. .*|places\.)|The way .* goes (left|right)\.)$/;
  let endings = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const id = MORNING[seed % 3];
    const { said } = await visit(seed, { id });
    // Pretzels are a ladder: the result comes once, at the end (test/crossroads-ladder in the next test).
    if (id === 'pretzels') {
      const results = said.filter((x) => x.text && RESULT.test(x.text));
      assert.equal(results.length, 1, `seed ${seed}`);
      assert.equal(results[0].character, 'piko');
      endings += 1;
      return;
    }
    said.forEach((l, i) => {
      if (!['number', 'yesno', 'side'].includes(l.answer)) return;
      // Before the next question, the result is said by Piko.
      const rest = said.slice(i + 1);
      const next = rest.findIndex((x) => ['number', 'yesno', 'side'].includes(x.answer));
      const until = next < 0 ? rest : rest.slice(0, next);
      const result = until.find((x) => x.text && RESULT.test(x.text));
      assert.ok(result, `seed ${seed}: no result after "${said[i - 1].text}"`);
      assert.equal(result.character, 'piko', `seed ${seed}: "${result.text}"`);
      endings += 1;
    });
  }
  assert.ok(endings > 120, `endings ${endings}`);
});

test('nobody agrees, nobody says "Let\'s check.", and nobody praises the child', async () => {
  for (let seed = 1; seed <= 100; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await visit(seed, { lang });
      for (const l of stage.log.filter((x) => x.text && x.character !== 'fox')) {
        assert.doesNotMatch(l.text, /I think so too|That's right|Let's check|Let's count\.|Das glaube ich auch|Das stimmt\.|Das prüfen wir|Wir zählen nach|You knew|Das hast du schon|Genau das hast du|found out my secret|Geheimnis herausgefunden/, `seed ${seed}: "${l.text}"`);
      }
    }
  }
});

test('when the guest\'s try did not fit and the child went along, the world shows it, and only then the guest names its mistake', async () => {
  let seen = 0;
  for (let seed = 1; seed <= 300 && seen < 5; seed++) {
    const { said } = await visit(seed, { id: 'pretzels', answer: (spec, first) => (spec.kind === 'yesno' ? true : spec.kind === 'number' ? spec.options[1] : first(spec)) });
    const mistake = said.findIndex((l) => /miscounted|counted wrong|wasn't enough|only guessed/.test(l.text ?? ''));
    if (mistake < 0) continue;
    seen += 1;
    assert.equal(said[mistake].character, 'bear');
    const shown = said.slice(0, mistake).findIndex((l) => /haven't got a pretzel|none for me|pretzels? left over|haven't got one/.test(l.text ?? ''));
    assert.ok(shown >= 0, `seed ${seed}: the guest named its mistake before the world showed it`);
  }
  assert.ok(seen > 0);
});
