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
  // Piko invites the child to the treehouse (Eulentour js/stationen/kreuzung/saetze.en.js: bh.*).
  secret: {
    little: ['Wait. I have a secret.'],
    middle: ['Wait. I have one more secret.'],
    big: ['Wait. I have one more secret, and nobody else knows it.'],
    school: ['Wait. I have one more secret, and so far nobody knows it.'],
  },
  invite: ['Will you play with me in the treehouse?'],
  inviteYes: {
    little: ['Come with me. Behind the house.'],
    middle: ['Come with me. It is behind the house.'],
    big: ['Come with me. It is hidden behind the house.'],
    school: ['Come with me. It is hidden behind the house, well out of sight.'],
  },
  inviteNo: {
    little: ['Then tomorrow. See you tomorrow.'],
    middle: ['Then another time. See you tomorrow.'],
  },
};
