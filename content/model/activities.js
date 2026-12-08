// Activities: sequences of events in a setup, such as feeding the ducks. See docs/model.md#activities.
// Only built activities are listed; each new one comes with its station.
//
//   id, name, station
//   setting     the situation a skill is shown in; a skill counts as transferred when it succeeded in two settings
//   twins       activities that practise the same in another setting; never on the same day
//   guests      [from, to]
//   ranges      number ranges the activity can be played in
//   occasions   why we do it today (at least two)
//   orders      the orders events are played in; events no order names come after, in data order
//   parents     why: why this is maths; tip: an idea for everyday life without extra time
//   open        free parts without a wrong answer
//   end         the end state
//   events      see below
//
// An event:
//   id          '<activity>.<name>', never changes
//   what        what happens, for humans
//   questions   the model questions this situation allows, already resolved by number range
//   layout      spread | row | track | side-by-side: how the things are laid out
//   followUp    an event that comes only after an unfitting answer (it carries followUpOnly and has no
//               follow-up of its own, so every path meets again at the next event)
//   required    the event is never skipped
//   hidden      some things are hidden (reeds, napkin)
//   arriving    things arrive or leave (ducks land)
const ranged = (type, ranges = [3, 5, 10]) => {
  const [family, perspective] = type.split(':');
  return ranges.map((r) => `${family}-${r}:${perspective}`);
};

export default [
  {
    id: 'feed-ducks',
    name: 'Feeding the ducks',
    station: 'pond',
    setting: 'feed-ducks',
    twins: [],
    guests: [0, 1],
    ranges: [3, 5, 10],
    occasions: ['The ducks are hungry. Each one should get a piece of bread.', 'Look, the ducks are swimming over. I brought bread.'],
    orders: [
      ['feed-ducks.how-many', 'feed-ducks.bread', 'feed-ducks.dive', 'feed-ducks.land', 'feed-ducks.reeds', 'feed-ducks.bays', 'feed-ducks.more', 'feed-ducks.split', 'feed-ducks.ducklings', 'feed-ducks.apart', 'feed-ducks.flock'],
      ['feed-ducks.reeds', 'feed-ducks.how-many', 'feed-ducks.land', 'feed-ducks.bread', 'feed-ducks.ducklings', 'feed-ducks.apart', 'feed-ducks.more', 'feed-ducks.bays', 'feed-ducks.split', 'feed-ducks.dive', 'feed-ducks.flock'],
    ],
    parents: {
      why: 'There is maths everywhere on a walk: how many ducks? Is there enough bread?',
      tip: 'Count the ducks at a pond together and ask how many are still there when some fly away.',
    },
    open: [{ id: 'feed-ducks.lure', what: 'Which bay do you lure the ducks to?' }],
    end: 'swimming',
    events: [
      { id: 'feed-ducks.how-many', what: 'How many ducks are there?',
        questions: [...ranged('N6:recognize'), ...ranged('N6:apply'), ...ranged('N4:do')], layout: 'spread' },
      { id: 'feed-ducks.bread', what: 'Each duck gets a piece of bread. Is there enough? Or: did somebody put out as many as they say?',
        questions: [...ranged('N5:apply'), ...ranged('N8-same:apply'), ...ranged('N19:apply'), ...ranged('N5:check')], layout: 'spread', followUp: 'feed-ducks.missing' },
      { id: 'feed-ducks.missing', what: 'A duck got nothing. How many pieces are missing?',
        questions: ranged('N19:apply'), layout: 'spread', followUpOnly: true },
      { id: 'feed-ducks.dive', what: 'Ducks dive and come up again.', questions: ['N2:recognize'], layout: 'spread', hidden: true },
      { id: 'feed-ducks.land', what: 'Ducks land, others fly away.',
        questions: [...ranged('N16:apply'), ...ranged('N17:apply'), ...ranged('N16:predict'), ...ranged('N16:check'), ...ranged('N17:check')], layout: 'spread', arriving: true },
      { id: 'feed-ducks.reeds', what: 'Some ducks swim behind the reeds. How many are there? Or: is what somebody guesses right?',
        questions: [...ranged('N15:predict'), ...ranged('N15:apply'), ...ranged('N15:check')], layout: 'spread', hidden: true },
      { id: 'feed-ducks.bays', what: 'The bread should be fair for two bays.', questions: ['N12:apply'], layout: 'spread' },
      { id: 'feed-ducks.more', what: 'Which bay has more ducks? Or: the ducks fly over the bays, where will more land?',
        questions: ['N1-more:recognize', 'N1-fewer:recognize', 'N1-more:predict', 'N1-fewer:predict'], layout: 'spread' },
      { id: 'feed-ducks.split', what: 'The ducks spread over two bays. Can it be done another way?', questions: ranged('N14:apply'), layout: 'spread' },
      { id: 'feed-ducks.ducklings', what: 'The ducklings swim behind their mother. Which one is first?', questions: ['N11:recognize'], layout: 'row' },
      { id: 'feed-ducks.apart', what: 'The ducklings swim apart. Are there still the same number? Or before: how many will there be?',
        questions: [...ranged('N7:recognize'), ...ranged('N7:predict')], layout: 'spread' },
      { id: 'feed-ducks.flock', what: 'A big flock lands.', questions: ['N21:do'], layout: 'spread', arriving: true },
      { id: 'feed-ducks.estimate', what: 'A flock lands far out. About how many are they?',
        questions: ['N22:recognize', 'N22:predict', 'N22:check'], layout: 'spread' },
    ],
  },
];
