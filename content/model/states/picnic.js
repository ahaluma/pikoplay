// State models at the picnic.
import { sequence, withChange } from './sequence.js';

// Everybody gets at most three when sharing; the rest stays in the box for later.
const MOST_EACH = 3;

export default [
  // Sharing the snack. World: how many share (the player's character, Piko and the guest), how many pieces
  // are on the tray at first, how many of them are shared out (the others go back into the box), how many
  // each friend gets, how many are left over, and how many are on the child's plate.
  sequence({
    activity: 'share-snack',
    start: ({ guests, snacks }) => {
      const people = 2 + guests, share = Math.min(snacks, MOST_EACH * people), each = Math.floor(share / people);
      return { people, tray: snacks, share, each, rest: share - each * people, plate: each };
    },
    samples: [{ guests: 0, snacks: 3 }, { guests: 1, snacks: 5 }, { guests: 1, snacks: 8 }, { guests: 0, snacks: 16 }],
    numberOf: (w) => w.plate,
    situation: (w) => `${w.people} share ${w.share}, ${w.plate} on the plate, each ${w.each}`,
    // Estimating only makes sense with a full tray.
    fits: (w, skill) => skill.id !== 'N22' || w.tray >= 10,
    when: {
      // Spreading out one piece changes nothing to look at.
      'share-snack.spread': (w) => w.each >= 2,
    },
    then: {
      'share-snack.one-more': (w) => withChange(w, { plate: w.plate + 1 }),
      // The child had one more: the others take one more from the box too, so it is fair again.
      'share-snack.compare': (w) => withChange(w, { each: w.plate }),
    },
    // The number a question is about: the tray, all that is shared out, the child's plate after one more, a
    // friend's plate.
    number: {
      'share-snack.tray': (w) => w.tray,
      'share-snack.share': (w) => w.share,
      'share-snack.one-more': (w) => w.plate + 1,
      'share-snack.spread': (w) => w.each,
    },
  }),
  // Pouring the juice. World: how many drink (the player's character, Piko and the guest). The cups, how high
  // the juice stands and what is poured where is the script's business; only the number of cups is a number.
  sequence({
    activity: 'pour-juice',
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 0, snacks: 3 }, { guests: 1, snacks: 3 }],
    numberOf: () => null,
    situation: (w) => `${w.people} drink`,
    number: { 'pour-juice.cups': (w) => w.people },
  }),
];
