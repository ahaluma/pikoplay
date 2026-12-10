// Stations: the places of the world. Each station offers a setup in which one or more activities are possible.
// Only stations that are built are listed; each new station comes with its pull request.
//
//   id, name, kind    crossroads | place | way | secret
//   wish              what a character says at the signpost when they want to go there
//   setup.knobs       what can be set, see below
//   setup.activities  activities possible here
//
// A knob:
//   id, what
//   from, to | values  the range the station allows
//   learning: true     the knowledge state sets it, so that fitting questions become possible
//   memory: true       the world's memory keeps it believable (it does not jump from day to day)
const range = (values) => ({ id: 'range', what: 'size of the amounts it is about', values, learning: true });
const guests = (from, to) => ({ id: 'guests', what: 'guests who come along', from, to, memory: true });

export default [
  {
    // Where the day begins (docs/concept.md, the road to Version 1, step 5). The friends meet at the signpost:
    // pretzels for the way, somebody walking along, or a hiker asking the way to the mill.
    id: 'crossroads', name: 'Crossroads', kind: 'crossroads',
    wish: ['Let us meet at the signpost.', 'Good morning! I will wait at the signpost.'],
    setup: {
      id: 'crossroads', name: 'Bench and signpost',
      knobs: [
        range([3, 5, 10]),
        guests(1, 1),
      ],
      activities: ['pretzels', 'who-comes-along', 'way-to-mill'],
    },
  },
  {
    // The pasture (the flow of 10 December 2026): a place of its own, reached by the sign to the picnic meadow.
    // Sheep, cows or blackbirds at the fence; some come and go, and the farmer asks whether all are there.
    id: 'pasture', name: 'Pasture', kind: 'place',
    wish: ['Let us go and see the sheep on the pasture.', 'I would like to visit the animals on the pasture. I brought an apple.'],
    setup: {
      id: 'pasture', name: 'Fence, shed and tree',
      knobs: [
        range([3, 5, 10]),
        guests(1, 1),
        // How many animals are on it, and which kind today. Cows stay at five or fewer
        // (content/model/states/pasture.js).
        { id: 'animals', what: 'animals on the meadow', from: 2, to: 8, learning: true },
        { id: 'kind', what: 'which animals are on the meadow', values: ['sheep', 'cows', 'blackbirds'] },
      ],
      activities: ['meadow', 'all-there'],
    },
  },
  {
    id: 'pond', name: 'Pond', kind: 'place',
    wish: ['I would like to go to the pond. The ducks are waiting.', 'Let us go to the pond. I brought bread.'],
    setup: {
      id: 'pond', name: 'Pond with two bays and reeds',
      knobs: [
        range([3, 5, 10, 20]),
        guests(1, 1),
        { id: 'ducks', what: 'ducks on the pond', from: 2, to: 20, learning: true, memory: true },
        { id: 'bread', what: 'pieces of bread', from: 1, to: 10, learning: true },
      ],
      activities: ['feed-ducks', 'dive-ducks', 'share-crumbs', 'pick-flowers', 'cross-meadow', 'cross-ditch'],
    },
  },
  {
    // The picnic (stations 4a to 4c of the flow of 10 December 2026): plates for everybody, sharing fairly with a
    // piece left for the mole, or the juice in see-through cups until all are the same.
    id: 'picnic', name: 'Picnic', kind: 'place',
    wish: ['I am hungry. Let us have a picnic.', 'I would like a picnic on the meadow. I brought a snack.'],
    setup: {
      id: 'picnic', name: 'Meadow with blanket, plates and tray',
      knobs: [
        range([3, 5, 10, 20]),
        guests(1, 1),
        // How many pieces are on the tray at first. Never a number that shares out exactly, and at most eight are
        // shared now; what is more goes back into the box (the state model). So a full tray (10 to 20) only comes
        // for counting to twenty and estimating.
        { id: 'snacks', what: 'pieces on the tray at first', from: 3, to: 20, learning: true },
      ],
      activities: ['picnic-plates', 'share-snack', 'pour-juice'],
    },
  },
  {
    // The brook (stations 6, 7 and 7c of the flow of 10 December 2026): the flood broke the bridge to the
    // playground, and the friends mend it: the hole in the floor, the railing, or a long piece of railing with
    // bundles. The brook is reached by the playground sign: the bridge is on the way there.
    id: 'brook', name: 'Brook', kind: 'place',
    wish: ['I want to cross the brook to the playground.', 'Let us go over the bridge to the playground.'],
    setup: {
      id: 'brook', name: 'Brook with a broken bridge',
      knobs: [
        range([3, 5]),
        guests(1, 1),
        // How many boards the hole in the floor is wide: two or three, then up to five.
        { id: 'hole', what: 'boards missing in the floor', from: 2, to: 5, learning: true },
      ],
      activities: ['mend-floor', 'mend-railing', 'railing-bundles'],
    },
  },
  {
    // The playground (Eulentour S1 to S4, docs/station-plans.md): reached by the playground sign, over the
    // bridge. The slide first; the ice-cream van, the frog pond, the seesaw and the sandpit follow.
    id: 'playground', name: 'Playground', kind: 'place',
    wish: ['I want to go to the playground.', 'Let us go and slide.'],
    setup: {
      id: 'playground', name: 'Playground with the slide, the ice-cream van, the frog pond, the seesaw and the sandpit',
      knobs: [
        // Up to 10 only at the frog pond, where the lily pads go from 0 to 10.
        range([3, 5, 10]),
        guests(1, 1),
        // How many children of the playground already wait at the slide: two or three, up to four.
        { id: 'waiting', what: 'children waiting at the slide', from: 2, to: 4, learning: true },
        // How many children of the playground queue in front of us at the ice-cream van: one, then up to three.
        { id: 'ahead', what: 'children in front of us at the ice-cream van', from: 1, to: 3, learning: true },
      ],
      activities: ['slide-turn', 'queue-slide', 'slide-mats', 'ice-cream-van', 'ice-cream-scoops', 'frog-pond', 'seesaw-sandpit'],
    },
  },
  {
    // Home (Eulentour H1 to H3, docs/station-plans.md): the house of the player's character, reached by the home
    // sign. Baking a cake, laying the table and eating, tidying the bedroom; in the jumping room building the
    // staircase up to the platform, and shapes from soft blocks.
    id: 'home', name: 'Home', kind: 'place',
    wish: ['Shall we play at my place?', 'Let us go to your place. We could bake a cake.'],
    setup: {
      id: 'home', name: 'The house of the player\'s character: the kitchen with its table',
      knobs: [
        range([3, 5, 10]),
        guests(1, 1),
        // How many eggs the recipe needs: two or three, four or five, up to eight (docs/station-plans.md).
        { id: 'eggs', what: 'eggs the recipe needs', from: 2, to: 8, learning: true },
        // How many sit at the table, the visitors who rang included (we are three, so four or five).
        { id: 'table', what: 'places at the table, visitors included', from: 4, to: 5, learning: true },
        // How many steps the staircase up to the platform in the jumping room has: three for the youngest, four or five later.
        { id: 'steps', what: 'steps up to the platform', from: 3, to: 5, learning: true },
        // How many shapes of soft blocks there are in the jumping room: sphere and cube, then the cylinder, then the cuboid.
        { id: 'shapes', what: 'shapes of soft blocks', from: 2, to: 4, learning: true },
      ],
      activities: ['bake-cake', 'lay-table', 'tidy-room', 'build-stairs', 'soft-shapes', 'soft-patterns'],
    },
  },
  {
    // Piko's treehouse (Eulentour B1 and B2, docs/station-plans.md): a secret place, not on the signpost. Piko
    // invites the child at the end of a day it ended itself. Only Piko and the player's character are there.
    id: 'treehouse', name: 'Treehouse', kind: 'secret',
    wish: ['Will you play with me in the treehouse?', 'Come up to my treehouse.'],
    setup: {
      id: 'treehouse', name: 'Piko\'s room in the treehouse: a rug, a shelf with three game boxes, a nest',
      knobs: [
        range([3, 5, 10]),
        // How many places the ball track has: three, five or ten (how many balls are missing).
        { id: 'track', what: 'places in the ball track', values: [3, 5, 10], learning: true },
        // How big the game is: five balls win at the ball machine and three pairs lie at memory, or ten balls and
        // six pairs (Eulentour kugelZiel, memoryPaare).
        { id: 'target', what: 'balls to win at the ball machine (5 or 10); pairs at memory (3 or 6)', values: [5, 10], learning: true },
      ],
      activities: ['tidy-treehouse', 'play-treehouse'],
    },
  },
];
