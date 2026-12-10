// Playing in the treehouse's own wording of its questions, in English. Eulentour's questions (js/stationen/
// baumhaus/saetze.en.js: ku.noch, d.legst, d.fehlen) where they fit the rules. Two questions have the same type
// (how many are missing): at the machine (game) and afterwards in the track (left).
export const machine = {
  'N2:recognize': {
    little: ['How many dots does the die show?', 'How many dots are on the die?'],
    middle: ['How many dots does the die show?', 'Look at the die. How many dots?'],
    big: ['How many dots did you roll?', 'Look at the die. How many dots does it show?'],
    school: ['How many dots did you roll?', 'One look at the die: how many dots?'],
  },
  'N15:recognize': {
    little: ['How many beads did I hide?', 'How many beads in my bag?'],
    middle: ['How many beads did I hide?', 'Look at the string. How many beads did I hide?'],
    big: ['There were {n} beads on the string. How many did I hide?', 'Look at the empty places. How many beads did I hide?'],
    school: ['There were exactly {n} beads on the string. How many did I hide?', 'Look at the empty places on the string. How many beads are in my bag?'],
  },
  'N15:apply': {
    little: ['How many balls do you need?', 'How many balls still to come?'],
    middle: ['How many balls do you still need?', 'You have {m} balls. How many do you still need?'],
    big: ['You need {n} balls and have {m}. How many still?', 'Your tray holds {n} balls. How many do you still need?'],
    school: ['You need {n} balls and already have {m}. How many still?', 'Your tray holds {n}. How many balls do you still need?'],
  },
};
export const left = {
  'N15:apply': {
    little: ['How many balls are still missing?', 'How many balls are missing here?'],
    middle: ['How many balls are still missing?', 'Look at the track. How many balls are still missing?'],
    big: ['The track holds {n} balls. How many are still missing?', 'Look at the empty spaces. How many balls are still missing?'],
    school: ['The track holds exactly {n}. How many balls are still missing?', 'There are {m} in the track. How many are missing up to {n}?'],
  },
};
export default {
  'N8-more:recognize': {
    little: ['Who has more pairs?', 'Who found more pairs?'],
    middle: ['Who has more pairs?', 'Look at the rows. Who has more pairs?'],
    big: ['Look at both rows. Who has more pairs?', 'Who has more pairs, you or {who}?'],
    school: ['Compare the two rows. Who has more pairs?', 'Who found more pairs, you or {who}?'],
  },
  'N19:recognize': {
    little: ['How many more {things} is that?', 'How many more {things} are there?'],
    middle: ['How many more {things} is that?', 'Look at the rows. How many more {things} are there?'],
    big: ['Look where the shorter row ends. How many more {things} are there?', 'How many more {things} are in the long row?'],
    school: ['Look where the shorter row ends. How many more {things} is that?', 'Compare the rows. How many more {things} does the long one have?'],
  },
  'N5:do': {
    little: ['Can you put {n} balls in?', 'Put {n} balls in the track, please.'],
    middle: ['Can you put {n} balls in?', 'Can you put {n} balls in the track?'],
    big: ['Can you put exactly {n} balls in the track?', 'Take your balls. Can you put {n} in?'],
    school: ['Can you put exactly {n} of your balls in the track?', 'Take your balls. Can you put exactly {n} in?'],
  },
};
// Guess the colour: before a guess (colour) and afterwards in the rows (kept).
export const colour = {
  'N8-more:recognize': {
    little: ['Which colour is there most of?', 'Which colour has the most balls?'],
    middle: ['Which colour has the most balls inside?', 'Look in the machine. Which colour is there most of?'],
    big: ['Look closely in the machine. Which colour has the most balls?', 'Which colour is there most of in the machine?'],
    school: ['Look closely in the machine. Which colour has the most balls?', 'Which colour comes up most often in the machine?'],
  },
  'G13:predict': {
    little: ['Can {things} come out?', 'Could {things} come out?'],
    middle: ['Can {things} come out now?', 'Look in the machine. Can {things} come out?'],
    big: ['Look in the machine. Can {things} come out?', 'Is it possible that {things} come out?'],
    school: ['Look in the machine. Is it possible that {things} come out?', 'Can {things} come out at all now?'],
  },
};
export const kept = {
  'N8-more:recognize': {
    little: ['Who has more balls?', 'Who kept more balls?'],
    middle: ['Who kept more balls?', 'Look at the rows. Who has more balls?'],
    big: ['Look at both rows. Who kept more balls?', 'Who has more balls, you or me?'],
    school: ['Compare the two rows. Who kept more balls?', 'Who kept more balls, you or me?'],
  },
};
export const on = {
  'N18:apply': {
    little: ['You are on field {k}. You rolled {m}. Where do you land?', 'The die shows {m}. Where does your piece go?'],
    middle: ['You are on field {k}. You rolled {m}. Where do you land?', 'The die shows {m}. Where does your piece go?'],
    big: ['You are on field {k}. You rolled {m}. Where do you land?', 'Your piece is on field {k}, and the die shows {m}. Which field does it go to?'],
    school: ['You are on field {k} and rolled {m}. Where do you land?', 'Your piece is on field {k}, and the die shows {m}. Which field does it reach?'],
  },
};
