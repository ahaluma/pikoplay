// The ice-cream van with Piko as teacher (plans/playground-teacher-report.md, section B, decided 10 December 2026):
// we stand behind whoever the child names as last, the guest waits for the child's number, the ring the child
// picks is hung in and the ring the child names is swapped, the seller acts on yes or no, the scoops stay where
// the child puts them or the guest deals the child's number, and on the bench the child eats its extra scoops
// first. If it does not fit, the guest notices; Piko says the result after every answer; the seller says no maths.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/playground/ice-cream-van.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'ice-cream-van');
const activity = model.activity['ice-cream-van'];
const GUEST = 'bear';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-2) ?? spec.ids[0] : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

async function visit(seed, { first = null, wrong = seed % 2 === 0, lang = 'en', age = 3 + (seed % 4) } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const firsts = first ? all.filter((q) => model.question[q].type === first) : [];
    Object.assign(p, {
      activity: 'ice-cream-van', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests: 1, range: 3, ahead: 1 + (seed % 3) },
      questions: [...firsts, ...all.filter((q) => !firsts.includes(q))],
    });
    const stage = fakeStage({ answer: wrong ? WRONG : undefined });
    let after = null;
    const watched = { ...script, end: async (ctx) => { after = { seller: ctx.v.seller, chainWhole: ctx.v.chain.want?.every((w, j) => ctx.v.colour[ctx.v.chain.have[j]] === w) }; await script.end(ctx); } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, stage, after, said: stage.log.filter((l) => l.text) };
  } finally {
    setLanguage('en');
  }
}
const typeOf = (a) => model.question[a.question].type;

const RESULT = {
  'N11:recognize': (t) => /^[\w ]+ was right at the back\. Now we stand behind [\w ]+\.$/.test(t),
  'N6:recognize': (t) => /^(One was|\w+ were) in front of us\. Now it's our turn\.$/.test(t),
  'P3:predict': (t) => /^[A-Z]\w+(, \w+)*\. Then comes \w+\.$/.test(t),
  'P5:predict': (t) => /^[A-Z]\w+(, \w+)*\. Then comes \w+\.$/.test(t),
  'P4:do': (t) => /^[A-Z]\w+(, \w+)*\. Into the gap goes \w+\.$/.test(t),
  'P4:recognize': (t) => /^[A-Z]\w+(, \w+)*\. Now it fits\.$/.test(t),
  'N8-same:recognize': (t) => /^\w+ of us, \w+ cones\.$/.test(t),
  'N12:do': (t) => /^Now everybody has \w+\.$/.test(t),
  'N12:apply': (t) => /^\w+ scoops for \w+\. Everybody gets \w+\.$/.test(t),
  'N19:recognize': (t) => /^You had \w+, [\w ]+ had \w+\. You had \w+ more\.$/.test(t),
};

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  // Choosing a flavour is no question: nothing is right or wrong, and the seller answers it.
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log.filter((l) => l.answer !== 'picture'), { seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every question ends with its result, said by Piko, whatever was answered', async () => {
  for (const [type, isResult] of Object.entries(RESULT)) {
    let seen = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const { said, answers } = await visit(seed, { first: type, age: type.startsWith('N19') || type === 'P4:recognize' ? 6 : 3 + (seed % 4) });
      const asked = answers.filter((a) => typeOf(a) === type).length;
      if (!asked) continue;
      seen += 1;
      const results = said.filter((l) => isResult(l.text));
      assert.equal(results.length, asked, `${type} seed ${seed}: ${results.map((r) => r.text).join(' | ')}`);
      for (const r of results) assert.equal(r.character, 'piko', `${type} seed ${seed}`);
    }
    assert.ok(seen > 4, `${type} seen ${seen}`);
  }
});

test('what does not fit is noticed by the guest, and the world ends right', async () => {
  const noticed = {};
  const LINES = {
    'N11:recognize': /^Oh, there's somebody else behind/,
    'N6:recognize': /^(Oh, there's still somebody\.|But I wanted to wait for)/,
    chain: /^(That looks different|Hm, that doesn't look like|Now there are two that don't fit)/,
    'N8-same:recognize': /^(I haven't got a cone!|\w+ cones? (is|are) left over\.)$/,
    'N12:do': /^Hey, (the others have got more than me|they haven't all got the same)\.$/,
    'N12:apply': /^(There are still some left!|Oh, they're all gone\.)/,
    'N19:recognize': /^(You've still got|Now I've got \w+ left)/,
  };
  for (const type of Object.keys(RESULT)) {
    for (let seed = 1; seed <= 40; seed++) {
      const { said, answers, after } = await visit(seed, { first: type, wrong: true, age: type.startsWith('N19') || type === 'P4:recognize' ? 6 : 3 + (seed % 4) });
      assert.ok(after.chainWhole, `${type} seed ${seed}: the chain is still broken`);
      const a = answers.find((x) => typeOf(x) === type);
      if (!a || a.correct) continue;
      const key = type.startsWith('P') ? 'chain' : type;
      if (said.some((l) => l.character === GUEST && LINES[key].test(l.text))) noticed[key] = (noticed[key] ?? 0) + 1;
    }
  }
  for (const key of Object.keys({ ...noticed, ...Object.fromEntries(['N11:recognize', 'N6:recognize', 'chain', 'N12:do', 'N12:apply', 'N19:recognize'].map((k) => [k, 0])) })) {
    assert.ok(noticed[key] > 0, `${key}: never noticed`);
  }
});

test('the seller says no maths: no numbers, no colours', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, after } = await visit(seed);
    for (const l of stage.log.filter((x) => x.text && x.character === after.seller)) {
      assert.doesNotMatch(l.text, /\b(two|three|four|five|six|\d|red|yellow|blue)\b/i, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('in German the new lines are German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const first of [null, 'N11:recognize', 'N12:apply', 'N19:recognize']) {
      const { said } = await visit(seed, { lang: 'de', first, age: first === 'N19:recognize' ? 6 : 3 + (seed % 4) });
      for (const l of said) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|queue|scoops?|cones?|red|blue|yellow)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
