// The ice-cream van's own questions, in English: show with the fingers how many cones we want (9a, since
// 10 December 2026), and how many of us there are.
export default {
  // Showing with the fingers: the seller can't hear us over the music (9a, the main task since 10 December 2026).
  'N13:recognize': {
    little: ['Nobody can hear us. Show with your fingers how many cones we want.', 'Which hand shows how many cones we want?'],
    middle: ['The music is too loud. Show with your fingers how many cones we want.', 'Which hand shows how many of us want a cone?'],
    big: ['Nobody can hear us at the window. Which hand shows how many cones we want?', 'How many fingers do you hold up for our cones?'],
    school: ['We order without words. Which hand shows how many cones we want?', 'How many fingers do you hold up, so that everybody gets a cone?'],
  },
  'N13:check': {
    little: ['{who} holds up {n} fingers for our cones. Is that right?', '{who} shows {n} fingers. Is that right?'],
    middle: ['{who} holds up {n} fingers for our cones. Is that right?', '{who} shows {n} fingers at the window. Is that right?'],
    big: ['{who} holds up a hand with {n} fingers for our cones. Is that right?', '{who} is sure: {n} fingers. Is that right?'],
    school: ['{who} shows {n} fingers at the window, for our cones. Is that right?', '{who} holds up {n} fingers for all of us. Is that right?'],
  },

  // Counting us together, when the cones did not fit (level 2), and how many we are (level 1).
  'N4:do': {
    little: ["Shall we count us together, each one once? I'll count along.", "Count us, each one only once. I'll count along."],
    middle: ["Shall we count us together, each one once? I'll count along.", "Count us, each one only once. I'll count along."],
    big: ["Shall we count us together, each one once? You count, I'll count along.", "Count us one after the other, each one only once. I'll count along."],
    school: ["Count us one after the other, each exactly once. I'll count along.", "Shall we count us together? Each exactly once, I'll count along."],
  },
  'N6:recognize': {
    little: ['How many of us are there?', 'How many of us want an ice cream?'],
    middle: ['How many of us are there?', 'Look at us all. How many of us want an ice cream?'],
    big: ['We are standing at the van. How many of us are there?', 'How many of us want an ice cream?'],
    school: ['Look at us at the van. How many of us are there?', 'How many of us would like an ice cream?'],
  },


  'G10:predict': {
    little: ['We need {n} euros. Which money do we give?', 'Which money is {n} euros?'],
    middle: ['We need {n} euros. Which money do we give?', 'Which heap is exactly {n} euros?'],
    big: ['The ice cream costs {n} euros. Which heap is exactly right?', 'Which money is exactly {n} euros?'],
    school: ['Together it costs {n} euros. Which heap is exactly {n} euros?', 'Which money do we give for {n} euros?'],
  },
  'G10:recognize': {
    little: ['How much money is this?', 'How much money is here?'],
    middle: ['How much money is this?', 'Look at this heap. How much money is it?'],
    big: ['Look at this heap. How much money is it?', 'How much money is in this heap?'],
    school: ['Look at the coins in this heap. How much money is it?', 'How much money is in this heap?'],
  },
};
