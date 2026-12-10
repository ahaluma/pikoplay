// The staircase's own wording of its questions, in English: the steps, the blocks, the platform. Eulentour has no
// staircase; the wording is new and follows the rules of the shared phrasings.
export default {
  'M2:do': {
    little: ['Put the steps up from small to big, please.', 'Stand the steps from small to big, please.'],
    middle: ['Can you stand the steps up, from small to big?', 'Put the steps in a row, from small to big.'],
    big: ['Can you put the steps in order, from the smallest one up?', 'Stand the steps in a row, from the smallest to the biggest.'],
    school: ['Can you put the steps in order, from the smallest up to the biggest?', 'Build the staircase: stand the steps in order, starting with the smallest.'],
  },
  'M2:recognize': {
    little: ['Which step goes here?', 'Which step fits in this place?'],
    middle: ['Which step comes next?', 'Look at the steps. Which one goes here?'],
    big: ['Look at the steps closely. Which one comes next?', 'From small to big: which step goes here?'],
    school: ['The steps go from small to big. Which one comes next?', 'Look at the staircase. Which step belongs in this place?'],
  },
  'M1:check': {
    little: ['{who} says: this step is higher. Is that right?', '{who} thinks this step is higher. Is that right?'],
    middle: ['{who} says this step is higher. Is that right?', 'Is {who} right about the two steps?'],
    big: ['{who} is sure this step is higher. Is that right?', 'Look at both steps. Is {who} right?'],
    school: ['{who} says {@a}this step is higher than {@b}that one. Is that right?', 'Look closely at both steps. Is {who} right?'],
  },
  'N9-more:predict': {
    little: ['This step has {n} blocks. The next one has one more. How many blocks does it need?', '{@it}This one has {n}. The next one has one more. How many does it have?'],
    middle: ['This step has {n} blocks. The next one has one more. How many blocks does it need?', 'The next step has one more block than {@it}this one. How many blocks is that?'],
    big: ['This step has {n} blocks. The next one has one more. How many blocks does the next one need?', 'Here are {n} blocks. The step after it has one more. How many does it need?'],
    school: ['This step has {n} blocks, and the next one has one more. How many blocks does it need?', 'Think ahead: {n} blocks here, one more on the next step. How many is that?'],
  },
  'N15:recognize': {
    little: ['It needs {n} blocks. It has {m}. How many are missing?', 'This step needs {n}. It has {m}. How many are missing?'],
    middle: ['This step needs {n} blocks. It has {m}. How many are missing?', 'The step needs {n} blocks and has {m}. How many are missing?'],
    big: ['This step needs {n} blocks, but it only has {m}. How many are missing?', 'Look at the step: it needs {n} blocks and has {m}. How many are missing?'],
    school: ['This step needs {n} blocks, but it only has {m}. How many blocks are missing?', 'The top step should have {n} blocks. It has {m}. How many are missing?'],
  },
  'N6:recognize': {
    little: ['How many steps are there to the platform?', 'How many steps does the staircase have?'],
    middle: ['How many steps go up to the platform?', 'Look at the staircase. How many steps does it have?'],
    big: ['Look at the staircase. How many steps go up to the platform?', 'How many steps do we climb up to the platform?'],
    school: ['Look at the whole staircase. How many steps lead up to the platform?', 'How many steps do we have to climb up to the platform?'],
  },
  'M2:check': {
    little: ['{who} built the stairs. Are they right?', '{who} is done. Are the stairs right?'],
    middle: ['{who} put them in order. Are the stairs right?', '{who} says: my stairs are in order. Is that right?'],
    big: ['{who} put the {things} in order by height. Are the stairs right?', '{who} is sure the stairs are in order. Is that right?'],
    school: ['{who} claims the {things} stand from smallest to biggest. Is that right?', '{who} put the {things} in order. Are the stairs without a mistake?'],
  },
};
