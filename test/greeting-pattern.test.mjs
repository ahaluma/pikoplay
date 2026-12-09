// The changing greetings (src/core/greeting-pattern.js): every character but Piko borrows the greetings of others
// in a pattern of its own; every greeting said counts on; the pattern comes to light slowly (hunch, suspicion),
// and only then the morning at the signpost asks: how will the guest say hello today?
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit, withGreeting, greetingWords } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/crossroads/who-comes-along.js';
import { LINES } from '../src/stations/crossroads/greet-lines.js';
import { PICKABLE } from '../content/characters.js';
import {
  assignGreetings, useGreetings, clearGreetings, greetingsNow, stepFor, nextWord, speak, planRiddle, crack, wordAt,
  PATTERNS, HUNCHES, SUSPICIONS, ROUNDS_BEFORE,
} from '../src/core/greeting-pattern.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'who-comes-along');
const only = { ...model, activities: model.activities.filter((a) => a.id === 'who-comes-along') };

// Greetings where the guest has the given pattern and has greeted n times, and so much has struck the friends.
function greetingsWith(guest, { pattern = 'AB', n = 0, hunch = 0, suspicion = 0, seed = 1 } = {}) {
  const random = seeded(seed);
  const g = assignGreetings(null, 5, random);
  const borrow = PICKABLE.filter((c) => c !== guest).slice(0, new Set(PATTERNS[pattern].row).size - 1);
  g.animals[guest] = { pattern, borrow, n: { hello: n, bye: 0 }, right: 0 };
  g.riddle = { hunch, suspicion };
  return g;
}

async function morning(seed, g, { guest = 'bear', age = 5, answer, lang = 'en', ask = true } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(only, { age, anchors: {}, knowledge: {} }, { stations: ['crossroads'], random });
    p.setup = { ...p.setup, guests: guest ? 1 : 0 };
    if (ask) p.questions = ['P3:predict', 'P5:predict', ...p.questions.filter((q) => !/^P[35]:predict$/.test(q))];
    useGreetings(g, age, random);
    const stage = fakeStage({ answer });
    const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after: greetingsNow() };
  } finally {
    clearGreetings();
    setLanguage('en');
  }
}
const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);

test('every character but Piko gets a pattern, starts with its own words, and borrows only from others', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const g = assignGreetings(null, 3 + (seed % 4), seeded(seed));
    assert.deepEqual(Object.keys(g.animals).sort(), [...PICKABLE].sort());
    for (const [c, e] of Object.entries(g.animals)) {
      assert.ok(PATTERNS[e.pattern], c);
      assert.equal(e.borrow.length, new Set(PATTERNS[e.pattern].row).size - 1, c);
      assert.ok(!e.borrow.includes(c) && !e.borrow.includes('piko') && new Set(e.borrow).size === e.borrow.length, c);
      assert.equal(wordAt(g, c, 0), c, `${c} starts with its own words`);
    }
    // Kept once handed out.
    assert.equal(assignGreetings(g, 5, seeded(seed + 1)), g);
  }
});

test('every greeting said counts on in the pattern; Piko always says the same; lines without a greeting count nothing', () => {
  const g = greetingsWith('bear', { pattern: 'AAB' });
  useGreetings(g, 5);
  try {
    const frog = greetingsNow().animals.bear.borrow[0];
    const heard = Array.from({ length: 6 }, () => withGreeting('{hello} Nice to see you.', 'bear'));
    const own = greetingWords('bear'), other = greetingWords(frog);
    assert.deepEqual(heard, [own, own, other, own, own, other].map((w) => `${w} Nice to see you.`));
    withGreeting('How are you?', 'bear');
    assert.equal(greetingsNow().animals.bear.n.hello, 6);
    assert.equal(withGreeting('{hello}', 'piko'), greetingWords('piko'));
  } finally {
    clearGreetings();
  }
  assert.equal(withGreeting('{hello}', 'bear'), greetingWords('bear'), 'without greetings: own words');
});

test('first a hunch, then a suspicion, and only then the riddle', () => {
  const ab = (o) => greetingsWith('bear', { pattern: 'AB', ...o });
  assert.equal(stepFor(ab({ n: 0 }), 'bear'), null, 'the very first greeting is its own');
  assert.equal(stepFor(ab({ n: 1 }), 'bear'), 'hunch', 'next comes a borrowed word');
  assert.equal(stepFor(ab({ n: 2 }), 'bear'), null, 'its own word strikes nobody');
  assert.equal(stepFor(ab({ n: 3, hunch: HUNCHES }), 'bear'), null, 'heard once in full is not enough');
  assert.equal(stepFor(ab({ n: 2 * ROUNDS_BEFORE, hunch: HUNCHES }), 'bear'), 'suspicion');
  assert.equal(stepFor(ab({ n: 2 * ROUNDS_BEFORE, hunch: HUNCHES, suspicion: SUSPICIONS }), 'bear'), 'riddle');
  assert.equal(stepFor(ab({ n: 4 }), 'piko'), null, 'Piko has no pattern');
});

