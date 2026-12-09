// The frog pond's own wording of its questions, in English: Pip, the lily pads, the hops. Eulentour's questions
// (saetze.en.js: f.suche, f.lesen, f.weiterZ, f.groesser, f.unter, f.landet, f.bisFliege, f.bisHause) where they
// fit the rules.
export default {
  'P3:check': {
    little: ['{who} says his name today. Is that right?', '{who} thinks that is his name today. Is that right?'],
    middle: ['{who} thinks this is his name today. Is that right?', '{who} says that is his name today. Is that right?'],
    big: ['{who} knows his names and says the one for today. Is that right?', '{who} is sure what his name is today. Is that right?'],
    school: ['{who} claims that by the pattern this is his name today. Is that right?', '{who} says the row of names goes on like this. Is that right?'],
  },
  'P5:check': {
    little: ['{who} says his name today. Is that right?', '{who} thinks that is his name today. Is that right?'],
    middle: ['{who} thinks this is his name today. Is that right?', '{who} says that is his name today. Is that right?'],
    big: ['{who} knows his names and says the one for today. Is that right?', '{who} is sure what his name is today. Is that right?'],
    school: ['{who} claims that by the pattern this is his name today. Is that right?', '{who} says the row of names goes on like this. Is that right?'],
  },
  'N3:check': {
    little: ['{who} counted the pads. Is that right?', '{who} counted along. Is that right?'],
    middle: ['{who} counted along as {figure} hopped. Is that right?', '{who} said the numbers of the pads. Is that right?'],
    big: ['{who} counted the lily pads while {figure} hopped. Is that right?', '{who} said the numbers of the pads. Is that right?'],
    school: ['{who} counted along pad by pad while {figure} hopped. Is that right?', '{who} named the pads one after another. Is that right?'],
  },
  'N10:predict': {
    little: ['Where does {figure} hop now?', 'And where does he hop now?'],
    middle: ['{figure} hops one pad further. Where does he hop now?', 'Where does {figure} hop next?'],
    big: ['{figure} always hops one pad further. Where does he hop now?', 'Think of the next pad. Where does {figure} hop now?'],
    school: ['{figure} always hops just one pad further. Where does he hop now?', 'Think one pad ahead. Where does {figure} hop next?'],
  },
  'N20:do': {
    little: ['Which lily pad has the {n}?', 'Where is the {n}?'],
    middle: ['Where is the lily pad with the {n}?', '{figure} wants the {n}. Where is it?'],
    big: ['{figure} should hop to the {n}. Where is that lily pad?', 'Where is the lily pad with the {n}?'],
    school: ['{figure} should hop to the {n}. Which lily pad is that?', 'Look at the numbers. Where is the lily pad with the {n}?'],
  },
  'N20:recognize': {
    little: ['Which pad is {figure} on now?', 'Where is {figure} sitting now?'],
    middle: ['Which lily pad is {figure} on now?', 'Look at {figure}. Which number is he sitting on?'],
    big: ['Look closely at {figure}. Which lily pad is he on now?', 'Which number is {figure} sitting on now?'],
    school: ['Look at the number under {figure}. Which lily pad is he on?', 'Which number is on the pad {figure} is sitting on now?'],
  },
  'N10:recognize': {
    little: ['Which number is under the leaf?', 'What is under the leaf?'],
    middle: ['Which number is under the leaf?', 'The leaf covers a number. Which one?'],
    big: ['Look at the pads beside it. Which number is under the leaf?', 'The leaf covers a lily pad. Which number is it?'],
    school: ['Look at the numbers on both sides. Which one is under the leaf?', 'The leaf hides a number on the track. Which one is it?'],
  },
  'N10:do': {
    little: ['Which number is bigger than {n}?', 'Find a number bigger than {n}.'],
    middle: ['Where is a number bigger than {n}?', '{figure} wants to go forward. Where is a number bigger than {n}?'],
    big: ['{figure} wants to go forward. Where is a number bigger than {n}?', 'Which lily pad has a number bigger than {n}?'],
    school: ['{figure} wants to go forward. Find a lily pad with a number bigger than {n}.', 'Where is a lily pad with a number bigger than {n}?'],
  },
  'N16:predict': {
    little: ['{figure} is on the {m}. He hops {k} pads forward. Where will he land?', 'He hops {k} pads forward. Where will he land then?'],
    middle: ['{figure} is on the {m} and hops {k} pads forward. Where will he land?', '{figure} hops {k} pads forward. Where will he land?'],
    big: ['{figure} sits on the {m} and hops {k} pads forward. Where will he land?', 'From the {m}, {figure} hops {k} pads forward. Where will he land?'],
    school: ['{figure} sits on the {m}. He hops {k} pads forward. Which pad will he land on?', 'From the {m}, {figure} hops {k} pads forward. Where will he land?'],
  },
  'N17:predict': {
    little: ['{figure} is on the {n}. He hops {k} pads back. Where will he land?', 'He hops {k} pads back. Where will he land then?'],
    middle: ['{figure} is on the {n} and hops {k} pads back. Where will he land?', '{figure} hops {k} pads back. Where will he land?'],
    big: ['{figure} sits on the {n} and hops {k} pads back. Where will he land?', 'From the {n}, {figure} hops {k} pads back. Where will he land?'],
    school: ['{figure} sits on the {n}. He hops {k} pads back. Which pad will he land on?', 'From the {n}, {figure} hops {k} pads back. Where will he land?'],
  },
  // One pad first, later more (decided 9 December 2026): one hop forward or back.
  'N9-more:predict': {
    little: ['{figure} is on the {m}. He hops one pad forward. Where will he land?', 'He hops one pad forward. Where will he land then?'],
    middle: ['{figure} is on the {m} and hops one pad forward. Where will he land?', '{figure} hops one pad forward. Where will he land?'],
    big: ['{figure} sits on the {m} and hops one pad forward. Where will he land?', 'From the {m}, {figure} hops one pad forward. Where will he land?'],
    school: ['{figure} sits on the {m}. He hops one pad forward. Which pad will he land on?', 'From the {m}, {figure} hops just one pad forward. Where will he land?'],
  },
  'N9-fewer:predict': {
    little: ['{figure} is on the {n}. He hops one pad back. Where will he land?', 'He hops one pad back. Where will he land then?'],
    middle: ['{figure} is on the {n} and hops one pad back. Where will he land?', '{figure} hops one pad back. Where will he land?'],
    big: ['{figure} sits on the {n} and hops one pad back. Where will he land?', 'From the {n}, {figure} hops one pad back. Where will he land?'],
    school: ['{figure} sits on the {n}. He hops one pad back. Which pad will he land on?', 'From the {n}, {figure} hops just one pad back. Where will he land?'],
  },
  'N15:recognize': {
    little: ['How many hops to the fly?', 'How many hops does {figure} need?'],
    middle: ['How many hops does {figure} need to the fly?', 'The fly is on the {n}. How many hops does {figure} need?'],
    big: ['{figure} is on the {m}, the fly on the {n}. How many hops does he need?', 'How many hops does {figure} need to get to the fly?'],
    school: ['{figure} sits on the {m}, and the fly on the {n}. How many hops does he need?', 'How many hops does {figure} need from the {m} to the fly?'],
  },
  'N15:apply': {
    little: ['How many hops are still missing to get home?', 'How many hops are still missing?'],
    middle: ['How many hops are still missing to get home?', 'Home is the {n}. How many hops are still missing?'],
    big: ['{figure} is tired. How many hops are still missing to get home?', 'His home is the {n}. How many hops are still missing?'],
    school: ['{figure} is tired. How many hops are still missing to the {n}, his home?', 'His home is the {n}. How many hops are still missing for {figure}?'],
  },
};
