// The picnic's own wording of its questions, in English: they speak of our plates and the tray, and of what
// somebody gives the child, not of things in general (content/model/phrasings.js has the shared wording).
export default {
  'N21:do': {
    little: ['Count each of the {things} once.', 'Count every one of the {things}.'],
    middle: ["Count each of the {things} once. I'll count with you.", 'Count all the {things} with me, each one once.'],
    big: ["That's a lot. Count each of the {things} once. I'll count with you.", "You count the {things}, each one only once. I'll count along with you."],
    school: ["That's a lot of {things}. Count each one exactly once. I'll count with you.", "Count the {things} one after another, each exactly once. I'll count along with you."],
  },
  // What is left for the mole (station 4b): {n} pieces on the tray, {k} for each of us.
  'N17:predict': {
    little: ['There are {n} {things}. Each of us gets {k}. How many are left for the mole then?', 'Each of us gets {k}. How many are left for the mole then?'],
    middle: ['There are {n} {things}, and each of us gets {k}. How many are left for the mole then?', '{n} {things} on the tray. Each of us gets {k}. How many are left for the mole then?'],
    big: ['There are {n} {things}, and each of the three of us gets {k}. How many are left for the mole then?', 'Before we share: {n} {things}, {k} for each of us. How many are left for the mole then?'],
    school: ['There are {n} {things}. In a moment each of us gets {k}. How many are left for the mole then?', 'Think ahead: {n} {things}, and each of us gets {k}. How many are left for the mole then?'],
  },
  'N12:do': {
    little: ['Share out the {things}. We should all get the same number.', 'Share out the {things} so we all have the same number.'],
    middle: ['Share out the {things}, the same number for us all.', 'Can you share out the {things}? We all get the same number.'],
    big: ['Share out the {things} so we all get the same number.', 'Can you share the {things} out? Everybody should get the same number.'],
    school: ['Share out the {things} fairly, so that everybody gets the same number.', 'Can you share the {things} out so we all get the same number?'],
  },
  // The juice (pour-juice.js): cups, the wide cup and the bottle.
  'N8-same:apply': {
    little: ['Each of us gets one cup. How many cups do we need?', 'Each of us gets a cup. How many cups is that?'],
    middle: ['One cup for each of us. How many cups do we need?', 'Each of us gets one cup. How many cups is that?'],
    big: ['Each of us gets a cup of juice. How many cups do we need?', 'We want one cup for each of us. How many cups is that?'],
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
};
