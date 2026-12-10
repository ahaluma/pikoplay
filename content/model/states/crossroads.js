// State models at the crossroads.
import { sequence } from './sequence.js';

export default [
  // Pretzels for the way: how many pretzels are in the bag at first (three up to 3, four or five up to 5; the
  // script picks four or five); the number range of the questions follows the bag.
  sequence({
    activity: 'pretzels',
    start: ({ guests, range = 3 }) => ({ friends: 2 + guests, bag: range >= 5 ? 5 : 3 }),
    samples: [{ guests: 1, range: 3 }, { guests: 1, range: 5 }],
    numberOf: (w) => w.bag,
  }),
  // The way to the mill: no number range.
  sequence({ activity: 'way-to-mill', start: () => ({}), samples: [{}] }),
];
