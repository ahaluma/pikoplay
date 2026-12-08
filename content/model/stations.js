// Stations: the places of the world. Each station offers a setup in which one or more activities are possible.
// Only stations that are built are listed; each new station comes with its pull request.
//
//   id, name, kind    crossroads | place | way | secret
//   wish              what a character says at the signpost when they want to go there
//   limit.questions   at most this many scored questions to the child per visit (controlled growth)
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
    // Where the day begins (docs/concept.md, the road to Version 1, step 5). The friends meet at the signpost,
    // see who comes along, and somebody passing by asks the way.
    id: 'crossroads', name: 'Crossroads', kind: 'crossroads',
    wish: ['Let us meet at the signpost.', 'Good morning! I will wait at the signpost.'],
    limit: { questions: 2 },
    setup: {
      id: 'crossroads', name: 'Bench and signpost',
      knobs: [
        range([3, 5]),
        guests(0, 1),
      ],
      activities: ['who-comes-along'],
    },
  },
  {
    id: 'pond', name: 'Pond', kind: 'place',
    wish: ['I would like to go to the pond. The ducks are waiting.', 'Let us go to the pond. I brought bread.'],
    limit: { questions: 3 },
    setup: {
      id: 'pond', name: 'Pond with two bays and reeds',
      knobs: [
        range([3, 5, 10, 20]),
        guests(0, 1),
        { id: 'ducks', what: 'ducks on the pond', from: 3, to: 20, learning: true, memory: true },
        { id: 'bread', what: 'pieces of bread', from: 1, to: 10, learning: true },
      ],
      activities: ['feed-ducks'],
    },
  },
];
