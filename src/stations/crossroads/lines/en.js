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
  bye: ['{bye}'],
  byeVisitor: (name) => `{bye} See you, ${name}.`,
  weAre: (n) => (n === 1 ? 'There is one of us.' : `There are ${word(n, 'en')} of us.`),
  right: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),

  // ---------- Pretzels for the way (1a): how many are left in the bag for the way home?
  pretzels: ['I brought pretzels for the way.', 'Look, I brought pretzels for the way!'],
  // The player's character brought them: it asks, a friend answers.
  pretzelsMine: [
    [['p', 'I brought pretzels for the way. Are they for now or for later?'], ['a', 'Both! Some now, and some for the way home.']],
    [['p', 'I brought some pretzels. Shall we keep them for later?'], ['a', 'Some of them. A few we can eat now.']],
  ],
  pretzelsN: (n) => (n === 0 ? 'No pretzels.' : n === 1 ? 'One pretzel.' : `${W(n)} pretzels.`),
  // Food never lies on the bare bench: a cloth goes down first.
  cloth: ["Wait, a cloth goes down first. The bench is dirty.", "I'll spread a cloth first, so the pretzels stay clean."],
  forHome: ['Some now, and the rest for the way home.', 'We keep some for the way home.'],
  intoBag: ['Into the bag with them, then they stay fresh.', "They go into the bag. Then they won't get dry."],
  whoHungry: ['Who would like one now?', 'Who is hungry already?'],
  takeOne: ["I'll have one.", 'One for me, please.', "Mmm, I'll take one."],
  // The player's character asks the question of the story.
  enoughHome: ['Will there be some left for the way home?', 'Do we still have some for later?'],
  // The guest's claim, after shaking the bag.
  shakeBag: ["I'll give the bag a shake.", 'Let me feel the bag.'],
  claimLeft: (m) => (m === 0 ? "The bag is empty now." : m === 1 ? "There's one left in there." : `There are ${word(m, 'en')} left in there.`),
  // The ending: the bag is tipped out on the cloth.
  tipOut: ["I'll tip them out on the cloth.", "Let's tip out the bag."],
  soMany: (k) => (k === 1 ? "Oh, there's one!" : `Oh, there are ${word(k, 'en')}!`),
  onlyThere: (k) => (k === 0 ? "Oh, there aren't any." : k === 1 ? "Oh, there's only one." : `Oh, there are only ${word(k, 'en')}.`),
  mistake: ['Oh, I only guessed.', 'Oops, I felt wrong.'],
  // The level below: the guest puts the child's number into the bag.
  putIn: (k) => (k === 1 ? "Then I'll put one in the bag." : `Then I'll put ${word(k, 'en')} in the bag.`),
  stillHere: (k) => (k === 1 ? 'Oh, one is still lying here.' : `Oh, ${word(k, 'en')} are still lying here.`),
  hintCount: ["Now I don't know how many there are.", "Now I'm all mixed up."],
  // Piko brings it together, the same sentence whatever happened.
  result: (n, k, left) => `${W(n)} pretzels, ${word(k, 'en')} eaten, ${left === 1 ? 'one is' : `${word(left, 'en')} are`} still in the bag.`,
  wayHome: (left, us) => (left >= us ? 'Enough for each of us on the way home.' : left === 0 ? "We'll get more at the mill." : 'On the way home we share them.'),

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
};
