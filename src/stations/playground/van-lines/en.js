// What the friends and the seller say at the ice-cream van, in English (docs/languages.md). Taken from the
// English of Eulentour's ice-cream van (js/stationen/spielplatz/saetze.en.js: e.*) where there is a line. The
// same keys as van-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend
// ('b?' only when there is one), 'p' the player's character (it only asks). A name reads as "the fox".
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const COLOUR = ['red', 'yellow', 'blue'];
const FLAVOUR = ['strawberry', 'vanilla', 'chocolate'];
const some = (n) => (n === 0 ? 'none' : NUMBER[n]);
const list = (l) => `${l.map((c, j) => (j ? COLOUR[c] : cap(COLOUR[c]))).join(', ')}.`;
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each event names its own things.
  words: { things: 'scoops', figure: 'us', place: 'in the queue', singular: { scoops: '1 scoop', cones: '1 cone', rings: '1 ring', children: '1 child' } },
  things: { children: 'children', rings: 'rings', cones: 'cones', scoops: 'scoops' },
  nameSay: (n) => `${cap(n)}.`,
  numberSay: (n) => `${cap(NUMBER[n])}.`,

  // ---------- Arriving and queueing up (Eulentour e.ankommen.*, e.lang, e.nochWelche)
  arrive: [
    [['a', 'The ice cream van is here!'], ['b?', "It's so hot today."], ['p', 'Can we have an ice cream?'], ['a', "Yes, let's get one."]],
    [['a', "{Look|Look}, there's the ice cream van."], ['b?', 'I would like an ice cream.'], ['p', 'Shall we go there?'], ['a', "Yes. Let's go and get in the queue."]],
  ],
  longQueue: ["We're not the first ones.", 'Others want ice cream too.'],
  moreBehind: ['{Look|Look}, the queue goes on behind us.', "Now we aren't the last ones any more."],

  // ---------- In the queue (Eulentour e.letzter, e.hintenSteht, e.vorUns, e.vorUnsSind)
  waitInQueue: ['Waiting is hard.', 'It will be our turn soon.'],
  thanks: 'Thank you.',
  ourTurn: ["Now it's our turn.", "Now we're at the front."],

  // ---------- The chain (Eulentour e.kaputt, e.geflickt, e.angebot, e.annehmen, e.muster, e.dannKommt,
  // e.inDieLuecke, e.hierhin, e.vertan, e.ganz, e.geschenkt)
  broken: 'Oh dear. My chain is broken.',
  mended: 'I fixed my chain. But it looks funny.',
  offer: 'If you can fix it, you all get an ice cream.',
  weDoIt: "We'll do it. We'll fix it together.",
  colourSay: (c) => `${cap(COLOUR[c])}.`,
  thisOne: 'This one.',
  whole: 'Now my chain is whole again.',
  gift: 'Thank you. You all get an ice cream as a present.',

  // ---------- Joining and waiting (plans/playground-teacher-report.md, B1)
  joinBack: ['We join the queue at the back.', "Let's join the queue at the back."],
  lastResult: (n) => `${cap(n)} was right at the back. Now we stand behind ${n}.`,
  somebodyBehind: (n) => `Oh, there's somebody else behind ${n}.`,
  lookAlong: "Shall we look along the queue, from the front? You tap, and I'll say who stands there.",
  whenOurTurn: ['When is it our turn?', 'When do we finally get our ice cream?'],
  beforeUs: ['Everybody in front of us gets an ice cream first.', 'Whoever stands in front of us gets their ice cream first.'],
  iCountThem: "I'll count who gets one. Then it's us.",
  stillSomebody: "Oh, there's still somebody.",
  stillWaiting: (n) => `But I wanted to wait for ${NUMBER[n]}.`,
  ourTurnAlready: "{Look|Look}, it's our turn already.",
  aheadResult: (n) => (n === 1 ? "One was in front of us. Now it's our turn." : `${cap(NUMBER[n])} were in front of us. Now it's our turn.`),
  next: ['Next, please.', 'Who is next?'],

  // ---------- Mending the chain together (B2)
  iPutIn: "I'll hang the ring in.",
  looksDifferent: ['That looks different from the rest of the chain.', "Hm, that doesn't look like the rest of the chain."],
  twoDontFit: "Now there are two that don't fit!",
  sayTogether: ["Shall we say the colours together, from the left? You tap, and I'll say them with you.", "Let's say the colours together, from the left. You tap, and I'll say them with you."],
  outThis: 'This ring comes off.',
  outThese: 'These rings come off.',
  hangAgain: 'Will you hang the right one in?',
  hangAgainAll: 'Will you hang the right ones in?',
  iHelp: ["I'll help.", "I'll help you."],
  iSwap: "I'll swap it.",
  nextResult: (l, c) => `${list(l)} Then comes ${COLOUR[c]}.`,
  gapResult: (l, c) => `${list(l)} Into the gap goes ${COLOUR[c]}.`,
  fitsNow: (l) => `${list(l)} Now it fits.`,

  // ---------- Cones for everybody (B3)
  handOut: ['Here are your cones.', 'Here you are.'],
  noCone: "I haven't got a cone!",
  coneLeft: (k) => (k === 1 ? 'One cone is left over.' : `${cap(NUMBER[k])} cones are left over.`),
  countUsCones: 'Shall we count together? Us, and the cones.',
  weAre: (n) => `${cap(NUMBER[n])} of us.`,
  conesAre: (n) => (n === 1 ? 'One cone.' : `${cap(NUMBER[n])} cones.`),
  takeBack: "I'll take that back.",
  usCones: (n) => `${cap(NUMBER[n])} of us, ${NUMBER[n]} cones.`,

  // ---------- Sharing the scoops (B4)
  scoopsLeft: 'I have a few scoops left. You can have them.',
  nScoops: (n) => `${cap(NUMBER[n])} scoops.`,
  moreThanMe: "Hey, the others have got more than me.",
  notSame: "Hey, they haven't all got the same.",
  countCones: "Shall we count every cone? You tap, and I'll say how many scoops it has.",
  backOnCounter: "I'll put the extra ones back on the counter.",
  shareAgain: 'Will you share them out again?',
  everyHas: (n) => `Now everybody has ${NUMBER[n]}.`,
  iGiveOut: "I'll give them out.",
  stillSome: 'There are still some left!',
  allGone: (n) => `Oh, they're all gone. Nobody got ${NUMBER[n]}.`,
  countNew: "Shall we count the new scoops on every cone? You tap, and I'll say how many.",
  iGiveRest: "I'll give out the rest.",
  perResult: (k, p, per) => `${cap(NUMBER[k])} scoops for ${NUMBER[p]}. Everybody gets ${NUMBER[per]}.`,
  withFirst: (n) => `With the two from before, everybody has ${NUMBER[n]} now.`,
  enjoy: ['Enjoy your ice cream.', 'Enjoy!'],

  // ---------- Eating together on the bench (B5)
  melted: ['Oh no, my scoop melted.', 'Oh no, one of my scoops dripped away.'],
  extraFirst: "You've got more than me. Then you eat your extra ones first, and the rest we eat together.",
  nowTogether: 'Now we eat together. One scoop each.',
  youStillHave: (n) => (n === 1 ? "You've still got one." : `You've still got ${NUMBER[n]}.`),
  iStillHave: (n) => (n === 1 ? "Now I've got one left and you haven't." : `Now I've got ${NUMBER[n]} left and you haven't.`),
  howManyHad: 'Shall we look how many we each had?',
  hadMore: (a, n, b, d) => `You had ${some(a)}, ${n} had ${some(b)}. You had ${NUMBER[d]} more.`,

  // ---------- Ordering (Eulentour e.gutenTag, e.ichNehme, e.gern)
  whatWouldYouLike: 'Hello. What would you like?',
  flavourLabel: (f) => FLAVOUR[f],
  iTake: (f) => `I'll have ${FLAVOUR[f]}, please.`,
  gladly: (f) => `${cap(FLAVOUR[f])}, coming up.`,

  // ---------- The cones (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)
  conesOut: ["I'll get the cones ready.", 'First the cones.'],
  enoughSay: (yes) => (yes ? 'Yes, there are enough.' : "No, there aren't enough."),
  getOne: "I'll get one more.",
  forYou: 'This one is for you.',

  // ---------- The scoops (Eulentour e.habe, e.jederHat, e.jederEine)

  // ---------- On the bench (Eulentour e.hastMehr, e.eineMehr, e.nMehr)
  full: ["I'm full. You can have one of mine.", "That's too much for me. Here, one for you."],

  // ---------- Eating and going on (Eulentour e.kalt, e.meins, e.weiter.*)
  eat: [
    [['a', 'My ice cream is cold and sweet.'], ['b?', 'Mine is yummy too.'], ['p', 'Is yours good?'], ['a', 'Very good.']],
    [['a', 'Yum. Cold and sweet.'], ['p', 'Can I taste yours?'], ['a', 'Yes, just a little.']],
  ],
  napkins: ['The napkins go in the bin.', 'We put the napkins in the bin.'],
  bye: 'Bye. Come again soon.',
  moveOn: [
    [['a', 'The ice cream was yummy.'], ['p', 'Shall we go back?'], ['a', "Yes. {Come|Come} on, let's go back to the bridge."]],
    [['a', 'That was a good ice cream.'], ['b?', 'Thank you, ice cream van.'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],
};
