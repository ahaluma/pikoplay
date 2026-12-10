// The seesaw and the sandpit with Piko as teacher (plans/playground-teacher-report.md, section D, decided 10
// December 2026): the tyre goes under the side the child says, Piko sits on the other side from the one named
// heavier (the guest's claim right about half the time), Piko's wing shows the line, both buckets are tried, the
// small bucket pours the child's number, and the cakes stay where the child puts them. If it does not fit, the
// guest notices; Piko says the result after every answer.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SEESAW_SCRIPTS } from '../src/stations/playground/seesaw-sandpit.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const IDS = ['seesaw', 'sandpit'];
const idOf = (t) => (t && /^M5/.test(t) ? 'sandpit' : 'seesaw');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
// A wrong answer where there is one: the other side, no, the last number card.
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids[1] : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

async function visit(seed, { first = null, wrong = seed % 2 === 0, lang = 'en', age = 3 + (seed % 4), answer = null, id = first ? idOf(first) : IDS[seed % 2] } = {}) {
  const sm = stateModels.find((s) => s.activity === id), activity = model.activity[id], script = SEESAW_SCRIPTS[id];
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const player = PLAYERS[seed % 4], guest = player === 'bear' ? 'hedgehog' : 'bear';
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    const firsts = first ? all.filter((q) => model.question[q].type === first) : [];
    Object.assign(p, {
      activity: id, group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests: 1, range: 3 },
      questions: [...firsts, ...all.filter((q) => !firsts.includes(q))],
    });
    const stage = fakeStage({ answer: answer ?? (wrong ? WRONG : undefined) });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player, guest }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, stage, guest, said: stage.log.filter((l) => l.text) };
  } finally {
    setLanguage('en');
  }
}
const typeOf = (a) => model.question[a.question].type;
const OLDER = ['M5:apply', 'M5:recognize', 'M3:check'];

const RESULT = {
  'M3:predict': /^([\w ]+ is down\. [\w ]+ is heavier|You are down\. You are heavier)\.$/,
  'M3:recognize': / heavier\. I'm sitting with [\w ]+, and now it goes up and down\.$/,
  'M3:check': / heavier\. I'm sitting with [\w ]+, and now it goes up and down\.$/,
  'M5:predict': /^\w+ small buckets, or [\w ]+\. The big bucket is faster\.$/,
  'M5:apply': /^(One more bucket|\w+ more buckets)\. The mould is full\.$/,
  'M5:recognize': /^\w+ small buckets\. The big one is full\.$/,
};

test('nobody gives a verdict, and every spoken answer is taken up', async () => {
  let n = 0;
  for (let seed = 1; seed <= 100; seed++) n += takenUp((await visit(seed)).stage.log, { player: PLAYERS[seed % 4], seed });
  assert.ok(n > 100, `taken up ${n}`);
});

test('every question ends with its result, said by Piko, whatever was answered', async () => {
  for (const [type, re] of Object.entries(RESULT)) {
    let seen = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const { said, answers } = await visit(seed, { first: type, age: OLDER.includes(type) ? 6 : 3 + (seed % 4) });
      const asked = answers.filter((a) => typeOf(a) === type).length;
      if (!asked) continue;
      seen += 1;
      const results = said.filter((l) => re.test(l.text));
      assert.equal(results.length, asked, `${type} seed ${seed}: ${results.map((r) => r.text).join(' | ')}`);
      for (const r of results) assert.equal(r.character, 'piko', `${type} seed ${seed}`);
    }
    assert.ok(seen > 3, `${type} seen ${seen}`);
  }
});

test('the guest says who is heavier, right about half the time, and a wrong claim is found out on the seesaw', async () => {
  let right = 0, wrong = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { said, answers, guest } = await visit(seed, { first: 'M3:check', age: 6, wrong: false });
    const a = answers.find((x) => typeOf(x) === 'M3:check');
    if (!a) continue;
    if (a.expected === true) right += 1;
    else {
      wrong += 1;
      assert.ok(said.some((l) => l.character === guest && /^Oh, I thought (I was|you were) heavier\.$/.test(l.text)), `seed ${seed}`);
    }
  }
  const share = right / (right + wrong);
  assert.ok(right + wrong > 20 && share > 0.3 && share < 0.7, `right ${right}, wrong ${wrong}`);
});

test('what does not fit is noticed by the guest', async () => {
  const LINES = {
    'M3:predict': /^Bump! It went down over here\.$/,
    'M3:recognize': /^Now it's stuck even more\.$/,
    'M5:apply': /^(A part is still empty\.|It's already full!)$/,
    'M5:recognize': /^(The big one isn't full yet\.|The big one is already full!)$/,
  };
  for (const [type, re] of Object.entries(LINES)) {
    let noticed = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const { said, answers, guest } = await visit(seed, { first: type, wrong: true, age: OLDER.includes(type) ? 6 : 3 + (seed % 4) });
      const a = answers.find((x) => typeOf(x) === type);
      if (!a || a.correct) continue;
      if (said.some((l) => l.character === guest && re.test(l.text))) noticed += 1;
    }
    assert.ok(noticed > 0, `${type}: never noticed`);
  }
});

test('in German the new lines are German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const first of [null, 'M3:check', 'M5:apply']) {
      const { said } = await visit(seed, { lang: 'de', first, wrong: true, age: first && OLDER.includes(first) ? 6 : 3 + (seed % 4) });
      for (const l of said) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|heavier|bucket|mould|line|tyre)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('the seesaw: when Piko sits on the heavy side, the guest says whose side stays down, then Piko sits on the other side too', async () => {
  let first = 0, second = 0;
  for (let seed = 1; seed <= 120; seed++) {
    // Always the same character: the heavier one half the time.
    const answer = (spec, f) => (spec.kind === 'pick' && spec.ids.length === 2 ? spec.ids[seed % 2] : f(spec));
    const { said, answers, guest } = await visit(seed, { first: 'M3:recognize', answer });
    const a = answers.find((x) => typeOf(x) === 'M3:recognize');
    if (!a || a.correct) continue;
    const text = said.map((l) => l.text);
    const down = text.findIndex((t) => /^(My|Your) side always stays down\.$/.test(t));
    assert.ok(down > 0, `seed ${seed}: ${text.join(' | ')}`);
    assert.equal(said[down].character, guest);
    first += 1;
    if (text.some((t) => /^I'll (sit on|try) the other side\.$/.test(t))) second += 1;
    assert.ok(text.some((t) => RESULT['M3:recognize'].test(t)), `seed ${seed}: no result`);
  }
  assert.ok(first > 5 && second > 0, `first ${first}, second ${second}`);
});
