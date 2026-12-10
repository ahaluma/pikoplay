// The changing greetings (src/core/greeting-pattern.js): every character but Piko borrows the greetings of others
// in a pattern of its own; every greeting said counts on; the pattern comes to light slowly (hunch, suspicion,
// riddle). The greeting riddle at the signpost is gone (plans/grober-verlauf-stationen.md, 10 December 2026);
// the core module stays, and these tests keep it whole.
import test from 'node:test';
import assert from 'node:assert/strict';
import { withGreeting, greetingWords } from '../src/play/visit.js';
import { PICKABLE } from '../content/characters.js';
import {
  assignGreetings, useGreetings, clearGreetings, greetingsNow, stepFor, nextWord, speak, planRiddle, crack, wordAt,
  PATTERNS, HUNCHES, SUSPICIONS, ROUNDS_BEFORE,
} from '../src/core/greeting-pattern.js';
import { seeded } from '../tools/simulate.mjs';

// Greetings where the guest has the given pattern and has greeted n times, and so much has struck the friends.
function greetingsWith(guest, { pattern = 'AB', n = 0, hunch = 0, suspicion = 0, seed = 1 } = {}) {
  const random = seeded(seed);
  const g = assignGreetings(null, 5, random);
  const borrow = PICKABLE.filter((c) => c !== guest).slice(0, new Set(PATTERNS[pattern].row).size - 1);
  g.animals[guest] = { pattern, borrow, n: { hello: n, bye: 0 }, right: 0 };
  g.riddle = { hunch, suspicion };
  return g;
}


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
