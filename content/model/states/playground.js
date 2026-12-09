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
    start: ({ guests, waiting, range = 3 }) => ({ people: 2 + guests, waiting, steps: range >= 10 ? 10 : range >= 5 ? 5 : 3 }),
    samples: [{ guests: 0, waiting: 2, range: 3 }, { guests: 1, waiting: 3, range: 5 }, { guests: 1, waiting: 4, range: 10 }],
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
      'queue-slide.which-step': () => null,
      'queue-slide.fallen': () => null,
      // The steps: as many as the range (3, 5 or 10); the blocks of a step, one more, how many steps higher.
      'queue-slide.blocks': (w) => w.steps,
      'queue-slide.next-step': (w) => w.steps,
      'queue-slide.higher': (w) => w.steps,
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
  // At the frog pond. World: Pip's home, the lily pad with the highest number (5 for the youngest, else 10). Where
  // Pip sits is the script's business: it calls him to where each scene can be played. The numerals and the
  // number track have no number range; counting along, hopping and the missing hops go up to his home.
  sequence({
    activity: 'frog-pond',
    start: ({ range }) => ({ home: range >= 10 ? 10 : 5 }),
    samples: [{ range: 3 }, { range: 5 }, { range: 10 }],
    numberOf: (w) => w.home,
    number: {
      'frog-pond.name': () => null,
      'frog-pond.further': () => null,
      'frog-pond.find': () => null,
      'frog-pond.read': () => null,
      'frog-pond.leaf': () => null,
      'frog-pond.bigger': () => null,
    },
  }),
  // At the seesaw and the sandpit. Comparing weight and length and measuring with buckets have no number range,
  // nor has sharing the sand cakes (two for each of us). Who sits where, the buckets and the cakes are the
  // script's business.
  sequence({
    activity: 'seesaw-sandpit',
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 0 }, { guests: 1 }],
    numberOf: () => null,
  }),
];
