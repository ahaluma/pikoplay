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
import { frogName, planName, rememberName } from '../src/core/frog-name.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'frog-pond');
const activity = model.activity['frog-pond'];
const GUEST = 'bear';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));
// A name state in the guess phase, so that the guest claims today's name.
const GUESS = (() => {
  const random = seeded(9);
  let e = frogName(null, 5, random);
  for (let v = 0; v < 8; v++) { const p = planName(e, random); e = rememberName(e, { today: p.today, phase: p.phase }, 5, random).state; }
  return e;
})();

async function visit(seed, { first = null, wrong = seed % 2 === 0, lang = 'en', age = 3 + (seed % 4), range = seed % 2 ? 10 : 5, frog = null } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed * 104729 + 7);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const firsts = first ? all.filter((q) => model.question[q].type === first) : [];
    Object.assign(p, {
      activity: 'frog-pond', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests: 1, range },
      questions: [...firsts, ...all.filter((q) => !firsts.includes(q))], frogName: frog,
    });
    const stage = fakeStage({ answer: wrong ? WRONG : undefined });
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
  'N3:check': /^\w+ sits on the \w+\.$/,
  'N10:predict': /^After the \w+ comes the \w+\.$/,
  'N20:do': /^Here is the \w+\. \w+ sits on the \w+\.$/,
  'N20:recognize': /^\w+ sits on the \w+\.$/,
  'N10:recognize': /^Under the leaf was the \w+\.$/,
  'N10:do': /^The \w+ is bigger than the \w+\.$/,
  'N9-more:predict': /^\w+ and \w+ more\. \w+ sits on the \w+\.$/,
  'N16:predict': /^\w+ and \w+ more\. \w+ sits on the \w+\.$/,
  'N9-fewer:predict': /^\w+ and \w+ back\. \w+ sits on the \w+\.$/,
  'N17:predict': /^\w+ and \w+ back\. \w+ sits on the \w+\.$/,
  'N15:recognize': /^\w+ hops? to the fly\.$/,
  'N15:apply': /^(One more hop|\w+ more hops)\. \w+ is home\.$/,
  'P3:check': /^One time \w+, the next time \w+\. That's what I call him\.$/,
};
const OLDER = ['N15:recognize', 'N15:apply', 'N16:predict', 'N17:predict', 'P3:check'];

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log, { seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every question ends with its result, said by Piko, whatever was answered', async () => {
  for (const [type, re] of Object.entries(RESULT)) {
    let seen = 0;
    for (let seed = 1; seed <= 90; seed++) {
      const { said, answers } = await visit(seed, { first: type, age: OLDER.includes(type) ? 6 : 3 + (seed % 4), frog: type === 'P3:check' ? GUESS : null });
      const asked = answers.filter((a) => typeOf(a) === type).length;
      if (!asked) continue;
      seen += 1;
      const results = said.filter((l) => re.test(l.text) && l.character === 'piko');
      assert.ok(results.length >= asked, `${type} seed ${seed}: ${results.length} results for ${asked}`);
    }
    assert.ok(seen > 3, `${type} seen ${seen}`);
  }
});

test('the guest counts the pads and claims the name; right about half the time, and a wrong one is found out', async () => {
  for (const [type, frog, slip] of [['N3:check', null, /^Oh, I skipped one\.$/], ['P3:check', GUESS, /^He doesn't hear me\. I mixed the names up\.$/]]) {
    let right = 0, wrong = 0;
    for (let seed = 1; seed <= 80; seed++) {
      // Seeds far apart: neighbouring seeds of the simple generator draw alike at the same step.
      const { said, answers } = await visit(seed * 7919, { first: type, age: 6, frog, wrong: false });
      const a = answers.find((x) => typeOf(x) === type);
      if (!a) continue;
      // The claim is the guest's; the child said yes.
      const fits = a.expected === true;
      if (fits) right += 1;
      else {
        wrong += 1;
        assert.ok(said.some((l) => l.character === GUEST && slip.test(l.text)), `${type} seed ${seed}: the slip is not named`);
      }
    }
    const share = right / (right + wrong);
    assert.ok(share > 0.3 && share < 0.7, `${type}: right ${right}, wrong ${wrong}`);
  }
});

test('what does not fit is noticed by the guest, and Pip still gets home', async () => {
  const LINES = {
    'N10:predict': /^That wasn't the next pad\.$/,
    'N20:do': /^Is this the \w+\?$/,
    'N20:recognize': /^She's looking at the wrong pad\.$/,
    'N10:recognize': /^He isn't on the leaf\.$/,
    'N16:predict': /^The fly is over there!$/,
    'N15:recognize': /^(He's not there yet\.|Oops, too far\.)$/,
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
    for (const first of [null, 'N3:check', 'N20:recognize', 'N16:predict', 'N15:apply']) {
      const { said } = await visit(seed, { lang: 'de', first, wrong: true, age: first && OLDER.includes(first) ? 6 : 3 + (seed % 4) });
      for (const l of said) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|hop|pads?|fly|leaf|sits)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
