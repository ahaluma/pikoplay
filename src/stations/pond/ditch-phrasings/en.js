// The ditch's own wording of its questions, in English. Eulentour's questions (saetze.en.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) where they fit the rules.
export default {
  // The two meadows by the path, both on our side: the child taps one.
  'N1-more:recognize': {
    little: ['We want a big bunch. Where are more {things}?', 'A big bunch of flowers! Which meadow has more {things}?'],
    middle: ['We want a big bunch of flowers. Where are more {things}?', 'For a big bunch: which meadow has more {things}?'],
    big: ['We want to pick a big bunch. Which meadow by the path has more {things}?', 'A big bunch for the nest: where are more {things}?'],
    school: ['We want a big bunch for the nest. Which meadow by the path has more {things}?', 'To pick a big bunch, compare the two meadows. Where are more {things}?'],
  },
  // Somebody points at one bank and says there are more: the wording names no side, the pointing shows it.
  'N1-more:check': {
    little: ['{who} says where more flowers are. Is that right?', '{who} points and says there are more flowers there. Is that right?'],
    middle: ['{who} says where there are more flowers. Is that right?', '{who} points at one side and says more flowers are there. Is that right?'],
    big: ['{who} points at one side and says there are more there. Is that right?', '{who} is sure which side has more. Is that right?'],
    school: ['{who} claims that side has more flowers. Is that right?', '{who} points at one side: more flowers are there. Is that right?'],
  },
  // Across the meadow: the way goes across one of the two meadows, and we tread on as few flowers as we can.
  'N1-fewer:recognize': {
    little: ['We want to squash as few flowers as we can. Where are fewer {things}?', 'Which meadow has fewer {things}? We walk across the one with fewer.'],
    middle: ['We want to tread on as few flowers as we can. Where are fewer {things}?', 'To squash as few as possible: which meadow has fewer {things}?'],
    big: ['We cross where we tread on as few flowers as we can. Which meadow has fewer {things}?', 'Which meadow by the path has fewer {things}? We walk across the one with fewer.'],
    school: ['Compare the two meadows: where are fewer {things}? That is where we cross.', 'To tread on as few flowers as possible, which meadow has fewer {things}?'],
  },
  // Somebody points at one meadow and says there are fewer: the wording names no side, the pointing shows it.
  'N1-fewer:check': {
    little: ['{who} says where fewer flowers are. Is that right?', '{who} points and says there are fewer flowers there. Is that right?'],
    middle: ['{who} says where there are fewer flowers. Is that right?', '{who} points at one meadow and says fewer flowers are there. Is that right?'],
    big: ['{who} points at one meadow and says there are fewer there. Is that right?', '{who} is sure which meadow has fewer. Is that right?'],
    school: ['{who} claims that meadow has fewer flowers. Is that right?', '{who} points at one meadow: fewer flowers are there. Is that right?'],
  },
  'M1:do': {
    little: ['Push the boards to the stick.', 'Push both boards to the stick, please.'],
    middle: ['Can you push the boards to the stick? Then we can see which one is longer.', 'Push both boards to the stick. Then we can see which is longer.'],
    big: ['Push both boards to the stick. Then we can see which one is longer.', 'Can you line the boards up at the stick? Which one is longer then?'],
    school: ['Push both boards up to the stick, so we can see which is longer.', 'Line the boards up at the stick, then we can tell which is longer.'],
  },
  'M1:recognize': {
    little: ['We need the longer board. Which one shall we take?', 'Which board is longer? We take the longer one.'],
    middle: ['We need the longer board for the ditch. Which one shall we take?', 'For the ditch we need the longer board. Which one is it?'],
    big: ['We need the longer board for the ditch. Look closely: which one shall we take?', 'The boards lie side by side. We need the longer one. Which is it?'],
    school: ['Only the longer board might reach across. Which one shall we take?', 'Both boards start at the stick. We need the longer one: which shall we take?'],
  },
  'M1:check': {
    little: ['Is {who} right about the board?', '{who} says the board reaches. Is that right?'],
    middle: ['{who} says this board reaches across. Is that right?', 'Is {who} right about the board?'],
    big: ['{who} is sure this board reaches across. Is that right?', 'Look at the board and the ditch. Is {who} right?'],
    school: ['{who} says this board reaches across the ditch. Is that right?', 'Compare the board and the ditch. Is {who} right?'],
  },
};
