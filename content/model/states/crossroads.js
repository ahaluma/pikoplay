// State models at the crossroads.
import { sequence, withChange } from './sequence.js';

export default [
  // Pretzels for the way: how many friends are here (the player's character, Piko and the guest).
  sequence({
    activity: 'pretzels',
    start: ({ guests }) => ({ friends: 2 + guests }),
    samples: [{ guests: 1 }],
    numberOf: (w) => w.friends,
  }),
  // The way to the mill: no number range.
  sequence({ activity: 'way-to-mill', start: () => ({}), samples: [{}] }),
];
