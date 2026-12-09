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
  to: { home: 'home', pond: 'to the pond', playground: 'to the playground' },
  side: { left: 'left', right: 'right' },

  // ---------- The morning (Eulentour morgen.*)
  morning: [
    [['a', '{hello}'], ['p', 'Are we going on an outing today?'], ['a', "Yes. I can't wait!"]],
    [['a', '{hello} The sun is already shining.'], ['b?', "It's going to be a lovely day."], ['p', 'Where shall we go?']],
    [['a', "There's the signpost already."], ['p', 'Is this where our outing starts?'], ['a', 'Yes, right here.']],
  ],
  // The guest has been waiting on the bench (Eulentour gast.*).
  guestWaiting: [
    [['guest', '{hello} I have been waiting for you.'], ['a', '{hello} Come with us, {guest}.']],
    [['a', 'Look, {guest} is sitting there.'], ['guest', 'May I come along?'], ['a', 'Yes, of course.']],
    [['p', 'Is that {guest} on the bench?'], ['guest', "{hello} I'm coming with you today."]],
  ],
  // Somebody passing by.
  someoneComing: { little: ['{Look|Look}, somebody is coming!', 'Who is that?'], middle: ['{Look|Look}, somebody is coming.', 'Somebody is coming along the path.'], big: ['{Look|Look}, somebody is coming along the path.', 'I can see somebody coming down the path.'] },
  joins: [
    [['visitor', '{hello}'], ['a', '{hello} Nice to see you, {visitor}.'], ['visitor', 'May I walk with you for a bit?'], ['b?', 'Of course!']],
    [['visitor', '{hello} Nice to see you all.'], ['p', 'Are you coming with us?'], ['visitor', 'Just for a little while.']],
    [['a', '{hello} There is {visitor}.'], ['visitor', '{hello} May I stand with you?'], ['b?', 'Yes, come and join us.']],
  ],
  biggerGroup: { little: ['Now there are more of us.', 'Our group is bigger now.'], middle: ['Our group is getting bigger.', 'Now there are more of us.'], big: ['Our group is getting bigger. That makes the outing more fun.', 'Now there are more of us.'] },
  forgotMe: ['Oh, I forgot to count myself.', 'Oh no, I left myself out!'],
  // Asking the way (Eulentour weg.*).
  lookingFor: (to) => (to === 'home' ? "I'm looking for the way home." : `I'm looking for the way ${to}.`),
  signShows: ['The signpost shows it.', "Let's look at the signpost."],
  wayGoes: (to, side) => `The way ${to} goes ${side}.`,
  toSide: (side) => `That way, to the ${side}.`,
  thanks: ['Thank you. Now I know the way.', "Thanks! Now I won't get lost."],
  // Going on (Eulentour geht.*).
  mustGo: (to) => `I have to go on now, ${to}.`,
  bye: ['{bye}'],
  byeVisitor: (name) => `{bye} See you, ${name}.`,
  asBefore: (n) => `One came, and one went. Now there are ${word(n, 'en')} of us again, as many as before.`,

  weAre: (n) => (n === 1 ? 'There is one of us.' : `There are ${word(n, 'en')} of us.`),
  areLeft: (n) => `${W(n)} ${n === 1 ? 'is' : 'are'} left.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),

  // ---------- Pretzels for the way (plans/crossroads-teacher-report.md, A2 and A3): one for each of us.
  pretzels: ['I brought pretzels for the way. One for everybody.', "Look, pretzels for the way! There's one for each of us."],
  // The player's character brought them: it asks, a friend answers.
  pretzelsMine: [
    [['p', 'I brought pretzels for the way. Is there one for everybody?'], ['a', 'Yes, one for each of us.']],
    [['p', 'I brought some pretzels. Would everybody like one?'], ['a', 'Oh yes, one for each of us.']],
  ],
  // The guest hands them out.
  handOut: ["I'll hand them out. One for each of us.", "I'll give everybody one."],
  takeOut: (n) => (n === 1 ? "Then I'll take one out." : `Then I'll take ${word(n, 'en')} out.`),
  visitorToo: ['{visitor} would like a pretzel too.', '{visitor} gets a pretzel too.'],

  // ---------- Sun stickers from the guest (A4): one for each of us.
  stickers: ['I brought sun stickers for our outing! One for each of us.', 'Look, sun stickers! Everybody gets one.'],
  countFirst: ["I'll count us. Then I know how many to take off.", "I'll count us first."],
  claimUs: (n) => `There are ${word(n, 'en')} of us. So ${word(n, 'en')} stickers.`,
  stickOn: (n) => (n === 1 ? "I'll stick one on." : `I'll stick ${word(n, 'en')} on.`),

  // ---------- What the guest notices, and the result (the same sentence after every answer)
  noticeMine: { pretzel: ["Oh, I haven't got a pretzel!", "Oh, there's none for me!"], sticker: ["Oh, I haven't got a sticker!", "Oh, there's none for me!"] },
  noticeOther: { pretzel: (name) => `Oh, ${name} hasn't got a pretzel!`, sticker: (name) => `Oh, ${name} hasn't got a sticker!` },
  noticeSeveral: { pretzel: (k) => `Oh, ${word(k, 'en')} of us haven't got a pretzel!`, sticker: (k) => `Oh, ${word(k, 'en')} of us haven't got a sticker!` },
  noticeLeft: { pretzel: (k) => (k === 1 ? "There's a pretzel left over." : `There are ${word(k, 'en')} pretzels left over.`), sticker: (k) => (k === 1 ? "There's a sticker left over." : `There are ${word(k, 'en')} stickers left over.`) },
  putBack: { pretzel: (k) => (k === 1 ? 'It goes back in the bag.' : 'They go back in the bag.'), sticker: (k) => (k === 1 ? 'It goes back on the sheet.' : 'They go back on the sheet.') },
  oneMore: { pretzel: (k) => (k === 1 ? "I'll get one more." : `I'll get ${word(k, 'en')} more.`), sticker: (k) => (k === 1 ? "I'll take one more off." : `I'll take ${word(k, 'en')} more off.`) },
  result: { pretzel: (n) => `There are ${word(n, 'en')} of us, ${word(n, 'en')} pretzels.`, sticker: (n) => `There are ${word(n, 'en')} of us, ${word(n, 'en')} stickers.`, place: (n) => `There are ${word(n, 'en')} of us, ${word(n, 'en')} places.` },

  // ---------- The way (A5): the one passing by tries the way the child showed.
  signTo: { home: 'home', pond: 'to the pond', picnic: 'to the picnic meadow', playground: 'to the playground' },
  otherWay: (to) => `That way goes ${to}!`,
  lookAtSign: ["Let's look at the signpost together.", 'Shall we look at the signpost together?'],
  goThatWay: ["I'll go that way, then.", 'This way?'],
  stayLittle: ["I'll stay with you a little longer.", "I'll wait with you for a bit."],

  // ---------- The bench (A6): still wet with dew; the guest wipes one place dry for each of us.
  wetBench: ["The bench is still wet with dew. I'll wipe a place dry for each of us.", "Oh, the bench is all wet. I'll dry a place for each of us."],
  wipe: (n) => (n === 1 ? "Then I'll wipe one place dry." : `Then I'll wipe ${word(n, 'en')} places dry.`),
  sitDown: ["Let's sit down for a moment before we go.", "A little rest, then off we go."],
  noticeWetMine: ['Oh, my place is still wet!', "Brr, I'm sitting in the wet!"],
  noticeWet: (k) => (k === 1 ? 'Oh, one of us is sitting in the wet!' : `Oh, ${word(k, 'en')} of us are sitting in the wet!`),
  noticeDryLeft: (k) => (k === 1 ? "There's a dry place left over." : `There are ${word(k, 'en')} dry places left over.`),
  wipeMore: (k) => (k === 1 ? "I'll wipe one more." : `I'll wipe ${word(k, 'en')} more.`),
};
