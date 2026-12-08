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
  // The juice (pour-juice.js): cups, the wide cup and the bottle.
  'N8-same:apply': {
    little: ['One cup for each. How many cups?', 'Each of us gets a cup. How many?'],
    middle: ['One cup for each of us. How many cups do we need?', 'Each of us gets one cup. How many cups is that?'],
    big: ['Each of us gets a cup of juice. How many cups do we need?', 'We want one cup for each of us. How many cups shall I get?'],
    school: ['Each of us should get exactly one cup. How many cups do we need?', 'Exactly one cup for each of us. How many cups is that?'],
  },
  'M4:recognize': {
    little: ['Which cup has more juice?', 'More juice: which cup?'],
    middle: ['In which cup is more juice?', 'Look at both cups. Where is more juice?'],
    big: ['Look at both cups closely. In which one is more juice?', 'Which of the two cups has more juice in it?'],
    school: ['Compare the two cups closely. Which one holds more juice?', 'Look carefully at both cups. In which one is more juice?'],
  },
  'M4:predict': {
    little: ['{who} pours into the wide cup. How high?', 'Into the wide cup. How high then?'],
    middle: ['{who} pours the juice into the wide cup. How high will it be?', 'The juice goes into the wide cup. How high will it be?'],
    big: ['{who} pours all the juice into the wide cup. How high will it be?', 'Before {who} pours it over: how high will it be?'],
    school: ['Think ahead: {who} pours all of it into the wide cup. How high will it stand?', 'If {who} pours the juice into the wide cup, how high will it stand?'],
  },
  'M4:check': {
    little: ['{who} says: higher is more. Is that right?', 'Higher means more, says {who}. Is that right?'],
    middle: ['{who} thinks higher juice means more juice. Is that right?', '{who} says the higher juice is more. Is that right?'],
    big: ['{who} says: my juice is higher, so I have more. Is that right?', '{who} is sure the higher juice is more. Is that right?'],
    school: ['{who} claims the juice that stands higher is more. Is that right?', '{who} says more juice must always stand higher. Is that right?'],
  },
  'M4:apply': {
    little: ['Juice for later. Bottle or cup?', 'For later: bottle or cup?'],
    middle: ['Juice for all of us later. Bottle or cup?', 'We take juice along for later. Bottle or cup?'],
    big: ['We want juice for all of us later. Should we take the bottle or the cup?', 'There is juice for later, for all of us. Bottle or cup?'],
    school: ['We want juice later for all of us. Should we take the bottle or the cup?', 'Think of later, when we are all thirsty. Do we take the bottle or the cup?'],
  },
};
