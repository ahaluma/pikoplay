// Shall we go out again? From Eulentour's home (z.raus, z.rausJa, z.bleiben, z.heim, z.bisMorgenGast,
// z.bisMorgen). The same keys as out-lines/de.js. The ask to the child is the same in every group.
export default {
  ask: ['Shall we go out again?', 'Do we go outside once more?'],
  // What the child taps, its character says.
  yes: 'Yes.',
  no: 'No.',
  goOut: ['Then let us go back to the crossroads.', 'All right. Back to the signpost.'],
  stay: ['Then we will stay at home.', 'All right, then we stay here.'],
  guestGoes: ['Then I will go home now.', 'Then I am off home now.'],
  getHome: ['Get home safely.', 'Bye! Get home safely.'],
  sleep: {
    little: ['I will sleep now. See you tomorrow.', 'I am off to bed. See you tomorrow.'],
    middle: ['I will have a good sleep now. See you tomorrow.', 'I will fly to my treehouse now. See you tomorrow.'],
    big: ['I will have a long, good sleep now. See you tomorrow.', 'I will fly to my treehouse and sleep now. See you tomorrow.'],
  },
};
