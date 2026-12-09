// The picnic's own wording of its questions, in English: they speak of our plates and the tray, and of what
// somebody gives the child, not of things in general (content/model/phrasings.js has the shared wording).
export default {
  // The shared wording of these says "them" and "there"; the picnic names the snack and where it lies
  // ({place}: on the tray, or on your plate).
  'N6:recognize': {
    little: ['How many {things} are {place}?', 'Look {place}. How many {things}?'],
    middle: ['How many {things} are {place}?', 'Look {place}. How many {things} are there?'],
    big: ['Look {place}. How many {things} can you see?', 'How many {things} are there {place}?'],
    school: ['Look at the {things} {place}. How many are there?', 'How many {things} can you see {place}?'],
  },
  'N21:do': {
    little: ['Count each of the {things} once.', 'Count every one of the {things}.'],
    middle: ['Count each of the {things} once. I count along.', 'Count every one of the {things} once, with me.'],
    big: ['That is a lot. Count each of the {things} once, I count along.', 'You count the {things}, each one only once. I count along.'],
    school: ['That is a lot of {things}. Count each exactly once, I count along.', 'Count the {things} one after another, each exactly once. I count along.'],
  },
  'N12:do': {
    little: ['Share the {things}. Same number for all.', 'Share out the {things}. All the same number.'],
    middle: ['Share out the {things}, the same number for us all.', 'Can you share the {things} out? All get the same number.'],
    big: ['Share out the {things} so we all get the same number.', 'Can you share the {things} out? Everybody should get the same number.'],
    school: ['Share out the {things} fairly, so that everybody gets the same number.', 'Can you share the {things} out so we all get the same number?'],
  },
  'N7:check': {
    little: ['{who} says: now {n} {things}. Is that right?', '{who} thinks: {n} {things} now. Is that right?'],
    middle: ['{who} says: now there are {n} {things}. Is that right?', '{who} thinks there are {n} {things} now. Is that right?'],
    big: ['{who} looks and says: now there are {n} {things}. Is that right?', '{who} is sure there are {n} {things} now. Is that right?'],
    school: ['{who} claims there are only {n} {things} now. Is that right?', '{who} says that now there are {n} {things} in all. Is that right?'],
  },
  'N12:apply': {
    little: ['Each has {k}. How many {things} are left?', 'Each of us has {k}. How many {things} left over?'],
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
    little: ['{who} gives you one more. How many have you then?', 'One more for you. How many have you then?'],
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
    little: ['Juice for later. Which holds more?', 'Bottle or cup: which holds more?'],
    middle: ['Juice for all of us later. Which holds more, bottle or cup?', 'We take juice along for later. Which holds more, bottle or cup?'],
    big: ['We want juice for all of us later. Which holds more, the bottle or the cup?', 'There is juice for later, for all of us. Which holds more, bottle or cup?'],
    school: ['We want juice later for all of us. Which holds more, the bottle or the cup?', 'Think of later, when we are all thirsty. Which holds more, the bottle or the cup?'],
  },
};
