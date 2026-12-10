// State models at the playground.
import { sequence, withChange } from './sequence.js';

// How many children come or go: one at a time (several at once is struck, the flow of 10 December 2026), and never
// more than five waiting.
export const COME = () => 1;
export const GO = () => 1;

export default [
  // The slide (stations 8 and 8c). World: how many children of the playground wait in the line, how many of us go
  // down the slide (the player's character, Piko and the guest), and how many steps the slide has. The line we join
  // is the script's business: places are ordinal numbers without a number range.
  ...['slide-turn', 'slide-mats'].map((activity) => sequence({
    activity,
    // At the mats one more child comes: two wait for the youngest (three then), three or four up to 5.
    start: ({ guests, waiting, range = 3 }) => ({ people: 2 + guests, waiting: activity === 'slide-mats' ? (range >= 5 ? Math.min(Math.max(waiting, 3), 4) : 2) : waiting, steps: range >= 10 ? 10 : range >= 5 ? 5 : 3 }),
    samples: [{ guests: 1, waiting: 2, range: 3 }, { guests: 1, waiting: 3, range: 5 }, { guests: 1, waiting: 4, range: 10 }],
    numberOf: (w) => w.waiting,
    when: {
      'slide-mats.come': (w) => w.waiting + COME(w.waiting) <= 5,
      'slide-mats.go': (w) => w.waiting >= 2,
    },
    then: {
      'slide-mats.come': (w) => withChange(w, { waiting: w.waiting + COME(w.waiting) }),
      'slide-mats.go': (w) => withChange(w, { waiting: w.waiting - GO(w.waiting) }),
    },
    number: {
      'slide-mats.come': (w) => w.waiting + COME(w.waiting),
      'slide-mats.go': (w) => w.waiting,
      'slide-turn.front': () => null,
      'slide-turn.join': () => null,
      'slide-turn.move-up': () => null,
    },
  })),
  // At the ice-cream van (9a). World: how many cones we order (the player's character, Piko and the guest; from 5
  // the children behind us too, the script picks four or five) and how many children of the playground are served
  // before us.
  ...['ice-cream-van'].map((activity) => sequence({
    activity,
    start: ({ guests, ahead, range = 3 }) => ({ people: range >= 5 ? 5 : 2 + guests, ahead: range >= 5 ? Math.min(ahead ?? 1, 2) : ahead }),
    samples: [{ guests: 1, ahead: 1 }, { guests: 1, ahead: 2 }, { guests: 1, ahead: 3 }, { guests: 1, ahead: 1, range: 5 }],
    numberOf: (w) => w.people,
    number: {
      'ice-cream-van.cones': (w) => w.people,
      'ice-cream-van.pay': () => null,
    },
  })),
  // The little train. World: how many cars it has (three, five from 5). Who sits where is the script's business.
  sequence({
    activity: 'little-train',
    start: ({ range = 3 }) => ({ cars: range >= 5 ? 5 : 3 }),
    samples: [{ range: 3 }, { range: 5 }],
    numberOf: (w) => w.cars,
    number: {
      'little-train.between': () => null,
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
      'frog-pond.further': () => null,
      'frog-pond.find': () => null,
      // One back, one further on the pads to 10.
      'frog-pond.flower': (w) => w.home,
    },
    when: { 'frog-pond.flower': (w) => w.home >= 10 },
  }),
  // At the seesaw and in the sandpit. Comparing weight and measuring with buckets have no number range. Who sits
  // where and the buckets are the script's business.
  ...['seesaw', 'sandpit'].map((activity) => sequence({
    activity,
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 1 }, { guests: 1 }],
    numberOf: () => null,
  })),
];
