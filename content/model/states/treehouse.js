// State models in the treehouse.
import { sequence } from './sequence.js';

export default [
  // Putting the ball game away complete (17a). World: how many hollows the game has (as many balls are needed), by
  // the number range; the tray of the game, a level up, always has five.
  sequence({
    activity: 'tidy-treehouse',
    start: ({ range = 3 }) => ({ hollows: range >= 5 ? 5 : 3 }),
    samples: [{ range: 3 }, { range: 5 }],
    numberOf: (w) => w.hollows,
    number: {
      'tidy-treehouse.balls': (w) => w.hollows,
      'tidy-treehouse.missing': () => 5,
    },
  }),
  // Playing in the treehouse. World: how big the game is (3, 5 or 10 balls at the machine, the track as long; 3 or
  // 6 pairs at memory, so up to 3 each). The balls to put back are two or three, or four on the way to ten.
  sequence({
    activity: 'play-treehouse',
    start: ({ target }) => ({ target }),
    samples: [{ target: 3 }, { target: 5 }, { target: 10 }],
    numberOf: (w) => w.target,
    number: {
      'play-treehouse.back': (w) => (w.target === 10 ? 5 : 3),
      'play-treehouse.kept': () => 5,
    },
  }),
];
