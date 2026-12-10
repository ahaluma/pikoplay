// What the friends say at the pond, in English (docs/languages.md). The same keys in every language; a test
// checks it. A line is a string, a function of numbers, a list (one is picked), a table by age group, or a
// conversation (see the story lines below).
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'en'); return w.charAt(0).toUpperCase() + w.slice(1); };
const en = (n, one, many) => `${word(n, 'en')} ${n === 1 ? one : many}`;
const En = (n, one, many) => `${W(n)} ${n === 1 ? one : many}`;

export default {
  // The words the questions fill in (src/play/visit.js, fill).
  words: {
    things: 'ducks',
    singular: { ducks: '1 duck', 'pieces of bread': '1 piece of bread', pieces: '1 piece' },
    figure: 'the ducks',
    place: 'on the pond',
    bread: (n) => (n === 1 ? 'piece of bread' : 'pieces of bread'),
    // What the ducks get: pieces of bread at the feeding, crumbs afterwards ({food} in the landing questions).
    food: { pieces: 'pieces of bread', crumbs: 'crumbs' },
  },
  // Why one piece each.
  onePieceEach: {
    little: ['One piece for each duck.', 'Each duck gets one piece.'],
    middle: ['Each duck should get one piece.', "One piece for every duck, that's fair."],
    big: ['Each duck should get one piece, or they start fighting over it.', 'One piece each. Otherwise the fast ones get it all.'],
    school: ['Each duck gets exactly one piece. Otherwise the fastest ducks gobble up everything.', "One piece per duck, that's the rule."],
  },
  // Opening the bag, when the question itself says why (one piece for each duck).
  breadTime: ['Now for the bread.', 'Time for the bread!', "Let's open the bag."],
  // After feeding.
  eaten: {
    little: ['Yum!', 'They like it!', 'All gone!'],
    middle: ['They like it.', 'Listen to them quacking!', '{@it}That one gobbled it right up.'],
    big: ['They like it. Listen to them quacking!', '{@it}That one gobbled it up in one go.', 'Now they are much happier.'],
  },
  ducks: (n) => `${En(n, 'duck', 'ducks')}.`,
  // ---------- Piko as teacher (decided 9 December 2026): the guest fetches, puts out and claims; it notices
  // what does not fit and names its own mistake afterwards; Piko says the result after every answer.
  // Piko says the problem and asks the guest to put the bread out. The guest does not know how many pieces.
  askGuest: (g) => [`${g}, can you put the bread on the board?`, `${g}, would you put the bread out on the board?`],
  guestUnsure: ['How many pieces, though? I need to know how many ducks there are.', "Hmm, how many ducks are there? Otherwise I don't know how much bread."],
  // The guest tries first: puts some bread out before anybody counted.
  tryFirst: ["I'll put some bread out.", "I'll just put some bread out."],
  // The guest notices what does not fit (an observation, never a verdict).
  noticeWaiting: (k) => (k === 1 ? ["{@it}That one hasn't got anything yet!", 'Oh, {@it}that duck got nothing!'] : ["{@it}Those ones haven't got anything yet!", 'Oh, {@it}some ducks got nothing!']),
  noticeLeft: (k) => (k === 1 ? ["Oh, there's a piece left over.", 'Look, one is still lying there.'] : [`Oh, there are ${word(k, 'en')} left over.`, `Look, ${word(k, 'en')} are still lying there.`]),
  // The guest names its own mistake, lightly, once the world has shown it.
  mistake: {
    miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'],
    guessed: ["Oh, that wasn't enough after all.", 'Oops, I only guessed.'],
    forgot: ['Oh, I forgot the ones under the water.', 'Oops, I forgot the divers.'],
    shared: ['Oh, I gave {@it}that one too many.', 'Oops, I shared it wrong.'],
  },
  putBack: (k) => (k === 1 ? "I'll put one back." : `I'll put ${word(k, 'en')} back.`),
  // The result, said after every answer: what is there, never about the child.
  result: (n, food) => `${En(n, 'duck', 'ducks')}, ${en(n, food === 'crumbs' ? 'crumb' : 'piece', food === 'crumbs' ? 'crumbs' : 'pieces')}. One for each.`,
  resultLeft: (n, food, k) => `${En(n, 'duck', 'ducks')}, ${en(n, food === 'crumbs' ? 'crumb' : 'piece', food === 'crumbs' ? 'crumbs' : 'pieces')}. ${W(k)} ${k === 1 ? 'is' : 'are'} left over.`,
  allBack: ['All back!', "They're all back up!"],
  topUnderAll: (m, k, n) => `${W(m)} on top, ${word(k, 'en')} under the water. ${En(n, 'duck', 'ducks')}.`,
  // Bread
  pieces: (n) => `${En(n, 'piece', 'pieces')}.`,
  putOutN: (n) => `I'll put out ${en(n, 'piece', 'pieces')}.`,
  // What the guest claims, said in its own words before it asks the child for help (docs/concept.md, "The story
  // comes first"). A claim may be wrong; nobody says so, the scene shows it.
  claimEnough: { little: ["That's enough.", "I think that's enough."], middle: ["I think that's enough.", 'That should be enough for all of them.'], big: ["I think that's enough. But I'm not quite sure.", 'That should be enough for all of them.'] },
  right: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  breadAndDucks: (b, n) => `${En(b, 'piece', 'pieces')}, and ${en(n, 'duck', 'ducks')}.`,
  feedNow: "Look, they're coming over to us. Now we can feed them.",
  keepIt: "We'll keep it for later.",
  // ---------- The ladder (plans/hauptaufgabe-stufen-konzept.md): what the guest says out of its own need when the
  // visit goes down, and what Piko suggests then. Never "you did …": the guest speaks of itself.
  hintHowMany: ["I'd need to know how many ducks there are first.", 'How many ducks are there, anyway?'],
  hintCount: ["Now I don't know how many there are.", "Now I'm all mixed up. How many are there?"],
  hintEach: ["Who has something already, and who hasn't?", 'Which duck has got something already?'],
  eachTogether: ["Come on, let's take each duck its piece. {@a}One for this one, {@b}one for that one.", "Let's give each duck its piece. {@a}One for this one, {@b}one for that one."],
  needN: (n) => (n === 1 ? 'One duck, so we need one piece.' : `${W(n)} ducks, so we need ${word(n, 'en')} pieces.`),
  addN: (k) => (k === 1 ? "Then I'll put one more out." : `Then I'll put ${word(k, 'en')} more out.`),
  takeN: (k) => (k === 1 ? "Then I'll take one away." : `Then I'll take ${word(k, 'en')} away.`),
  fetchMore: 'Can you get more bread from the bag?',
  getMore: (k) => `I'll get ${word(k, 'en')} more from the bag.`,
  // ---------- The frame of a short visit (the flow of 10 December 2026): one line on arrival, one to close.
  arrive: ['The ducks are here.', 'There are the ducks.', 'Oh, the ducks are already waiting.'],
  arriveDiving: ['Look, some ducks are diving for water plants.', 'Oh, the ducks are diving for food.'],
  arriveTwo: ['Only two ducks today.', 'Look, two ducks are waiting for us.'],
  closing: ["Let's pack up.", 'Bye, ducks!', "Let's go on."],
  // ---------- Ducks diving (dive-ducks.js): the rule, before any question.
  waitForAll: { little: ['We throw the bread when they are all up.', 'First they all come up. Then the bread.'], middle: ["We'll throw the bread when they're all back up.", "Let's wait until they're all on top. Then we throw the bread."], big: ["We'll throw the bread when they're all back up. Otherwise {@under}the ones down there miss out.", "Let's wait until they're all on top. Then every duck gets a piece."] },
  // The guest's claim: the ones on top only, or all of them.
  claimAll: (n) => `There are ${en(n, 'duck', 'ducks')}. I'll put out ${en(n, 'piece', 'pieces')}.`,
  // ---------- Two ducks share (share-crumbs.js).
  crumbWords: { things: 'crumbs', singular: { crumbs: '1 crumb' }, figure: 'the ducks' },
  crumbsLeft: ['There are still some crumbs in the bag.', 'Look, a few crumbs are left.'],
  guestShares: ["I'll share them out. {@a}One for you, {@b}one for you.", "I'll share them. {@a}One for this one, {@b}one for that one."],
  claimShared: ['Now both have the same.', 'There. Both got the same.'],
  noticeMore: ["Oh, {@more}that one's got more!", '{@fewer}That one keeps looking over at the other heap.'],
  shareAgain: ["Let's share them out again.", "Come on, let's start again from the beginning."],
  takeTurns: ['Taking turns: {@a}one for this one, {@b}one for that one.', '{@a}One for you, {@b}one for you, taking turns.'],
  firstRound: ["I'll start: {@a}one for this one, {@b}one for that one. Will you go on?", "I'll give the first round. Then it's you."],
  makeFair: ['Can you make it fair?', 'Can you make it the same for both?'],
  showGive: (k) => `{@from}This one gives one to {@to}that one. Now both have ${word(k, 'en')}.`,
  showBag: (k) => `{@it}This one goes back into the bag. Now both have ${word(k, 'en')}.`,
  sameTime: ['They both finished at the same time.', 'Both done at once!'],
  noCrumbs: ['{@it}That one has none.', '{@it}This one has nothing yet.'],
  crumbsN: (n) => `${En(n, 'crumb', 'crumbs')}.`,
  shareResult: (k, left) => `Two ducks, ${en(k, 'crumb', 'crumbs')} each.${left ? ` ${W(left)} ${left === 1 ? 'is' : 'are'} left over.` : ''}`,
};
