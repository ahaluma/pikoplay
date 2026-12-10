// What the friends say at the brook, in English (docs/languages.md). The same keys in every language; a test
// checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks). {Look|Look} the form for one listener or several.
const COLOUR = ['red', 'blue', 'yellow', 'purple'];
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const list = (cs) => (cs.length === 2 ? `${cs[0]} and ${cs[1]}` : `${cs.slice(0, -1).join(', ')} and ${cs.at(-1)}`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'slats', figure: 'us', place: 'in the railing', singular: { slats: '1 slat' } },
  // The floor's words (mend-floor.js).
  floorWords: { things: 'boards', figure: 'us', place: 'on the bridge', singular: { boards: '1 board' } },
  colour: (c) => COLOUR[c],

  // ---------- Arriving (Eulentour ankommen.*, schaden.*)
  damage: ['The flood took some slats away.', 'Oh, slats are missing in the railing.'],
  // No slat is missing, but one stands in the wrong place.
  damageSwapped: ['The railing looks different from before.', 'The flood shook the railing.'],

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
  claimWrong: "{@it}This one is wrong. I'll swap it.",
  claimLikePlan: 'Now it looks like the plan.',
  claimSame: (c) => `It's the same pattern, only ${COLOUR[c]}.`,
  colourSay: (c) => `${cap(COLOUR[c])}.`,
  thisOne: '{@it}This one.',
  fits: '{@it}That one fits.',
  swapThis: 'We need to swap {@it}this one.',
  rest: "I'll put the others in.",
  goes: (cs) => `${cap(cs.map((c) => COLOUR[c]).join(', '))}.`,
  likePlan: 'Now it looks like the plan.',
  whole: 'The railing is whole again.',
  iPutIn: "I'll put them in.",

  // ---------- Piko as teacher: trying out and saying the colours together (plans/brook-teacher-report.md)
  fetchNext: ["I'll get the next slat.", "I'll fetch the next slat."],
  endFirst: ['We put the last slat in first. It holds the railing at the post.', 'The last slat goes in first. It holds the railing at the post.'],
  iSwap: ["{@it}I'll swap it.", "I'll swap {@it}that one."],
  noticePlan: ["Here it's different from the plan.", "Oh, here it's not like the plan."],
  noticeRow: ["Something's not right here.", "Hm, something's not right here."],
  noticeTwo: ["Now there are two that don't fit!", "Oh, now two don't fit!"],
  sayTogether: ["Shall we say the colours together, from the left? You tap, and I'll say them with you.", "Let's say the colours together, from the left. You tap, and I'll say them with you."],
  outThis: '{@it}This one comes out.',
  outThese: '{@it}These come out.',
  // The help when a slat does not fit: how did it go, say the colours together, Piko puts in the first.
  howWasIt: ['How did it go again?', 'Hmm, how did it go again?'],
  iPutFirst: ["I'll put in the first slat.", "I'll start with the first slat."],
  yourNext: ['And you the next one.', 'Now you, the next one.'],
  fillAgain: ['Can you put slats into the gaps?', 'Will you fill the gaps?'],
  iHelp: ["I'll help.", "I'll help you."],
  mistakeMixed: ['Oh, I mixed them up.', 'Oops, I mixed them up.'],
  // The child's answer to the guest's claims, said by the player's character.
  likePlanSay: (yes) => (yes ? 'Yes, it looks like the plan.' : "I don't think it looks like the plan."),
  samePatternSay: (yes) => (yes ? "Yes, it's the same pattern." : "I don't think it's the same pattern."),
  nextSay: (yes, c) => (yes ? `Yes, ${COLOUR[c]} comes next.` : `I don't think ${COLOUR[c]} comes next.`),
  wrongSay: (yes) => (yes ? 'Yes, {@it}that one is wrong.' : "I don't think {@it}that one is wrong."),
  coreClaimSay: (yes) => (yes ? 'Yes, that comes again and again.' : "I don't think that comes again and again."),
  holdPlan: ["I'll hold the plan next to it. Look!", "Look, I'll hold the plan next to the railing."],
  pikoHoldsPlan: "I'll hold the plan under the railing.",
  // The bundles of spare slats for the next flood (P7).
  layAlong: ["I'll lay it along the railing.", "I'll hold it along the railing."],
  noticeBundle: ["Here it doesn't fit.", "Oh, here it doesn't match."],
  layRight: "Let's lay {@it}this one along.",
  mistakeBundle: ['Oh, I tied the wrong one.', 'Oops, my bundle was the wrong one.'],
  // The results, said after every answer.
  rowThen: (cs, c) => `${cap(cs.map((x) => COLOUR[x]).join(', '))}. Then comes ${COLOUR[c]}.`,
  atEnd: (cs, c) => `${cap(cs.map((x) => COLOUR[x]).join(', '))}. At the end comes ${COLOUR[c]}.`,
  rowFits: (cs) => `${cap(cs.map((x) => COLOUR[x]).join(', '))}. Now it fits.`,
  transferDone: (old, c) => `${cap(COLOUR[c])} goes everywhere ${COLOUR[old]} was. The same pattern.`,

  // ---------- Again and again (Eulentour gel.kern*)
  coreSay: (cs) => `${cap(list(cs.map((c) => COLOUR[c])))}.`,
  claimCore: (cs) => `I've tied one already. ${cap(list(cs.map((c) => COLOUR[c])))}, again and again.`,

  // ---------- The floor (Eulentour boden.*, hin.*)
  twoBoards: ['{@first}Here are {@second}two boards.'],
  boardSay: (long) => (long ? 'The long one.' : 'The short one.'),
  tryIt: "I'll try it.",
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

  // Piko as teacher (plans/brook-teacher-report.md, section B).
  mustLie: ['A board has to lie on both beams, or it falls into the water.', 'A board must lie on both beams. Otherwise it falls into the water.'],
  fellIn: ["Oh, it fell into the water. I'll fish it out.", "Oops, it fell in. I'll fish it out."],
  // The help when the short board was picked: on both beams, side by side, try the other one.
  bothBeams: ['The board has to lie on both beams.', 'Oh, it has to lie on both beams.'],
  sideBySide: ["I'll lay them side by side. Then you can see which is longer.", 'Look, side by side. One is longer.'],
  tryOther: ["Then let's try the other one.", "Now we'll take the other board."],
  reachesLong: 'The long one reaches across both beams.',
  needBoards: ["I'll get the boards. How many do I need?", "I'll fetch the boards. How many do I need?"],
  noticeHole: ["There's still a hole!", "Oh, there's still water there!"],
  noticeLeft: (k) => (k === 1 ? ['One board is left over.', "Oh, there's a board left over."] : [`${cap(NUMBER[k] ?? String(k))} boards are left over.`, `Oh, ${NUMBER[k] ?? k} boards are left over.`]),
  countHole: ["Let's count the places in the hole together.", 'Shall we count the places in the hole together?'],
  placesSay: (n) => `${cap(NUMBER[n])} places.`,


  // ---------- The short frame and station 7c (the flow of 10 December 2026)
  arriveFloor: ['Oh, the bridge has a hole.', 'Look, there is a hole in the bridge.'],
  holdsNow: ['Now it holds.', 'Now the bridge holds again.'],
  // "Long enough, and three boards. The hole is closed."
  floorResult: (n, long) => (long ? `Long enough, and ${NUMBER[n]} boards. The hole is closed.` : `${cap(NUMBER[n])} boards. The hole is closed.`),
  holdOn: ['Now we can hold on.', 'Now you can hold on again.'],
  damageLong: ['Oh, a long piece of the railing is missing.', 'The flood took a long piece of the railing.'],
  bundlesLong: ["Slat by slat takes too long. We'll always take a whole bundle out of the box.", "One slat at a time takes ages. Let's always take a whole bundle."],
  outAgain: ["I'll take those out again.", 'Those come out again.'],
  // "Red, blue, yellow, and again, and again. The railing is whole."
  bundleResult: (cs) => `${cap(list(cs.map((c) => COLOUR[c])))}, and again, and again. The railing is whole.`,
};
