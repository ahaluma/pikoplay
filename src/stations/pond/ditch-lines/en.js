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
    [['a', 'Look, there are flowers over there.'], ['b?', 'I want to go there.'], ['a', 'The ditch is too wide to jump.'], ['p', 'How do we get across?'], ['a', "There are some boards over there. Let's put one across."]],
    [['a', 'The path stops here.'], ['p', 'How do we get over the ditch?'], ['a', 'There are some boards over there.'], ['b?', "Let's put one across."]],
  ],
  carry: ["I'll carry one.", "I'll take one."],
  carryMine: [
    [['p', 'Shall I carry one?'], ['a', 'Yes, please.']],
    [['p', 'Can I carry a board too?'], ['a', "Yes. It's your turn."]],
  ],
  mixedUp: ["When they're all mixed up, you can't see which one is the longest.", "Like this, you can't see which one is longer."],

  // ---------- The flowers
  lookFlowers: ['Look at the flowers over there.', 'There are so many flowers over there.'],
  sideSay: { here: 'Here.', there: 'Over there.' },
  wantBunch: ["I'd like to pick a big bunch of flowers for the nest.", "Let's pick flowers for the nest. A big bunch!"],
  claimMore: {
    here: ["There are more here. Let's pick here.", "There are more flowers here. I'll pick here."],
    there: ["There are more over there. Let's pick over there.", "There are more flowers over there. Let's pick there."],
  },
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  tinyBunch: ["That's only a tiny bunch.", 'Hmm. That would be a tiny bunch.'],
  pickHere: ["Then I'll pick here.", 'Then we pick these here.'],
  hardlyAny: ['Oh, there are hardly any here.', "Oh, there's hardly anything here."],
  leaveHere: ['Then we leave these alone and pick over there.', 'These can stay. We pick over there.'],
  needAcross: ['Then we need to get across.', 'Then we have to get over the ditch.'],
  fewHere: (h) => `There are only ${NUMBER[h]} here. Over there, there are lots.`,
  moreThere: ['Over there are more flowers.', 'There are more flowers over there.'],
  fewerHere: ['Here are fewer flowers.', 'There are fewer flowers here.'],
  goThere: ["That's where we want to go.", "Let's go over and smell them."],

  // ---------- Two boards (Eulentour ordnen.sehen, ordnen.gut)
  stickHere: ["Here's a stick. Let's push the boards right up to it.", 'With this stick we can compare them.'],
  sticksOut: "This end sticks out. Like this, we can't tell which one is longer.",
  nowSee: ['Now you can see it well.', 'Now we can see which one is longer.'],
  boardSay: ['The top one.', 'The bottom one.'],
  thisLonger: 'This one is longer.',
  tryFirst: ["Let's try this one first.", "Let's try this one."],

  // ---------- The row (Eulentour ordnen.kurz, ordnen.dann, ordnen.lang)
  iOrder: ["I'll put them in a row, from short to long.", "I'll put them in order."],
  rowClaim: ['From short to long. The last one is the longest.', 'There. From the shortest to the longest. The last one is the longest.'],
  rowSay: (yes) => (yes ? 'Yes, the row is right.' : "I don't think the row is right."),
  shorterThanBefore: ['This one is shorter than the one before!', "Oh, this one's shorter than the one before."],
  mistakeRow: ['Oops, I mixed those two up.', 'Oh, I put those two the wrong way round.'],
  takeLast: ['The last one is the one we need.', "I'll take the last one."],
  rowFits: ['Look: each board is longer than the one before.', 'Each board is longer than the one before.'],

  // ---------- Across the ditch (Eulentour brett.*)
  claimShort: ['This one will reach for sure.', "This one will reach, I'm sure."],
  claimLong: ['This long one will reach across.', "This one will reach, I'm sure."],
  reachSay: (yes) => (yes ? 'Yes, it reaches.' : "I don't think it reaches."),
  letsTry: ["Let's try it.", "Let's see."],
  splash: 'Splash!',
  tooShort: ["It's too short.", "It doesn't reach."],
  fishOut: ["I'll fish it out.", "Quick, I'll get it out of the water."],
  longest: ["Let's take the longest one.", 'The longest one, then.'],
  liesOn: ['It reaches both sides.', 'It lies on both sides of the ditch.'],
  thoughtReach: ['Oh, I thought that one would reach.', 'Oh, I thought it was long enough.'],
  reachResult: ['The long board reaches across.', 'The longest board reaches across the ditch.'],

  // ---------- Over the board (Eulentour hinueber.*)
  goFirst: ["I'll go first.", "I'll go across first."],
  stepInPrints: ['I want to step exactly in the footprints.', "I'll step in every footprint."],
  numbers: ['One.', 'Two.', 'Three.', 'Four.', 'Five.', 'Six.', 'Seven.'],
  counted: (n) => (n === 1 ? 'One footprint.' : `${cap(NUMBER[n])} footprints.`),
  stepsSay: (x) => (x === 1 ? 'One step.' : `${cap(NUMBER[x])} steps.`),
  needSteps: (n) => `So I need ${NUMBER[n]} steps.`,
  notYet: ["I'm not across yet!", "Oh, I'm still on the board!"],
  already: ["Oh, I'm already across.", "Oh, I'm across already."],
  made: ["I'm across.", 'Made it. I stepped in every one.'],
  mistakeCount: { skipped: ['Oh, I left one out.', 'Oops, I missed one.'], twice: ['Oh, I counted one twice.', 'Oops, I counted that one twice.'] },
  printsSteps: (n) => `${cap(NUMBER[n])} footprints, ${NUMBER[n]} steps.`,
  dry: ['The footprints are drying already.', 'Look, the footprints are drying.'],
  nowYou: ["Now it's your turn.", 'Your turn. Come across.'],

  // ---------- Over there (Eulentour drueben.*)
  moveOn: [
    [['a', 'The flowers smell nice.'], ['b?', "It's lovely here."], ['p', 'Shall we leave the board here?'], ['a', 'Yes. Then others can come across too.']],
    [['a', "Now we're all across."], ['p', 'Where does the path go?'], ['a', 'The path goes on here. Come on.']],
  ],
};
