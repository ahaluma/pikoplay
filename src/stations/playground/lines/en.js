// What the friends say at the playground, in English (docs/languages.md). The same keys in every language; a
// test checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only
// when there is one), 'p' the player's character (it only asks). {Look|Look} the form for one listener or
// several. A name comes in as an object that reads as "the fox".
const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const side = { front: 'in front of you', back: 'behind you' };

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'children', figure: 'us', place: 'in the line', singular: { children: '1 child' } },
  ordinalSay: (i) => `${cap(ORDINAL[i])}.`,
  stepWord: (k) => ORDINAL[k - 1],
  placeWord: (i) => ORDINAL[i],
  meSay: 'Me.',
  nameSay: (n) => `${cap(n)}.`,
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),

  // ---------- Arriving (Eulentour r.ankommen.*)
  arrive: [
    [['a', '{Look|Look}, the slide has new steps, made of blocks.'], ['b?', 'Some are waiting already.'], ['p', 'Can we slide too?'], ['a', "Yes. Let's get in line."]],
    [['a', 'I want to slide.'], ['b?', 'The steps are made of soft blocks now.'], ['p', 'Do we have to wait?'], ['a', 'Yes, we wait for our turn.']],
  ],

  // ---------- Who is first (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Look|Look} how many want to slide.', "There's a line on the steps."],
  frontIsTop: 'The one at the very top is first.',
  frontIs: (n) => `${cap(n)} is first.`,

  // ---------- The steps of blocks (new in PikoPlay)
  stepsLook: ['{Look|Look}, the steps are made of blocks.', 'Every step is made of soft blocks.'],
  onStep: (n, k) => `${cap(n)} is on the ${ORDINAL[k - 1]} step.`,
  blocksSay: (v) => (v === 1 ? 'One block.' : `${cap(NUMBER[v])} blocks.`),
  stepHas: (k) => `The ${ORDINAL[k - 1]} step has ${NUMBER[k]} ${k === 1 ? 'block' : 'blocks'}.`,
  climbSoon: ['We climb up one step at a time.', 'Up the steps, one after the other.'],
  nextHas: (b) => `The next step has ${NUMBER[b]} blocks.`,
  blockFell: ['Oops! A block has fallen off.', '{Look|Look}, a block fell down.'],
  belongsTo: (m) => `It belongs on the ${ORDINAL[m - 1]} step.`,
  tooMany: (k) => `The ${ORDINAL[k - 1]} step has one block too many now.`,
  oneMissing: (m) => `And the ${ORDINAL[m - 1]} step is missing one.`,
  allRight: 'Now every step is right again.',
  waitingHigh: ['Some of us are high up already.', 'From up there you can see far.'],
  stepsSay: (d) => (d === 1 ? 'One step.' : `${cap(NUMBER[d])} steps.`),
  higherThan: (a, b) => `${a} than ${b}`,
  higherBy: (a, b, d) => `${cap(a)} is ${NUMBER[d]} ${d === 1 ? 'step' : 'steps'} higher than ${b}.`,

  // ---------- Some come, some go (Eulentour r.kommen*, r.gehen*, r.jetzt, r.noch)
  moreCome: ['{Look|Look}, more children are coming.', 'Here come more children.'],
  moreComeOne: ['{Look|Look}, one more child is coming.', 'Here comes one more child.'],
  nowWaiting: (n) => `Now ${NUMBER[n]} are waiting.`,
  calledHome: ['Somebody is calling. Some have to go home.', "It's time for some of them to go home."],
  calledHomeOne: ['Somebody is calling. One child has to go home.', "It's time for one of them to go home."],
  bye: ['Bye!', 'See you tomorrow!'],
  stillWaiting: (n) => (n === 1 ? 'Now only one is waiting.' : `Now ${NUMBER[n]} are still waiting.`),

  // ---------- Joining the line (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.hierStelle)
  weJoin: ["Now let's get in line too.", "Let's line up too."],
  comeHere: ["Come, there's room here.", 'You can stand here.'],
  standHere: 'Here.',
  placeName: (i) => `the ${ORDINAL[i]} place`,
  inFrontOf: (n) => `in front of ${n}`,
  between: (a, b) => `between ${a} and ${b}`,
  claimPlace: (i) => `I'm in the ${ORDINAL[i]} place.`,
  hereIs: (i) => `Here's the ${ORDINAL[i]} place.`,
  roomBetween: (a, b) => `There's room here, between ${a} and ${b}.`,
  roomInFront: (n) => `There's room here, in front of ${n}.`,
  isInPlace: (n, i) => `${cap(n)} is in the ${ORDINAL[i]} place.`,

  // ---------- Waiting (Eulentour r.werVor, r.stehtVor, r.ichVor)
  waiting: ['Waiting is hard.', 'It will be our turn soon.'],
  relPlace: (dir) => side[dir],
  iAm: (dir) => `I'm standing ${side[dir]}.`,
  isRel: (n, dir) => `${cap(n)} is standing ${side[dir]}.`,

  // ---------- Moving up (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Look|Look}, the line is moving.', 'Now it goes faster.'],
  youAreIn: (i) => `You're in the ${ORDINAL[i]} place now.`,

  // ---------- Sliding and going on (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: "Now it's your turn.",
  myTurn: 'My turn!',
  moveOn: [
    [['a', 'That was fast.'], ['b?', 'Again!'], ['p', 'Can we come back tomorrow?'], ['a', "Yes. Come on, let's go back over the bridge."]],
    [['a', 'Everybody had a turn.'], ['p', 'Shall we go back?'], ['a', 'Yes. Back over the bridge.']],
  ],

  // ---------- Piko as teacher, the slide's first part (plans/playground-teacher-report.md, A1 to A6)
  matsWhy: ['{Look|Look}, there are mats in the box. On a mat you slide much faster.', 'Today everybody slides on a mat. They are in the box by the ladder.'],
  callFirst: ["Who goes first? I'll call them.", "Who's first? I'll call them."],
  yourTurnName: (n) => `Your turn, ${String(n).replace(/^the /, '')}!`,
  stillAbove: (n) => `Oh, there's still somebody above ${n}.`,
  firstWas: (n) => `${cap(n)} was right at the top. ${cap(n)} was first.`,
  shoeFell: (k) => `{Look|Look}, a shoe. It fell from the ${ORDINAL[k - 1]} step.`,
  takeItUp: ["I'll take it up.", "I'll bring it up."],
  notMyShoe: ["That's not my shoe.", 'Not mine.'],
  thanks: ['Thank you!', 'Thanks!'],
  notTheirs: (n) => `Hm, it isn't ${n}'s shoe.`,
  shoeResult: (n, k) => `${cap(n)} is on the ${ORDINAL[k - 1]} step. It's ${n}'s shoe.`,
  towerIntro: (n) => `I want to stand as high as ${n}. I'll build a tower, just like ${n}'s step.`,
  buildN: (k) => (k === 1 ? "Then I'll take one block." : `Then I'll take ${NUMBER[k]} blocks.`),
  iAmLower: (n) => `I'm lower than ${n}.`,
  iAmHigher: (n) => `I'm higher than ${n}.`,
  iAmLevel: (n) => `Now I'm as high as ${n}.`,
  putOn: (d) => (d === 1 ? "I'll put one more on." : `I'll put ${NUMBER[d]} more on.`),
  takeOff: (d) => (d === 1 ? "I'll take one off." : `I'll take ${NUMBER[d]} off.`),
  towerResult: (n, k) => `${cap(n)}'s step has ${NUMBER[k]} ${k === 1 ? 'block' : 'blocks'}. The tower has ${NUMBER[k]} too.`,
  likeStep: (n) => `I'll make my tower just like ${n}'s step.`,
  climbIntro: (n) => `When the first one slides, everybody climbs one step up. Then I want to be as high as ${n} again.`,
  towerTo: (k) => `Then my tower gets ${NUMBER[k]}.`,
  climbUp: ['The first one slides, and everybody climbs one step up.', 'Whoosh! Now everybody climbs one step up.'],
  nextResult: (k) => `${cap(NUMBER[k])} blocks and one more. The next step has ${NUMBER[k + 1]}.`,
  getMats: ["I'll get the mats. One for everybody who's waiting.", "Everybody waiting needs a mat. I'll get them."],
  matsN: (k) => (k === 1 ? "Then I'll get one." : `Then I'll get ${NUMBER[k]}.`),
  noMat: (n) => `${cap(n)} has no mat yet.`,
  matsLeft: (d) => (d === 1 ? 'One mat is left over.' : `${cap(NUMBER[d])} mats are left over.`),
  countOnFrom: (m) => `Shall we count together? ${cap(NUMBER[m])} ${m === 1 ? 'was' : 'were'} waiting already.`,
  fetchMat: (d) => (d === 1 ? "I'll get one more." : `I'll get ${NUMBER[d]} more.`),
  matsBack: (d) => (d === 1 ? "I'll put it back." : "I'll put them back."),
  matsResult: (n) => (n === 1 ? 'One child, one mat.' : `${cap(NUMBER[n])} children, ${NUMBER[n]} mats.`),
  everyStep: ['Every step has one block more than the one below.', 'Each step has one more block than the step below it.'],
  oneTooManyHere: ["Here's one too many!", 'This step has one too many!'],
  moveIt: ['You can move it over.', 'Can you put it where it belongs?'],
  guestPuts: ["I'll put it there.", "I'll put it on."],
  fallenResult: (m) => `The ${ORDINAL[m - 1]} step has ${NUMBER[m]} again. Now every step is right.`,
  again: ['Again!', 'Once more!'],

  // ---------- Piko as teacher, the slide's second part (plans/playground-teacher-report.md, A7 to A10)
  noRoom: ["There's no room there.", "Oh, there's no room there."],
  nowInPlace: (i) => `Now you're standing in the ${ORDINAL[i]} place.`,
  nowInFront: (n) => `Now you're standing in front of ${n}.`,
  nowBetween: (a, b) => `Now you're standing between ${a} and ${b}.`,
  myHat: ['My hat!', "That's my hat!"],
  hatBlew: (dir) => `{Look|Look}, the wind blew off a hat. It belongs to whoever is standing ${side[dir]}.`,
  hatClaim: (n, dir) => `That's ${n}'s hat. ${cap(n)} is standing ${side[dir]}.`,
  thenLook: ["Then let's look.", "Then let's look who it is."],
  guestHands: ["I'll give it to them.", "Here, I'll hand it over."],
  mixedUp: ['Oh, I mixed them up.', 'Oops, I mixed them up.'],
  hatIs: (n) => `Oh, it's ${n}'s hat.`,
  hatResult: (n, dir) => `${cap(n)} is standing ${side[dir]}. It's ${n}'s hat.`,
  hatFell: (hi, lo) => `${cap(hi)}'s hat fell down to ${lo}. ${cap(lo)} passes it up, one step at a time.`,
  hatNotYet: (n) => `The hat isn't at ${n} yet.`,
  hatTooFar: ['The hat went too far.', 'Oops, the hat went up too far.'],
  slideAs: (i) => ORDINAL[i],
  redMat: (i) => `I have the red mat. It's for whoever slides ${ORDINAL[i]}.`,
  claimSlide: (i) => `I'm in the ${ORDINAL[i]} place. So I'll slide ${ORDINAL[i]}.`,
  thenCount: ["Then let's count from the top.", "Then let's count from the top together."],
  notYet: ["Oh, it's not my turn yet. I miscounted.", 'Oh, somebody is still in front of me. I miscounted.'],
  already: ["Oh, it's my turn already! I miscounted.", 'Oh, me already? I miscounted.'],
  guestSlid: (n, i) => `${cap(n)} was in the ${ORDINAL[i]} place and slid ${ORDINAL[i]}.`,
  redIsWith: (c, t) => `Oh, ${c === 'self' ? "I'm" : c === 'you' ? "you're" : `${c} is`} next, and ${t === 'self' ? 'I have' : t === 'you' ? 'you have' : `${t} has`} the red mat.`,
  youSlid: (i) => `You slid ${ORDINAL[i]}.`,
  slidAs: (n, i) => `${cap(n)} slid ${ORDINAL[i]}.`,
};
