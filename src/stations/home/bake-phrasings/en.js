// The baking's own wording of its questions, in English: the recipe, the egg carton, the bowl. Eulentour's
// questions (saetze.en.js: b.holst, b.nochKarton, b.reichen, b.fehlen, b.zusammen, b.liegenNoch, ze.anders,
// b.wasSchwerer) where they fit the rules.
export default {
  'M6:predict': {
    little: ['The eggs come first. What next?', 'Eggs first. And then what?'],
    middle: ['We get the eggs first. What comes next?', 'First the eggs. What do we do next?'],
    big: ['We get the eggs first. What do we do next?', 'The eggs come first. Which step comes next?'],
    school: ['We get the eggs first. Which step comes after that?', 'First we get the eggs. What do we do next?'],
  },
  'N5:do': {
    little: ['Take {n} {things} out, please.', 'Can you take out {n} {things}?'],
    middle: ['Can you take {n} {things} out of the carton?', 'We need {n} {things}. Can you take them out?'],
    big: ['The recipe needs {n} {things}. Can you take them out?', 'Can you take {n} {things} out of the carton for us?'],
    school: ['The recipe needs {n} {things}. Can you take them out of the carton?', 'Can you take exactly {n} {things} out of the carton?'],
  },
  'N6:recognize': {
    little: ['How many are still in it?', 'How many {things} are still there?'],
    middle: ['How many {things} are still in the carton?', 'Look at the carton. How many {things} are still in it?'],
    big: ['Look at the carton closely. How many {things} are still in it?', 'How many {things} are still in the carton now?'],
    school: ['Look closely at the carton. How many {things} are still in it?', 'Some {things} are gone. How many are still in the carton?'],
  },
  'N8-same:recognize': {
    little: ['{n} needed. Enough {things}?', 'Are the {things} enough?'],
    middle: ['The recipe needs {n}. Are there enough {things}?', 'We have {m}, the recipe needs {n}. Enough?'],
    big: ['The recipe needs {n}, and we have {m}. Are there enough {things}?', 'We have {m} {things}. The recipe needs {n}. Is that enough?'],
    school: ['The recipe needs {n} {things}, and we have {m}. Are there enough?', 'We have {m} {things}, and the recipe needs {n}. Are they enough?'],
  },
  'N15:apply': {
    little: ['How many {things} are missing?', 'How many are missing?'],
    middle: ['The recipe needs {n}. How many {things} are missing?', 'We have {m}. How many {things} are missing?'],
    big: ['We have {m}, and the recipe needs {n}. How many are missing?', 'The recipe needs {n} {things}. How many are still missing?'],
    school: ['We have {m} {things}, and the recipe needs {n}. How many are missing?', 'The recipe needs {n} {things}, and we have {m}. How many are missing?'],
  },
  'N16:apply': {
    little: ['{m} and {k} more. How many?', '{k} more {things}. How many now?'],
    middle: ['{m} {things} and {k} more. How many are there together?', 'We had {m}, and {k} more came. How many now?'],
    big: ['We had {m} {things}, and {k} more came from the fridge. How many now?', 'There are {m} {things} and {k} more. How many are there together?'],
    school: ['We had {m} {things}, then {k} more came. How many are there together?', 'From the new carton come {k} more {things}. How many are there together now?'],
  },
  'N17:apply': {
    little: ['{k} are in. How many still here?', 'How many are still lying here?'],
    middle: ['{k} are in the bowl. How many {things} are still lying there?', '{n} {things} were here. {k} are in. How many still lie there?'],
    big: ['There were {n} {things}, and {k} are in the bowl. How many are still lying there?', '{who} cracked {k} of the {n} {things}. How many are still lying there?'],
    school: ['Of the {n} {things}, {k} are in the bowl already. How many are still lying there?', 'There were {n} {things}. {k} are cracked. How many are still lying on the table?'],
  },
  'N14:do': {
    little: ['Take the {n} another way.', 'Can you do it another way?'],
    middle: ['Can you take {n} {things} from the cartons another way?', 'Take the {n} {things} from the two cartons another way.'],
    big: ['Can you take the {n} {things} from the two cartons another way?', 'Find another way to take {n} {things} from the two cartons.'],
    school: ['Can you take the {n} {things} from the two cartons in another way?', 'Find a different way to take {n} {things} from the two cartons.'],
  },
  'M3:recognize': {
    little: ['Which is heavier to carry?', 'Which one is heavier?'],
    middle: ['Which is heavier to carry, the carton or the recipe?', 'Look at both. Which is heavier to carry?'],
    big: ['The egg carton or the recipe: which is heavier to carry?', 'Look at both things. Which one is heavier to carry?'],
    school: ['Think about the egg carton and the recipe. Which is heavier to carry?', 'Which of the two is heavier to carry, the egg carton or the recipe?'],
  },
  // One more egg from the new carton, one egg cracked: first one, later more (N16, N17 above).
  'N9-more:recognize': {
    little: ['{m} and one more. How many?', 'One more egg. How many now?'],
    middle: ['{m} {things} and one more. How many are there together?', 'We had {m}, and one more came. How many now?'],
    big: ['We had {m} {things}, and one more came from the fridge. How many now?', 'There are {m} {things} and one more. How many are there together?'],
    school: ['We had {m} {things}, then one more came. How many are there together?', 'From the new carton comes one more egg. How many are there together now?'],
  },
  'N9-fewer:recognize': {
    little: ['One is in. How many still here?', 'One cracked. How many are still lying here?'],
    middle: ['One is in the bowl. How many {things} are still lying there?', '{n} {things} were here. One is in. How many still lie there?'],
    big: ['There were {n} {things}, and one is in the bowl. How many are still lying there?', '{who} cracked one of the {n} {things}. How many are still lying there?'],
    school: ['Of the {n} {things}, one is in the bowl already. How many are still lying there?', 'There were {n} {things}. One is cracked. How many are still lying on the table?'],
  },
};
