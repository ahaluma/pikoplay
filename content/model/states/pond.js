// State models at the pond.
import { sequence, withChange } from './sequence.js';
import { rangeOf } from '../../../src/core/ranges.js';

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
  // Over the ditch: the footprints of the first one over the board are counted, so the number is the knob.
  sequence({
    activity: 'cross-ditch',
    start: ({ width }) => ({ width, across: false }),
    samples: [{ guests: 1, width: 3 }, { guests: 1, width: 5 }, { guests: 1, width: 4 }],
    numberOf: (w) => w.width,
    // The flowers and the boards on the meadow only before a board lies across the ditch.
    when: {
      'cross-ditch.flowers': (w) => !w.across,
      'cross-ditch.compare': (w) => !w.across,
      'cross-ditch.row': (w) => !w.across,
    },
    then: { 'cross-ditch.across': (w) => withChange(w, { across: true }) },
    situation: (w) => `up to ${rangeOf(w.width)}${w.across ? ', across' : ''}`,
  }),
];
