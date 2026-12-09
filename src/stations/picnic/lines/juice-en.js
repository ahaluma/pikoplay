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

  // ---------- Arriving (Eulentour ankommen.*, decke.*, saft.*)
  arrive: [
    [['a', 'This is a nice spot.'], ['b?', 'And the grass is so soft.'], ['p', 'Shall we stay here?'], ['a', "Yes, let's stay here."]],
    [['a', 'It is lovely here.'], ['p', 'Is there room for all of us?'], ['a', 'Yes, plenty of room.']],
    [['a', 'The sun is warm today.'], ['p', 'Can I stand next to you?'], ['a', 'Of course.']],
  ],
  blanket: [
    [['a', 'I will spread out the blanket.'], ['b?', 'I will hold the corner.']],
    [['p', 'Shall I help with the blanket?'], ['a', 'Thank you. Now it lies flat.']],
  ],
  thirsty: [
    [['a', 'Who is thirsty?'], ['b?', 'I am.'], ['p', 'Can I have something to drink too?'], ['a', 'Of course.']],
    [['a', 'It is so warm. I am thirsty.'], ['b?', 'Me too, please.']],
    [['p', 'Is there anything to drink?'], ['a', 'Yes, I am thirsty too.']],
  ],
  // Who brought the juice: it rotates. broughtJuiceMine: the player's character brought it, and only asks.
  broughtJuice: [
    [['a', 'I brought apple juice.'], ['b?', 'I like that a lot.'], ['p', 'Is the juice for all of us?'], ['a', 'Yes, everybody gets a cup.']],
    [['a', 'I have a big bottle of juice.'], ['p', 'Is that apple juice?'], ['a', 'Yes, apple juice.']],
  ],
  broughtJuiceMine: [
    [['a', 'You brought the bottle today.'], ['p', 'Shall we drink the juice now?'], ['a', 'Oh yes, I am thirsty.']],
    [['a', 'What is in your bottle?'], ['p', 'Who would like apple juice?'], ['a', 'Me, please.']],
  ],

  // ---------- The cups (Eulentour P1.becher.*)
  getCups: (k) => `I will take ${cups(k)} out of the basket.`,
  cupsSay: (k) => `${cap(cups(k))}.`,
  cupEach: ['Everybody has a cup.', 'A cup for each of us.'],
  noCup: "I don't have a cup yet.",
  youNoCup: "You don't have a cup yet.",
  weAre: (n) => `There are ${word(n, 'en')} of us. We need ${cups(n)}.`,
  oneMore: (k) => (k === 1 ? 'I will get one more.' : `I will get ${word(k, 'en')} more.`),
  extraCups: (k) => (k === 1 ? 'One cup is left over. It goes back into the basket.' : `${W(k)} cups are left over. They go back into the basket.`),

  // ---------- Pouring, who has more (Eulentour saft.C2)
  iPour: ['I will pour the juice.', "I'll pour some for everybody."],
  wideCupMine: ['I would like the wide cup.', 'I will take the wide cup today.'],
  letUsLook: 'Let us look closely.',
  pourIntoSame: "I'll pour it into a cup like yours. Then we can see who has more.",
  moreInYours: 'There is more juice in your cup.',
  moreInMine: 'There is more juice in my cup.',
  moreIn: (name) => `There is more juice in ${name}'s cup.`,
  iHaveMore: 'I have more.',
  hasMore: (name) => `${cap(name)} has more.`,
  iGiveYou: 'That is not fair. I will pour some of mine into yours.',
  pourFromYours: 'That is not fair. I will pour some from your cup into this one.',
  sameNow: ['Now we all have the same.', 'Now it is fair.'],

  // ---------- Pouring over, tall and wide
  wantWide: ['I would like the wide cup.', 'May I have the wide cup?'],
  wideAgain: ["And now I'll pour it back into the wide cup. Watch.", 'Now back into the wide cup. Watch the juice.'],
  // Only for screen readers: the cards show the cups, never a word.
  level: { lower: 'lower', same: 'as high', higher: 'higher' },
  levelSay: { lower: 'Lower than now.', same: 'As high as now.', higher: 'Higher than now.' },
  lowerSame: "It's lower now. But it's still the same juice.",
  giveYouWide: 'Here, you get the wide cup.',
  claimTaller: ['My juice is higher. So I have more.', 'Look, mine is higher. I have more.'],
  pourBack: "I'll pour mine back into a tall cup.",
  pourWideToo: 'I will pour it into a wide cup too.',
  sameHigh: "Now both are just as high. It's the same juice.",
  agreeNarrow: "Oh, I see. My cup is just thinner.",
  whyLower: "Your cup is wider. That's why the juice isn't as high.",

  // ---------- The bottle for later
  forLater: ["There's some juice left. Let's take it with us for later, for all of us.", 'The rest is for later, when we are thirsty again.'],
  theBottle: 'The bottle.',
  theCup: 'The cup.',
  tryCup: 'Let us pour it into the cup.',
  cupFull: 'The cup is full, and there is still juice in the bottle.',
  bottleHolds: "The bottle holds more. Let's take the bottle.",
  bottleAlong: ['I will close the bottle. It holds more.', "The bottle holds more. We'll take it with us."],

  // ---------- Drinking and tidying up (Eulentour aufraeumen.*, weiter.*)
  cheers: ['Cheers!', 'Enjoy your juice!'],
  yummy: ['That was good.', 'I am not thirsty any more.', 'Lovely apple juice.'],
  tidy: [
    [['a', "Now let's tidy up."], ['b?', 'The cups go back into the basket.']],
    [['a', 'I will roll up the blanket.'], ['p', 'Where do the cups go?'], ['a', 'Into the basket.']],
  ],
  moveOn: [
    [['a', "Let's keep going."], ['p', 'Where are we going now?'], ['a', 'Let us look at the signpost.']],
    [['a', 'That was a lovely picnic.'], ['p', 'Shall we go on?'], ['a', 'Yes, come on.']],
  ],

  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),
};
