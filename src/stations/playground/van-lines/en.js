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
  takeBack: "I'll take that back.",
  usCones: (n) => `${cap(NUMBER[n])} of us, ${NUMBER[n]} cones.`,

  enjoy: ['Enjoy your ice cream.', 'Enjoy!'],

  // ---------- The short frame and the cones (flow of 10 December 2026, 9a)
  arriveVan: ["It's so hot. Here comes the ice cream van!", "Phew, it's hot. {Look|Look}, the ice cream van!"],
  coneEach: ['Everybody gets a cone with ice cream.', 'A cone with ice cream for each of us.'],
  howManyCones: ["I'll order. But how many cones do we need?", "I'll say how many. Hmm, how many cones is that?"],
  conesSay: (n) => (n === 1 ? 'One cone.' : `${cap(NUMBER[n])} cones.`),
  claimCones: (n) => (n === 1 ? "I'll order one cone. That's enough for us." : `I'll order ${NUMBER[n]} cones. That's enough for all of us.`),
  orderCones: (n) => (n === 1 ? 'One cone, please.' : `${cap(NUMBER[n])} cones, please.`),
  forgotMe: ['Oh, I forgot myself.', "Oops, I didn't count myself."],
  iPay: ["I'll pay.", "And I'll pay."],
  yummy: ['Yummy. Cold and sweet.', 'Mmm, yummy.'],
  // ---------- More scoops (9b)
  iHaveMore: ['Oh, I have more scoops than you.', 'Look, there are more scoops on my cone.'],
  allSame: ['Everybody should have the same number of scoops.', 'We should all have the same.'],
  moreScoops: (n) => (n === 1 ? 'Sure, one more.' : `Sure, ${NUMBER[n]} more.`),
  nowYouMore: 'Now you have more than me.',
  stillLess: 'You still have fewer than me.',
  countScoops: ["Let's count the scoops together.", 'Shall we count the scoops?'],
  hasScoops: (n, k) => `${cap(n)} has ${some(k)}.`,
  hadScoops: (k) => `You had ${some(k)}.`,
  takeScoop: "Then I'll take some off again.",
  addScoop: "Then I'll put some more on.",
  moreResult: (n, b, a, d) => `${cap(n)} has ${some(b)}, you had ${some(a)}. ${cap(NUMBER[d])} more. Now you have the same.`,
  // ---------- Ordering (Eulentour e.gutenTag, e.ichNehme, e.gern)
  hello: ['Hello!', 'Hello there!'],
  whichFlavour: ['And which flavour?', 'Which flavours would you like?'],
  getMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${NUMBER[k]} more.`),
  flavourLabel: (f) => FLAVOUR[f],
  iTake: (f) => `I'll have ${FLAVOUR[f]}, please.`,
  gladly: (f) => `${cap(FLAVOUR[f])}, coming up.`,

  // ---------- The cones (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)
  enoughSay: (yes) => (yes ? 'Yes, there are enough.' : "No, there aren't enough."),

  // ---------- Eating and going on (Eulentour e.kalt, e.meins, e.weiter.*)
  bye: 'Bye. Come again soon.',
};
