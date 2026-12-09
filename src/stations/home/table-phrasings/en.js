// Laying the table's own wording of its questions, in English: plates, chairs, the doorbell, sitting down, the
// cake. Eulentour's questions (saetze.en.js: t.holstTeller, t.stuehle, t.wieVieleStuehle, t.tellerJetzt,
// t.kommenNoch, t.gleich, t.wieVieleJeder) where they fit the rules.
export default {
  'N9-more:apply': {
    little: ['One more is here. How many {things} do we need now?', 'One more came. How many {things} do we need now?'],
    middle: ['One more has come. How many {things} do we need now?', 'Now one more is here. How many {things} do we need?'],
    big: ['One more has come along. How many {things} do we need now?', 'There is one more of us now. How many {things} do we need?'],
    school: ['One more person has come along. How many {things} do we need now?', 'Now there is one more of us than before. How many {things} do we need?'],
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
  'N5:do': {
    little: ['Get a plate for each of us, please.', 'Get a plate for each one at the table.'],
    middle: ['Can you get a plate for each of us?', 'Each one needs a plate. Can you get them?'],
    big: ['Can you get a plate for each one at the table?', 'Each one at the table needs a plate. Can you get them?'],
    school: ['Can you get exactly one plate for each one at the table?', 'Each one who eats with us needs a plate. Can you get them?'],
  },
  'N8-same:recognize': {
    little: ['Are there enough chairs here?', 'Are these chairs enough?'],
    middle: ['Are there enough chairs at the table?', 'Are there enough chairs for everybody at the table?'],
    big: ['Are there enough chairs at the table for all the plates?', 'Will the chairs at the table be enough for everybody?'],
    school: ['Compare the chairs at the table with the plates. Are there enough chairs?', 'Will the chairs be enough for everybody at the table?'],
  },
  'N19:apply': {
    little: ['There are {n} plates and {m} chairs. How many chairs are missing?', 'How many chairs are missing here?'],
    middle: ['{n} plates, but only {m} chairs at the table. How many chairs are missing?', 'How many chairs are missing at the table?'],
    big: ['There are {n} plates and {m} chairs at the table. How many chairs are missing?', '{n} plates, but only {m} chairs at the table. How many are missing?'],
    school: ['There are {n} plates on the table, but only {m} chairs at it. How many are missing?', 'For {n} plates there are {m} chairs at the table. How many chairs are missing?'],
  },
  'N16:apply': {
    little: ['There are {m} of us, and {k} more came. How many plates do we need?', 'There were {m} of us. {k} more came. How many plates do we need now?'],
    middle: ['There are {m} of us, and {k} more came in. How many plates do we need now?', '{m} of us, and {k} more came. How many plates do we need?'],
    big: ['There are {m} of us, and {k} more came in. How many plates do we need now?', 'There are {m} of us, and {k} more have come. How many plates do we need now?'],
    school: ['There are {m} of us at home, and {k} more came in. How many plates do we need now?', 'There were {m} of us, then {k} more came in. How many plates do we need now?'],
  },
  'N15:apply': {
    little: ['{m} are sitting already. How many are still coming?', '{m} are sitting at the table. How many are still coming?'],
    middle: ['{m} are sitting already. How many are still coming?', '{m} sit at the table already. How many are still coming?'],
    big: ['{m} are sitting at the table already. How many are still coming?', 'Look, {m} are sitting already. How many are still coming to the table?'],
    school: ['{m} are already sitting at the table. How many are still coming to the table?', 'There are {n} places, and {m} are sitting already. How many are still coming?'],
  },
  'N12:do': {
    little: ['Give each of us the same number of pieces.', 'Share out the pieces. Each one gets the same number.'],
    middle: ['Can you give each of us the same number?', 'Share the pieces: each one gets the same number.'],
    big: ['Can you share the pieces so each gets the same number?', 'Give each one the same number of pieces, please.'],
    school: ['Share the pieces fairly, so that each one gets the same number.', 'Can you share out the pieces so each of us has the same number?'],
  },
  'N12:apply': {
    little: ['There are {n} pieces for {m} of us. How many does each get?', 'How many pieces does each get?'],
    middle: ['{n} pieces for {m} of us. How many does each one get?', 'There are {n} pieces for {m} of us. How many does each get?'],
    big: ['{n} pieces for {m} of us. How many does each one get?', 'We share {n} pieces between {m} of us. How many does each get?'],
    school: ['We share {n} pieces fairly between {m}. How many does each one get?', 'There are {n} pieces for {m} of us. How many does each one get?'],
  },
};
