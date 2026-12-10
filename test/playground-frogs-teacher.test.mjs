// Helping the little frog home with Piko as teacher (plans/playground-teacher-report.md, section C, decided 10
// December 2026): the guest calls Pip by the name it claims, the guest alone counts the pads and may skip one, Pip's
// mum looks where we call, Pip hops onto the pad the child taps and the child's number of hops, the fly lands on
// the child's number. If it does not fit, the guest notices and we read the numbers or count the hops together;
// Piko says the result after every answer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/playground/frog-pond.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'frog-pond');
const activity = model.activity['frog-pond'];
const GUEST = 'bear';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));
async function visit(seed, { answer = null, first = null, wrong = seed % 2 === 0, lang = 'en', age = 3 + (seed % 4), range = seed % 2 ? 10 : 5 } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed * 104729 + 7);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const firsts = first ? all.filter((q) => model.question[q].type === first) : [];
    Object.assign(p, {
      activity: 'frog-pond', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests: 1, range },
      questions: [...firsts, ...all.filter((q) => !firsts.includes(q))],
    });
    const stage = fakeStage({ answer: answer ?? (wrong ? WRONG : undefined) });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, stage, after, said: stage.log.filter((l) => l.text) };
  } finally {
    setLanguage('en');
  }
}
const typeOf = (a) => model.question[a.question].type;

const RESULT = {
  'N10:predict': /^After the \w+ comes the \w+\.$/,
  'N20:do': /^Here is the \w+\. \w+ sits on the \w+\.$/,
  'N15:apply': /^(One more hop|\w+ more hops)\. \w+ is home\.$/,
};
const OLDER = ['N15:apply', 'N20:do'];

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log, { seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every question ends with its result, said by Piko, whatever was answered', async () => {
  for (const [type, re] of Object.entries(RESULT)) {
    let seen = 0;
    for (let seed = 1; seed <= 90; seed++) {
      const { said, answers } = await visit(seed, { first: type, age: OLDER.includes(type) ? 6 : 3 + (seed % 4) });
      const asked = answers.filter((a) => typeOf(a) === type).length;
      if (!asked) continue;
      seen += 1;
      const results = said.filter((l) => re.test(l.text) && l.character === 'piko');
      assert.ok(results.length >= asked, `${type} seed ${seed}: ${results.length} results for ${asked}`);
    }
    assert.ok(seen > 3, `${type} seen ${seen}`);
  }
});

test('what does not fit is noticed by the guest, and Pip still gets home', async () => {
  const LINES = {
    'N10:predict': /^That wasn't the next pad\.$/,
    'N20:do': /^Is this the \w+\?$/,
    'N15:apply': /^(He's not home yet\.|Oops, he hopped right past\.)$/,
  };
  for (const [type, re] of Object.entries(LINES)) {
    let noticed = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const { said, answers, after } = await visit(seed, { first: type, wrong: true, age: OLDER.includes(type) ? 6 : 3 + (seed % 4) });
      assert.equal(after.pip, after.home, `${type} seed ${seed}: Pip is not home`);
      const a = answers.find((x) => typeOf(x) === type);
      if (!a || a.correct) continue;
      if (said.some((l) => l.character === GUEST && re.test(l.text))) noticed += 1;
    }
    assert.ok(noticed > 0, `${type}: never noticed`);
  }
});

test('in German the new lines are German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const first of [null, 'N20:do', 'N15:apply']) {
      const { said } = await visit(seed, { lang: 'de', first, wrong: true, age: first && OLDER.includes(first) ? 6 : 3 + (seed % 4) });
      for (const l of said) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|hop|pads?|fly|leaf|sits)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('when Pip stops short twice, the count pad by pad goes on from his hops, and ends with all the hops home', async () => {
  // It started at one again: "One." and then "Three more hops. Pip is home." (10 December 2026).
  const SHORT = (spec, first) => (spec.kind === 'number' ? spec.options[0] : first(spec));
  let seen = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { said } = await visit(seed, { answer: SHORT, first: 'N15:apply' });
    const texts = said.map((l) => l.text);
    const r = texts.findIndex((t) => RESULT['N15:apply'].test(t));
    if (r < 0 || !texts.slice(0, r).some((t) => /pad by pad/.test(t))) continue;
    const total = texts[r].split(' ')[0];
    const lastCount = texts.slice(0, r).reverse().find((t) => /^[A-Z][a-z]+\.$/.test(t));
    assert.equal(lastCount, `${total === 'One' ? 'One' : total}.`, `seed ${seed}: ${texts.slice(r - 6, r + 1).join(' | ')}`);
    seen += 1;
  }
  assert.ok(seen > 3, `seen ${seen}`);
});
