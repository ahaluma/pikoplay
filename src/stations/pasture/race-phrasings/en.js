// The race's own wording of its questions, in English: the guest counts to the last stone and gets stuck, or counts
// the whole row and asks whether it was right.
export default {
  'N3:do': {
    little: ['What comes next?', 'And then? What comes next?'],
    middle: ['How does it go on? What comes next?', 'The count stopped. What comes next?'],
    big: ['We count to {n}. What comes next?', 'Up to {n}, and it stopped. Which number comes next?'],
    school: ['We count to {n}, and at the last stone it is go. Which number comes next?', 'The count stopped before {n}. Which number comes next?'],
  },
  'N3:check': {
    little: ['{who} counted. Is that right?', 'Did {who} count right?'],
    middle: ['{who} counted to {n}. Is that right?', 'Did {who} count right?'],
    big: ['{who} counted to {n}. Were the numbers in the right order?', 'Did {who} count right, up to {n}?'],
    school: ['{who} counted to {n}. Were all the numbers there, in the right order?', 'Did {who} say the numbers up to {n} in the right order?'],
  },
};
