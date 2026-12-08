// State models at the crossroads.
import { sequence, withChange } from './sequence.js';

export default [
  // Who comes along? World: how many friends are here (the player's character, Piko and the guest), and
  // whether somebody passing by is with us right now.
  sequence({
    activity: 'who-comes-along',
    start: ({ guests }) => ({ friends: 2 + guests, visitor: false }),
    samples: [{ guests: 0 }, { guests: 1 }],
    numberOf: (w) => w.friends,
    situation: (w) => `${w.friends}${w.visitor ? ', visitor' : ''}`,
    when: {
      // Somebody who counts us can only forget themselves when there are at least three.
      'who-comes-along.miscount': (w) => w.friends >= 3,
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
    },
  }),
];
