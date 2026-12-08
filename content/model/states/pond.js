// State models at the pond.
import { sequence, withChange } from './sequence.js';

export default [
  // Feeding the ducks. World: ducks on the pond and pieces of bread.
  sequence({
    activity: 'feed-ducks',
    start: ({ ducks, bread }) => ({ ducks, bread }),
    samples: [{ ducks: 3, bread: 3 }, { ducks: 4, bread: 3 }, { ducks: 5, bread: 4 }, { ducks: 8, bread: 8 }, { ducks: 9, bread: 6 }, { ducks: 15, bread: 10 }],
    numberOf: (w) => w.ducks,
    when: {
      'feed-ducks.land': (w) => w.ducks >= 2 && w.ducks <= 9,
      'feed-ducks.reeds': (w) => w.ducks >= 2 && w.ducks <= 10,
      'feed-ducks.split': (w) => w.ducks >= 2 && w.ducks <= 10,
      'feed-ducks.bays': (w) => w.bread >= 2,
      'feed-ducks.ducklings': (w) => w.ducks >= 3,
      'feed-ducks.flock': (w) => w.ducks >= 11,
    },
    then: {
      // Ducks land or fly away; at least two stay.
      'feed-ducks.land': (w) => [-1, 1, 2].map((k) => withChange(w, { ducks: w.ducks + k })),
    },
    number: { 'feed-ducks.flock': () => 20, 'feed-ducks.estimate': () => null },
  }),
];
