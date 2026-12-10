// State models at the picnic.
import { sequence } from './sequence.js';

// We share at most eight now; a fuller bowl (only for counting to twenty and estimating) keeps the rest for later.
const MOST_SHARED = 8;

// The picnic with the snack (stations 4a and 4b). World: how many share (the player's character, Piko and the
// guest), how many pieces are on the tray at first, how many of them are shared now, how many each gets, and how
// many are left for the mole. The tray never shares out exactly, so one is always left for the mole (the flow of
// 10 December 2026): with three of us 4, 5, 7, 8, 10, 11, 13, ...
const snack = ({ guests, snacks }) => {
  const people = 2 + guests, tray = snacks % people === 0 ? snacks + 1 : snacks;
  const share = tray <= MOST_SHARED ? tray : [MOST_SHARED, MOST_SHARED - 1].find((k) => k % people !== 0);
  const each = Math.floor(share / people);
  return { people, tray, share, each, rest: share - each * people };
};

export default [
  // Plates for everybody (station 4a): how many of us, how many plates.
  sequence({
    activity: 'picnic-plates',
    start: snack,
    samples: [{ guests: 1, snacks: 4 }, { guests: 1, snacks: 5 }, { guests: 1, snacks: 7 }],
    numberOf: (w) => w.people,
    situation: (w) => `${w.people} of us, ${w.share} to share`,
    number: { 'picnic-plates.plates': (w) => w.people },
  }),
  // Sharing fairly (station 4b).
  sequence({
    activity: 'share-snack',
    start: snack,
    samples: [{ guests: 1, snacks: 4 }, { guests: 1, snacks: 5 }, { guests: 1, snacks: 8 }, { guests: 1, snacks: 16 }],
    numberOf: (w) => w.share,
    situation: (w) => `${w.people} share ${w.share}, each ${w.each}, ${w.rest} for the mole`,
    // Counting to twenty and estimating only make sense with a full bowl.
    fits: (w, skill) => !['N21', 'N22'].includes(skill.id) || w.tray >= 10,
    // The number a question is about: the full bowl, or what is shared now.
    number: {
      'share-snack.bowl': (w) => w.tray,
      'share-snack.share': (w) => w.share,
    },
  }),
  // Pouring the juice. World: how many drink (the player's character, Piko and the guest). The cups, how high
  // the juice stands and what is poured where is the script's business; only the number of cups is a number.
  sequence({
    activity: 'pour-juice',
    start: ({ guests }) => ({ people: 2 + guests }),
    samples: [{ guests: 1, snacks: 3 }, { guests: 1, snacks: 3 }],
    numberOf: () => null,
    situation: (w) => `${w.people} drink`,
    number: { 'pour-juice.cups': (w) => w.people },
  }),
];
