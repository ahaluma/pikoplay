// State models at the crossroads.
import { sequence, withChange } from './sequence.js';
import { rangeOf } from '../../../src/core/ranges.js';

// The meadow: cows are big, so at most five stand on it; sheep and blackbirds up to eight.
export const MOST_ANIMALS = { sheep: 8, cows: 5, blackbirds: 8 };
// How many come or go at once in the second step, by the range of the numbers: two at range 3, up to three at
// range 5, up to four at range 10 (small numbers first). A change stays in the visit's range: the larger of
// before and after belongs to it, so a visit planned for "up to 3" asks only questions up to 3.
const SEVERAL = { 3: 2, 5: 3, 10: 4 };
const inRange = (w, n) => rangeOf(n) === w.range;
const several = (w, sign) => [2, 3, 4].filter((k) => {
  const to = w.animals + sign * k;
  return to >= 1 && to <= w.most && k <= SEVERAL[w.range] && inRange(w, Math.max(w.animals, to));
});

export default [
  // Who comes along? World: how many friends are here (the player's character, Piko and the guest), and
  // whether somebody passing by is with us right now.
  sequence({
    activity: 'who-comes-along',
    most: 6,
    start: ({ guests }) => ({ friends: 2 + guests, visitor: false }),
    samples: [{ guests: 1 }, { guests: 1 }],
    numberOf: (w) => w.friends,
    situation: (w) => `${w.friends}${w.visitor ? ', visitor' : ''}`,
    when: {
      // Somebody who counts us can only forget themselves when there are at least three.
      'who-comes-along.miscount': (w) => w.friends >= 3,
      // Only a guest greets: Piko always says the same, and the player's character does not greet by itself.
      'who-comes-along.greet': (w) => w.friends >= 3,
      'who-comes-along.arrives': (w) => !w.visitor,
      'who-comes-along.way': (w) => w.visitor,
      'who-comes-along.leaves': (w) => w.visitor,
    },
    then: {
      'who-comes-along.arrives': (w) => withChange(w, { friends: w.friends + 1, visitor: true }),
      'who-comes-along.leaves': (w) => withChange(w, { friends: w.friends - 1, visitor: false }),
    },
    // The number a question is about: after somebody joined, we are one more; after they left, one fewer.
    number: {
      'who-comes-along.arrives': (w) => w.friends + 1,
      'who-comes-along.leaves': (w) => w.friends - 1,
      'who-comes-along.way': () => null,
      'who-comes-along.greet': () => null,
    },
  }),
  // On the meadow. World: which animals, how many stand on the meadow, the most that fit, and the visit's number
  // range. Animals come and go in two steps: one (N9), then several (N16, N17). The number a question is about is
  // the larger of before and after ("one came, now there are four" is up to 5), and it stays in the visit's range.
  sequence({
    activity: 'meadow',
    // A bigger herd than cows can be is sheep instead.
    start: ({ animals, kind = 'sheep' }) => {
      const k = kind === 'cows' && animals >= MOST_ANIMALS.cows ? 'sheep' : kind;
      const most = MOST_ANIMALS[k] ?? 8, n = Math.min(animals, most - 1);
      return { kind: k, most, animals: n, range: rangeOf(n) };
    },
    samples: [{ animals: 2, kind: 'blackbirds', guests: 1 }, { animals: 3, kind: 'sheep', guests: 1 }, { animals: 5, kind: 'cows', guests: 1 }, { animals: 7, kind: 'blackbirds', guests: 1 }],
    numberOf: (w) => w.animals,
    situation: (w) => `${w.kind}, ${w.animals}`,
    when: {
      'meadow.one-comes': (w) => w.animals + 1 <= w.most && inRange(w, w.animals + 1),
      'meadow.one-goes': (w) => w.animals >= 2 && inRange(w, w.animals),
      'meadow.several-come': (w) => several(w, 1).length > 0,
      'meadow.several-go': (w) => several(w, -1).length > 0,
      // Some hide and some stay in sight; the whole stays small.
      'meadow.hide': (w) => w.animals >= 2 && w.animals <= 5 && inRange(w, w.animals),
      'meadow.changed': (w) => w.animals >= 2 && w.animals + 1 <= Math.min(w.most, 5) && inRange(w, w.animals + 1),
    },
    then: {
      'meadow.one-comes': (w) => withChange(w, { animals: w.animals + 1 }),
      'meadow.one-goes': (w) => withChange(w, { animals: w.animals - 1 }),
      'meadow.several-come': (w) => several(w, 1).map((k) => withChange(w, { animals: w.animals + k })),
      'meadow.several-go': (w) => several(w, -1).map((k) => withChange(w, { animals: w.animals - k })),
      // One or two come while the friends look at the signpost, staying in the range.
      'meadow.changed': (w) => [1, 2].filter((k) => w.animals + k <= Math.min(w.most, 5) && inRange(w, w.animals + k))
        .map((k) => withChange(w, { animals: w.animals + k })),
    },
    number: {
      'meadow.one-comes': (w) => w.animals + 1,
      'meadow.several-come': (w) => Math.max(...several(w, 1).map((k) => w.animals + k), w.animals + 2),
      'meadow.changed': (w) => w.animals + 1,
      'meadow.fly-past': () => null,
    },
    // Up to six scenes: the child still gets at most three questions (the activity's limit).
    most: 6,
  }),
];
