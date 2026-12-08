// Activities: sequences of events in a setup, such as feeding the ducks. See docs/model.md#activities.
// Only built activities are listed; each new one comes with its station.
//
//   id, name, station
//   setting     the situation a skill is shown in; a skill counts as transferred when it succeeded in two settings
//   twins       activities that practise the same in another setting; never on the same day
//   guests      [from, to]
//   ranges      number ranges the activity can be played in
//   occasions   why we do it today (at least two); for the model and the parents' view. What the friends say
//               on arrival is the station's own conversation (its lines.js)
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
    occasions: ['The ducks are hungry. Each one should get a piece of bread.', 'I brought bread. I bet the ducks are hungry.'],
    orders: [
      // The story decides the order: the ducks dive for crumbs only after the feeding, and they only fly
      // away once they are full. More ducks may land before the feeding (is the bread still enough?) or after.
      ['feed-ducks.how-many', 'feed-ducks.bread', 'feed-ducks.dive', 'feed-ducks.land'],
      ['feed-ducks.how-many', 'feed-ducks.land', 'feed-ducks.bread', 'feed-ducks.dive'],
      ['feed-ducks.how-many', 'feed-ducks.bread', 'feed-ducks.land', 'feed-ducks.dive'],
    ],
    parents: {
      why: 'There is maths everywhere on a walk: how many ducks? Is there enough bread?',
      tip: 'Count the ducks at a pond together and ask how many are still there when some fly away.',
    },
    open: [{ id: 'feed-ducks.feed', what: 'The child feeds the ducks and fetches more bread from the bag.' }],
    end: 'swimming',
    // What the pond trains, kept simple (decided 8 December 2026): how many ducks, counting each once, and one
    // piece of bread for each duck; while ducks are under water, how many dived and how many there are in all;
    // from five, ducks landing or flying away.
    events: [
      { id: 'feed-ducks.how-many', what: 'How many ducks are there?',
        questions: [...ranged('N6:recognize'), ...ranged('N6:apply'), ...ranged('N4:do')], layout: 'spread', required: true },
      { id: 'feed-ducks.bread', what: 'Each duck gets one piece of bread. How many pieces do we need? Is it enough? The child puts the bread out, feeds the ducks and fetches more if some are still waiting.',
        questions: [...ranged('N8-same:apply'), ...ranged('N5:apply'), ...ranged('N5:check'), ...ranged('N8-same:check')], layout: 'spread', required: true },
      { id: 'feed-ducks.dive', what: 'Some ducks dive for crumbs. Before they come up: how many dived, how many are under water, how many are there in all, where are more, and is a claim right?',
        questions: ['N2:recognize', 'N2:check', ...ranged('N15:predict'), ...ranged('N7:predict'), ...ranged('N7:check'), ...ranged('N8-more:recognize')], layout: 'spread', hidden: true },
      { id: 'feed-ducks.land', what: 'Ducks land, others fly away.',
        questions: [...ranged('N16:apply'), ...ranged('N17:apply'), ...ranged('N16:check'), ...ranged('N17:check')], layout: 'spread', arriving: true },
    ],
  },
  {
    // The morning at the signpost (Eulentour K1 "Wer kommt mit?"), kept simple: how many we are, one more when
    // somebody passing by joins us, one fewer when they go on, and (from five) which way is left or right.
    // Everybody present is counted: the player's character, Piko and the guest, two to four in all.
    id: 'who-comes-along',
    name: 'Who comes along?',
    station: 'crossroads',
    setting: 'who-comes-along',
    twins: [],
    guests: [0, 1],
    ranges: [3, 5],
    occasions: ['Good morning! Our outing starts at the signpost.', 'Somebody is already waiting on the bench.'],
    orders: [
      // We count ourselves first. Somebody passes by, asks the way and goes on the way the signpost shows:
      // they come before they ask, and they leave after. Somebody counting us fits before they come or while
      // they are with us.
      ['who-comes-along.how-many', 'who-comes-along.arrives', 'who-comes-along.miscount', 'who-comes-along.way', 'who-comes-along.leaves'],
      ['who-comes-along.how-many', 'who-comes-along.miscount', 'who-comes-along.arrives', 'who-comes-along.way', 'who-comes-along.leaves'],
    ],
    parents: {
      why: 'When friends meet, your child counts who is there, and sees that one more or one fewer changes the number.',
      tip: 'When you set off together, ask: How many are we today? And how many when somebody joins us?',
    },
    open: [{ id: 'who-comes-along.wave', what: 'The friends greet whoever comes by and wave goodbye.' }],
    end: 'setting off',
    events: [
      { id: 'who-comes-along.how-many', what: 'How many are we today?',
        questions: ranged('N6:recognize', [3]), layout: 'row', required: true },
      { id: 'who-comes-along.arrives', what: 'Somebody passing by joins us. How many are we now?',
        questions: [...ranged('N9-more:recognize', [3, 5]), ...ranged('N16:apply', [3, 5])], layout: 'row', required: true, arriving: true },
      { id: 'who-comes-along.miscount', what: 'Somebody counts us and may forget themselves. Is that right?',
        questions: ranged('N4:check', [3, 5]), layout: 'row' },
      { id: 'who-comes-along.way', what: 'The one passing by asks the way. The signpost shows the side; which way is it?',
        questions: ['S3:apply'], layout: 'row' },
      { id: 'who-comes-along.leaves', what: 'The one passing by goes on. How many will we be then, and how many are we now?',
        questions: [...ranged('N17:predict', [3]), ...ranged('N17:apply', [3]), ...ranged('N9-fewer:recognize', [3])], layout: 'row', required: true, arriving: true },
    ],
  },
];
