// What the friends say at the ditch, in English (docs/languages.md). Taken from the English of Eulentour's ditch
// (js/stationen/teich/saetze.en.js: graben.*, ordnen.*, brett.*, hinueber.*, drueben.*) where there is a line.
// The same keys as ditch-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another
// friend ('b?' only when there is one), 'p' the player's character (it only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

export default {
  words: { things: 'boards', figure: 'Piko', place: 'here', singular: { boards: '1 board' } },
  things: { flowers: 'flowers', boards: 'boards' },


  wantBunch: ["I'd like to pick a big bunch of flowers for the nest.", "Let's pick flowers for the nest. A big bunch!"],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  onlyFew: ['There are only a few here.', 'Hmm, there are only a couple here.'],
  twoRows: ["Let's put the flowers in two rows, side by side.", 'Look, now they stand in two rows, flower next to flower.'],
  tinyBunch: ["That's only a tiny bunch.", 'Hmm. That would be a tiny bunch.'],

  // ---------- Two boards (Eulentour ordnen.sehen, ordnen.gut)
  stickHere: ["Here's a stick. Let's push the boards right up to it.", 'With this stick we can compare them.'],
  sticksOut: "This end sticks out. Like this, we can't tell which one is longer.",
  nowSee: ['Now you can see it well.', 'Now we can see which one is longer.'],
  boardSay: ['The top one.', 'The bottom one.'],
  thisLonger: '{@it}This one is longer.',
  tryFirst: ["Let's try {@it}this one first.", "Let's try {@it}this one."],


  // ---------- Across the ditch (Eulentour brett.*)
  claimShort: ['{@it}This one will reach for sure.', "{@it}This one will reach, I'm sure."],
  claimLong: ['{@it}This long one will reach across.', "{@it}This one will reach, I'm sure."],
  reachSay: (yes) => (yes ? 'Yes, it reaches.' : "I don't think it reaches."),
  letsTry: ["Let's try it.", "Let's see."],
  splash: 'Splash!',
  thatBoard: ['{@it}That one.', '{@it}This one.'],
  bothSides: ['The board has to lie on both sides.', 'Hmm. It has to lie here and over there.'],
  toStick: ["Let's push both boards to the stick.", "Come on, we'll lay both at the stick."],
  tooShort: ["It's too short.", "It doesn't reach."],
  fishOut: ["I'll fish it out.", "Quick, I'll get it out of the water."],
  longest: ["Let's take the long one.", 'The long one, then.'],
  liesOn: ['It reaches both sides.', 'It lies on both sides of the ditch.'],
  thoughtReach: ['Oh, I thought {@it}that one would reach.', 'Oh, I thought {@it}it was long enough.'],


  // ---------- The frame of the two short visits (the flow of 10 December 2026)
  flowerWords: { things: 'flowers', figure: 'Piko', place: 'here', singular: { flowers: '1 flower' } },
  flowersArrive: ['Look how many flowers grow by the path.', 'Oh, flowers! On both sides of the path.'],
  flowersClosing: ["What a lovely bunch. Let's go on.", "That will look nice in the nest. Let's go."],
  arrive: ['The path goes on over there. The ditch is too wide to jump.', "The ditch is too wide to jump. Let's put a board across."],
  closing: ["We're all across. Let's go on.", 'Everybody is over. Come on.'],
  // ---------- The flowers by the path (pick-flowers.js)
  sideSay: { left: '{@it}This one.', right: '{@it}That one.' },
  claimMore: ["There are more flowers here. Let's pick here.", "More here. I'll pick here."],
  thoughtMore: ['Oh, I thought there were more here.', 'Oops, I only had a quick look.'],
  fewHere: (h) => `There are only ${NUMBER[h]} here.`,
  lotsThere: ['Over there are many more.', 'Look, there are lots over there.'],
  goOver: ["Let's pick over there.", 'Come on, over there.'],
  bigBunch: ['Here are many more. That makes a big bunch.', 'Lots more here. That makes a big bunch.'],
  // ---------- Across the meadow (cross-meadow.js): the way to the pond goes across a meadow.
  meadowArrive: ['The way to the pond goes across a meadow. We want to tread on as few flowers as we can.', "We'll cross a meadow to get to the pond. Let's squash as few flowers as possible."],
  meadowClosing: ["Everybody's across, and the flowers are fine. On to the pond.", "We're across. Come on, to the pond."],
  claimFewer: ["There are fewer flowers here. Let's walk here.", "Fewer here. I'll go this way."],
  trodden: ['Oh no, we are treading on lots of flowers here!', 'Oops, we are squashing flowers!'],
  thoughtFewer: ['Oh, I thought there were fewer here.', 'Oops, I only had a quick look.'],
  standUp: ['Phew, they are standing up again.', 'Good, the flowers are getting up again.'],
  manyHere: ['There are lots of flowers here.', 'Here are many flowers.'],
  fewThere: (h) => `Over there are only ${NUMBER[h]}.`,
  crossThere: ["Then let's walk over there.", 'Come on, that way.'],
  fewerResult: ['There are fewer flowers here. We can walk between them.', 'Fewer flowers here. We step carefully between them.'],
  // ---------- The board (cross-ditch.js): Piko brings it together.
  reachResult: ['The long board lies here and there. It holds.', 'The long board lies on both sides. It holds.'],
};
