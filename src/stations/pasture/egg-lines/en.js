// What the friends and the farmer say at the hen house, in English (docs/languages.md). The hen house is new
// (plans/fehlende-faehigkeiten-bericht.md), so there is no Eulentour line to take over. The same keys as
// egg-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const eggs = (n) => (n === 1 ? 'one egg' : `${NUMBER[n]} eggs`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'eggs', figure: 'the hen', place: 'in the nest', singular: { eggs: '1 egg' } },
  things: { eggs: 'eggs' },
  numberSay: (n) => `${cap(NUMBER[n])}.`,

  // ---------- Arriving: the hens clucking, the farmer with his carton
  arrive: [
    [['a', 'Listen, the hens are clucking.'], ['p', 'Have they laid eggs?'], ['b?', "Let's go and see."]],
    [['a', 'Look, two nests by the shed.'], ['p', 'Are there eggs in them?'], ['a', "Let's have a look."]],
  ],
  farmerHello: (n) => [`My hens laid ${eggs(n)} today. Will you help me collect them?`, `Today there are ${eggs(n)}. Can you help me put them in the carton?`],
  henSits: ['One hen is still sitting on her nest.', 'But one hen is still sitting on her eggs.'],
  theseHere: (m) => (m === 1 ? 'One egg is lying here.' : `${cap(NUMBER[m])} eggs are lying here.`),
  intoCarton: ["I'll put these in the carton.", "These go in the carton first."],
  // ---------- How many under the hen (N14)?
  underSay: (n) => `${cap(NUMBER[n])} under the hen.`,
  claimUnder: (n) => [`There must be ${NUMBER[n]} under the hen.`, `I think ${NUMBER[n]} are under the hen.`],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  keepFree: (n) => (n === 1 ? "Then I'll keep one place free." : `Then I'll keep ${NUMBER[n]} places free.`),
  henUp: ['Up you get, little hen.', "Shoo, hen, let's see your eggs."],
  moreEggs: ['There are more eggs than places!', 'Oh, an egg has no place.'],
  emptyPlace: ['Oh, a place stays empty.', 'There are not enough eggs for the places.'],
  oopsVisible: ['Oh, I counted the ones here again.', 'Oops, those were the eggs in the other nest.'],
  oopsGuess: ['Oh, I just guessed.', 'Oops, I only guessed.'],
  // Levels down
  hintHen: ['I cannot see under the hen.', 'If only the hen would get up.'],
  hintCount: ['Now I do not know how many there are.', 'How many are there, anyway?'],
  inNestSay: (n) => `${cap(eggs(n))} in the nest.`,
  pikoCounts: ["I'll count them into the carton.", 'Let me count them into the carton.'],
  // Piko brings it together.
  result: (m, k) => `${cap(NUMBER[m])} and ${NUMBER[k]}, that is ${eggs(m + k)}.`,
  farmerThanks: ['Thank you! Now they are all safe.', 'Thank you, that was a big help.'],
  // ---------- Seven for a cake (N5 up to 10, up from 5)
  farmerCake: (n) => [`I want to bake a cake. I need ${eggs(n)}. Here is my basket from this week. Will you put ${NUMBER[n]} in the carton?`, `For a cake I need ${eggs(n)}. Can you put ${NUMBER[n]} from my basket in the carton?`],
  cakeMore: (n) => [`That is more than ${NUMBER[n]}, isn't it?`, `Hm, are those not too many for ${NUMBER[n]}?`],
  cakeFewer: (n) => [`Is that ${NUMBER[n]} already?`, `Hm, I think one is still missing for ${NUMBER[n]}.`],
  cakeFix: ["Then we'll put it right.", "Let's put it right."],
  cakeResult: (n) => `${cap(eggs(n))} for the cake.`,
  // ---------- How many more to make ten (G2, up from 6)
  tenIntro: (m) => [`This carton holds ten. ${cap(NUMBER[m])} are in.`, `My big carton holds ten eggs. ${cap(NUMBER[m])} are in it.`],
  moreSay: (n) => `${cap(NUMBER[n])} more.`,
  tenPuts: ["I'll put them in.", "I'll fill them in."],
  tenNoPlace: ['Oh, this egg has no place.', 'The carton is full, and I still have an egg.'],
  tenEmpty: ['Oh, there is still an empty place.', 'Hm, the carton is not full yet.'],
  tenResult: (m, k) => `${cap(NUMBER[m])} and ${NUMBER[k]}, that is ten.`,
  // ---------- Going on
  goodbye: [
    [['a', 'Bye, hens!'], ['p', 'Where are we going now?'], ['a', "Let's go on."]],
    [['a', 'Thank you for the eggs.'], ['p', 'Shall we go on?'], ['b?', 'Yes, come on.']],
  ],
};
