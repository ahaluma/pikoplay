// The picnic's own wording of its questions, in English: they speak of our plates and the tray, and of what
// somebody gives the child, not of things in general (content/model/phrasings.js has the shared wording).
export default {
  // The shared wording of these says "them" and "there"; the picnic names the snack and where it lies
  // ({place}: on the tray, or on your plate).
  'N6:recognize': {
    little: ['How many {things} are {place}?', 'How many {things} can you see {place}?'],
    middle: ['How many {things} are {place}?', 'Look {place}. How many {things} are there?'],
    big: ['Look {place}. How many {things} can you see?', 'How many {things} are there {place}?'],
    school: ['Look at the {things} {place}. How many are there?', 'How many {things} can you see {place}?'],
  },
  'N21:do': {
    little: ['Count each of the {things} once.', 'Count every one of the {things}.'],
    middle: ["Count each of the {things} once. I'll count with you.", 'Count all the {things} with me, each one once.'],
    big: ["That's a lot. Count each of the {things} once. I'll count with you.", "You count the {things}, each one only once. I'll count along with you."],
    school: ["That's a lot of {things}. Count each one exactly once. I'll count with you.", "Count the {things} one after another, each exactly once. I'll count along with you."],
  },
  'N12:do': {
    little: ['Share out the {things}. We should all get the same number.', 'Share out the {things} so we all have the same number.'],
    middle: ['Share out the {things}, the same number for us all.', 'Can you share out the {things}? We all get the same number.'],
    big: ['Share out the {things} so we all get the same number.', 'Can you share the {things} out? Everybody should get the same number.'],
    school: ['Share out the {things} fairly, so that everybody gets the same number.', 'Can you share the {things} out so we all get the same number?'],
  },
  'N7:check': {
    little: ['{who} says there are {n} {things} now. Is that right?', '{who} thinks there are {n} {things} now. Is that right?'],
    middle: ['{who} says: now there are {n} {things}. Is that right?', '{who} thinks there are {n} {things} now. Is that right?'],
    big: ['{who} looks and says: now there are {n} {things}. Is that right?', '{who} is sure there are {n} {things} now. Is that right?'],
    school: ['{who} claims there are only {n} {things} now. Is that right?', '{who} says that now there are {n} {things} in all. Is that right?'],
  },
  'N12:apply': {
    little: ['Each has {k}. How many {things} are left?', 'Each of us has {k}. How many {things} are left over?'],
    middle: ['Each of us has {k}. How many are left over?', 'We have {k} each. How many are left on the tray?'],
    big: ['Each of us has {k} now. How many are left over on the tray?', 'We each got {k}. How many are left over?'],
    school: ['Each of us got {k}. How many are left over on the tray?', 'We got {k} each. How many {things} are left over?'],
  },
  'N8-same:check': {
    little: ['{who} says we all have the same number. Is that right?', '{who} thinks everybody has the same number. Is that right?'],
    middle: ['{who} thinks we all have the same number. Is that right?', '{who} says we all have the same number. Is that right?'],
    big: ['{who} looks at the plates and says we all have the same number. Is that right?', '{who} is sure we all have the same number. Is that right?'],
    school: ['{who} claims that we all have the same number on our plates. Is that right?', '{who} says all the plates have the same number. Is that right?'],
  },
  'N8-more:recognize': {
    little: ['Who has more, you or {figure}?', 'Who has more on the plate, you or {figure}?'],
    middle: ['Who has more {things}, you or {figure}?', 'Look at both plates. Who has more?'],
    big: ['Who has more {things} on the plate, you or {figure}?', 'Look at your plate and the other one. Who has more?'],
    school: ['Compare the two plates. Who has more {things}, you or {figure}?', 'Who has more {things} now, you or {figure}?'],
  },
  'N9-more:predict': {
    little: ['{who} gives you one more. How many will you have then?', 'You get one more. How many will you have then?'],
    middle: ['{who} gives you one more. How many will you have then?', 'You have {n}. You get one more. How many will you have then?'],
    big: ['You have {n}, and {who} gives you one more. How many will you have then?', 'If {who} gives you one more, how many will you have?'],
    school: ['You have {n} now. If {who} gives you one more, how many will you have then?', 'Think ahead: {who} gives you one more. How many will you have then?'],
  },
  // The juice (pour-juice.js): cups, the wide cup and the bottle.
  'N8-same:apply': {
    little: ['Each of us gets one cup. How many cups do we need?', 'Each of us gets a cup. How many cups is that?'],
    middle: ['One cup for each of us. How many cups do we need?', 'Each of us gets one cup. How many cups is that?'],
    big: ['Each of us gets a cup of juice. How many cups do we need?', 'We want one cup for each of us. How many cups shall I get?'],
    school: ['Each of us should get exactly one cup. How many cups do we need?', 'Exactly one cup for each of us. How many cups is that?'],
  },
  'M4:recognize': {
    little: ['Which cup has more juice?', 'In which cup is there more juice?'],
    middle: ['In which cup is more juice?', 'Look at both cups. Where is more juice?'],
    big: ['Look at both cups closely. In which one is more juice?', 'Which of the two cups has more juice in it?'],
    school: ['Compare the two cups closely. Which one holds more juice?', 'Look carefully at both cups. In which one is more juice?'],
  },
  'M4:predict': {
    little: ['{who} pours the juice into the wide cup. How high will it be?', 'The juice goes into the wide cup. How high will it be then?'],
    middle: ['{who} pours the juice into the wide cup. How high will it be?', 'The juice goes into the wide cup. How high will it be?'],
    big: ['{who} pours all the juice into the wide cup. How high will it be?', 'Before {who} pours it into the wide cup: how high will the juice be?'],
    school: ['Think ahead: {who} pours all of it into the wide cup. How high will the juice be?', 'If {who} pours the juice into the wide cup, how high will the juice be?'],
  },
  'M4:check': {
    little: ['{who} says the higher juice is more juice. Is that right?', '{who} thinks the cup where the juice is higher has more. Is that right?'],
    middle: ['{who} thinks that where the juice is higher, there is more juice. Is that right?', '{who} says the higher juice is more. Is that right?'],
    big: ['{who} says: my juice is higher, so I have more. Is that right?', '{who} is sure the higher juice is more. Is that right?'],
    school: ['{who} claims the juice that is higher up is more. Is that right?', '{who} says more juice is always higher up in the cup. Is that right?'],
  },
  'M4:apply': {
    little: ['We want juice for later. Which holds more, the bottle or the cup?', 'Which holds more juice, the bottle or the cup?'],
    middle: ['We want juice for all of us later. Which holds more, bottle or cup?', 'We take juice along for later. Which holds more, bottle or cup?'],
    big: ['We want juice for all of us later. Which holds more, the bottle or the cup?', 'There is juice for later, for all of us. Which holds more, bottle or cup?'],
    school: ['We want juice later for all of us. Which holds more, the bottle or the cup?', 'Think of later, when we are all thirsty. Which holds more, the bottle or the cup?'],
  },
};
