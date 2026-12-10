// Tidying the treehouse's own wording of its questions, in English: are they still all the balls (the amount
// stays the same, N7), and how many are missing (the level up).
export default {
  'N7:predict': {
    little: ['{n} balls were in the board. When they are back in, how many will there be?', 'They rolled all over. Back in the board, how many will there be?'],
    middle: ['{n} balls were in the board. Now they lie all over the rug. Back in the board, how many will there be?', 'When the balls are back in the board, how many will there be?'],
    big: ['There were {n} balls in the board, now they are spread over the rug. Once they are back in, how many will there be?', 'Think ahead: when all the balls are back in the board, how many will there be?'],
    school: ['{n} balls were in the board, and now they lie far apart. Once they are back in, how many will there be?', 'Imagine them all back in the board. How many balls will there be then?'],
  },
  'N7:check': {
    little: ['{who} says now there are {n}. Is that right?', '{who} thinks there are {n} now. Is that right?'],
    middle: ['{who} says now there are {n} balls. Is that right?', '{who} thinks there are {n} balls now. Is that right?'],
    big: ['{who} looks at the rug and says: now there are {n} balls. Is that right?', '{who} is sure there are {n} balls now. Is that right?'],
    school: ['{who} claims there are {n} balls now. Is that right?', '{who} says that now there are {n} balls in all. Is that right?'],
  },
  // A level down: the balls on the rug, looked at.
  'N6:recognize': {
    little: ['How many balls are there?', 'How many balls do you see?'],
    middle: ['How many balls are on the rug?', 'Look closely. How many balls are there?'],
    big: ['The balls are all over the rug. How many are there?', 'Look across the rug. How many balls are there?'],
    school: ['Look across the whole rug. How many balls are there?', 'Some are near, some far away. How many balls are on the rug?'],
  },
  'N4:do': {
    little: ["Shall we count the balls together, each one once? I'll count along.", "Count the balls, each one only once. I'll count along."],
    middle: ["Shall we count the balls together, each one once? I'll count along.", "Count the balls, each one only once. I'll count along."],
    big: ["Shall we count the balls together, each one once? You count, I'll count along.", "Count the balls on the rug, each one only once, and I'll count along."],
    school: ["Count the balls one after the other, each exactly once. I'll count along.", "Shall we count the balls together? Each exactly once, I'll count along."],
  },
  'N15:apply': {
    little: ['{n} hollows, {m} balls. How many are missing?', 'The tray has {n} hollows. We have {m} balls. How many are missing?'],
    middle: ['{n} hollows, but only {m} balls. How many balls are missing?', 'The tray has {n} hollows, and {m} balls are here. How many are missing?'],
    big: ['The tray has {n} hollows, and there were only {m} balls in the basket. How many balls are missing?', '{n} hollows, {m} balls. How many balls are still missing?'],
    school: ['For {n} hollows we only have {m} balls. How many balls are missing to make the game complete?', 'The tray has {n} hollows, and {m} balls are here. How many are still missing?'],
  },
};
