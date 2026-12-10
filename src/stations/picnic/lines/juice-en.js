// What the friends say about the juice at the picnic, in English (pour-juice.js). The same keys in every
// language; a test checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend
// ('b?' only when there is one), 'p' the player's character (it only asks).
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'en'); return w.charAt(0).toUpperCase() + w.slice(1); };
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const cups = (n) => `${word(n, 'en')} ${n === 1 ? 'cup' : 'cups'}`;

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'cups', figure: 'us', place: 'on the blanket', singular: { cups: '1 cup' } },

  // ---------- The cups (Eulentour P1.becher.*)
  getCups: (k) => `I will take ${cups(k)} out of the basket.`,
  cupsSay: (k) => `${cap(cups(k))}.`,
  noCup: "I don't have a cup yet.",
  youNoCup: "You don't have a cup yet.",
  weAre: (n) => `There are ${word(n, 'en')} of us. We need ${cups(n)}.`,
  oneMore: (k) => (k === 1 ? 'I will get one more.' : `I will get ${word(k, 'en')} more.`),

  // ---------- Pouring, who has more (Eulentour saft.C2)
  iPour: ['I will pour the juice.', "I'll pour some for everybody."],
  wideCupMine: ['I would like the wide cup.', 'I will take the wide cup today.'],
  pourIntoSame: "I'll pour it into a cup like yours. Then we can see who has more.",
  iHaveMore: 'I have more.',
  hasMore: (name) => `${cap(name)} has more.`,
  sameNow: ['Now we all have the same.', 'Now it is fair.'],

  // ---------- Pouring over, tall and wide
  wantWide: ['I would like the wide cup.', 'May I have the wide cup?'],
  wideAgain: ["And now I'll pour it back into the wide cup. Watch.", 'Now back into the wide cup. Watch the juice.'],
  // Only for screen readers: the cards show the cups, never a word.
  level: { lower: 'lower', same: 'as high', higher: 'higher' },
  levelSay: { lower: 'Lower than now.', same: 'As high as now.', higher: 'Higher than now.' },
  lowerSame: "It's lower now. But it's still the same juice.",
  giveYouWide: 'Here, you get the wide cup.',
  pourBack: "I'll pour mine back into a tall cup.",
  pourWideToo: 'I will pour it into a wide cup too.',
  sameHigh: "Now both are just as high. It's the same juice.",

  // ---------- Piko as teacher (plans/picnic-teacher-report.md, B)
  cupEach: ['Everybody gets a cup of juice.', 'A cup for each of us.'],
  getCupsFor: ["I'll get the cups from the basket. But how many?", "I'll fetch the cups. How many do I need?"],
  cupLeft: (k) => (k === 1 ? "There's a cup left over." : `There are ${word(k, 'en')} cups left over.`),
  cupsBack: (k) => (k === 1 ? 'It goes back into the basket.' : 'They go back into the basket.'),
  cupsResult: (n) => `${W(n)} of us, ${cups(n)}.`,
  letMePour: ['Let me pour! Oops.', 'Can I pour? Oh, oops.'],
  fairRule: ["It should be fair. We'll pour some from the cup with more into the other.", "Let's make it fair. Some juice goes from the cup with more into the other."],
  pourFrom: "Then I'll pour some over from that one.",
  evenEmptier: (self) => (self ? 'Now mine is even emptier!' : 'Now yours is even emptier!'),
  lookCloser: 'Shall we look together?',
  pourEven: "I'll pour some over, so both are the same.",
  bandThere: "I'll put the rubber band there.",
  notAtBand: "The juice doesn't reach the band!",
  moveBand: "I'll move the band to where the juice is.",
  claimMore: ["Mine is higher, so I've got more. You get some more from the bottle.", "Look, mine is higher. I've got more, so you get some more from the bottle."],
  claimEqual: ["Mine is higher, but your cup is wider. We've got the same.", "Mine is higher, but yours is wider. We both have the same."],
  moreForYou: 'Here, some more for you.',
  nowYouMore: 'Oh, now you have more. My cup was only thinner.',
  onlyThinner: 'Oh, my cup was only thinner.',
  backInBottle: "I'll pour the extra back into the bottle.",

  // ---------- Drinking and tidying up (Eulentour aufraeumen.*, weiter.*)
  // The short frame
  arrive: ["This spot is perfect. I'm thirsty.", "It's lovely here. Time for some juice.", "Let's rest here. Who's thirsty?"],
  unpack: ["Let's unpack.", 'Time to unpack.'],
  packUp: ["Let's pack up.", 'Time to pack up.'],
  goOn: ["Let's go.", "Come on, let's go."],
  // Piko at the end: "Three cups, all the same."
  allSame: (n) => `${W(n)} cups, all the same.`,
  cheers: ['Cheers!', 'Enjoy your juice!'],

  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),
};
