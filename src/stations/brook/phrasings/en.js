// The brook's own wording of its questions, in English: the wobbling slat is counted from the first one in
// the railing (content/model/phrasings.js has the shared wording, which speaks of a row of swimmers).
export default {
  // Two or three slats are missing: the shared wording speaks of one gap.
  'P2:do': {
    little: ['Which ones go in the gaps?', 'Look at the plan. Which ones?'],
    middle: ['Look at the plan. Which ones go in the gaps?', 'Can you mend it like the plan?'],
    big: ['Look at the plan. Which of the slats go into the gaps?', 'Can you put it back together like the plan?'],
    school: ['Compare with the plan. Which of the slats belong in the gaps?', 'Can you mend it so that it looks like the plan?'],
  },
  // The floor has a hole, not a gap.
  'M5:predict': {
    little: ['How many fit in?', 'How many will fit?'],
    middle: ['One is this wide. How many fit in?', 'How many will fit into the hole?'],
    big: ['One is this wide. How many will fit into the hole?', 'Before we lay them: how many will fit in?'],
    school: ['One of them is this wide. How many will fit into the hole?', 'Think before we lay them. How many will fit in?'],
  },
  // The new boards are lighter than the old ones.
  'N18:predict': {
    little: ['{n} old ones. {k} new ones. How many?', 'Already {n}. Then {k} new. How many?'],
    middle: ['{n} old boards were there. {k} new ones came. How many is that?', 'There were {n}, and {k} new ones came. How many now?'],
    big: ['{n} old boards were there already, and {k} new ones came. How many is that?', 'Count on from {n}: {k} new ones came. How many is that?'],
    school: ['There were {n} old boards already. Count on: {k} new ones came. How many is that?', 'Start at {n} and count on {k}. How many boards is that?'],
  },
  'N11:recognize': {
    little: ['One wobbles. From the first: which?', 'Which one wobbles? Start at the first.'],
    middle: ['One slat wobbles. Counting from the first, which one is it?', 'Count from the first slat. Which one wobbles?'],
    big: ['One of the slats wobbles. Counting from the first, which one is it?', 'Start counting at the first slat. Which one wobbles?'],
    school: ['One slat in the railing wobbles. Counting from the first, which one is it?', 'Count the slats from the first one. Which one wobbles?'],
  },
};
