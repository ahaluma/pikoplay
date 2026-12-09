// State models in the treehouse.
import { sequence } from './sequence.js';

export default [
  // Tidying the treehouse. World: how many places the ball track has (the missing balls are counted in that
  // range). Sorting and the shelf have no number.
  sequence({
    activity: 'tidy-treehouse',
    start: ({ track }) => ({ track }),
    samples: [{ track: 3 }, { track: 5 }, { track: 10 }],
    numberOf: (w) => w.track,
    number: {
      'tidy-treehouse.boxes': () => null,
      'tidy-treehouse.shelf': () => null,
    },
  }),
  // Playing in the treehouse. World: how big the game is (5 or 10 balls at the machine, the track as long; 3 or 6
  // pairs at memory). The balls to put back are two or three, or four on the way to ten.
  sequence({
    activity: 'play-treehouse',
    start: ({ target }) => ({ target }),
    samples: [{ target: 5 }, { target: 10 }],
    numberOf: (w) => w.target,
    number: {
      'play-treehouse.back': (w) => (w.target === 10 ? 5 : 3),
      'play-treehouse.kept': () => 5,
    },
  }),
];
