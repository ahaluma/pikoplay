// Putting the game away's own wording of its questions, in English: a ball in each hollow (the ladder of
// src/stations/one-each.js), and how many balls are missing (Eulentour k.fehlen).
export default {
  'N8-same:apply': {
    little: ['Each hollow gets one ball. Get one for each hollow from the basket.', 'A ball for each hollow. Get them from the basket.'],
    middle: ['Each hollow gets one ball. Get one for each hollow from the basket.', 'Each hollow gets one ball. Can you get the balls from the basket?'],
    big: ['Get balls from the basket, one for each hollow.', 'Each hollow gets exactly one ball. Can you get the balls for the hollows from the basket?'],
    school: ['Get the balls from the basket: each hollow should get exactly one.', 'The game is complete when each hollow has exactly one ball. Can you get the balls from the basket?'],
  },
  'N8-same:check': {
    little: ['{who} says the balls are enough. Is that true?', '{who} thinks the balls are enough for the hollows. Is that true?'],
    middle: ['{who} says the balls are enough for all the hollows. Is that true?', '{who} thinks those are enough balls. Is that true?'],
    big: ['{who} looks at the balls and says they are enough. Is that true?', '{who} is sure the balls are enough for all the hollows. Is that true?'],
    school: ['{who} claims the balls on the rug are enough for all the hollows. Is that true?', '{who} says there are enough balls for all the hollows. Is that true?'],
  },
  'N4:do': {
    little: ["Shall we count the hollows together, each one once? I'll count along.", "Count the hollows, each one only once. I'll count along."],
    middle: ["Shall we count the hollows together, each one once? I'll count along.", "Count the hollows, each one only once. I'll count along."],
    big: ["Shall we count the hollows together, each one once? You count, I'll count along.", "Count the hollows of the game, each one only once. I'll count along."],
    school: ["Count the hollows in turn, each one exactly once. I'll count along.", "Shall we count the hollows together? Each one exactly once, I'll count along."],
  },
  'N6:recognize': {
    little: ['How many hollows does the game have?', 'How many hollows do you see?'],
    middle: ['How many hollows does the game have?', 'Look carefully. How many hollows are there?'],
    big: ['Look at the game. How many hollows does it have?', 'How many hollows does the game have? Look carefully.'],
    school: ['Look at the whole game. How many hollows does it have?', 'Look along the game, from one end to the other. How many hollows does it have?'],
  },
  'N15:apply': {
    little: ['{n} hollows, {m} balls. How many are missing?', 'The tray has {n} hollows. We have {m} balls. How many are missing?'],
    middle: ['{n} hollows, but only {m} balls. How many balls are missing?', 'The tray has {n} hollows, and {m} balls are here. How many are missing?'],
    big: ['The tray has {n} hollows, and there were only {m} balls in the basket. How many balls are missing?', '{n} hollows, {m} balls. How many balls are still missing?'],
    school: ['For {n} hollows we only have {m} balls. How many balls are missing to make the game complete?', 'The tray has {n} hollows, and {m} balls are here. How many are still missing?'],
  },
};
