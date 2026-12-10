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
  meSay: 'Me.',
  nameSay: (n) => `${cap(n)}.`,
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),

  // ---------- Who is first (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Look|Look} how many want to slide.', "There's a line on the steps."],

  // ---------- Some come, some go (Eulentour r.kommen*, r.gehen*, r.jetzt, r.noch)
  moreCome: ['{Look|Look}, more children are coming.', 'Here come more children.'],
  moreComeOne: ['{Look|Look}, one more child is coming.', 'Here comes one more child.'],
  nowWaiting: (n) => `Now ${NUMBER[n]} are waiting.`,
  calledHome: ['Somebody is calling. Some have to go home.', "It's time for some of them to go home."],
  calledHomeOne: ['Somebody is calling. One child has to go home.', "It's time for one of them to go home."],
  bye: ['Bye!', 'See you tomorrow!'],

  // ---------- Joining the line (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.hierStelle)
  weJoin: ["Now let's get in line too.", "Let's line up too."],
  comeHere: ["Come, there's room here.", 'You can stand here.'],
  standHere: 'Here.',
  placeName: (i) => `the ${ORDINAL[i]} place`,
  inFrontOf: (n) => `in front of ${n}`,
  between: (a, b) => `between ${a} and ${b}`,
  hereIs: (i) => `Here's the ${ORDINAL[i]} place.`,
  roomBetween: (a, b) => `There's room here, between ${a} and ${b}.`,
  roomInFront: (n) => `There's room here, in front of ${n}.`,
  isInPlace: (n, i) => `${cap(n)} is in the ${ORDINAL[i]} place.`,

  // ---------- Waiting (Eulentour r.werVor, r.stehtVor, r.ichVor)
  waiting: ['Waiting is hard.', 'It will be our turn soon.'],
  relPlace: (dir) => side[dir],

  // ---------- Moving up (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Look|Look}, the line is moving.', 'Now it goes faster.'],

  // ---------- Sliding and going on (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: "Now it's your turn.",
  myTurn: 'My turn!',

  // ---------- Piko as teacher, the slide's first part (plans/playground-teacher-report.md, A1 to A6)
  matsWhy: ['{Look|Look}, there are mats in the box. On a mat you slide much faster.', 'Today everybody slides on a mat. They are in the box by the ladder.'],
  callFirst: ["Who goes first? I'll call them.", "Who's first? I'll call them."],
  yourTurnName: (n) => `Your turn, ${String(n).replace(/^the /, '')}!`,
  stillAbove: (n) => `Oh, there's still somebody above ${n}.`,
  firstWas: (n) => `${cap(n)} was right at the top. ${cap(n)} was first.`,
  getMats: ["I'll get the mats. How many do I need?", "I'll get the mats. But how many?"],
  matsAll: (k) => (k === 0 ? 'Then we need no mats.' : k === 1 ? 'Then we need one mat.' : `Then we need ${NUMBER[k]} mats.`),
  takeBack: (d) => (d === 1 ? "Then one is too many. I'll take it back." : `Then ${NUMBER[d]} are too many. I'll take them back.`),
  needsMatToo: ['The new child needs a mat too.', 'We need a mat for the new child too.'],
  matsN: (k) => (k === 1 ? "Then I'll get one." : `Then I'll get ${NUMBER[k]}.`),
  noMat: (n) => `${cap(n)} has no mat yet.`,
  matsLeft: (d) => (d === 1 ? 'One mat is left over.' : `${cap(NUMBER[d])} mats are left over.`),
  countOnFrom: (m) => `Shall we count together? ${cap(NUMBER[m])} ${m === 1 ? 'was' : 'were'} waiting already.`,
  fetchMat: (d) => (d === 1 ? "I'll get one more." : `I'll get ${NUMBER[d]} more.`),
  matsBack: (d) => (d === 1 ? "I'll put it back." : "I'll put them back."),
  matsResult: (n) => (n === 1 ? 'One child, one mat.' : `${cap(NUMBER[n])} children, ${NUMBER[n]} mats.`),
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

  // ---------- The short frame (the flow of 10 December 2026)
  arriveSlide: ["There's the slide.", 'Look, there is the slide.'],
  goOn: ["Let's go.", "Come on, let's go."],

  // ---------- Mats for the line as a ladder (plans/hauptaufgabe-stufen-konzept.md, src/stations/one-each.js): the
  // child puts the mats by the box, then each child takes one. Never "you did …": the guest speaks of itself.
  matsLadder: {
    problem: ['Every child in the line needs a mat.', 'Everybody in the line should have a mat, one each.'],
    askGuest: (g) => [`${g}, can you get the mats out of the box?`, `${g}, would you put the mats out by the box?`],
    guestUnsure: ['How many, though? I need to know how many children are in the line.', "Hmm, how many children are there? Otherwise I don't know how many mats."],
    tryFirst: ["I'll put some mats out.", "I'll get some mats out of the box."],
    claimEnough: ["I think that's enough.", 'That should be enough for all of them.'],
    right: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
    noticeSeveral: (k) => `${cap(NUMBER[k])} have no mat yet.`,
    noticeLeft: (k) => (k === 1 ? "Oh, there's still a mat lying there." : `Oh, there are still ${NUMBER[k]} mats lying there.`),
    fits: ['Now every child has a mat.', 'Everybody is holding a mat.'],
    mistake: { guessed: ["Oh, that wasn't enough after all.", 'Oops, I only guessed.'], miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'] },
    hintHowMany: ["I'd need to know how many children there are first.", 'How many children are there, anyway?'],
    hintCount: ["Now I don't know how many there are.", "Now I'm all mixed up. How many are there?"],
    hintEach: ["Who has a mat already, and who hasn't?", 'Which child has got one already?'],
    eachTogether: ["Come on, let's take each child a mat. One for this one, one for that one.", "Let's give each child a mat. One for this one, one for that one."],
    total: (n) => (n === 1 ? 'One child.' : `${cap(NUMBER[n])} children.`),
    needN: (n) => (n === 1 ? 'One child, so we need one mat.' : `${cap(NUMBER[n])} children, so we need ${NUMBER[n]} mats.`),
    addN: (k) => (k === 1 ? "Then I'll put one more out." : `Then I'll put ${NUMBER[k]} more out.`),
    takeN: (k) => (k === 1 ? "Then I'll take one back." : `Then I'll take ${NUMBER[k]} back.`),
    putOutN: (n) => (n === 1 ? "Then I'll get one." : `Then I'll get ${NUMBER[n]}.`),
    putBack: (k) => (k === 1 ? "One is too many. I'll take it back." : `${cap(NUMBER[k])} are too many. I'll take them back.`),
    fetchMore: 'Can you get more mats out of the box?',
    getMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${NUMBER[k]} more.`),
    keepIt: "We'll keep it for later.",
  },
};
