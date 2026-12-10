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
  get: ["I'll get the slats out.", "I'll open the box."],
  getMine: [[['p', 'Shall I get the slats out?'], ['a', 'Yes, please. Open the box.']]],

  // ---------- Sorting (Eulentour sort.*)
  muddled: ["The slats are all mixed up. We'll never find the right ones like this.", "What a mess. We can't find anything like this."],
  iSort: ["I'll put the same colours together.", "I'll sort them."],
  ownCloth: ['Every colour goes on its own cloth.', 'Each colour has its own cloth.'],
  // The result after sorting: every colour with its own.
  sorted: (cs) => `Now ${list(cs.map((c) => `${COLOUR[c]} is with ${COLOUR[c]}`))}.`,
  claimSorted: ["I think they're all sorted now.", "I think they're all on the right cloths now."],
  sortedSay: (yes) => (yes ? "Yes, they're sorted." : "I don't think they're sorted."),
  iSortRest: "I'll put the rest on their cloths.",
  takeCloths: ["I'll take the cloths to the railing.", "I'll carry the cloths over to the railing."],
  noticeCloth: (c, m) => [`There's a ${COLOUR[c]} one with the ${COLOUR[m]} ones!`, `Oh, a ${COLOUR[c]} one is lying with the ${COLOUR[m]} ones!`],
  lookCloths: ["Let's look at the cloths together.", 'Shall we look at the cloths together?'],
  toItsOwn: (c) => `The ${COLOUR[c]} one goes to the ${COLOUR[c]} ones.`,

  // ---------- The railing (Eulentour gel.*)
  plan: ["Here's the plan.", 'The plan is in the lid.'],
  planStops: 'The plan stops here.',
  noPlan: "There's no plan in the box today.",
  swapped: 'One slat is in the wrong place.',
  oneGap: 'One slat is missing in the row.',
  noneLeft: (c) => `There are no ${COLOUR[c]} ones left.`,
  takeOther: (c) => `Then we take ${COLOUR[c]} ones.`,
  whereWas: (old, c) => `${cap(COLOUR[c])} goes everywhere ${COLOUR[old]} was.`,
  planHere: (c) => `On the plan there's a ${COLOUR[c]} one here.`,
  then: (c) => `Then comes ${COLOUR[c]}.`,
  claimNext: (c) => `Next comes ${COLOUR[c]}. I'll put it in.`,
  claimWrong: "This one is wrong. I'll swap it.",
  claimLikePlan: 'Now it looks like the plan.',
  claimSame: (c) => `It's the same pattern, only ${COLOUR[c]}.`,
  colourSay: (c) => `${cap(COLOUR[c])}.`,
  thisOne: 'This one.',
  fits: 'That one fits.',
  takeAnother: "I'll take another one.",
  swapThis: 'We need to swap this one.',
  rest: "I'll put the others in.",
  goes: (cs) => `${cap(cs.map((c) => COLOUR[c]).join(', '))}.`,
  likePlan: 'Now it looks like the plan.',
  whole: 'The railing is whole again.',
  iPutIn: "I'll put them in.",

  // ---------- Piko as teacher: trying out and saying the colours together (plans/brook-teacher-report.md)
  fetchNext: ["I'll get the next slat.", "I'll fetch the next slat."],
  endFirst: ['We put the last slat in first. It holds the railing at the post.', 'The last slat goes in first. It holds the railing at the post.'],
  iSwap: ["I'll swap it.", "I'll swap that one."],
  noticePlan: ["Here it's different from the plan.", "Oh, here it's not like the plan."],
  noticeRow: ["Something's not right here.", "Hm, something's not right here."],
  noticeTwo: ["Now there are two that don't fit!", "Oh, now two don't fit!"],
  sayTogether: ["Shall we say the colours together, from the left? You tap, and I'll say them with you.", "Let's say the colours together, from the left. You tap, and I'll say them with you."],
  outThis: 'This one comes out.',
  outThese: 'These come out.',
  fillAgain: ['Can you put slats into the gaps?', 'Will you fill the gaps?'],
  iHelp: ["I'll help.", "I'll help you."],
  mistakeMixed: ['Oh, I mixed them up.', 'Oops, I mixed them up.'],
  // The child's answer to the guest's claims, said by the player's character.
  likePlanSay: (yes) => (yes ? 'Yes, it looks like the plan.' : "I don't think it looks like the plan."),
  samePatternSay: (yes) => (yes ? "Yes, it's the same pattern." : "I don't think it's the same pattern."),
  nextSay: (yes, c) => (yes ? `Yes, ${COLOUR[c]} comes next.` : `I don't think ${COLOUR[c]} comes next.`),
  wrongSay: (yes) => (yes ? 'Yes, that one is wrong.' : "I don't think that one is wrong."),
  coreClaimSay: (yes) => (yes ? 'Yes, that comes again and again.' : "I don't think that comes again and again."),
  holdPlan: ["I'll hold the plan next to it. Look!", "Look, I'll hold the plan next to the railing."],
  pikoHoldsPlan: "I'll hold the plan under the railing.",
  // The bundles of spare slats for the next flood (P7).
  bundles: ["For the next flood we'll keep spare slats in the box, tied in bundles. One bundle should be the piece that comes again and again.", "Let's tie spare slats into bundles for the next flood. One bundle should be the piece that comes again and again."],
  layAlong: ["I'll lay it along the railing.", "I'll hold it along the railing."],
  noticeBundle: ["Here it doesn't fit.", "Oh, here it doesn't match."],
  layRight: "Let's lay this one along.",
  mistakeBundle: ['Oh, I tied the wrong one.', 'Oops, my bundle was the wrong one.'],
  // The wobbling slat (N11).
  knockTight: "I'll knock it tight.",
  countFromLeft: "Shall we count together, from the left? You tap, and I'll count along.",
  // The results, said after every answer.
  rowThen: (cs, c) => `${cap(cs.map((x) => COLOUR[x]).join(', '))}. Then comes ${COLOUR[c]}.`,
  atEnd: (cs, c) => `${cap(cs.map((x) => COLOUR[x]).join(', '))}. At the end comes ${COLOUR[c]}.`,
  rowFits: (cs) => `${cap(cs.map((x) => COLOUR[x]).join(', '))}. Now it fits.`,
  transferDone: (old, c) => `${cap(COLOUR[c])} goes everywhere ${COLOUR[old]} was. The same pattern.`,

  // ---------- Again and again (Eulentour gel.kern*)
  coreSay: (cs) => `${cap(list(cs.map((c) => COLOUR[c])))}.`,
  claimCore: (cs) => `I've tied one already. ${cap(list(cs.map((c) => COLOUR[c])))}, again and again.`,
  core: (cs) => (cs.length === 2
    ? `${cap(COLOUR[cs[0]])} and ${COLOUR[cs[1]]}. Then again ${COLOUR[cs[0]]} and ${COLOUR[cs[1]]}.`
    : `${cap(list(cs.map((c) => COLOUR[c])))}. Then it starts all over again.`),

  // ---------- The wobbling slat (Eulentour gel.wackelt, gel.ichTe, gel.te, gel.locker)
  feelsLoose: (i) => `Something wobbles when I lean on it. It's the ${ORDINAL[i]} slat from the left.`,
  thisOne: 'This one.',
  thisHolds: ["That one doesn't wobble.", 'That one holds.'],
  countOrdinal: (i) => `${cap(ORDINAL[i])}.`,
  wasLoose: (i) => `The ${ORDINAL[i]} one was loose. Now it holds.`,

  // ---------- The floor (Eulentour boden.*, hin.*)
  damageFloor: ["There's a hole in the floor.", 'Boards are missing in the floor.'],
  getBoards: ["I'll get the boards out.", "I'll open the box."],
  getBoardsMine: [[['p', 'Shall I get the boards out?'], ['a', 'Yes, please. Open the box.']]],
  twoBoards: ['This one is long, and this one is short.', 'Here are two boards.'],
  boardSay: (long) => (long ? 'The long one.' : 'The short one.'),
  tryIt: "I'll try it.",
  tooShort: "It's too short. It falls between the beams.",
  takeLong: "I'll take a long one.",
  oneWide: ['One board is this wide.', 'Look, one board is this wide.'],
  holeSay: (k) => (k === 1 ? 'One board.' : `${cap(NUMBER[k] ?? String(k))} boards.`),
  getN: (k) => `I'll get ${NUMBER[k] ?? k} ${k === 1 ? 'board' : 'boards'}.`,
  layIn: ['Can you put the boards into the hole?', 'Will you put them in?'],
  iLay: "I'll put them in.",
  fetchMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${NUMBER[k]} more.`),
  leftOverBoards: (k) => (k === 1 ? 'One board is left over. It goes back into the box.' : `${cap(NUMBER[k])} boards are left over. They go back into the box.`),
  holeFits: (n) => `${cap(NUMBER[n])} boards fit in.`,
  floorWhole: 'Now the floor is whole again.',
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  standOn: (i) => `I'm standing on the ${ORDINAL[i]} board.`,
  placeBoard: (i) => `the ${ORDINAL[i]} board`,
  thisBoard: 'This one.',
  countBoard: (i) => `${cap(ORDINAL[i])}.`,

  // Piko as teacher (plans/brook-teacher-report.md, section B).
  mustLie: ['A board has to lie on both beams, or it falls into the water.', 'A board must lie on both beams. Otherwise it falls into the water.'],
  fellIn: ["Oh, it fell into the water. I'll fish it out.", "Oops, it fell in. I'll fish it out."],
  reachesLong: 'The long one reaches across both beams.',
  needBoards: ["I'll get the boards. How many do I need?", "I'll fetch the boards. How many do I need?"],
  noticeHole: ["There's still a hole!", "Oh, there's still water there!"],
  noticeLeft: (k) => (k === 1 ? ['One board is left over.', "Oh, there's a board left over."] : [`${cap(NUMBER[k] ?? String(k))} boards are left over.`, `Oh, ${NUMBER[k] ?? k} boards are left over.`]),
  countHole: ["Let's count the places in the hole together.", 'Shall we count the places in the hole together?'],
  placesSay: (n) => `${cap(NUMBER[n])} places.`,
  hopIntro: ["I want to try the new boards. I'll hop to the last new one, one hop on every board.", "Let me try the new boards! I'll hop up to the last new one, one hop on each board."],
  hopN: (k) => (k === 1 ? "Then I'll hop once." : `Then I'll hop ${NUMBER[k] ?? k} times.`),
  notEnd: ["I'm not at the end yet.", "Hm, I'm not at the last new one yet."],
  tooFar: ["Oops, I've gone too far.", "Oops, I've hopped past the last new one."],
  countOn: "Shall we count on together, from the old boards? You tap, and I'll count along.",
  hopsResult: (n, k, t) => `${cap(NUMBER[n])} and ${NUMBER[k]} more. ${cap(NUMBER[t])} boards, ${NUMBER[t]} hops.`,
  mustHold: ['Every new board has to hold before we all go across.', 'Before we all go across, every new board has to hold.'],
  notTried: (i) => [`And the ${ORDINAL[i]} one? Nobody has tried it yet.`, `Nobody has stood on the ${ORDINAL[i]} one yet.`],
  countBoardsLeft: "Shall we count the boards together, from the left? You tap, and I'll count along.",
  boardHolds: (i) => `The ${ORDINAL[i]} board. It holds.`,

  // ---------- Across (Eulentour hin.*, weiter.*)
  holds: ['The bridge holds.', "It doesn't wobble any more."],
  moveOn: [
    [['a', 'We did it together.'], ['b?', 'Yes. The bridge is whole again.'], ['p', 'Shall we walk across it?'], ['a', 'Come on.']],
    [['a', 'The box stays here, for next time.'], ['p', 'Can we step onto it now?'], ['a', 'Yes, come on.']],
  ],
  // The playground lies behind the bridge. Today they go back to the signpost.
  goBack: [
    [['p', 'Do we go on to the playground now?'], ['a', "Fixing it took a long time. Let's go back to the signpost first."], ['b?', 'The way to the playground is open again now.']],
    [['a', 'Now everybody can get to the playground again.'], ['p', 'And where do we go?'], ['a', "Back to the signpost. Then we'll see."]],
  ],

};
