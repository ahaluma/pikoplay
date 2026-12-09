// What the friends say at the ditch, in English (docs/languages.md). Taken from the English of Eulentour's ditch
// (js/stationen/teich/saetze.en.js: graben.*, ordnen.*, brett.*, hinueber.*, drueben.*) where there is a line.
// The same keys as ditch-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another
// friend ('b?' only when there is one), 'p' the player's character (it only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  words: { things: 'boards', figure: 'Piko', place: 'here', singular: { footprints: '1 footprint', boards: '1 board' } },
  things: { flowers: 'flowers', boards: 'boards', footprints: 'footprints' },

  // ---------- Arriving (Eulentour graben.A*, graben.B*)
  arrive: [
    [['a', 'Look, there are flowers over there.'], ['b?', 'I want to go there.'], ['a', 'The ditch is too wide to jump.'], ['p', 'How do we get across?'], ['a', 'There are boards there. We will lay one across.']],
    [['a', 'The path stops here.'], ['p', 'How do we get over the ditch?'], ['a', 'There are boards there.'], ['b?', 'We will lay one across.']],
  ],
  carry: ['I will carry one.', 'I will take one.'],
  carryMine: [
    [['p', 'Shall I carry one?'], ['a', 'Yes, please.']],
    [['p', 'Can I carry a board too?'], ['a', 'Yes. It is your turn.']],
  ],
  mixedUp: ['All mixed up, you cannot see which is the longest.', 'Like this you cannot see which one is longer.'],

  // ---------- The flowers
  lookFlowers: ['Look at the flowers over there.', 'There are so many flowers over there.'],
  sideSay: { here: 'Here.', there: 'Over there.' },
  claimMore: { here: 'There are more here.', there: 'There are more over there.' },
  rightSay: (yes) => (yes ? 'Yes, that is right.' : 'No, that is not right.'),
  fewHere: (h) => `Here there are only ${NUMBER[h]}. Over there there are lots.`,
  goThere: ['That is where we want to go.', 'We will smell them over there.'],

  // ---------- Two boards (Eulentour ordnen.sehen, ordnen.gut)
  stickHere: ['Here is a stick. The boards go up to it.', 'With this stick we can compare them.'],
  sticksOut: 'This end sticks out. Like this you cannot see it.',
  nowSee: ['Now you can see it well.', 'Now we can see which one is longer.'],
  boardSay: ['The top one.', 'The bottom one.'],
  thisLonger: 'This one is longer.',
  tryFirst: ['We will try this one first.', 'Let us try this one.'],

  // ---------- The row (Eulentour ordnen.kurz, ordnen.dann, ordnen.lang)
  iOrder: ['I will lay them by length.', 'I will put them in order.'],
  rowClaim: ['Now they lie by length.', 'There. From the shortest to the longest.'],
  rowSay: (yes) => (yes ? 'Yes, the row is right.' : 'No, the row is not right.'),
  rowFits: ['Look: each board is longer than the one before.', 'Each board is a bit longer than the one before.'],
  swapped: 'These two are the wrong way round.',
  nowRow: ['Now the row is right.', 'Now you can see it well.'],

  // ---------- Across the ditch (Eulentour brett.*)
  claimShort: ['This one will surely reach.', 'This one will reach, I am sure.'],
  claimLong: ['This long one will reach across.', 'This one will reach, I am sure.'],
  reachSay: (yes) => (yes ? 'Yes, it reaches.' : 'No, it is too short.'),
  letsTry: ['Let us try it.', 'We will try it.'],
  splash: 'Splash!',
  tooShort: ['It is too short.', 'It does not reach.'],
  fishOut: ['I will fish it out.', 'Quick, I will get it out of the water.'],
  longer: ['We will take a longer one.', 'We need a longer one.'],
  longest: ['We will take the longest one.', 'The longest one, then.'],
  liesOn: ['It rests on both sides.', 'It lies on both banks.'],

  // ---------- Over the board (Eulentour hinueber.*)
  goFirst: ['I will go first.', 'I will go across first.'],
  iCount: ['I will count the footprints.', 'Let me count the footprints.'],
  numbers: ['One.', 'Two.', 'Three.', 'Four.', 'Five.', 'Six.', 'Seven.'],
  counted: (n) => (n === 1 ? 'One footprint.' : `${cap(NUMBER[n])} footprints.`),
  stepsSay: (x) => (x === 1 ? 'One step.' : `${cap(NUMBER[x])} steps.`),
  were: (n) => `${cap(NUMBER[n])} steps.`,
  skipped: 'One was skipped.',
  dry: ['The footprints are drying already.', 'Look, the footprints are drying.'],
  mySteps: (n) => `I needed ${NUMBER[n]} steps.`,
  smallSteps: (n) => `I needed ${NUMBER[n]} steps. My steps are smaller.`,
  bigSteps: (n) => `I needed only ${NUMBER[n]} steps. My steps are bigger.`,
  nowYou: ['Now you.', 'Your turn. Come across.'],

  // ---------- Over there (Eulentour drueben.*)
  moveOn: [
    [['a', 'The flowers smell nice.'], ['b?', 'It is lovely here.'], ['p', 'Shall we leave the board here?'], ['a', 'Yes. Then others can come across too.']],
    [['a', 'Now we are all across.'], ['p', 'Where does the path go?'], ['a', 'The path goes on here. Come on.']],
  ],
};
