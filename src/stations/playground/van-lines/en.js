// What the friends and the seller say at the ice-cream van, in English (docs/languages.md). Taken from the
// English of Eulentour's ice-cream van (js/stationen/spielplatz/saetze.en.js: e.*) where there is a line. The
// same keys as van-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend
// ('b?' only when there is one), 'p' the player's character (it only asks). A name reads as "the fox".
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const COLOUR = ['red', 'yellow', 'blue'];
const FLAVOUR = ['strawberry', 'vanilla', 'chocolate'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each event names its own things.
  words: { things: 'scoops', figure: 'us', place: 'in the queue', singular: { scoops: '1 scoop', cones: '1 cone', rings: '1 ring', children: '1 child' } },
  things: { children: 'children', rings: 'rings', cones: 'cones', scoops: 'scoops' },
  nameSay: (n) => `${cap(n)}.`,
  numberSay: (n) => `${cap(NUMBER[n])}.`,

  // ---------- Arriving and queueing up (Eulentour e.ankommen.*, e.lang, e.nochWelche)
  arrive: [
    [['a', 'The ice cream van is here!'], ['b?', 'It is so hot today.'], ['p', 'Can we have an ice cream?'], ['a', 'Yes. Then let us get one.']],
    [['a', '{Look|Look}, there is the ice cream van.'], ['b?', 'I would like an ice cream.'], ['p', 'Shall we go there?'], ['a', 'Yes. Let us go and join the queue.']],
  ],
  longQueue: ['We are not the first. We will go to the back.', 'Others want ice cream too. We go to the back.'],
  moreBehind: ['{Look|Look}, the queue goes on behind us.', 'Now we are not the last ones any more.'],

  // ---------- In the queue (Eulentour e.letzter, e.hintenSteht, e.vorUns, e.vorUnsSind)
  waitInQueue: ['Waiting is not so easy.', 'It will be our turn soon.'],
  lastIsBack: 'The last one stands right at the back.',
  lastIs: (n) => `Right at the back is ${n}.`,
  aheadAre: (n) => (n === 1 ? 'Only one is in front of us.' : `${cap(NUMBER[n])} are in front of us.`),
  next: ['Next, please.', 'Who is next?'],
  thanks: 'Thank you.',
  ourTurn: ['Now it is our turn.', 'Now we are at the front.'],

  // ---------- The chain (Eulentour e.kaputt, e.geflickt, e.angebot, e.annehmen, e.muster, e.dannKommt,
  // e.inDieLuecke, e.hierhin, e.vertan, e.ganz, e.geschenkt)
  broken: 'Oh dear. My chain is broken.',
  mended: 'I mended my chain. But it looks funny.',
  offer: (n) => `Whoever mends it gets ${NUMBER[n]} ice creams.`,
  weDoIt: 'We will do it. We will mend it together.',
  colourSay: (c) => `${cap(COLOUR[c])}.`,
  thisOne: 'This one.',
  pattern: (list) => `${list.map((c, j) => (j ? COLOUR[c] : cap(COLOUR[c]))).join(', ')}.`,
  thenComes: (c) => `Then comes ${COLOUR[c]}.`,
  intoGap: (c) => `${cap(COLOUR[c])} goes into the gap.`,
  belongsHere: (c) => `${cap(COLOUR[c])} belongs here.`,
  myMistake: 'Oh, I got that one wrong.',
  whole: 'Now my chain is whole again.',
  gift: (n) => `Thank you. You get ${NUMBER[n]} ice creams as a present.`,

  // ---------- Ordering (Eulentour e.gutenTag, e.ichNehme, e.gern)
  whatWouldYouLike: 'Hello. What would you like?',
  flavourLabel: (f) => FLAVOUR[f],
  iTake: (f) => `I will have ${FLAVOUR[f]}, please.`,
  gladly: (f) => `${cap(FLAVOUR[f])}, coming up.`,

  // ---------- The cones (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)
  conesOut: ['I will get the cones ready.', 'First the cones.'],
  enoughSay: (yes) => (yes ? 'Yes, they are enough.' : 'No, they are not enough.'),
  everyoneCone: 'Everybody has one cone.',
  oneLeftOver: 'One cone is left over.',
  oneMissing: 'One cone is still missing.',
  getOne: 'I will get one more.',
  forYou: 'One for you.',

  // ---------- The scoops (Eulentour e.habe, e.jederHat, e.jederEine)
  scoopsLeft: (n) => `I still have ${NUMBER[n]} scoops left.`,
  thisHasMore: 'This one has more. I will pass one over.',
  eachGot: (k, n) => `${cap(NUMBER[k])} of these for each. With the first scoop, everybody has ${NUMBER[n]} now.`,
  enjoy: ['Enjoy your ice cream.', 'Enjoy!'],

  // ---------- On the bench (Eulentour e.hastMehr, e.eineMehr, e.nMehr)
  full: ['I am full. You can have one of mine.', 'That is too much for me. Here, one for you.'],
  melting: ['Oh, mine is melting. I will eat one quickly.', 'Quick, mine is dripping. I will eat one.'],
  youHave: (a, n, b) => `You have ${NUMBER[a]}, ${n} has ${NUMBER[b]}.`,
  nMoreIs: (n) => (n === 1 ? 'You have one more.' : `You have ${NUMBER[n]} more.`),

  // ---------- Eating and going on (Eulentour e.kalt, e.meins, e.weiter.*)
  eat: [
    [['a', 'My ice cream is cold and sweet.'], ['b?', 'Mine is yummy too.'], ['p', 'Is yours good?'], ['a', 'Very good.']],
    [['a', 'Yum. Cold and sweet.'], ['p', 'Can I taste yours?'], ['a', 'Yes, just a little.']],
  ],
  napkins: ['The napkins go in the bin.', 'We put the napkins in the bin.'],
  bye: 'Bye. Come again soon.',
  moveOn: [
    [['a', 'The ice cream was yummy.'], ['p', 'Shall we go back?'], ['a', 'Yes. {Come|Come} on, let us go back to the bridge.']],
    [['a', 'That was a good ice cream.'], ['b?', 'Thank you, ice cream van.'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],
};
