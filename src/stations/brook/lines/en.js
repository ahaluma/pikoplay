// What the friends say at the brook, in English (docs/languages.md). The same keys in every language; a test
// checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks). {Look|Look} the form for one listener or several.
const COLOUR = ['red', 'blue', 'yellow', 'green'];
const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const list = (cs) => (cs.length === 2 ? `${cs[0]} and ${cs[1]}` : `${cs.slice(0, -1).join(', ')} and ${cs.at(-1)}`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'slats', figure: 'us', place: 'in the railing', singular: { slats: '1 slat' } },
  colour: (c) => COLOUR[c],
  ordinal: (i) => ORDINAL[i],

  // ---------- Arriving (Eulentour ankommen.*, schaden.*)
  arrive: [
    [['a', '{Look|Look}, the bridge is broken.'], ['b?', 'The flood was here in the night.'], ['p', 'How do we get across now?'], ['a', 'We mend it. The bridge box is over there.']],
    [['a', 'Something is missing on the bridge.'], ['b?', 'The water took it away.'], ['p', 'Can we mend it?'], ['a', 'Yes. Everything we need is in the box.']],
  ],
  damage: ['Slats are missing in the railing.', 'There are gaps in the railing.'],
  // Who gets the slats out of the box: it rotates. getMine: the player's character, which only asks.
  get: ['I will get the slats out.', 'I will open the box.'],
  getMine: [[['p', 'Shall I get the slats out?'], ['a', 'Yes, please. Here they are.']]],

  // ---------- Sorting (Eulentour sort.*)
  muddled: ['Everything is mixed up in the box. We will never find the right ones like this.', 'What a muddle. We cannot find any like this.'],
  iSort: ['I will put the same colours together.', 'I will sort them.'],
  sorted: (c) => `Now ${COLOUR[c]} lies with ${COLOUR[c]}.`,
  claimSorted: 'All sorted.',
  toItsOwn: (c) => `The ${COLOUR[c]} one goes to the ${COLOUR[c]} ones.`,

  // ---------- The railing (Eulentour gel.*)
  plan: ['Here is the plan.', 'The plan is in the lid.'],
  planStops: 'The plan stops here.',
  noPlan: 'There is no plan in the box today.',
  swapped: 'One slat is swapped.',
  oneGap: 'One slat is missing in the row.',
  noneLeft: (c) => `There are no ${COLOUR[c]} ones left.`,
  takeOther: (c) => `Then we take ${COLOUR[c]} ones.`,
  whereWas: (old, c) => `${cap(COLOUR[c])} goes everywhere ${COLOUR[old]} was.`,
  planHere: (c) => `On the plan there is a ${COLOUR[c]} one here.`,
  then: (c) => `Then comes ${COLOUR[c]}.`,
  claimNext: (c) => `Next comes ${COLOUR[c]}.`,
  claimWrong: 'This one is wrong.',
  claimLikePlan: 'Now it looks like the plan.',
  claimSame: (c) => `It is the same pattern, only ${COLOUR[c]}.`,
  colourSay: (c) => `${cap(COLOUR[c])}.`,
  thisOne: 'This one.',
  fits: 'That one fits.',
  takeAnother: 'I will take another one.',
  swapThis: 'We swap this one.',
  rest: 'I will put the others in.',
  goes: (cs) => `${cap(cs.map((c) => COLOUR[c]).join(', '))}.`,
  likePlan: 'Now it looks like the plan.',
  whole: 'The railing is whole again.',
  iPutIn: 'I will put them in.',

  // ---------- Again and again (Eulentour gel.kern*)
  coreSay: (cs) => `${cap(list(cs.map((c) => COLOUR[c])))}.`,
  claimCore: (cs) => `${cap(list(cs.map((c) => COLOUR[c])))}, again and again.`,
  core: (cs) => (cs.length === 2
    ? `${cap(COLOUR[cs[0]])} and ${COLOUR[cs[1]]}. Then again ${COLOUR[cs[0]]} and ${COLOUR[cs[1]]}.`
    : `${cap(list(cs.map((c) => COLOUR[c])))}. Then from the start again.`),

  // ---------- The wobbling slat (Eulentour gel.wackelt, gel.te, gel.locker)
  wobbles: 'One of them wobbles.',
  ordinalSay: (i) => `The ${ORDINAL[i]}.`,
  ordinalLabel: (i) => ORDINAL[i],
  countOrdinal: (i) => `${cap(ORDINAL[i])}.`,
  wasLoose: (i) => `The ${ORDINAL[i]} one was loose. Now it holds.`,

  // ---------- Across (Eulentour hin.*, weiter.*)
  holds: ['The bridge holds.', 'It does not wobble any more.'],
  moveOn: [
    [['a', 'We did it together.'], ['b?', 'Yes. The bridge is whole again.'], ['p', 'Shall we go across?'], ['a', 'Come on.']],
    [['a', 'The box stays here, for next time.'], ['p', 'Can we go across now?'], ['a', 'Yes, come on.']],
  ],

  right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),
};
