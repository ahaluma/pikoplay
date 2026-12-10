// What the friends say at the crossroads, in English (docs/languages.md). The same keys in every language; a
// test checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only
// when there is one), 'p' the player's character (it only asks), 'guest' and 'visitor' by their role.
// {guest} and {visitor} are their names, {to} where the visitor is going; {Look|Look} the form for one
// listener or several.
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'en'); return w.charAt(0).toUpperCase() + w.slice(1); };

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'friends', singular: { friends: '1 friend' }, figure: 'us', place: 'here' },
  // How the friends call each other: "Good morning, Bear."
  call: (name) => name.replace(/^the /, '').replace(/^./, (c) => c.toUpperCase()),
  // Where somebody passing by is going.
  to: { home: 'home', pond: 'to the pond', playground: 'to the playground', mill: 'to the mill' },
  side: { left: 'left', right: 'right' },

  // ---------- The frame: the guest gets up from the bench and says one line; one line before we set off.
  goodMorning: ['{hello} There you are.', "{hello} I've been waiting for you.", "{hello} I'm coming with you today."],
  closing: ['Then off we go.', 'Now our outing can begin.', 'Off we go. Where shall we go today?'],

  // ---------- Somebody passing by (Eulentour kommt.*, geht.*)
  someoneComing: { little: ['{Look|Look}, somebody is coming!', 'Who is that?'], middle: ['{Look|Look}, somebody is coming.', 'Somebody is coming along the path.'], big: ['{Look|Look}, somebody is coming along the path.', 'I can see somebody coming down the path.'] },
  joins: [
    [['visitor', '{hello}'], ['a', '{hello} Nice to see you, {visitor}.'], ['visitor', 'May I walk with you for a bit?'], ['b?', 'Of course!']],
    [['visitor', '{hello} Nice to see you all.'], ['p', 'Are you coming with us?'], ['visitor', 'Just for a little while.']],
    [['a', '{hello} There is {visitor}.'], ['visitor', '{hello} May I walk with you for a bit?'], ['b?', 'Yes, come along.']],
  ],
  visitorToo: ['{visitor} would like a pretzel too.', '{visitor} should get a pretzel too.'],
  // The player's character asks (a story question).
  enoughStill: ['Are there enough pretzels?', 'Do we still have enough pretzels?'],
  mustGo: (to) => `I have to go on now, ${to}.`,
  bye: ['{bye}'],
  byeVisitor: (name) => `{bye} See you, ${name}.`,
  asBefore: (n) => `One came, and one went. Now there are ${word(n, 'en')} of us again, as many as before.`,

  weAre: (n) => (n === 1 ? 'There is one of us.' : `There are ${word(n, 'en')} of us.`),
  areLeft: (n) => `${W(n)} ${n === 1 ? 'is' : 'are'} left.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),

  // ---------- Pretzels for the way (1a, 1b): one for each of us.
  pretzels: ['I brought pretzels for the way. One for everybody.', "Look, pretzels for the way! There's one for each of us."],
  // The player's character brought them: it asks, a friend answers.
  pretzelsMine: [
    [['p', 'I brought pretzels for the way. Is there one for everybody?'], ['a', 'Yes, one for each of us.']],
    [['p', 'I brought some pretzels. Would everybody like one?'], ['a', 'Oh yes, one for each of us.']],
  ],
  // Piko gives the guest the job; the guest does not know how many to take out and asks the child.
  howManyOut: ['Sure. But how many shall I take out?', 'Okay. But how many do I take out?'],
  takeOut: (n) => (n === 1 ? "Then I'll take one out." : `Then I'll take ${word(n, 'en')} out.`),
  // The guest counts us first, and may forget itself.

  // ---------- What the guest notices, and the result (the same sentence after every answer)
  noticeMine: ["Oh, I haven't got a pretzel!", "Oh, there's none for me!"],
  noticeOther: (name) => `Oh, ${name} hasn't got a pretzel!`,
  noticeSeveral: (k) => `Oh, ${word(k, 'en')} of us haven't got a pretzel!`,
  noticeLeft: (k) => (k === 1 ? "There's a pretzel left over." : `There are ${word(k, 'en')} pretzels left over.`),
  putBack: (k) => (k === 1 ? 'It goes back in the bag.' : 'They go back in the bag.'),
  oneMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${word(k, 'en')} more.`),
  result: (n, left) => `There are ${word(n, 'en')} of us, ${word(n, 'en')} pretzels. ${left === 0 ? 'The bag is empty now.' : left === 1 ? 'One stays in the bag.' : `${W(left)} stay in the bag.`}`,
  // ---------- The ladder (plans/hauptaufgabe-stufen-konzept.md): pretzels on the bench, then everybody takes one.
  // On the way down the guest says what it needs, out of its own need.
  problem: ['Everybody should get a pretzel.', 'One pretzel for each of us.'],
  askGuest: (g) => [`${g}, will you put the pretzels on the bench?`, `${g}, would you put the pretzels out on the bench?`],
  tryFirst: ["I'll put some pretzels on the bench.", "I'll just put a few pretzels out."],
  claimEnough: ["That's enough for all of us.", "I think that's enough for us."],
  fits: ['Now everybody has one.', 'Yum, one for each of us.'],
  mistake: { guessed: ["Oh, that wasn't enough after all.", 'Oops, I only guessed.'], miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'] },
  hintHowMany: ['How many do I have to put out?', 'How many of us are there, anyway?'],
  hintCount: ["Now I don't know how many of us there are.", "Now I'm all mixed up. How many of us are there?"],
  hintEach: ["Who has one already, and who hasn't?", 'Who has got a pretzel already?'],
  eachTogether: ["Come on, let's give everybody their pretzel. {@a}One for this one, {@b}one for that one.", 'Everybody gets their pretzel. One after the other.'],
  needN: (n) => `There are ${word(n, 'en')} of us, so we need ${word(n, 'en')} pretzels.`,
  addN: (k) => (k === 1 ? "Then I'll put one more out." : `Then I'll put ${word(k, 'en')} more out.`),
  takeN: (k) => (k === 1 ? "Then I'll put one back in the bag." : `Then I'll put ${word(k, 'en')} back in the bag.`),
  putOutN: (n) => (n === 1 ? "Then I'll put one out." : `Then I'll put ${word(n, 'en')} out.`),
  fetchMore: ['Can you put more pretzels out?', 'Will you get more pretzels from the bag?'],
  keepIt: ["We'll keep it for later.", 'That one goes back in the bag for later.'],

  // ---------- The way to the mill (1c): the hiker tries the way the child showed.
  lookingFor: (to) => `{hello} I'm looking for the way ${to}.`,
  wayGoes: (to, side) => `The way ${to} goes ${side}.`,
  toSide: (side) => `That way, to the ${side}.`,
  goThatWay: ["I'll go that way, then.", 'This way?'],
  signTo: { home: 'home', pond: 'to the pond', picnic: 'to the picnic meadow', playground: 'to the playground' },
  otherWay: (to) => `That way goes ${to}!`,
  signPoints: ['The sign is pointing somewhere, though.', 'Look, the sign points one way.'],
  sameWay: ['Look at the arrow. Which way goes the same way?', 'The arrow points one way. Which path goes the same way?'],
  millThere: ['Oh, there is the mill back there!', 'Now I can see the mill!'],
  lookAtSign: ["Let's look at the signpost together.", 'Shall we look at the signpost together?'],
  seeMill: ['You can already see the mill back there.', "There's the mill, far back there."],
  thanks: ['Thank you. Now I know the way.', "Thanks! Now I won't get lost."],

  // ---------- The bench (1b): still wet with dew; the guest wipes one place dry for each of us.
  wetBench: ["The bench is still wet with dew. I'll wipe a place dry for each of us.", "Oh, the bench is all wet. I'll dry a place for each of us."],
  wipe: (n) => (n === 1 ? "Then I'll wipe one place dry." : `Then I'll wipe ${word(n, 'en')} places dry.`),
  sitDown: ["Let's sit down for a moment before we go.", 'A little rest, then off we go.'],
  noticeWetMine: ['Oh, my place is still wet!', "Brr, I'm sitting in the wet!"],
  noticeWet: (k) => (k === 1 ? 'Oh, one of us is sitting in the wet!' : `Oh, ${word(k, 'en')} of us are sitting in the wet!`),
  noticeDryLeft: (k) => (k === 1 ? "There's a dry place left over." : `There are ${word(k, 'en')} dry places left over.`),
  wipeMore: (k) => (k === 1 ? "I'll wipe one more." : `I'll wipe ${word(k, 'en')} more.`),
  resultPlace: (n) => `There are ${word(n, 'en')} of us, ${word(n, 'en')} places.`,
};
