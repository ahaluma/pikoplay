// What the friends and the seller say at the ice-cream van, in English (docs/languages.md). Taken from the
// English of Eulentour's ice-cream van (js/stationen/spielplatz/saetze.en.js: e.*) where there is a line. The
// same keys as van-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend
// ('b?' only when there is one), 'p' the player's character (it only asks). A name reads as "the fox".
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const FLAVOUR = ['strawberry', 'vanilla', 'chocolate'];
const some = (n) => (n === 0 ? 'none' : NUMBER[n]);
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each event names its own things.
  words: { things: 'scoops', figure: 'us', place: 'in the queue', singular: { scoops: '1 scoop', cones: '1 cone', children: '1 child' } },
  things: { children: 'children', cones: 'cones', scoops: 'scoops' },
  numberSay: (n) => `${cap(NUMBER[n])}.`,

  // ---------- In the queue: the children in front of us get their ice cream first
  thanks: 'Thank you.',
  ourTurn: ["Now it's our turn.", "Now we're at the front."],

  next: ['Next, please.', 'Who is next?'],

  // ---------- Cones for everybody (9a)
  handOut: ['Here are your cones.', 'Here you are.'],
  noCone: "I haven't got a cone!",
  coneLeft: (k) => (k === 1 ? 'One cone is left over.' : `${cap(NUMBER[k])} cones are left over.`),
  weAre: (n) => `${cap(NUMBER[n])} of us.`,
  usCones: (n) => `${cap(NUMBER[n])} of us, ${NUMBER[n]} cones.`,

  enjoy: ['Enjoy your ice cream.', 'Enjoy!'],

  // ---------- The short frame and the cones (flow of 10 December 2026, 9a)
  arriveVan: ["It's so hot. Here comes the ice cream van!", "Phew, it's hot. {Look|Look}, the ice cream van!"],
  iPay: ["I'll pay.", "And I'll pay."],
  // Paying (G10, a level up from 6)
  price: ['Each ice cream is two euros.', 'Two euros for each ice cream, please.'],
  costTogether: (n, t) => `${['', 'One ice cream', 'Two ice creams', 'Three ice creams', 'Four ice creams', 'Five ice creams'][n] ?? `${n} ice creams`} cost ${['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][t] ?? t} euros.`,
  youPay: ['Today you pay. Here is my money.', 'Would you like to pay? I have put out my money.'],
  thisMoney: ['This money.', 'That one.'],
  euroSay: (k) => (k === 1 ? 'One euro.' : `${['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][k] ?? k} euros.`),
  moreMoney: ['A little more, please.', 'Hm, that is not quite enough.'],
  stillWaiting: ['Oh, the seller is still holding out a hand.', 'The seller is still waiting.'],
  tooMuch: ['That is too much. Here, one back.', 'You get one euro back.'],
  gotBack: ['Oh, we got one back.', 'Oh, that was one too many.'],
  thisOne: (t) => `Here are ${['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][t] ?? t} euros.`,
  thanksMoney: ['Thank you!', 'Thanks, that is right.'],
  paidResult: (n, t) => `${['', 'One ice cream', 'Two ice creams', 'Three ice creams', 'Four ice creams', 'Five ice creams'][n] ?? `${n} ice creams`}, ${['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][t] ?? t} euros.`,
  yummy: ['Yummy. Cold and sweet.', 'Mmm, yummy.'],
  // ---------- Ordering (Eulentour e.gutenTag, e.ichNehme, e.gern)
  hello: ['Hello!', 'Hello there!'],
  whichFlavour: ['And which flavour?', 'Which flavours would you like?'],
  flavourLabel: (f) => FLAVOUR[f],
  iTake: (f) => `I'll have ${FLAVOUR[f]}, please.`,
  gladly: (f) => `${cap(FLAVOUR[f])}, coming up.`,

  // ---------- The cones (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)

  // ---------- Eating and going on (Eulentour e.kalt, e.meins, e.weiter.*)
  bye: 'Bye. Come again soon.',

  // ---------- Ordering with the fingers (9a, the main task since 10 December 2026, N13): the van's music is so
  // loud that the seller can't hear us, so we show with our fingers how many cones we want.
  loudMusic: ['The music is so loud!', 'Listen to that music. Nobody can hear a word.'],
  cantHear: ['Pardon? I can\'t hear you!', 'What? The music is too loud!'],
  showFingers: ['Then we show it with our fingers.', "Let's show it with our fingers."],
  behindAsk: (k) => (k === 1 ? 'Can you order for me too?' : 'Can you order for us too?'),
  behindYes: (k) => (k === 1 ? 'Of course, we order for you too.' : 'Of course, we order for you two too.'),
  fingers: (k) => (k === 1 ? 'one finger' : `${NUMBER[k]} fingers`),
  thisMany: (k) => [`${cap(NUMBER[k])}, please!`, `This many, please: ${NUMBER[k]}.`],
  claimHand: ['This many of us.', "That's how many we are."],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  hintHowMany: ["I'd need to know how many of us there are.", 'How many of us are there, anyway?'],
  hintCount: ["Now I don't know how many of us there are.", "Now I'm all mixed up. How many of us are there?"],
  noticeOther: (n) => `${cap(n)} hasn't got a cone!`,
  noticeSeveral: (k) => `${cap(NUMBER[k])} haven't got a cone!`,
  mistake: ['Oh, I forgot myself.', 'Oops, I miscounted.'],
  giveBack: ["We'll give the extra ones back.", 'The extra ones go back.'],
  moreCones: (k) => (k === 1 ? 'One more, please.' : `${cap(NUMBER[k])} more, please.`),
  understood: ['Understood!', 'Got it!'],
  fingersResult: (n) => `${cap(NUMBER[n])} fingers, ${NUMBER[n]} cones.`,
};
