// The hen house's own wording of its questions, in English: the eggs here, under the hen, in the carton.
export default {
  'N14:predict': {
    little: ['{n} eggs together. {m} are here. How many are under the hen?', 'How many eggs are under the hen?'],
    middle: ['{n} eggs together, {m} are here. How many are under the hen?', 'There are {n} eggs, and {m} are here. How many are under the hen?'],
    big: ['{n} eggs together. {m} are lying here. How many are under the hen?', 'Of {n} eggs, {m} are here. How many are under the hen?'],
    school: ['The hens laid {n} eggs, and {m} are lying here. How many are under the hen?', 'Of {n} eggs, {m} are in this nest. How many are under the hen?'],
  },
  'N14:check': {
    little: ['{who} says how many are under the hen. Is that right?', 'How many are under the hen? Is {who} right?'],
    middle: ['{n} eggs together, {m} here. Does {who} know how many are under the hen?', '{who} says how many are under the hen. Is that right?'],
    big: ['{n} eggs together, {m} here. Is {who} right about how many are under the hen?', 'Does {who} know how many are under the hen?'],
    school: ['{n} eggs together, and {m} here. Is {who} right about how many are under the hen?', 'Is {who} right about how many eggs are under the hen?'],
  },
  'N6:recognize': {
    little: ['How many eggs are in the nest?', 'How many eggs do you see in the nest?'],
    middle: ['The hen got up. How many eggs are in the nest?', 'How many eggs are in her nest?'],
    big: ['The hen got up. How many eggs can you see in her nest?', 'Look in her nest. How many eggs are there?'],
    school: ['The hen got up. How many eggs are in her nest?', 'Look at the eggs in her nest. How many are there?'],
  },
  'N5:do': {
    little: ['Can you put {n} eggs in the carton?', 'Put {n} eggs in the carton, please.'],
    middle: ['The farmer needs {n} eggs. Can you put them in the carton?', 'Can you put {n} eggs in the carton for the farmer?'],
    big: ['The farmer needs exactly {n} eggs. Can you put them in the carton?', 'Put {n} eggs in the carton for the cake.'],
    school: ['The farmer needs exactly {n} eggs for the cake. Can you put them in the carton?', 'Can you put exactly {n} eggs in the carton?'],
  },
  'G2:recognize': {
    little: ['{m} are in. How many more to make ten?', 'How many more eggs to make ten?'],
    middle: ['{m} eggs are in. How many more to make ten?', 'The carton holds ten. {m} are in. How many more?'],
    big: ['{m} eggs are in. How many more to make ten?', 'Ten fit in, {m} are in. How many more eggs to make ten?'],
    school: ['{m} eggs are in the carton. How many more to make ten?', 'Ten fit in, and {m} are in. How many more eggs to make ten?'],
  },
};
