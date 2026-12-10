// The boat hire's own wording of its questions, in English: children, boats and pairs.
export default {
  'G15:predict': {
    little: ['{n} children, two in each boat. How many boats do they need?', 'Two fit in each boat. How many boats do {n} children need?'],
    middle: ['{n} children, two in each boat. How many boats do they need?', 'Two fit in each boat. How many boats do {n} children need?'],
    big: ['There are {n} children, and two fit in each boat. How many boats do they need?', 'Two in each boat. How many boats for {n} children?'],
    school: ['There are {n} children, and exactly two fit in each boat. How many boats do they need?', 'Two children in each boat. How many boats do {n} children need?'],
  },
  'G15:check': {
    little: ['{who} says how many boats, two in each. Is that right?', 'Two in each boat. How many boats? Is {who} right?'],
    middle: ['{who} says how many boats they need, two in each. Is that right?', 'Two in each boat. Is {who} right about how many boats?'],
    big: ['Two fit in each boat. Is {who} right about how many boats they need?', '{who} says how many boats {n} children need, two in each. Is that right?'],
    school: ['Exactly two fit in each boat. Is {who} right about how many boats {n} children need?', '{who} says how many boats they need, two in each. Is that right?'],
  },
  'G14:recognize': {
    little: ['Are there as many in each boat?', 'As many children in each boat?'],
    middle: ['Are there as many children in each boat?', 'Look at the boats. Are there as many in each?'],
    big: ['Look at the boats. Are there as many children in each?', 'Are there as many children in every boat?'],
    school: ['Look closely. Are there as many children in every boat?', 'Are there as many children in each boat?'],
  },
  'G5:recognize': {
    little: ['They stand in twos. How many pairs?', 'How many pairs are there?'],
    middle: ['They stand in twos. How many pairs are there?', 'How many pairs are there now?'],
    big: ['The children stand in twos. How many pairs are there?', 'Look at the twos. How many pairs are there?'],
    school: ['The {n} children stand in twos. How many pairs are there?', 'Look at the twos. How many pairs are there?'],
  },
  'G6:predict': {
    little: ['Does each child have a partner?', 'A partner for each child?'],
    middle: ['Does each child have a partner?', 'Will each child find a partner?'],
    big: ['There are {n} children. Does each child have a partner?', 'Will each child find a partner?'],
    school: ['There are {n} children. Will each child find a partner?', 'Does each of the {n} children have a partner?'],
  },
  'G16:predict': {
    little: ['Two in each boat. How many are left over?', 'How many children are left over, two in each boat?'],
    middle: ['Two in each boat. How many children are left over?', '{n} children, two in each boat. How many are left over?'],
    big: ['{n} children, two in each boat. How many are left over?', 'Two in each boat. How many children are left over?'],
    school: ['There are {n} children, two in each boat. How many are left over?', 'Two in each boat. How many of the {n} children are left over?'],
  },
};
