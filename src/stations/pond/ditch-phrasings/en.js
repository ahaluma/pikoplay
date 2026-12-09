// The ditch's own wording of its questions, in English. Eulentour's questions (saetze.en.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) where they fit the rules.
export default {
  // The two sides are the two sides of the ditch: here, and across it.
  'N1-more:recognize': {
    little: ['Here or over there? Where are more {things}?', 'Which side has more {things}?'],
    middle: ['Where are more {things}, here or across the ditch?', 'Look across the ditch. Where are more {things}?'],
    big: ['There are {things} here and across the ditch. Where are more?', 'Look at both sides of the ditch. Where are there more {things}?'],
    school: ['Compare the two sides of the ditch. Where are there more {things}?', 'There are {things} on both sides of the ditch. Which side has more?'],
  },
  'N1-fewer:recognize': {
    little: ['Here or over there? Where are fewer {things}?', 'Which side has fewer {things}?'],
    middle: ['Where are fewer {things}, here or across the ditch?', 'Look across the ditch. Where are fewer {things}?'],
    big: ['There are {things} here and across the ditch. Where are fewer?', 'Look at both sides of the ditch. Where are there fewer {things}?'],
    school: ['Compare the two sides of the ditch. Where are there fewer {things}?', 'There are {things} on both sides of the ditch. Which side has fewer?'],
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
    little: ['Which board is longer?', 'Which one is longer?'],
    middle: ['Which board is longer?', 'Look at both boards. Which one is longer?'],
    big: ['The boards lie side by side. Which one is longer?', 'Look at both boards closely. Which one is longer?'],
    school: ['Compare the two boards. Which one is longer?', 'The boards start at the stick. Which one is longer?'],
  },
  'M2:check': {
    little: ['{who} put the boards in a row. Is the row right?', 'Is the row that {who} made right?'],
    middle: ['{who} put the boards in order. Is the row right?', '{who} says the boards are in order. Is that right?'],
    big: ['{who} laid the boards by length. Is the row right?', '{who} is sure the boards are in order. Is that right?'],
    school: ['{who} says the boards go from shortest to longest. Is that right?', '{who} laid the boards in order. Is the row right all the way?'],
  },
  'M1:check': {
    little: ['Is {who} right about the board?', '{who} says the board reaches. Is that right?'],
    middle: ['{who} says this board reaches across. Is that right?', 'Is {who} right about the board?'],
    big: ['{who} is sure this board reaches across. Is that right?', 'Look at the board and the ditch. Is {who} right?'],
    school: ['{who} says this board reaches across the ditch. Is that right?', 'Compare the board and the ditch. Is {who} right?'],
  },
  'M5:apply': {
    little: ['How many steps was that?', 'How many steps was it across the board?'],
    middle: ['How many steps was that?', 'Look at the footprints. How many steps was that?'],
    big: ['There are footprints on the board. How many steps was that?', 'Look at the footprints. How many steps across the board?'],
    school: ['The footprints show the steps. How many steps across the board?', 'Look at the wet footprints. How many steps was it across?'],
  },
  'N6:check': {
    little: ['{who} counted {n} footprints. Is that right?', '{who} says there are {n} footprints. Is that right?'],
    middle: ['{who} counted {n} footprints. Is that right?', '{who} says there are {n} footprints. Is that right?'],
    big: ['{who} counted the footprints and says {n}. Is that right?', '{who} has finished counting and says {n} footprints. Is that right?'],
    school: ['{who} counted the footprints and got {n}. Is that right?', '{who} says there are exactly {n} footprints. Is that right?'],
  },
};
