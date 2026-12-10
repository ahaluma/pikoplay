// State models at home.
import { sequence, withChange } from './sequence.js';

// The egg carton: six places in two rows of three for recipes up to five eggs, ten in two rows of five above.
export const CARTON = (eggs) => (eggs <= 5 ? 6 : 10);

export default [
  // What comes first when baking (12a). World: the kitchen with a recipe of three eggs; the order has no number.
  sequence({
    activity: 'bake-order',
    start: ({ guests = 1 }) => ({ people: 2 + guests, eggs: 3, cap: 6 }),
    samples: [{ guests: 1 }],
    numberOf: () => null,
    number: { 'bake-order.steps': () => null },
  }),
  // Eggs for the cake (12b). World: how many eggs the recipe needs (as many as the number range: 3 or 5) and how
  // many places the carton has (always six). The muffins for tomorrow need more than are left in the carton.
  sequence({
    activity: 'bake-cake',
    start: ({ eggs, range = eggs ?? 3, guests = 1 }) => ({ people: 2 + guests, eggs: range >= 5 ? 5 : 3, cap: 6 }),
    samples: [{ range: 3, guests: 1 }, { range: 5, guests: 1 }],
    numberOf: (w) => w.eggs,
    number: {
      'bake-cake.eggs': (w) => w.eggs,
      'bake-cake.muffins': () => 5,
    },
  }),
  // Eating at home. World: how many of us are at home (the player's character, Piko and the guest) and how many
  // sit at the table, the visitors included (one or two, who ring first). Plates, chairs and spoons are the
  // script's business.
  sequence({
    activity: 'lay-table',
    start: ({ guests, table }) => {
      const people = 2 + guests, total = Math.min(5, Math.max(table, people + 1));
      return { people, total, visitors: total - people };
    },
    samples: [{ guests: 1, table: 4 }, { guests: 1, table: 5 }],
    numberOf: (w) => w.total,
    number: {
      'lay-table.chairs': (w) => w.total,
    },
  }),
  // The spoon on the right (13b). World: as eating at home, four or five at the table; the spoons have no number.
  sequence({
    activity: 'lay-spoons',
    start: ({ guests = 1, table = 4 }) => {
      const people = 2 + guests, total = Math.min(5, Math.max(table, people + 1));
      return { people, total, visitors: total - people };
    },
    samples: [{ guests: 1, table: 4 }, { guests: 1, table: 5 }],
    numberOf: () => null,
    number: { 'lay-spoons.right': () => null },
  }),
  // The floor free to play (14a): the toys; how many toys and kinds there are is the script's business (by
  // age group), and nothing in it is about a number range.
  sequence({
    activity: 'tidy-room',
    start: () => ({}),
    samples: [{ guests: 1 }, { guests: 1 }],
  }),
  // Hide and seek and the shape box (14b, 14c) play in the same room; nothing in them is about a number range.
  sequence({
    activity: 'hide-seek',
    start: () => ({}),
    samples: [{ guests: 1 }, { guests: 1 }],
  }),
  sequence({
    activity: 'shape-box',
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
