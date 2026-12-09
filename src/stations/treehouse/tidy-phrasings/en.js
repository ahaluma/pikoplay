// Tidying the treehouse's own wording of its questions, in English. Eulentour's questions (js/stationen/baumhaus/
// saetze.en.js: r.raeumst, r.wasGehoert, r.welche, r.unter, r.zwischen, k.fehlen) where they fit the rules.
export default {
  'P1:do': {
    little: ['Put everything in the boxes, please.', 'Put everything in its box, please.'],
    middle: ['Put everything in the boxes, please.', 'Can you put the things in their boxes?'],
    big: ['Can you put everything into the right boxes?', 'Everything has its box. Can you put it all away?'],
    school: ['Can you put everything into the box for its kind?', 'Everything has its box. Can you sort it all into the boxes?'],
  },
  'P1:recognize': {
    little: ['What goes in this box?', 'Which thing goes in this box?'],
    middle: ['What goes in this box?', 'Look at the picture. Which thing goes in this box?'],
    big: ['Look at the picture on the box. What goes in it?', 'What goes in this box? Show me.'],
    school: ['Look at the picture on the box. What belongs in it?', 'Which things go in this box? Show me one.'],
  },
  'P1:apply': {
    little: ['Which box is this for?', 'Which box is this thing for?'],
    middle: ['Which box does this go into?', 'Look at it. Which box is it for?'],
    big: ['Look at what it is. Which box does it go into?', 'Which of the boxes does this go into?'],
    school: ['Look at what it is. Which of the boxes does it go into?', 'Which box does this one belong in, do you think?'],
  },
  'S1:do': {
    little: ['Can you push the box {place}?', 'The box goes {place}. Can you push it there?'],
    middle: ['Can you push the box {place}?', 'The box belongs {place}. Can you push it there?'],
    big: ['The last box belongs {place}. Can you push it there?', 'Can you push the box {place} for me?'],
    school: ['The last box belongs {place}. Can you push it exactly there?', 'Can you push the box exactly {place}?'],
  },
  'S2:do': {
    little: ['Can you put the box {place}?', 'The box goes {place}. Can you put it there?'],
    middle: ['Can you put the box {place}?', 'The box belongs {place}. Can you put it there?'],
    big: ['The last box belongs {place}. Can you put it there?', 'Can you put the box {place} for me?'],
    school: ['The last box belongs {place}. Can you put it exactly there?', 'Can you put the box exactly {place}?'],
  },
  'N15:recognize': {
    little: ['How many balls are missing?', 'How many balls are still missing?'],
    middle: ['How many balls are missing?', 'Look at the track. How many balls are missing?'],
    big: ['The track holds {n}. How many balls are missing?', 'Look at the empty spaces in the track. How many balls are missing?'],
    school: ['The track holds exactly {n}. How many balls are missing?', 'Look at the empty spaces. How many balls are missing?'],
  },
};
