// State models in the treehouse.
import { sequence } from './sequence.js';

export default [
  // Tidying the treehouse. World: how many places the ball track has (the missing balls are counted in that
  // range). Sorting and the shelf have no number.
  sequence({
    activity: 'tidy-treehouse',
    start: ({ track }) => ({ track }),
    samples: [{ track: 3 }, { track: 5 }, { track: 10 }],
    numberOf: (w) => w.track,
    number: {
      'tidy-treehouse.boxes': () => null,
      'tidy-treehouse.shelf': () => null,
    },
  }),
];
