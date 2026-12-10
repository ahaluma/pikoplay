// The baking's own wording of its questions, in English: the recipe, the egg carton, the bowl. Eulentour's
// questions (saetze.en.js: b.holst, b.nochKarton, b.reichen, b.fehlen, b.zusammen, b.liegenNoch, ze.anders,
// b.wasSchwerer) where they fit the rules.
export default {
  'N8-same:apply': {
    little: ['One egg for each dot on the recipe. Get the eggs from the carton.', 'Each dot on the recipe is one egg. Get them from the carton.'],
    middle: ['One egg for each dot on the recipe. Get the eggs from the carton.', 'Each dot on the recipe is an egg. Can you get the eggs from the carton?'],
    big: ['Get eggs from the carton, one for each dot on the recipe.', 'Exactly one egg goes into the dough for each dot on the recipe. Can you get the eggs?'],
    school: ['Get the eggs from the carton: exactly one for each dot on the recipe.', 'The cake only works with exactly one egg for each dot. Can you get the eggs from the carton?'],
  },
  'N8-same:check': {
    little: ['{who} says the eggs are enough. Is that true?', '{who} thinks those are enough eggs. Is that true?'],
    middle: ['{who} says the eggs are enough for the recipe. Is that true?', '{who} thinks those are enough eggs. Is that true?'],
    big: ['{who} looks at the recipe and says the eggs are enough. Is that true?', '{who} is sure the eggs are enough for the recipe. Is that true?'],
    school: ['{who} claims the eggs on the table are just enough for the recipe. Is that true?', '{who} says there are enough eggs on the table for the recipe. Is that true?'],
  },
  'N4:do': {
    little: ["Shall we count the dots together, each one once? I'll count along.", "Count the dots on the recipe, each one only once. I'll count along."],
    middle: ["Shall we count the dots together, each one once? I'll count along.", "Count the dots on the recipe, each one only once. I'll count along."],
    big: ["Shall we count the dots together, each one once? You count, I'll count along.", "Count the dots on the recipe, each one only once. I'll count along."],
    school: ["Count the dots on the recipe in turn, each one exactly once. I'll count along.", "Shall we count the dots together? Each one exactly once, I'll count along."],
  },
  'N6:recognize': {
    little: ['How many dots are on the recipe?', 'How many dots do you see?'],
    middle: ['How many dots are on the recipe?', 'Look at the recipe. How many dots are there?'],
    big: ['Look at the recipe carefully. How many dots are there?', 'How many dots does the recipe have?'],
    school: ['Look at the recipe carefully. How many dots are drawn on it?', 'The eggs are drawn as dots on the recipe. How many dots are there?'],
  },
  'M6:check': {
    little: ['{who} tells us the order. Is that right?', 'Is the order {who} says right?'],
    middle: ['{who} says that order. Is that right?', 'Is the order right that {who} says?'],
    big: ['{who} is sure about the order. Is that right?', 'Listen to the order {who} says. Is that right?'],
    school: ['{who} explains the order like that. Is that right?', 'Is the order right, the way {who} says it?'],
  },
  'N20:apply': {
    little: ['Look at the number. How many {things} is that?', 'How many {things} do we need?'],
    middle: ['Look at the number. How many {things} is that?', 'There is a number. How many {things} do we need?'],
    big: ['Look at the number closely. How many {things} do we need?', 'There is a number on it. How many {things} does it say?'],
    school: ['Look closely at the number on it. How many {things} do we need?', 'The number tells us something. How many {things} do we need?'],
  },
  'M6:predict': {
    little: ['The eggs come first. What comes next?', 'First the eggs. And then what?'],
    middle: ['We get the eggs first. What comes next?', 'First the eggs. What do we do next?'],
    big: ['We get the eggs first. What do we do next?', 'The eggs come first. Which step comes next?'],
    school: ['We get the eggs first. Which step comes after that?', 'First we get the eggs. What do we do next?'],
  },
  'N8-same:recognize': {
    little: ['We need {n} {things}. Are there enough here?', 'Are the {things} enough?'],
    middle: ['The recipe needs {n}. Are there enough {things}?', 'We have {m}, and the recipe needs {n}. Is that enough?'],
    big: ['The recipe needs {n}, and we have {m}. Are there enough {things}?', 'We have {m} {things}. The recipe needs {n}. Is that enough?'],
    school: ['The recipe needs {n} {things}, and we have {m}. Are there enough?', 'We have {m} {things}, and the recipe needs {n}. Are they enough?'],
  },
  'N15:apply': {
    little: ['How many {things} are missing?', 'How many {things} are still missing?'],
    middle: ['The recipe needs {n}. How many {things} are missing?', 'We have {m}. How many {things} are missing?'],
    big: ['We have {m}, and the recipe needs {n}. How many are missing?', 'The recipe needs {n} {things}. How many are still missing?'],
    school: ['We have {m} {things}, and the recipe needs {n}. How many are missing?', 'The recipe needs {n} {things}, and we have {m}. How many are missing?'],
  },
  // One more egg from the new carton, one egg cracked: first one, later more (N16, N17 above).
};
