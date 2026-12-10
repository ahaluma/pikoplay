// What the friends, the driver and the children of the playground say at the little train, in English
// (docs/languages.md). The little train is new (10 December 2026), so there is no Eulentour line to take over. The
// same keys as train-lines/de.js. A name reads as "the fox".
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); {place} is a car, counted from the
  // locomotive.
  words: { things: 'cars', figure: 'us', place: 'the first car', singular: { cars: '1 car' } },
  things: { cars: 'cars' },
  place: (k) => `the ${ORD[k]} car`,
  ordinalSay: (i) => `${cap(ORD[i])}.`,

  // ---------- Arriving: the driver shows where counting starts
  arriveTrain: ['Look, a little train!', 'Look over there, a little train!'],
  canWeRide: ['Can we have a ride?', 'Can we ride on it too?'],
  driverHello: ["Of course. Climb in! There's room for one in each car.", 'Hop in! One in each car.'],
  driverRule: ['We count from the locomotive. This is the first car.', 'The first car is the one right behind the locomotive.'],

  // ---------- The seats (N11): somebody would like to sit in a certain car
  wish: (k) => [`I'd like to sit in the ${ORD[k]} car!`, `Ooh, I want the ${ORD[k]} car!`],
  inHere: ['In here!', 'This one!'],
  getIn: ["I'll get in myself.", "I'll climb in by myself."],
  claimSit: (k) => [`There, now I'm sitting in the ${ORD[k]} car.`, `Here I am, in the ${ORD[k]} car.`],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  noticeChild: (k) => [`Hm, is this really the ${ORD[k]} car?`, `Wait, am I in the ${ORD[k]} car now?`],
  noticeLoco: ['Oh, I counted the locomotive too.', "Oops, the locomotive isn't a car."],
  noticeBack: ['Oh, I counted from the back.', 'Oops, I started at the wrong end.'],
  hintStart: ['Where do you start counting?', 'Which one is the first, anyway?'],
  pikoCounts: ["I'll count from the locomotive.", 'Let me count, from the locomotive.'],
  thatsCar: (k) => `That's the ${ORD[k]} car.`,
  moveOver: ["Then I'll move over.", "I'll change cars."],
  result: (name, k) => `${cap(name)} is sitting in the ${ORD[k]} car.`,
  weGetIn: ['And we get in too.', 'Now we get in too.'],

  // ---------- Between (S2, from 5): a child of the playground would like to sit between two of us
  kidCome: ['Can I come too?', 'Is there room for me?'],
  kidYes: ['Of course, there is still room.', 'Of course.'],
  kidWish: (place) => `I'd like to sit ${place}.`,
  between: (a, b) => `between ${a ? a.dat ?? a : 'you'} and ${b ? b.dat ?? b : 'you'}`,
  kidNotice: ["Hm, I'm not in between.", "Wait, that isn't in between."],
  pikoBetween: ['This car is between the two.', 'Between the two, this car is free.'],
  kidResult: (kid, place) => `${cap(kid)} is sitting ${place}.`,

  // ---------- The round
  allAboard: ['All aboard? Off we go!', 'Everybody in? Here we go!'],
  toot: ['Toot toot!', 'Tooot!'],
  wave: ['Wheee!', 'This is fun!'],
  backAgain: ['Back again. Everybody out, please!', 'Last stop. All out!'],
  thanks: ['Thank you!', 'Thanks for the ride!'],
  bye: ['Bye! See you soon!', 'Bye!'],
};
