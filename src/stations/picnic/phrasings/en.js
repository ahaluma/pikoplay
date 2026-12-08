// The picnic's own wording of its questions, in English: they speak of our plates and the tray, and of what
// somebody gives the child, not of things in general (content/model/phrasings.js has the shared wording).
export default {
  'N12:apply': {
    little: ['Each has {k}. How many are left?', 'Each of us has {k}. How many left over?'],
    middle: ['Each of us has {k}. How many are left over?', 'We have {k} each. How many are left on the tray?'],
    big: ['Each of us has {k} now. How many are left over on the tray?', 'We each got {k}. How many are left over?'],
    school: ['Each of us got {k}. How many are left over on the tray?', 'We got {k} each. How many {things} are left over?'],
  },
  'N8-same:check': {
    little: ['{who} says: same number. Is that right?', 'Same number for all, says {who}. Is that right?'],
    middle: ['{who} thinks we all have the same number. Is that right?', '{who} says we all have the same number. Is that right?'],
    big: ['{who} looks at the plates and says: the same number for all. Is that right?', '{who} is sure we all have the same number. Is that right?'],
    school: ['{who} claims that we all have the same number on our plates. Is that right?', '{who} says all the plates have the same number. Is that right?'],
  },
  'N8-more:recognize': {
    little: ['Who has more, you or {figure}?', 'More: you or {figure}?'],
    middle: ['Who has more {things}, you or {figure}?', 'Look at both plates. Who has more?'],
    big: ['Who has more {things} on the plate, you or {figure}?', 'Look at your plate and the other one. Who has more?'],
    school: ['Compare the two plates. Who has more {things}, you or {figure}?', 'Who has more {things} now, you or {figure}?'],
  },
  'N9-more:predict': {
    little: ['{who} gives you one more. How many then?', 'One more for you. How many then?'],
    middle: ['{who} gives you one more. How many will you have then?', 'You have {n}. One more comes. How many will you have?'],
    big: ['You have {n}, and {who} gives you one more. How many will you have then?', 'If {who} gives you one more, how many will you have?'],
    school: ['You have {n} now. If {who} gives you one more, how many will you have then?', 'Think ahead: {who} gives you one more. How many will you have then?'],
  },
};
