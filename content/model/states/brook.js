// State models at the brook.
import { sequence } from './sequence.js';

export default [
  // Mending the railing. World: how many go across (the player's character, Piko and the guest). How the
  // railing looks and what is missing is the script's business: the patterns have no number range.
  sequence({
    activity: 'mend-railing',
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 0 }, { guests: 1 }],
    numberOf: () => null,
    situation: () => 'railing',
  }),
];
