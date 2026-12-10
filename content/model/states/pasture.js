// State models at the pasture.
import { sequence, withChange } from './sequence.js';
import { rangeOf } from '../../../src/core/ranges.js';

// Cows are big, so at most five stand on the meadow; sheep and blackbirds up to eight.
export const MOST_ANIMALS = { sheep: 8, cows: 5, blackbirds: 8 };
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
// A bigger herd than cows can be is sheep instead.
const startWith = ({ animals, kind = 'sheep' }) => {
  const k = kind === 'cows' && animals >= MOST_ANIMALS.cows ? 'sheep' : kind;
  const most = MOST_ANIMALS[k] ?? 8, n = Math.min(animals, most - 1);
  return { kind: k, most, animals: n, range: rangeOf(n) };
};

export default [
  // Coming and going (5a). World: which animals, how many stand on the meadow, the most that fit, and the visit's
  // number range. The number a question is about is the larger of before and after ("two came, now there are
  // five" is up to 5), and it stays in the visit's range.
  sequence({
    activity: 'meadow',
    start: startWith,
    samples: [{ animals: 2, kind: 'blackbirds', guests: 1 }, { animals: 3, kind: 'sheep', guests: 1 }, { animals: 5, kind: 'cows', guests: 1 }, { animals: 7, kind: 'blackbirds', guests: 1 }],
    numberOf: (w) => w.animals,
    situation: (w) => `${w.kind}, ${w.animals}`,
    when: {
      'meadow.several-come': (w) => several(w, 1).length > 0,
      'meadow.several-go': (w) => several(w, -1).length > 0,
    },
    then: {
      'meadow.several-come': (w) => several(w, 1).map((k) => withChange(w, { animals: w.animals + k })),
      'meadow.several-go': (w) => several(w, -1).map((k) => withChange(w, { animals: w.animals - k })),
    },
    number: {
      'meadow.several-come': (w) => Math.max(...several(w, 1).map((k) => w.animals + k), w.animals + 2),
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
];
