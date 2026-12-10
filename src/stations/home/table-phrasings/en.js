// Laying the table's own wording of its questions, in English: are there enough chairs (the ladder of
// lay-table.js)? Eulentour's questions (saetze.en.js: t.stuehle, t.wieVieleStuehle) where they fit the rules.
export default {
  'N19:apply': {
    little: ['There are {n} plates and {m} chairs. How many chairs are missing?', 'How many chairs are missing here?'],
    middle: ['{n} plates, but only {m} chairs at the table. How many chairs are missing?', 'How many chairs are missing at the table?'],
    big: ['There are {n} plates and {m} chairs at the table. How many chairs are missing?', '{n} plates, but only {m} chairs at the table. How many are missing?'],
    school: ['There are {n} plates on the table, but only {m} chairs at it. How many are missing?', 'For {n} plates there are {m} chairs at the table. How many chairs are missing?'],
  },
  'N19:check': {
    little: ['{who} says {k} chairs are missing. Is that true?', '{who} thinks {k} chairs are missing. Is that true?'],
    middle: ['{n} plates, {m} chairs. {who} says {k} are missing. Is that true?', '{who} thinks {k} chairs are missing at the table. Is that true?'],
    big: ['There are {n} plates and {m} chairs. {who} says {k} chairs are missing. Is that true?', '{who} is sure {k} chairs are missing at the table. Is that true?'],
    school: ['For {n} plates there are {m} chairs. {who} says {k} are missing. Is that true?', '{who} claims {k} chairs are missing at the table. Is that true?'],
  },
  // A level down: the places without a chair are seen.
  'N15:recognize': {
    little: ['Some places have no chair. How many are missing?', 'How many places are missing a chair?'],
    middle: ['There are {n} places, and {m} have a chair. How many chairs are missing?', 'Look at the places without a chair. How many chairs are missing?'],
    big: ['There are {n} places at the table, and {m} have a chair. How many chairs are missing?', 'Look at the places without a chair. How many chairs are missing?'],
    school: ['{n} places at the table, {m} with a chair. How many chairs are missing?', 'Look at the places without a chair. How many chairs are missing?'],
  },
  'N4:do': {
    little: ["How many chairs are missing? Count the places without one. I'll count along.", "How many chairs are missing? Shall we count the empty places together? I'll count along."],
    middle: ["How many chairs are missing? Count the places without one. I'll count along.", "How many chairs are missing? Shall we count the empty places together? I'll count along."],
    big: ["How many chairs are missing? Count the places without one, one after the other. I'll count along.", "How many chairs are missing? You count the empty places, I'll count along."],
    school: ["How many chairs are missing? Count the places without a chair, one after the other. I'll count along.", "How many chairs are missing? You count the empty places, I'll count along."],
  },
};
