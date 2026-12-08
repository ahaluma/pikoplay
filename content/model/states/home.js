// State models at home.
import { sequence, withChange } from './sequence.js';

// The egg carton: six places in two rows of three for recipes up to five eggs, ten in two rows of five above.
export const CARTON = (eggs) => (eggs <= 5 ? 6 : 10);
// When the carton is nearly empty, this many eggs are missing: one for small recipes, two from four eggs on.
export const SHORT_BY = (eggs) => (eggs <= 3 ? 1 : 2);

export default [
  // Eggs for the cake. World: how many eggs the recipe needs, how many places the carton has, whether the eggs
  // are fetched already (a full carton) or the carton turned out nearly empty (short). Which of the two comes is
  // the first event the order plays: the fetching (required) or "are there enough?" (required); the events of
  // the other way are then impossible. What lies where is the script's business.
  sequence({
    activity: 'bake-cake',
    start: ({ eggs, guests }) => ({ people: 2 + guests, eggs, cap: CARTON(eggs), fetched: false, short: false }),
    samples: [{ eggs: 2, guests: 0 }, { eggs: 3, guests: 1 }, { eggs: 5, guests: 1 }, { eggs: 7, guests: 0 }],
    numberOf: (w) => w.eggs,
    when: {
      'bake-cake.order': (w) => !w.short && !w.fetched,
      'bake-cake.fetch': (w) => !w.short,
      'bake-cake.left': (w) => w.fetched,
      'bake-cake.enough': (w) => !w.fetched,
      'bake-cake.missing': (w) => w.short,
      'bake-cake.new-carton': (w) => w.short,
      'bake-cake.two-cartons': (w) => w.short,
    },
    then: {
      'bake-cake.fetch': (w) => withChange(w, { fetched: true }),
      'bake-cake.enough': (w) => withChange(w, { short: true }),
    },
    number: {
      'bake-cake.order': () => null,
      'bake-cake.left': (w) => w.cap - w.eggs,
      'bake-cake.carry': () => null,
    },
  }),
];
