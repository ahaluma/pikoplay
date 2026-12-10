// What comes first when baking: its own wording of its questions, in English (Eulentour vorschule-saetze.en.js:
// vs.h3.erster, vs.naechstes) where they fit the rules.
export default {
  'M6:check': {
    little: ['{who} tells us the order. Is that right?', 'Is the order {who} says right?'],
    middle: ['{who} says that order. Is that right?', 'Is the order right that {who} says?'],
    big: ['{who} is sure about the order. Is that right?', 'Listen to the order {who} says. Is that right?'],
    school: ['{who} explains the order like that. Is that right?', 'Is the order right, the way {who} says it?'],
  },
  'M6:predict': {
    little: ['The eggs come first. What comes next?', 'First the eggs. And then what?'],
    middle: ['We get the eggs first. What comes next?', 'First the eggs. What do we do next?'],
    big: ['We get the eggs first. What do we do next?', 'The eggs come first. Which step comes next?'],
    school: ['We get the eggs first. Which step comes after that?', 'First we get the eggs. What do we do next?'],
  },
};
