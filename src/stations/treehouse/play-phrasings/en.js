// Playing in the treehouse's own wording of its questions, in English. Eulentour's questions (js/stationen/
// baumhaus/saetze.en.js: ku.noch, d.legst, d.fehlen) where they fit the rules. Two questions have the same type
// (how many are missing): at the machine (machine) and afterwards in the track (left).
export const machine = {
  'N15:apply': {
    little: ['How many do you still need?', 'How many are still to come?'],
    middle: ['How many balls do you still need?', 'You have {m}. How many do you still need?'],
    big: ['You need {n} and have {m}. How many still?', 'Your tray holds {n}. How many do you still need?'],
    school: ['You need {n} balls and already have {m}. How many still?', 'Your tray holds {n}. How many balls do you still need?'],
  },
};
export const left = {
  'N15:apply': {
    little: ['How many balls are still missing?', 'How many are still missing?'],
    middle: ['How many balls are still missing?', 'Look at the track. How many are still missing?'],
    big: ['The track holds {n}. How many are still missing?', 'Look at the empty spaces. How many are still missing?'],
    school: ['The track holds exactly {n}. How many balls are still missing?', 'There are {m} in the track. How many are missing up to {n}?'],
  },
};
export default {
  'N5:do': {
    little: ['Can you put {n} balls in?', '{n} balls in the track, please.'],
    middle: ['Can you put {n} balls in?', 'Can you put {n} balls in the track?'],
    big: ['Can you put exactly {n} balls in the track?', 'Take your balls. Can you put {n} in?'],
    school: ['Can you put exactly {n} of your balls in the track?', 'Take your balls. Can you put exactly {n} in?'],
  },
};
