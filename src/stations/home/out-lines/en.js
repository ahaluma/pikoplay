// Shall we go out again? From Eulentour's home (z.raus, z.rausJa, z.bleiben, z.heim, z.bisMorgenGast,
// z.bisMorgen). The same keys as out-lines/de.js. The ask to the child is the same in every group.
export default {
  ask: ['Shall we go out again?', 'Shall we go outside one more time?'],
  // What the child taps, its character says.
  yes: 'Yes.',
  no: 'No.',
  goOut: ["Then let's go back to the crossroads.", "All right. Let's go back to the signpost."],
  stay: ["Then we'll stay at home.", 'All right, then we stay here.'],
  guestGoes: ["Then I'll go home now.", "I'm going home now. Bye!"],
  getHome: ['Get home safely.', 'Bye! Get home safely.'],
  sleep: {
    little: ["I'm going to sleep now. See you tomorrow.", "I'm off to bed. See you tomorrow."],
    middle: ["I'm going to have a good sleep now. See you tomorrow.", "I'll fly to my treehouse now. See you tomorrow."],
    big: ["I'm going to have a long, good sleep now. See you tomorrow.", "I'll fly to my treehouse and sleep now. See you tomorrow."],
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
    little: ["Come with me. It's behind the house."],
    middle: ["Come with me. It's behind the house."],
    big: ["Come with me. It's hidden behind the house."],
    school: ["Come with me. It's hidden behind the house, where nobody can see it."],
  },
  inviteNo: {
    little: ["Then let's play tomorrow. See you tomorrow."],
    middle: ["Then let's play another time. See you tomorrow."],
  },
};
