// State models at the pasture.
import { sequence, withChange } from './sequence.js';
import { rangeOf } from '../../../src/core/ranges.js';

// Cows are big, so at most five stand on the meadow; blackbirds up to eight, sheep up to ten.
export const MOST_ANIMALS = { sheep: 10, cows: 5, blackbirds: 8 };
// How many come or go at once, by the range of the numbers: two at range 3, up to three at range 5, up to four
// at range 10 (small numbers first). A change stays in the visit's range: the larger of before and after belongs
// to it, so a visit planned for "up to 3" asks only questions up to 3. Since the flow of 10 December 2026 always
// more than one: one more and one fewer belong to the slide queue.
const SEVERAL = { 3: 2, 5: 3, 10: 4 };
const inRange = (w, n) => rangeOf(n) === w.range;
const several = (w, sign) => [2, 3, 4].filter((k) => {
  const to = w.animals + sign * k;
  return to >= 1 && to <= w.most && k <= SEVERAL[w.range] && inRange(w, Math.max(w.animals, to));
});
export default [
  // The farmer lets more out (5a). World: which animals, and how many are out once the farmer let the others out:
  // three up to 3, four or five up to 5, six to ten up to 10, and up to 10 always sheep (the script picks how many
  // graze already). Some going back in afterwards stays in the visit's range.
  sequence({
    activity: 'meadow',
    start: ({ kind = 'sheep', range = 3, animals = 5 }) => {
      if (range >= 10) kind = 'sheep';
      const most = MOST_ANIMALS[kind] ?? 8;
      animals = range >= 10 ? Math.max(6, Math.min(10, animals)) : range >= 5 ? (animals >= 5 ? 5 : 4) : 3;
      return { kind, most, animals, range: rangeOf(animals) };
    },
    samples: [{ kind: 'blackbirds', range: 3, guests: 1 }, { kind: 'sheep', range: 5, guests: 1 }, { kind: 'cows', range: 5, guests: 1 }, { kind: 'cows', range: 10, animals: 8, guests: 1 }],
    numberOf: (w) => w.animals,
    situation: (w) => `${w.kind}, ${w.animals}`,
    when: {
      'meadow.several-go': (w) => several(w, -1).length > 0,
      'meadow.tally': (w) => w.kind !== 'blackbirds' && w.animals >= 5,
    },
    then: {
      'meadow.several-go': (w) => several(w, -1).map((k) => withChange(w, { animals: w.animals - k })),
      // In the evening they all go into the shed.
      'meadow.tally': (w) => ({ ...w, animals: 0 }),
    },
  }),
  // Are all there (5b)? The farmer's sheep or cows, some behind the shed: at least three, so that some are in
  // sight and some hidden; at most five, so the whole stays small.
  sequence({
    activity: 'all-there',
    start: ({ animals, kind = 'sheep' }) => {
      const k = kind === 'blackbirds' ? 'sheep' : kind;
      const n = Math.max(3, Math.min(5, animals));
      return { kind: k, most: MOST_ANIMALS[k], animals: n, range: rangeOf(n) };
    },
    samples: [{ animals: 3, kind: 'sheep', guests: 1 }, { animals: 5, kind: 'cows', guests: 1 }],
    numberOf: (w) => w.animals,
  }),
  // The race to the tree. World: how many stones lie at the start line, one for each number (the count goes to
  // the last one): three, five or ten. The rocket counts down from ten.
  sequence({
    activity: 'race',
    start: ({ range = 3 }) => ({ stones: range >= 10 ? 10 : range >= 5 ? 5 : 3 }),
    samples: [{ range: 3, guests: 1 }, { range: 5, guests: 1 }, { range: 10, guests: 1 }],
    numberOf: (w) => w.stones,
    number: { 'race.rocket': () => null },
    when: { 'race.rocket': (w) => w.stones >= 10 },
  }),
  // The eggs in the hen house. World: how many eggs the hens laid today (three, four or five, six to ten); how
  // many lie open and how many under the hen is the script's business. The cake wants seven of the farmer's basket;
  // the carton for ten has no number range of its own.
  sequence({
    activity: 'eggs',
    start: ({ range = 3 }) => ({ eggs: range >= 10 ? 8 : range >= 5 ? 5 : 3 }),
    samples: [{ range: 3, guests: 1 }, { range: 5, guests: 1 }, { range: 10, guests: 1 }],
    numberOf: (w) => w.eggs,
    number: { 'eggs.cake': () => 7, 'eggs.ten': () => null },
  }),
];
