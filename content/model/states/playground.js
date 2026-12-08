// State models at the playground.
import { sequence, withChange } from './sequence.js';

// How many children come or go, from how many wait: small numbers, and never more than five waiting.
export const COME = (waiting) => (waiting % 2) + 1;
export const GO = (waiting) => (waiting >= 4 ? 2 : 1);

export default [
  // Queueing at the slide. World: how many children of the playground wait in the line, and how many of us go
  // down the slide (the player's character, Piko and the guest). The line we join is the script's business:
  // places are ordinal numbers without a number range.
  sequence({
    activity: 'queue-slide',
    start: ({ guests, waiting }) => ({ people: 2 + guests, waiting }),
    samples: [{ guests: 0, waiting: 2 }, { guests: 1, waiting: 3 }, { guests: 1, waiting: 4 }],
    numberOf: (w) => w.waiting,
    when: {
      'queue-slide.come': (w) => w.waiting + COME(w.waiting) <= 5,
      'queue-slide.go': (w) => w.waiting >= 2,
    },
    then: {
      'queue-slide.come': (w) => withChange(w, { waiting: w.waiting + COME(w.waiting) }),
      'queue-slide.go': (w) => withChange(w, { waiting: w.waiting - GO(w.waiting) }),
    },
    number: {
      'queue-slide.come': (w) => w.waiting + COME(w.waiting),
      'queue-slide.front': () => null,
      'queue-slide.join': () => null,
      'queue-slide.neighbours': () => null,
      'queue-slide.move-up': () => null,
    },
  }),
  // At the ice-cream van. World: how many of us want an ice cream (the player's character, Piko and the guest)
  // and how many children of the playground queue in front of us. The chain and the flavours have no number
  // range; the bench compares at most three scoops.
  sequence({
    activity: 'ice-cream-van',
    start: ({ guests, ahead }) => ({ people: 2 + guests, ahead }),
    samples: [{ guests: 0, ahead: 1 }, { guests: 1, ahead: 2 }, { guests: 1, ahead: 3 }],
    numberOf: (w) => w.people,
    number: {
      'ice-cream-van.queue': (w) => w.ahead,
      'ice-cream-van.chain': () => null,
      'ice-cream-van.scoops': () => null,
      'ice-cream-van.bench': () => 3,
    },
  }),
];
