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
    samples: [{ eggs: 2, guests: 1 }, { eggs: 3, guests: 1 }, { eggs: 5, guests: 1 }, { eggs: 7, guests: 1 }],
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
  // Eating at home. World: how many of us are at home (the player's character, Piko and the guest), how many sit
  // at the table in the end, and whether the doorbell has rung. The table is laid for everybody expected (the
  // visitors, maybe none); at the door one more came along. Plates, chairs, spoons and pieces of cake are the
  // script's business.
  sequence({
    activity: 'lay-table',
    start: ({ guests, table }) => {
      const people = 2 + guests, total = Math.max(table, people + 1);
      return { people, total, visitors: total - people - 1, arrived: false };
    },
    samples: [{ guests: 1, table: 3 }, { guests: 1, table: 5 }, { guests: 1, table: 4 }],
    numberOf: (w) => (w.arrived ? w.total : w.total - 1),
    when: {
      'lay-table.chairs': (w) => !w.arrived,
      'lay-table.spoons': (w) => !w.arrived,
      'lay-table.napkins': (w) => !w.arrived,
      'lay-table.sitting': (w) => w.arrived,
      'lay-table.cake': (w) => w.arrived,
    },
    then: {
      'lay-table.doorbell': (w) => withChange(w, { arrived: true }),
    },
    number: {
      'lay-table.doorbell': (w) => w.total,
      'lay-table.spoons': () => null,
      'lay-table.napkins': () => null,
      'lay-table.cake': () => null,
    },
  }),
  // Tidying up the bedroom: the toys come first; how many toys and kinds there are is the script's business (by
  // age group), and nothing in it is about a number range.
  sequence({
    activity: 'tidy-room',
    start: () => ({}),
    samples: [{ guests: 1 }, { guests: 1 }],
  }),
  sequence({
    activity: 'build-stairs',
    // The top step is the one that wobbles: it needs as many blocks as there are steps.
    start: ({ steps }) => ({ steps }),
    samples: [{ guests: 1, steps: 3 }, { guests: 1, steps: 5 }, { guests: 1, steps: 4 }],
    numberOf: (w) => w.steps,
    number: {
      'build-stairs.order': () => null,
      'build-stairs.compare': () => null,
    },
  }),
  // Shapes in the jumping room: how many shapes of soft blocks there are (2 to 4) and how often we jump at the end
  // (three, then five). Which blocks lie where is the script's business.
  sequence({
    activity: 'soft-shapes',
    start: ({ shapes = 2, range = 3 }) => ({ shapes, jumps: range >= 5 ? 5 : 3 }),
    samples: [{ guests: 1, shapes: 2, range: 3 }, { guests: 1, shapes: 4, range: 5 }, { guests: 1, shapes: 3, range: 5 }],
    numberOf: (w) => w.jumps,
    number: {
      'soft-shapes.sort': () => null,
      'soft-shapes.which': () => null,
      'soft-shapes.roll': () => null,
      'soft-shapes.stack': () => null,
    },
  }),
  // Snakes in the jumping room: how often we jump at the end (three, then five). Which snakes are laid is the
  // script's business.
  sequence({
    activity: 'soft-patterns',
    start: ({ range = 3 }) => ({ jumps: range >= 5 ? 5 : 3 }),
    samples: [{ guests: 1, range: 3 }, { guests: 1, range: 5 }],
    numberOf: (w) => w.jumps,
    number: {
      'soft-patterns.snake': () => null,
      'soft-patterns.wrong': () => null,
      'soft-patterns.longer': () => null,
      'soft-patterns.copy': () => null,
    },
  }),
];
