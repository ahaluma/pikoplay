// State models at the pond.
import { sequence } from './sequence.js';

export default [
  // Feeding the ducks: the ducks on the pond, each gets one piece of bread.
  sequence({
    activity: 'feed-ducks',
    start: ({ ducks }) => ({ ducks }),
    samples: [{ ducks: 2 }, { ducks: 3 }, { ducks: 5 }, { ducks: 8 }],
    numberOf: (w) => w.ducks,
  }),
  // Ducks diving: at least three ducks, so that some are on top and some under the water.
  sequence({
    activity: 'dive-ducks',
    start: ({ ducks }) => ({ ducks: Math.max(3, ducks) }),
    samples: [{ ducks: 3 }, { ducks: 5 }, { ducks: 8 }],
    numberOf: (w) => w.ducks,
  }),
  // Two ducks share: always two ducks; how many crumbs comes from the age group (the script).
  sequence({
    activity: 'share-crumbs',
    start: () => ({ ducks: 2 }),
    samples: [{}],
  }),
  // Flowers by the path: no number range, how many flowers comes from chance (the script).
  sequence({ activity: 'pick-flowers', start: () => ({}), samples: [{}] }),
  // Across the meadow: no number range either.
  sequence({ activity: 'cross-meadow', start: () => ({}), samples: [{}] }),
  // Over the ditch: two boards, no number range.
  sequence({ activity: 'cross-ditch', start: () => ({ across: false }), samples: [{}] }),
];