test('the riddle offers today\'s face among two or three, and two right predictions crack the pattern', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const g = greetingsWith('bear', { pattern: ['AB', 'AAB', 'ABB', 'ABC'][seed % 4], n: 12, hunch: 2, suspicion: 2 });
    const r = planRiddle(g, 'bear', { easy: seed % 2 === 0 }, seeded(seed));
    assert.ok(r.cards.includes(r.today));
    assert.equal(r.cards.length, seed % 2 === 0 ? 2 : 3);
    assert.equal(new Set(r.cards).size, r.cards.length);
    assert.equal(r.today, nextWord(g, 'bear'));
    assert.equal(r.history.length, ROUNDS_BEFORE * PATTERNS[g.animals.bear.pattern].row.length);
  }
  const g = greetingsWith('bear', { pattern: 'AB', n: 4 });
  assert.equal(crack(g, 'bear', seeded(3)), false);
  assert.equal(crack(g, 'bear', seeded(3)), true);
  assert.notEqual(g.animals.bear.pattern, 'AB');
  assert.equal(g.animals.bear.n.hello, 0, 'the new pattern starts again');
  assert.equal(speak(g, 'bear'), 'bear');
});

test('a hunch: the guest greets with a borrowed word, Piko notices, and it counts', async () => {
  for (let seed = 1; seed <= 10; seed++) {
    for (const lang of ['en', 'de']) {
      const g = greetingsWith('bear', { pattern: 'AB', n: 1 });
      const borrowed = g.animals.bear.borrow[0];
      const { stage, after, events } = await morning(seed, g, { lang });
      setLanguage(lang);
      const text = said(stage), word = greetingWords(borrowed);
      setLanguage('en');
      assert.equal(events[0], 'who-comes-along.greet');
      assert.ok(text.includes(word), `${lang} seed ${seed}: the guest said ${word}`);
      assert.equal(after.riddle.hunch, 1);
      assert.ok(after.animals.bear.n.hello >= 2);
    }
  }
});

test('a suspicion: Piko reads the last greetings, the player\'s character asks, the guest keeps the secret', async () => {
  const g = greetingsWith('bear', { pattern: 'AB', n: 4, hunch: 2 });
  const { stage, after } = await morning(4, g);
  const text = said(stage);
  assert.ok(text.some((t) => /pattern\?$/.test(t)), text.join(' | '));
  assert.ok(text.includes('That is my secret.') || text.includes("I'm not telling!"));
  assert.equal(after.riddle.suspicion, 1);
});

test('the riddle: the child taps a face, the player\'s character says it, then the guest really greets', async () => {
  let right = 0, wrong = 0, cracked = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const pattern = ['AB', 'AAB', 'ABB', 'ABC'][seed % 4];
    const g = greetingsWith('bear', { pattern, n: 12, hunch: 2, suspicion: 2, seed });
    if (seed % 5 === 0) g.animals.bear.right = 1;
    const today = nextWord(g, 'bear');
    const { stage, asked, after } = await morning(seed, g, { answer: seed % 3 ? undefined : (spec, first) => (spec.kind === 'pick' && spec.ids?.[0]?.startsWith('card-') ? spec.ids.find((id) => id !== `card-${today}`) : first(spec)) });
    const q = PATTERNS[pattern].skill === 'P3' ? 'P3:predict' : 'P5:predict';
    assert.ok(asked.includes(q), `seed ${seed}: ${asked}`);
    const text = said(stage);
    const guess = text.findIndex((t) => /^I think the bear will say /.test(t));
    const greet = stage.log.filter((l) => l.text).findIndex((l) => l.character === 'bear' && l.text === greetingWords(today));
    assert.ok(guess >= 0 && greet > guess, `seed ${seed}: guess then greeting`);
    assert.ok(text.some((t) => /two times|take turns|one time|all over again/.test(t)), `seed ${seed}: the pattern is explained`);
    // After every answer, whatever was tapped, Piko says how it is (plans/crossroads-teacher-report.md, A1).
    const result = text.findIndex((t) => /^So today/.test(t));
    assert.ok(result > guess, `seed ${seed}: the result after every answer`);
    if (seed % 3) right += 1; else wrong += 1;
    if (after.animals.bear.pattern !== pattern || after.animals.bear.n.hello === 0) cracked += 1;
  }
  assert.ok(right > 0 && wrong > 0 && cracked > 0, `${right} right, ${wrong} wrong, ${cracked} cracked`);
});

test('without a guest, or before anything struck anybody, the morning goes on as always', async () => {
  const g = greetingsWith('bear', { pattern: 'AB', n: 0 });
  const r = await morning(2, g, { guest: null });
  assert.ok(!r.events.includes('who-comes-along.greet'));
  const r2 = await morning(2, greetingsWith('bear', { n: 0 }));
  assert.equal(r2.after.riddle.hunch, 0);
  assert.ok(!r2.asked.some((q) => /predict/.test(q)));
});

test('the player\'s character only asks or says the child\'s answer, and the German is German', async () => {
  for (let seed = 1; seed <= 24; seed++) {
    for (const lang of ['en', 'de']) {
      const steps = [{ n: 1 }, { n: 4, hunch: 2 }, { n: 12, hunch: 2, suspicion: 2 }];
      const g = greetingsWith('bear', { pattern: ['AB', 'AAB', 'ABB', 'ABC'][seed % 4], seed, ...steps[seed % 3] });
      const { stage } = await morning(seed, g, { lang, age: 3 + (seed % 4) });
      stage.log.forEach((l, i) => {
        if (!l.text) return;
        if (lang === 'de') assert.doesNotMatch(l.text, /\{|\}|undefined|\b(the|is|says|hello|pattern)\b/, `seed ${seed}: "${l.text}"`);
        if (l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('the greeting lines have the same keys in every language', () => {
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});
