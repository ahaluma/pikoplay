// Main tasks (plans/hauptaufgabe-stufen-konzept.md): each activity that has one is a ladder. On top is the main task,
// the whole practical problem that needs several skills together (feeding the ducks: put out enough bread for every
// duck). Below it are the levels down, each one skill on its own, ending in a level that cannot go wrong. Above it are
// the levels up: a larger number range, or a variant that only comes once the main task is known (the ducks diving).
//
// Every child climbs from below. The first visit starts on the entry level of its age; a visit solved on a level
// without help starts the next visit one level higher, at most on the main task. Within a visit, going down is only
// help: when a solution does not fit, the world shows it, the guest says what it needs, and Piko asks one level lower
// (src/core/main-task.js).
//
// "Known" holds for the task type across all places: whoever feeds every duck one piece up to 5 starts the pasture
// up to 5 too. So the state of a ladder is stored per type, not per activity.
//
//   activity   the activity the ladder belongs to
//   type       the task type; activities of the same type share the child's state
//   main       the main task: apply (the child does it) and check (the guest does it first and asks, about every
//              second visit). Question types without the number range; the range of the visit is added.
//   down       the levels below the main task, top first (level 1, 2, 3 …):
//                question  the question type asked on this level, or null for a level that is not scored
//                hint      what the guest says out of its own need before Piko asks (for humans; the words are the
//                          station's own)
//                always    the level ends solved whatever the child does (only the lowest)
//   entry      [[from age, level], …]: the level a child of this age starts on in its first visit (0 = main task)
//   ranges     the number ranges of the main task, small first
//   start      [[from age, range], …]: the range the first visit is played in
//   top        [[from age, range], …]: the highest range for this age; the ladder is mastered when the main task
//              is secure there
//   played     true once the station's script plays the ladder; until then the controller only plans it (p.task)
//              and the range still comes from the goals
//   up         variants above the main task: { activity, age, after }: from this age, once the main task is
//              secure up to `after`. { event, … } instead names a later event of the same activity (the animals
//              coming and going at the pasture), which the station leaves out until then.
export default [
  {
    activity: 'feed-ducks',
    type: 'one-each',
    main: { apply: 'N8-same:apply', check: 'N8-same:check' },
    down: [
      { question: 'N6:recognize', hint: 'I would need to know how many ducks there are first.' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Who has something already, and who not?', always: true },
    ],
    entry: [[0, 2], [4, 1], [6, 0]],
    ranges: [3, 5, 10],
    start: [[0, 3], [5, 5]],
    top: [[0, 5], [5, 10]],
    up: [{ activity: 'dive-ducks', age: 5, after: 5 }],
    played: true,
  },
  {
    // Pretzels for the way (1a): how many are left in the bag for the way home? (taking away; agreed 10 December
    // 2026, each main question comes once). Up to 3: three in the bag, one or two eaten; up to 5: four or five.
    activity: 'pretzels',
    type: 'take-away',
    main: { apply: 'N17:predict', check: 'N17:check' },
    down: [
      { question: 'N6:recognize', hint: 'I cannot see into the bag.' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Piko counts them.', always: true },
    ],
    entry: [[0, 2], [4, 1], [5, 0]],
    ranges: [3, 5],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5]],
    up: [],
    played: true,
  },
  {
    // The farmer lets more out (5a, the addition since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md):
    // some graze, more come out of the shed; how many will there be then (N16)? Below it: they come out and the
    // child says how many there are now (N6), counting them together (N4), at last Piko counts. Above it: some go
    // back in (the later event of the visit, N17), and some are behind the shed (5b, from 5½).
    activity: 'meadow',
    type: 'add-to',
    main: { apply: 'N16:predict', check: 'N16:check' },
    down: [
      { question: 'N6:recognize', hint: 'I cannot picture that.' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Piko counts them.', always: true },
    ],
    entry: [[0, 2], [4, 1], [4.5, 0]],
    // Up to 10 from 6 (sheep only: six graze, four come).
    ranges: [3, 5, 10],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5], [6, 10]],
    up: [
      { event: 'meadow.several-go', age: 5, after: 3 },
      { event: 'meadow.tally', age: 6, after: 10 },
      { activity: 'all-there', age: 5.5, after: 5 },
    ],
    played: true,
  },
  {
    // The boat hire at the pond (new, plans/fehlende-faehigkeiten-bericht.md): how many boats, two in each (G15)?
    // Below it: are there as many in each boat (G14), how many pairs (G5), at last Piko puts them in pair by pair.
    // Above it, from 6½: more children come, a partner for each, how many are left over (G6, G16).
    activity: 'boats',
    type: 'groups',
    main: { apply: 'G15:predict', check: 'G15:check' },
    down: [
      { question: 'G14:recognize', hint: 'The boats are there, and the children got in as they came.' },
      { question: 'G5:recognize', hint: 'Who goes with whom?' },
      { question: null, hint: 'Piko puts them in pair by pair.', always: true },
    ],
    entry: [[0, 1], [6.5, 0]],
    ranges: [10],
    start: [[0, 10]],
    top: [[0, 10]],
    up: [
      { event: 'boats.late', age: 6.5, after: 10 },
    ],
    played: true,
  },
  {
    // The race to the tree (new, plans/fehlende-faehigkeiten-bericht.md): at the last stone it is "go". The guest
    // counts and gets stuck, what comes next (N3)? The number word sequence has no easier skill below it, so the
    // only level down is Piko counting slowly while the child taps along. Above it, from 6½: like a rocket, from ten
    // down (G4, the later event).
    activity: 'race',
    type: 'sequence',
    main: { apply: 'N3:do', check: 'N3:check' },
    down: [
      { question: null, hint: 'Piko counts slowly, and the child taps along.', always: true },
    ],
    entry: [[0, 0]],
    ranges: [3, 5, 10],
    start: [[0, 3], [4, 5], [5, 10]],
    top: [[0, 3], [4, 5], [5, 10]],
    up: [
      { event: 'race.rocket', age: 6.5, after: 10 },
    ],
    played: true,
  },
  {
    // Nuts for the squirrels (new, plans/fehlende-faehigkeiten-bericht.md): which squirrel has fewer nuts? It gets
    // the next one (N8 fewer). Below it: how many nuts does the spread pile have (N6), counting them together (N4), at
    // last Piko lays the nuts side by side.
    activity: 'squirrels',
    type: 'fewer',
    main: { apply: 'N8-fewer:recognize', check: 'N8-fewer:check' },
    down: [
      { question: 'N6:recognize', hint: 'The spread pile looks like so many.' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Piko lays the nuts side by side.', always: true },
    ],
    entry: [[0, 2], [4.5, 1], [5.5, 0]],
    ranges: [3, 5, 10],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5], [5.5, 10]],
    up: [],
    played: true,
  },
  {
    // The eggs in the hen house (new, plans/fehlende-faehigkeiten-bericht.md): so many eggs together, some here, how
    // many under the hen (N14)? Below it: the hen gets up and the child says how many lie in her nest (N6), counting
    // them together (N4), at last Piko counts them into the carton. Above it: seven eggs for a cake (N5 up to 10,
    // from 5), and how many more to make ten (G2, from 6).
    activity: 'eggs',
    type: 'split',
    main: { apply: 'N14:predict', check: 'N14:check' },
    down: [
      { question: 'N6:recognize', hint: 'I cannot see under the hen.' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Piko counts them into the carton.', always: true },
    ],
    entry: [[0, 2], [5, 1], [5.5, 0]],
    ranges: [3, 5, 10],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5], [6, 10]],
    up: [
      { event: 'eggs.cake', age: 5, after: 5 },
      { event: 'eggs.ten', age: 6, after: 5 },
    ],
    played: true,
  },
  {
    // Are they still all the balls (17a, the amount stays the same since 10 December 2026,
    // plans/hauptaufgaben-vielfalt-bericht.md)? The balls rolled far apart over the rug: back in the board, how many
    // will there be (N7)? Above it, from about 5 and a half: the tray has too few balls in the basket, how many are
    // missing (the later event of the visit).
    activity: 'tidy-treehouse',
    type: 'same-amount',
    main: { apply: 'N7:predict', check: 'N7:check' },
    down: [
      { question: 'N6:recognize', hint: 'How many are lying there, anyway?' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Piko counts them and puts them back.', always: true },
    ],
    entry: [[0, 2], [4, 1], [4.5, 0]],
    ranges: [3, 5],
    start: [[0, 3], [5, 5]],
    top: [[0, 5]],
    up: [
      { event: 'tidy-treehouse.missing', age: 5.5, after: 5 },
    ],
    played: true,
  },
  {
    // Eggs by the recipe (12b): as many eggs as the recipe shows dots (the same number as a model). Its own type,
    // counting out by a model, not "one for each". Above
    // it, from about 5 and a half: the muffins on the back of the recipe (a numeral, is the carton enough, how many
    // are missing).
    activity: 'bake-cake',
    type: 'count-out',
    main: { apply: 'N8-same:apply', check: 'N8-same:check' },
    down: [
      { question: 'N6:recognize', hint: 'How many dots are those?' },
      { question: 'N4:do', hint: 'Now I do not know how many dots there are.' },
      { question: null, hint: 'Which dot has an egg already, and which not?', always: true },
    ],
    entry: [[0, 2], [4, 1], [6, 0]],
    ranges: [3, 5],
    start: [[0, 3], [5, 5]],
    top: [[0, 5]],
    up: [
      { event: 'bake-cake.muffins', age: 5.5, after: 5 },
    ],
    played: true,
  },
  {
    // The little train (new on 10 December 2026, plans/bahn-station-bericht.md): the guest would like to sit in the
    // third car; put it in (N11). Below it: count the cars from the locomotive up to it (N4), at last Piko counts.
    // Above it, from 5: a child of the playground would like to sit between two of us (S2, the later event).
    activity: 'little-train',
    type: 'ordinal',
    main: { apply: 'N11:do', check: 'N11:check' },
    down: [
      { question: 'N4:do', hint: 'Where do you start counting?' },
      { question: null, hint: 'Piko counts from the locomotive.', always: true },
    ],
    entry: [[0, 1], [5, 0]],
    ranges: [3, 5],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5]],
    up: [
      { event: 'little-train.between', age: 5, after: 5 },
    ],
    played: true,
  },
  {
    // One more child comes (8c, one more since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md): every
    // child waiting has a mat, and another one calls that it is coming too. How many mats will we need then (N9)?
    // Below it: the child is there, how many are waiting now (N6); counting them together (N4); at last Piko counts.
    // Above it, from 5: one goes home (the later event of the visit).
    activity: 'slide-mats',
    type: 'one-more',
    main: { apply: 'N9-more:predict', check: 'N9-more:check' },
    down: [
      { question: 'N6:recognize', hint: 'How many are waiting now, anyway?' },
      { question: 'N4:do', hint: 'Now I do not know how many there are.' },
      { question: null, hint: 'Piko counts them.', always: true },
    ],
    entry: [[0, 2], [4, 1], [5, 0]],
    ranges: [3, 5],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5]],
    up: [
      { event: 'slide-mats.go', age: 5, after: 3 },
    ],
    played: true,
  },
  {
    // At the ice-cream van (9a): the music is too loud, so we order with our fingers (structured amounts, N13, since
    // 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md): which hand shows how many cones we want? Three of
    // us, from 5 with the children behind us four or five. Below it: how many are we (N6), counting us together
    // (N4), at last Piko holds up her hand and counts us.
    activity: 'ice-cream-van',
    type: 'fingers',
    main: { apply: 'N13:recognize', check: 'N13:check' },
    down: [
      { question: 'N6:recognize', hint: 'I would need to know how many of us there are.' },
      { question: 'N4:do', hint: 'Now I do not know how many we are.' },
      { question: null, hint: 'Piko holds up her hand and counts us.', always: true },
    ],
    entry: [[0, 2], [4, 1], [5, 0]],
    ranges: [3, 5],
    start: [[0, 3], [5, 5]],
    top: [[0, 3], [5, 5]],
    up: [
      { event: 'ice-cream-van.pay', age: 6, after: 5 },
    ],
    played: true,
  },
  {
    // Eating at home (13a): are there enough chairs? Everybody has a plate at their place, but some places have no
    // chair: how many chairs are missing (the difference, N19)? Below it: the places without a chair are seen (N15),
    // they are counted together (N4), and at last one chair after the other is fetched.
    activity: 'lay-table',
    type: 'difference',
    main: { apply: 'N19:apply', check: 'N19:check' },
    down: [
      { question: 'N15:recognize', hint: 'Which places have no chair yet?' },
      { question: 'N4:do', hint: 'Now I do not know how many are missing.' },
      { question: null, hint: 'Which place still has no chair?', always: true },
    ],
    entry: [[0, 2], [4, 1], [6, 0]],
    // Up to 3 just the three of us sit at the table (from 6, before that the levels down); up to 5 the visitors
    // come too.
    ranges: [3, 5],
    start: [[0, 3], [6.5, 5]],
    top: [[0, 3], [5, 5]],
    up: [],
    played: true,
  },
];
