// What the friends say at the brook, in English (docs/languages.md). The same keys in every language; a test
// checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks). {Look|Look} the form for one listener or several.
const COLOUR = ['red', 'blue', 'yellow', 'purple'];
const ORDINAL = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const list = (cs) => (cs.length === 2 ? `${cs[0]} and ${cs[1]}` : `${cs.slice(0, -1).join(', ')} and ${cs.at(-1)}`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'slats', figure: 'us', place: 'in the railing', singular: { slats: '1 slat' } },
  // The floor's words (mend-floor.js).
  floorWords: { things: 'boards', figure: 'us', place: 'on the bridge', singular: { boards: '1 board' } },
  colour: (c) => COLOUR[c],
  ordinal: (i) => ORDINAL[i],

  // ---------- Arriving (Eulentour ankommen.*, schaden.*)
  arrive: [
    [['a', '{Look|Look}, the bridge is broken.'], ['b?', 'There was a big flood last night.'], ['p', 'How do we get across now?'], ['a', "Let's fix it. The bridge box is over there."]],
    [['a', 'Something is wrong with the bridge.'], ['b?', 'The water washed part of it away.'], ['p', 'Can we fix it?'], ['a', 'Yes. Everything we need is in the box.']],
  ],
  damage: ['Slats are missing in the railing.', 'There are gaps in the railing.'],
  // No slat is missing, but one stands in the wrong place.
  damageSwapped: ['The railing looks different from before.', 'The flood shook the railing.'],
  // Who gets the slats out of the box: it rotates. getMine: the player's character, which only asks.
  get: ['I will get the slats out.', 'I will open the box.'],
  getMine: [[['p', 'Shall I get the slats out?'], ['a', 'Yes, please. Open the box.']]],

  // ---------- Sorting (Eulentour sort.*)
  muddled: ['The slats are all mixed up. We will never find the right ones like this.', "What a mess. We can't find anything like this."],
  iSort: ['I will put the same colours together.', 'I will sort them.'],
  sorted: (c) => `Now the ${COLOUR[c]} ones are together.`,
  claimSorted: 'They are all sorted now.',
  toItsOwn: (c) => `The ${COLOUR[c]} one goes to the ${COLOUR[c]} ones.`,

  // ---------- The railing (Eulentour gel.*)
  plan: ['Here is the plan.', 'The plan is in the lid.'],
  planStops: 'The plan stops here.',
  noPlan: 'There is no plan in the box today.',
  swapped: 'One slat is in the wrong place.',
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
  swapThis: 'We need to swap this one.',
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
    : `${cap(list(cs.map((c) => COLOUR[c])))}. Then it starts all over again.`),

  // ---------- The wobbling slat (Eulentour gel.wackelt, gel.ichTe, gel.te, gel.locker)
  feelsLoose: (i) => `Something wobbles when I lean on it. It is the ${ORDINAL[i]} slat from the left.`,
  thisOne: 'This one.',
  thisHolds: 'This one holds.',
  countOrdinal: (i) => `${cap(ORDINAL[i])}.`,
  wasLoose: (i) => `The ${ORDINAL[i]} one was loose. Now it holds.`,

  // ---------- The floor (Eulentour boden.*, hin.*)
  damageFloor: ['There is a hole in the floor.', 'Boards are missing in the floor.'],
  getBoards: ['I will get the boards out.', 'I will open the box.'],
  getBoardsMine: [[['p', 'Shall I get the boards out?'], ['a', 'Yes, please. Open the box.']]],
  twoBoards: ['This one is long, and this one is short.', 'Here are two boards.'],
  boardSay: (long) => (long ? 'The long one.' : 'The short one.'),
  tryIt: 'I will try it.',
  reaches: 'It reaches across both beams.',
  tooShort: 'It is too short. It falls between the beams.',
  takeLong: 'I will take a long one.',
  oneWide: ['One board is this wide.', 'Look, one board is this wide.'],
  holeSay: (k) => (k === 1 ? 'One board.' : `${cap(NUMBER[k] ?? String(k))} boards.`),
  getN: (k) => `I will get ${NUMBER[k] ?? k} ${k === 1 ? 'board' : 'boards'}.`,
  layIn: ['Can you put the boards into the hole?', 'Will you put them in?'],
  iLay: "I'll put them in.",
  stillHole: 'There is still a hole.',
  fetchMore: (k) => (k === 1 ? 'I will get one more.' : `I will get ${NUMBER[k]} more.`),
  leftOverBoards: (k) => (k === 1 ? 'One board is left over. It goes back into the box.' : `${cap(NUMBER[k])} boards are left over. They go back into the box.`),
  holeFits: (n) => `${cap(NUMBER[n])} boards fit in.`,
  floorWhole: 'Now the floor is whole again.',
  upToHole: (n) => (n === 1 ? 'Before we added the new boards, there was one old board.' : `Before we added the new boards, there were ${NUMBER[n]} old boards.`),
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  togetherIs: (t) => `With the new ones, that makes ${NUMBER[t]} boards.`,
  standOn: (i) => `I am standing on the ${ORDINAL[i]} board.`,
  placeBoard: (i) => `the ${ORDINAL[i]} board`,
  thisBoard: 'This one.',
  countBoard: (i) => `${cap(ORDINAL[i])}.`,
  isBoard: (i) => `This is the ${ORDINAL[i]} board.`,

  // ---------- Across (Eulentour hin.*, weiter.*)
  holds: ['The bridge holds.', "It doesn't wobble any more."],
  moveOn: [
    [['a', 'We did it together.'], ['b?', 'Yes. The bridge is whole again.'], ['p', 'Shall we walk across it?'], ['a', 'Come on.']],
    [['a', 'The box stays here, for next time.'], ['p', 'Can we step onto it now?'], ['a', 'Yes, come on.']],
  ],
  // The playground lies behind the bridge. Today they go back to the signpost.
  goBack: [
    [['p', 'Do we go on to the playground now?'], ['a', "Fixing it took a long time. Let's go back to the signpost first."], ['b?', 'The way to the playground is open again now.']],
    [['a', 'Now everybody can get to the playground again.'], ['p', 'And where do we go?'], ['a', 'Back to the signpost. Then we will see.']],
  ],

  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),
};
