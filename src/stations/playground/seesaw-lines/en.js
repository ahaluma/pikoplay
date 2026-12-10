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
  meHeavier: "I'm heavier.",
  isHeavier: (n) => `${cap(n)} is heavier.`,
  notLikeThis: "It doesn't go up and down like this.",
  stuck: (down) => (down ? "Hey, I'm stuck down here." : "Hey, I'm stuck up here."),
  iJoin: ["I'll sit with you.", "Wait, I'll help."],
  nowItGoes: ['Now it seesaws!', 'Up and down, up and down!'],

  // ---------- The measuring stick (Eulentour w.gross, w.reicht, w.reichtNicht)
  bigEnough: 'Am I big enough for the big slide?',
  reachSay: (yes) => (yes ? 'Yes, it reaches.' : 'No, not yet.'),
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
  morePours: (n) => (n === 1 ? 'One more bucket. The mould is full.' : `${cap(NUMBER[n])} more buckets. The mould is full.`),
  bigNotFull: "The big one isn't full yet.",
  smallInBig: (n) => `${cap(NUMBER[n])} small buckets. The big one is full.`,
  oneBigFull: 'One big bucket. The mould is full.',

  // ---------- The sand cakes (Eulentour w.jederGleich, w.schiebe, w.fuerDich)
  turnOut: ['Turn it over, lift it off. One sand cake after the other!', 'Upside down, and lift. Again and again.'],
  oneForYou: 'One for you, one for me.',

  // ---------- Piko as teacher (plans/playground-teacher-report.md, section D)
  hardGround: "The ground is hard here. I'll put the old tyre under the side that goes down. Then it doesn't bump.",
  bump: 'Bump! It went down over here.',
  lookWhoDown: 'Shall we look who is down?',
  downResult: (n) => (n ? `${cap(n)} is down. ${cap(n)} is heavier.` : 'You are down. You are heavier.'),
  sitWithLighter: "I'll sit with the lighter one.",
  heavierThanYou: "I'm heavier than you. Then Piko sits with you.",
  youHeavierThanMe: "You're heavier than me. Then Piko sits with me.",
  iSitWith: (n) => (n ? `I'll sit with ${n}.` : "I'll sit with you."),
  stuckMore: "Now it's stuck even more.",
  thoughtIWas: 'Oh, I thought I was heavier.',
  thoughtYouWere: 'Oh, I thought you were heavier.',
  rideResult: (h, l) => `${h ? `${cap(h)} is` : 'You are'} heavier. I'm sitting with ${l ?? 'you'}, and now it goes up and down.`,
  slideRule: 'Whoever reaches the line on the stick may go up the big slide alone. The others go with me.',
  thenAlone: "Then I'll go up alone.",
  thenWithMe: "Then I'll come with you.",
  wingOn: "I'll lay my wing flat on your head, across to the stick.",
  itDoesReach: 'Oh, I do reach it!',
  aGap: "Oh, there's a gap up to the line.",
  reachResult: (n) => `The head reaches the line. ${cap(n)} may go alone.`,
  missingResult: (n) => `A little bit is still missing up to the line. I'll slide with ${n}.`,
  iTakeBig: "I'll take the big bucket.",
  iTakeSmall: "I'll take the small bucket.",
  secondMould: "We'll need two cakes anyway. I'll fill a second mould with the other bucket.",
  fasterResult: (small, big) => `${cap(NUMBER[small])} small buckets, or ${big === 1 ? 'one big one' : `${NUMBER[big]} big ones`}. The big bucket is faster.`,
  stillEmpty: 'A part is still empty.',
  pourOnTogether: "Shall we pour on and count together? You tap, and I'll count.",
  alreadyFull: "It's already full!",
  bigAlreadyFull: 'The big one is already full!',
  countPartsTogether: "Shall we count the parts together? You tap, and I'll count.",
  gaveMeMore: "You've given me more.",
  notSame: "Hey, we haven't all got the same.",
  countPiles: "Shall we count every pile? You tap, and I'll say how many it has.",
  moveOne: 'Will you move a cake over?',
  iHelp: ["I'll help.", "I'll help you."],
  everyHas: (n) => `Now everybody has ${NUMBER[n]}.`,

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
