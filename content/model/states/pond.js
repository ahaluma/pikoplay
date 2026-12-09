// State models at the pond.
import { sequence, withChange } from './sequence.js';
import { rangeOf } from '../../../src/core/ranges.js';

export default [
  // Feeding the ducks. World: ducks on the pond, pieces of bread, and whether the ducks were fed yet.
  sequence({
    activity: 'feed-ducks',
    start: ({ ducks, bread }) => ({ ducks, bread, fed: false }),
    samples: [{ ducks: 2, bread: 2 }, { ducks: 3, bread: 3 }, { ducks: 4, bread: 3 }, { ducks: 5, bread: 4 }, { ducks: 8, bread: 8 }, { ducks: 9, bread: 6 }],
    numberOf: (w) => w.ducks,
    // Two worlds are the same situation when the number range and "fed or not" are the same.
    situation: (w) => `up to ${rangeOf(w.ducks)}${w.fed ? ', fed' : ''}`,
    when: {
      'feed-ducks.land': (w) => w.ducks >= 2 && w.ducks <= 9,
      // Some dive for the crumbs of the feeding, and some stay on top.
      'feed-ducks.dive': (w) => w.fed && w.ducks >= 2 && w.ducks <= 10,
    },
    then: {
      'feed-ducks.bread': (w) => withChange(w, { fed: true }),
      // Ducks land; once they are fed, some may fly away instead. At least two stay. One or two: one for one
      // more or one fewer, two for adding and taking away (the script prefers which, src/stations/pond/feed-ducks.js).
      'feed-ducks.land': (w) => (w.fed ? [-2, -1, 1, 2] : [1, 2]).filter((k) => w.ducks + k >= 2).map((k) => withChange(w, { ducks: w.ducks + k })),
    },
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
