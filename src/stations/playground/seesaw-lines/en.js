// What the friends say at the seesaw and the sandpit, in English (docs/languages.md). Taken from the English of
// Eulentour's seesaw and sandpit (js/stationen/spielplatz/saetze.en.js: w.*) where there is a line. The same keys
// as seesaw-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?'
// only when there is one), 'p' the player's character (it only asks). A name reads as "the fox".
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${NUMBER[n]} times`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each scene names its own things.
  words: { things: 'sand cakes', figure: 'us', place: 'in the sandpit', singular: { 'sand cakes': '1 sand cake', buckets: '1 bucket' } },
  things: { sides: 'sides', buckets: 'buckets', cakes: 'sand cakes' },
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),

  // ---------- Arriving (Eulentour w.ankommen.*)
  arrive: [
    [['a', 'The seesaw is free.'], ['p', 'Can we seesaw?'], ['a', 'Yes. Two can sit on it.']],
    [['a', '{Look|Look}, a seesaw.'], ['b?', 'Nobody is on it.'], ['p', 'Shall we seesaw?'], ['a', 'Yes. One on each side.']],
  ],
  canIJoin: 'Can I seesaw with you?',
  yesJoin: 'Yes, of course. Come and sit on it.',

  // ---------- On the seesaw (Eulentour w.welche, w.wer, w.unten, w.ichSchwerer, w.istSchwerer, w.soNicht, w.dazu,
  // w.jetzt)
  mySide: 'My side.',
  sideOf: (n) => `${cap(n)}'s side.`,
  downIsHeavier: 'The side that goes down is the heavier one.',
  meHeavier: "I'm heavier.",
  isHeavier: (n) => `${cap(n)} is heavier.`,
  youAreHeavier: "You're heavier.",
  heavierThanYou: "I'm heavier than you.",
  notLikeThis: "It doesn't go up and down like this.",
  stuck: (down) => (down ? "Hey, I'm stuck down here." : "Hey, I'm stuck up here."),
  iJoin: ["I'll sit with you.", "Wait, I'll help."],
  nowItGoes: ['Now it seesaws!', 'Up and down, up and down!'],

  // ---------- The measuring stick (Eulentour w.gross, w.reicht, w.reichtNicht)
  bigEnough: 'Am I big enough for the big slide?',
  reachSay: (yes) => (yes ? 'Yes, it reaches.' : 'No, not yet.'),
  reaches: 'The head reaches the line.',
  notQuite: "It doesn't quite reach the line yet.",
  hooray: ['Hooray! Then I can go on the big slide.', 'Yes! The big slide, here I come.'],
  together: ["Then I'll go down with Piko. Two together is allowed.", "Then I'll slide with Piko, together."],
  comeTogether: ["Come on, we'll go down together.", "Sit in front of me. Off we go!"],
  byeKid: 'Thank you. Bye!',

  // ---------- In the sand (Eulentour w.backen, w.voll, w.mal, w.einTeil, w.noch, w.einKleiner, w.grossVoll,
  // w.formVoll)
  bake: ["Let's bake a sand cake.", "Let's make sand cakes."],
  getBuckets: ["I'll get the buckets and the mould.", "I'll fetch the buckets."],
  getBucketsMine: [
    [['p', 'Shall I get the buckets?'], ['a', 'Yes, please. And the mould too.']],
    [['p', 'Can I fetch the buckets?'], ['a', "Yes. It's your turn."]],
  ],
  mustBeFull: ['The mould has to be full.', 'First the mould has to be full of sand.'],
  onePart: 'That was one bucket. One part of the mould is full.',
  oneInBig: 'The small bucket went into the big one once.',
  theBig: 'The big one.',
  theSmall: 'The small one.',
  timesMore: (n) => (n <= 2 ? `${cap(times(n))} more.` : `${cap(NUMBER[n])} more times.`),
  timesSay: (n) => `${cap(times(n))}.`,
  pours: (n) => `${cap(NUMBER[n])} buckets. The mould is full.`,
  bigIsFaster: (n) => `With the big bucket, it only takes ${NUMBER[n]}.`,
  stillEmpty: 'One part is still empty. We pour again.',
  alreadyFull: 'The mould is full already.',
  morePours: (n) => (n === 1 ? 'One more bucket. The mould is full.' : `${cap(NUMBER[n])} more buckets. The mould is full.`),
  bigNotFull: "The big one isn't full yet.",
  bigAlreadyFull: 'The big one is full already.',
  smallInBig: (n) => `${cap(NUMBER[n])} small buckets. The big one is full.`,
  oneBigFull: 'One big bucket. The mould is full.',

  // ---------- The sand cakes (Eulentour w.jederGleich, w.schiebe, w.fuerDich)
  turnOut: ['Turn it over, lift it off. One sand cake after the other!', 'Upside down, and lift. Again and again.'],
  pushAcross: "This one has more. I'll push one across.",
  sameNow: 'Now everybody has the same number.',
  oneForYou: 'One for you, one for me.',

  // ---------- Going on (Eulentour w.weiter.*)
  moveOn: [
    [['a', 'Up and down. My tummy is still tickling.'], ['p', 'Shall we go back?'], ['a', 'Yes. Back to the bridge.']],
    [['a', 'That was fun.'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],
  // They were in the sandpit, but no cakes stand there.
  moveOnSand: [
    [['a', 'I have sand in my shoes.'], ['p', 'Shall we go back?'], ['a', "Yes. Shake it out, then let's go back to the bridge."]],
    [['a', 'That was fun.'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],
  moveOnCakes: [
    [['a', 'The cakes stay here.'], ['b?', 'Maybe somebody will be happy to find them.'], ['p', 'Shall we go back?'], ['a', 'Yes. Back to the bridge.']],
    [['a', 'I have sand in my shoes.'], ['p', 'Shall we go back?'], ['a', "Yes. Shake it out, then let's go back to the bridge."]],
  ],
};
