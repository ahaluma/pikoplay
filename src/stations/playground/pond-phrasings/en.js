// The frog pond's own wording of its questions, in English: Pip, the lily pads, the hops. Eulentour's questions
// (saetze.en.js: f.suche, f.lesen, f.weiterZ, f.groesser, f.unter, f.landet, f.bisFliege, f.bisHause) where they
// fit the rules.
export default {
  'N3:check': {
    little: ['{who} counted the pads. Is that right?', '{who} counted along. Is that right?'],
    middle: ['{who} counted along as Pip hopped. Is that right?', '{who} said the numbers of the pads. Is that right?'],
    big: ['{who} counted the lily pads while Pip hopped. Is that right?', '{who} said the numbers of the pads. Is that right?'],
    school: ['{who} counted along pad by pad while Pip hopped. Is that right?', '{who} named the pads one after another. Is that right?'],
  },
  'N10:predict': {
    little: ['Where does Pip hop now?', 'And where does he hop now?'],
    middle: ['Pip hops one pad further. Where does he hop now?', 'Where does Pip hop next?'],
    big: ['Pip always hops one pad further. Where does he hop now?', 'Think of the next pad. Where does Pip hop now?'],
    school: ['Pip always hops just one pad further. Where does he hop now?', 'Think one pad ahead. Where does Pip hop next?'],
  },
  'N20:do': {
    little: ['Which pad has the {n}?', 'Where is the {n}?'],
    middle: ['Where is the lily pad with the {n}?', 'Pip wants the {n}. Where is it?'],
    big: ['Pip should hop to the {n}. Where is that lily pad?', 'Where is the lily pad with the {n}?'],
    school: ['Pip should hop to the {n}. Which lily pad is that?', 'Look at the numbers. Where is the lily pad with the {n}?'],
  },
  'N20:recognize': {
    little: ['Which pad is Pip on now?', 'Where is Pip sitting now?'],
    middle: ['Which lily pad is Pip on now?', 'Look at Pip. Which number is he sitting on?'],
    big: ['Look closely at Pip. Which lily pad is he on now?', 'Which number is Pip sitting on now?'],
    school: ['Look at the number under Pip. Which lily pad is he on?', 'Which number is on the pad Pip is sitting on now?'],
  },
  'N10:recognize': {
    little: ['Which number is under the leaf?', 'What is under the leaf?'],
    middle: ['Which number is under the leaf?', 'The leaf covers a number. Which one?'],
    big: ['Look at the pads beside it. Which number is under the leaf?', 'The leaf covers a lily pad. Which number is it?'],
    school: ['Look at the numbers on both sides. Which one is under the leaf?', 'The leaf hides a number on the track. Which one is it?'],
  },
  'N10:do': {
    little: ['A number bigger than {n}?', 'Which pad is bigger than {n}?'],
    middle: ['Where is a number bigger than {n}?', 'Pip wants to go forward. Where is a number bigger than {n}?'],
    big: ['Pip wants to go forward. Where is a number bigger than {n}?', 'Which lily pad has a number bigger than {n}?'],
    school: ['Pip wants to go forward. Find a lily pad with a number bigger than {n}.', 'Where is a lily pad with a number bigger than {n}?'],
  },
  'N16:predict': {
    little: ['Pip is on the {m}. Where will he land?', 'He hops {k} forward. Where then?'],
    middle: ['Pip is on the {m} and hops {k} pads forward. Where will he land?', 'Pip hops {k} pads forward. Where will he land?'],
    big: ['Pip sits on the {m} and hops {k} pads forward. Where will he land?', 'From the {m}, Pip hops {k} pads forward. Where will he land?'],
    school: ['Pip sits on the {m}. He hops {k} pads forward. Which pad will he land on?', 'From the {m}, Pip hops {k} pads forward. Where will he land?'],
  },
  'N17:predict': {
    little: ['Pip is on the {n}. Where will he land?', 'He hops {k} back. Where then?'],
    middle: ['Pip is on the {n} and hops {k} pads back. Where will he land?', 'Pip hops {k} pads back. Where will he land?'],
    big: ['Pip sits on the {n} and hops {k} pads back. Where will he land?', 'From the {n}, Pip hops {k} pads back. Where will he land?'],
    school: ['Pip sits on the {n}. He hops {k} pads back. Which pad will he land on?', 'From the {n}, Pip hops {k} pads back. Where will he land?'],
  },
  'N15:recognize': {
    little: ['How many hops to the fly?', 'How many hops does Pip need?'],
    middle: ['How many hops does Pip need to the fly?', 'The fly is on the {n}. How many hops for Pip?'],
    big: ['Pip is on the {m}, the fly on the {n}. How many hops does he need?', 'How many hops does Pip need to get to the fly?'],
    school: ['Pip sits on the {m}, and the fly on the {n}. How many hops does he need?', 'How many hops does Pip need from the {m} to the fly?'],
  },
  'N15:apply': {
    little: ['How many hops are missing now?', 'How many hops are still missing?'],
    middle: ['How many hops are still missing to get home?', 'Home is the {n}. How many hops are still missing?'],
    big: ['Pip is tired. How many hops are still missing to get home?', 'His home is the {n}. How many hops are still missing?'],
    school: ['Pip is tired. How many hops are still missing to the {n}, his home?', 'His home is the {n}. How many hops are still missing for Pip?'],
  },
};
