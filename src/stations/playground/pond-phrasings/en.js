// The frog pond's own wording of its questions, in English: Pip, the lily pads, the hops. Eulentour's questions
// (saetze.en.js: f.suche, f.lesen, f.weiterZ, f.groesser, f.unter, f.landet, f.bisFliege, f.bisHause) where they
// fit the rules.
export default {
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
  // One pad first, later more (decided 9 December 2026): one hop forward or back.
  'N15:apply': {
    little: ['How many hops are still missing to get home?', 'How many hops are still missing?'],
    middle: ['How many hops are still missing to get home?', 'Home is the {n}. How many hops are still missing?'],
    big: ['{figure} is tired. How many hops are still missing to get home?', 'His home is the {n}. How many hops are still missing?'],
    school: ['{figure} is tired. How many hops are still missing to the {n}, his home?', 'His home is the {n}. How many hops are still missing for {figure}?'],
  },
  // Pip's flower (up, on the pads to 10): one back, one further.
  'N9-fewer:predict': {
    little: ['{figure} is on the {n}. He hops one back. Where does he land?', 'One back from the {n}. Where does {figure} land?'],
    middle: ['{figure} is on the {n}. He hops one back. Where does he land?', 'One back from the {n}. Which pad does {figure} land on?'],
    big: ['{figure} is sitting on the {n} and hops one back. Where does he land?', 'One pad back from the {n}. Where does {figure} land?'],
    school: ['{figure} is sitting on the {n} and hops one pad back. Which pad does he land on?', 'Think of the pad before the {n}. Where does {figure} land?'],
  },
  'N9-more:predict': {
    little: ['{figure} is on the {n}. He hops one further. Where does he land?', 'One further from the {n}. Where does {figure} land?'],
    middle: ['{figure} is on the {n}. He hops one further. Where does he land?', 'One further from the {n}. Which pad does {figure} land on?'],
    big: ['{figure} is sitting on the {n} and hops one further. Where does he land?', 'One pad further from the {n}. Where does {figure} land?'],
    school: ['{figure} is sitting on the {n} and hops one pad further. Which pad does he land on?', 'Think of the pad after the {n}. Where does {figure} land?'],
  },
};
