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
  ordinalLabel: (i) => ORDINAL[i],
  nameSay: (n) => `${cap(n)}.`,
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),

  // ---------- Arriving (Eulentour r.ankommen.*)
  arrive: [
    [['a', '{Look|Look}, the slide has new steps, made of blocks.'], ['b?', 'Some are waiting already.'], ['p', 'Can we slide too?'], ['a', 'Yes. Then we join the line.']],
    [['a', 'I want to slide.'], ['b?', 'The steps are made of soft blocks now.'], ['p', 'Do we have to wait?'], ['a', 'Yes, we wait for our turn.']],
  ],

  // ---------- Who is first (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Look|Look} how many want to slide.', 'There is a line on the steps.'],
  frontIsTop: 'Whoever stands at the top is first.',
  frontIs: (n) => `${cap(n)} is first.`,

  // ---------- The steps of blocks (new in PikoPlay)
  stepsLook: ['{Look|Look}, the steps are made of blocks.', 'Every step is made of soft blocks.'],
  stepSay: (k) => `The ${ORDINAL[k - 1]} step.`,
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
  calledHome: ['Somebody is calling. Some have to go home.', 'It is time for some of them to go home.'],
  calledHomeOne: ['Somebody is calling. One child has to go home.', 'It is time for one of them to go home.'],
  bye: ['Bye!', 'See you tomorrow!'],
  stillWaiting: (n) => (n === 1 ? 'Now only one is waiting.' : `Now ${NUMBER[n]} are still waiting.`),

  // ---------- Joining the line (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.hierStelle)
  weJoin: ['Now we join the line.', 'Let us stand in the line too.'],
  comeHere: ['Come, here is room.', 'You can stand here.'],
  standHere: 'Here.',
  placeName: (i) => `the ${ORDINAL[i]} place`,
  inFrontOf: (n) => `in front of ${n}`,
  between: (a, b) => `between ${a} and ${b}`,
  claimPlace: (i) => `I am in the ${ORDINAL[i]} place.`,
  hereIs: (i) => `Here is the ${ORDINAL[i]} place.`,
  roomBetween: (a, b) => `Here is the room, between ${a} and ${b}.`,
  roomInFront: (n) => `Here is the room, in front of ${n}.`,
  isInPlace: (n, i) => `${cap(n)} is in the ${ORDINAL[i]} place.`,

  // ---------- Waiting (Eulentour r.werVor, r.stehtVor, r.ichVor)
  waiting: ['Waiting is not easy.', 'It will be our turn soon.'],
  relPlace: (dir) => side[dir],
  iAm: (dir) => `I am standing ${side[dir]}.`,
  isRel: (n, dir) => `${cap(n)} is standing ${side[dir]}.`,

  // ---------- Moving up (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Look|Look}, the line is moving.', 'Now it goes faster.'],
  placeSay: (i) => `The ${ORDINAL[i]} place.`,
  youAreIn: (i) => `You are in the ${ORDINAL[i]} place now.`,

  // ---------- Sliding and going on (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: 'Now it is your turn.',
  myTurn: 'My turn!',
  moveOn: [
    [['a', 'That was fast.'], ['b?', 'Again!'], ['p', 'Can we come back tomorrow?'], ['a', 'Yes. Come, we go back over the bridge.']],
    [['a', 'Everybody had a turn.'], ['p', 'Shall we go back?'], ['a', 'Yes. Back over the bridge.']],
  ],
};
