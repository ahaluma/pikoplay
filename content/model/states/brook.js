// State models at the brook.
import { sequence } from './sequence.js';

export default [
  // Mending the railing. World: how many go across (the player's character, Piko and the guest). How the
  // railing looks and what is missing is the script's business: the patterns have no number range.
  sequence({
    activity: 'mend-railing',
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 1, hole: 2 }, { guests: 1, hole: 3 }],
    numberOf: () => null,
    situation: () => 'railing',
  }),
  // Bundles for the railing (station 7c): like the railing, no number range.
  sequence({
    activity: 'railing-bundles',
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 1, hole: 2 }, { guests: 1, hole: 3 }],
    numberOf: () => null,
    situation: () => 'railing with a long piece missing',
  }),
  // Mending the floor. World: how many go across, how many boards the hole is wide, and how many boards lie
  // up to the hole (so that the boards up to the end of the hole are at most eight, the whole floor; where the
  // hole starts, nothing is asked about them since "old and new together" was struck).
  sequence({
    activity: 'mend-floor',
    start: ({ guests, hole }) => ({ people: 2 + guests, hole, before: Math.max(1, Math.min(4, 8 - hole - 1)) }),
    samples: [{ guests: 1, hole: 2 }, { guests: 1, hole: 3 }, { guests: 1, hole: 5 }],
    numberOf: (w) => w.hole,
    number: { 'mend-floor.measure': (w) => w.hole, 'mend-floor.cross': () => null, 'mend-floor.board': () => null },
  }),
];

