// Laying the table's own wording of its questions, in English: a plate for everybody (the ladder of
// src/stations/one-each.js), the chairs, the spoon. Eulentour's questions (saetze.en.js: t.holstTeller, t.stuehle,
// t.wieVieleStuehle) where they fit the rules.
export default {
  'N8-same:apply': {
    little: ['Each of us needs a plate. Put one out for each of us.', 'A plate for each of us. Put them on the dresser.'],
    middle: ['Each of us needs a plate. Put one out for each of us.', 'Our visitors are eating with us, and each of us needs a plate. Can you put them on the dresser?'],
    big: ['Put plates on the dresser, one for each of us.', 'We are all eating together, and each of us needs exactly one plate. Can you put them on the dresser?'],
    school: ['Put the plates on the dresser: each of us should get exactly one.', 'Each one who eats with us needs exactly one plate. Can you put them on the dresser?'],
  },
  'N8-same:check': {
    little: ['{who} says the plates are enough. Is that true?', '{who} thinks there are enough plates for everybody. Is that true?'],
    middle: ['{who} says the plates are enough for everybody. Is that true?', '{who} thinks those are enough plates. Is that true?'],
    big: ['{who} looks at the dresser and says the plates are enough. Is that true?', '{who} is sure the plates are enough for everybody. Is that true?'],
    school: ['{who} claims the plates on the dresser are enough for everybody at the table. Is that true?', '{who} says there are enough plates on the dresser for everybody. Is that true?'],
  },
  'N4:do': {
    little: ["Shall we count us together, each one once? I'll count along.", "Count all of us, each one only once. I'll count along."],
    middle: ["Shall we count us together, each one once, our visitors too? I'll count along.", "Count all of us, each one only once. I'll count along."],
    big: ["Shall we count us together, each one once? You count, I'll count along.", "Count each one in the room only once. I'll count along."],
    school: ["Count each one in the room in turn, exactly once. I'll count along.", "Shall we count us together? Each one exactly once, our visitors too. I'll count along."],
  },
  'N6:recognize': {
    little: ['How many of us are there?', 'How many are we now?'],
    middle: ['How many are we now, with our visitors?', 'Look carefully. How many of us are there?'],
    big: ['Our visitors are here. How many are we now?', 'Look around the room. How many of us are there?'],
    school: ['Look around the whole room. How many are we, with our visitors?', 'Our visitors have come too. How many are we?'],
  },
  'N19:apply': {
    little: ['There are {n} plates and {m} chairs. How many chairs are missing?', 'How many chairs are missing here?'],
    middle: ['{n} plates, but only {m} chairs at the table. How many chairs are missing?', 'How many chairs are missing at the table?'],
    big: ['There are {n} plates and {m} chairs at the table. How many chairs are missing?', '{n} plates, but only {m} chairs at the table. How many are missing?'],
    school: ['There are {n} plates on the table, but only {m} chairs at it. How many are missing?', 'For {n} plates there are {m} chairs at the table. How many chairs are missing?'],
  },
  'S3:do': {
    little: ['Put the {things} on the right of the plates.', 'Put the {things} next to the plates, on the right.'],
    middle: ['Can you put the {things} to the right of the plates?', 'Put the {things} down to the right of the plates, please.'],
    big: ['Can you put the {things} down to the right of the plates?', 'The {things} belong to the right of the plate. Can you put them there?'],
    school: ['The {things} belong to the right of the plate. Can you put them there?', 'Can you put the {things} to the right of the plates, as you see it?'],
  },
  'S3:check': {
    little: ['{who} says the {things} are all on the right of the plates. Is that true?', '{who} thinks the {things} are on the right of the plates. Is that true?'],
    middle: ['{who} says all the {things} are to the right of the plates. Is that true?', '{who} thinks all the {things} are to the right of the plates. Is that true?'],
    big: ['{who} put the {things} down and says they are all to the right of the plates. Is that true?', '{who} is sure all the {things} are to the right of the plates. Is that true?'],
    school: ['{who} put the {things} down and says they are all to the right of the plates. Is that true?', '{who} is sure that all the {things} are to the right of the plates. Is that true?'],
  },
};
