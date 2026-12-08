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
    [['a', 'Good morning!'], ['p', 'Are we going on an outing today?'], ['a', 'Yes. I am looking forward to it.']],
    [['a', 'Good morning! The sun is already shining.'], ['b?', 'It is going to be a lovely day.'], ['p', 'Where shall we go?']],
    [['a', 'There is the signpost already.'], ['p', 'Is this where our outing starts?'], ['a', 'Yes, right here.']],
  ],
  // The guest has been waiting on the bench (Eulentour gast.*).
  guestWaiting: [
    [['guest', 'I have been waiting for you.'], ['a', 'Good morning, {guest}. Come with us.']],
    [['a', 'Look, {guest} is sitting there.'], ['guest', 'May I come along?'], ['a', 'Yes, of course.']],
    [['p', 'Is that {guest} on the bench?'], ['guest', 'Good morning! I am coming with you today.']],
  ],
  // Why we count: who is coming along today.
  whyCount: {
    little: ['Who is here today?', 'Everybody is here.'],
    middle: ['Let us see who is coming along today.', 'Everybody is here now.'],
    big: ['Let us see who is coming along on our outing today.', 'Everybody is here now. What a nice group.'],
  },
  // Somebody passing by.
  someoneComing: { little: ['{Look|Look}, somebody is coming!', 'Who is that?'], middle: ['{Look|Look}, somebody is coming.', 'Somebody is coming along the path.'], big: ['{Look|Look}, somebody is coming along the path.', 'I can see somebody coming down the path.'] },
  joins: [
    [['visitor', 'Good morning, everybody!'], ['a', 'Good morning, {visitor}.'], ['visitor', 'May I walk with you for a bit?'], ['b?', 'Of course!']],
    [['visitor', 'Hello! Nice to see you all.'], ['p', 'Are you coming with us?'], ['visitor', 'Just for a little while.']],
    [['a', 'Hello, {visitor}!'], ['visitor', 'Hello! May I stand with you?'], ['b?', 'Yes, come and join us.']],
  ],
  biggerGroup: { little: ['Now we are more.', 'Our group is bigger.'], middle: ['Our group is getting bigger.', 'Now there are more of us.'], big: ['Our group is getting bigger. That makes the outing more fun.', 'Now there are more of us.'] },
  // Somebody counts us (Eulentour zaehlen.ich).
  letMeCount: { little: ['I will count us.', 'Is everybody here?'], middle: ['I will count us.', 'Let me see if everybody is here.'], big: ['I will count us, so we know everybody is here.', 'Let me check that everybody is here.'] },
  forgotMe: ['Right. I forgot to count myself.', 'Oh, I forgot myself!'],
  // Asking the way (Eulentour weg.*).
  lookingFor: (to) => (to === 'home' ? 'I am looking for the way home.' : `I am looking for the way ${to}.`),
  signShows: ['The signpost shows it.', 'Let us look at the signpost.'],
  wayGoes: (to, side) => `The way ${to} goes ${side}.`,
  toSide: (side) => `That way, to the ${side}.`,
  thereIs: (side) => `There is ${side}.`,
  thanks: ['Thank you. Now I know the way.', 'Thanks! Now I will not get lost.'],
  // Going on (Eulentour geht.*).
  mustGo: (to) => `I have to go on now, ${to}.`,
  bye: ['Bye!', 'See you!'],
  byeVisitor: (name) => `Bye, ${name}!`,
  asBefore: (n) => `One came, and one went. Now we are ${word(n, 'en')} again, as many as before.`,
  // Setting off.
  setOff: [
    [['a', 'Now we can go.'], ['p', 'Where are we going?'], ['b?', 'Come on, let us find out.']],
    [['p', 'Shall we go now?'], ['a', 'Yes, let us go!']],
    [['a', 'Everybody ready?'], ['p', 'Can we go now?'], ['a', 'Off we go!']],
  ],

  weAre: (n) => `We are ${word(n, 'en')}.`,
  areLeft: (n) => `${W(n)} ${n === 1 ? 'is' : 'are'} left.`,
  letUsCount: 'Let us count.',
  right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),
};
