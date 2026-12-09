// The ditch's own wording of its questions, in English. Eulentour's questions (saetze.en.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) where they fit the rules.
export default {
  // The two sides are the two sides of the ditch: here, and across it.
  'N1-more:recognize': {
    little: ['We want a big bunch. Where are more {things}, here or over there?', 'A big bunch of flowers! Which side has more {things}?'],
    middle: ['We want a big bunch of flowers. Where are more {things}, here or over there?', 'For a big bunch: where are more {things}, here or across the ditch?'],
    big: ['We want to pick a big bunch. Where are more {things}, here or across the ditch?', 'A big bunch for the nest: which side of the ditch has more {things}?'],
    school: ['We want a big bunch for the nest. Which side of the ditch has more {things}?', 'To pick a big bunch, compare the two sides of the ditch. Where are more {things}?'],
  },
  'N1-fewer:recognize': {
    little: ['We leave the side with fewer {things} alone. Where are fewer?', 'Where there are only a few, we pick none. Where are fewer {things}?'],
    middle: ['We leave the side with fewer {things} alone. Where are fewer, here or over there?', 'Where there are only a few, we pick none. Where are fewer {things}, here or over there?'],
    big: ['We leave the side with fewer {things} alone, so they can grow. Where are fewer?', 'Where there are only a few, we pick none. Which side of the ditch has fewer {things}?'],
    school: ['The side with fewer {things} stays as it is, so they can grow. Which side has fewer?', 'We pick none where there are only a few. Which side of the ditch has fewer {things}?'],
  },
  // Somebody points at one bank and says there are more: the wording names no side, the pointing shows it.
  'N1-more:check': {
    little: ['{who} says where more flowers are. Is that right?', '{who} points and says there are more flowers there. Is that right?'],
    middle: ['{who} says where there are more flowers. Is that right?', '{who} points at one side and says more flowers are there. Is that right?'],
    big: ['{who} points at one side and says there are more there. Is that right?', '{who} is sure which side has more. Is that right?'],
    school: ['{who} claims that side has more flowers. Is that right?', '{who} points at one side: more flowers are there. Is that right?'],
  },
  'M1:do': {
    little: ['Push the boards to the stick.', 'Push both boards to the stick, please.'],
    middle: ['Can you push the boards to the stick? Then we can see which one is longer.', 'Push both boards to the stick. Then we can see which is longer.'],
    big: ['Push both boards to the stick. Then we can see which one is longer.', 'Can you line the boards up at the stick? Which one is longer then?'],
    school: ['Push both boards up to the stick, so we can see which is longer.', 'Line the boards up at the stick, then we can tell which is longer.'],
  },
  'M1:recognize': {
    little: ['We need the longer board. Which one shall we take?', 'Which board is longer? That one we take.'],
    middle: ['We need the longer board for the ditch. Which one shall we take?', 'For the ditch we need the longer board. Which one is it?'],
    big: ['We need the longer board for the ditch. Look closely: which one shall we take?', 'The boards lie side by side. We need the longer one. Which is it?'],
    school: ['Only the longer board might reach across. Which one shall we take?', 'Both boards start at the stick. We need the longer one: which shall we take?'],
  },
  'M2:check': {
    little: ['{who} put the boards in a row. Is the last one the longest?', 'Is the row that {who} made right?'],
    middle: ['{who} put the boards in order. Is the row right?', '{who} says the last board is the longest. Is that right?'],
    big: ['{who} laid the boards from short to long. Is the row right?', '{who} is sure the last board is the longest. Is that right?'],
    school: ['{who} says the boards go from shortest to longest. Is that right?', '{who} laid the boards in order. Is the row right all the way?'],
  },
  'M1:check': {
    little: ['Is {who} right about the board?', '{who} says the board reaches. Is that right?'],
    middle: ['{who} says this board reaches across. Is that right?', 'Is {who} right about the board?'],
    big: ['{who} is sure this board reaches across. Is that right?', 'Look at the board and the ditch. Is {who} right?'],
    school: ['{who} says this board reaches across the ditch. Is that right?', 'Compare the board and the ditch. Is {who} right?'],
  },
  'M5:apply': {
    little: ['How many steps does {who} need, stepping in the footprints?', 'Look at the footprints. How many steps does {who} need?'],
    middle: ['{who} wants to step exactly in the footprints. How many steps is that?', 'Look at the footprints. How many steps does {who} need to get across?'],
    big: ['{who} wants to step exactly in the wet footprints. How many steps will that be?', 'Look at the footprints on the board. How many steps does {who} need?'],
    school: ['{who} steps exactly in the footprints. How many steps does it take to cross?', 'The footprints show the steps. How many steps does {who} need to get across?'],
  },
  'N6:check': {
    little: ['{who} counted {n} footprints. Is that right?', '{who} says there are {n} footprints. Is that right?'],
    middle: ['{who} counted {n} footprints. Is that right?', '{who} says there are {n} footprints. Is that right?'],
    big: ['{who} counted the footprints and says {n}. Is that right?', '{who} has finished counting and says {n} footprints. Is that right?'],
    school: ['{who} counted the footprints and got {n}. Is that right?', '{who} says there are exactly {n} footprints. Is that right?'],
  },
};
