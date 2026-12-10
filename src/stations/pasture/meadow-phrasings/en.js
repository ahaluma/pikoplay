// The meadow's own wording of its questions, in English (see meadow-phrasings.js).
export default {
  'N6:recognize': {
    little: ['How many {things} are there?', 'How many {things} do you see?'],
    middle: ['How many {things} are on the meadow?', 'Look closely. How many {things} are there?'],
    big: ['The {things} are out on the meadow. How many are there?', 'Look across the meadow. How many {things} are there?'],
    school: ['Look across the whole meadow. How many {things} are there?', 'Some are near, some far away. How many {things} are on the meadow?'],
  },
  'N4:do': {
    little: ['Count the {things}, each one once.', 'Count each one once.'],
    middle: ["Count the {things}, each only once. I'll count with you.", 'Count all the {things} with me, each one once.'],
    big: ['Count the {things} on the meadow, each one only once.', 'Let us count the {things}. Each one only once.'],
    school: ['Count all the {things} on the meadow, each one exactly once.', 'Count the {things} one by one, each exactly once.'],
  },
  'N6:check': {
    little: ['{who} counted {n} {things}. Is that right?', '{who} says {n} {things}. Is that right?'],
    middle: ['{who} counted {n} {things}. Is that right?', '{who} says: those are {n} {things}. Is that right?'],
    big: ['{who} counted the {things} and says {n}. Is that right?', '{who} has finished counting: {n} {things}. Is that right?'],
    school: ['{who} counted the {things} on the meadow and got {n}. Is that right?', '{who} pointed at the {things} while counting and says {n}. Is that right?'],
  },
  'N16:apply': {
    little: ['There were {m} {things}. {k} more came. How many are there now?', '{k} more {things} came! How many are there now?'],
    middle: ['There were {m} {things}, and {k} more came. How many are there now?', '{k} more came onto the meadow. How many {things} are there now?'],
    big: ['There were {m} {things}, and {k} more just came. How many are there now?', '{k} more joined the {m} on the meadow. How many are there now?'],
    school: ['There were {m} {things} on the meadow, and {k} more just came. How many are there now?', '{k} more joined the {m} {things} on the meadow. How many are there now?'],
  },
  'N16:predict': {
    little: ['{k} more {things} are coming. How many will there be then?', 'There are {m} {things}, and {k} more are coming. How many will there be?'],
    middle: ['There are {m}. {k} more are coming. How many will there be?', '{k} more are coming. How many {things} will there be?'],
    big: ['There are {m} {things}, and {k} more are coming. How many will there be?', 'When the {k} more are here, how many {things} will there be?'],
    school: ['There are {m} {things} on the meadow, and {k} more are coming. How many will there be then?', 'Think ahead: {m} {things} and {k} more. How many will be on the meadow?'],
  },
  'N16:check': {
    little: ['{k} more {things} came. {who} says there are {n} now. Is that right?', 'There were {m} {things}, and {k} more came. {who} says there are {n}. Is that right?'],
    middle: ['There were {m}, and {k} more came. {who} says {n}. Is that right?', '{k} more came. {who} says there are {n} now. Is that right?'],
    big: ['There were {m} {things}, then {k} more came. {who} says {n}. Is that right?', '{who} works it out: {m} and {k} more make {n}. Is that right?'],
    school: ['{k} more joined the {m} {things}. {who} says there are {n} now. Is that right?', '{who} claims that {m} and {k} more make {n}. Is that right?'],
  },
  'N16:do': {
    little: ['There are {m} {things} here. Bring more until there are {n}.', 'There should be {n} {things}. Bring some more.'],
    middle: ['There are {m} {things}. Bring more until there are {n}.', 'There should be {n} {things} on the meadow. Bring more.'],
    big: ['There are {m} {things} on the meadow. Bring more until there are {n}.', 'There should be {n} {things} on the meadow. Bring more until it fits.'],
    school: ['There are {m} {things} on the meadow. Bring more until there are exactly {n}.', 'There should be exactly {n} {things} on the meadow. Bring more until it fits.'],
  },
  'N17:apply': {
    little: ['{k} {things} are gone. How many are left?', 'There were {n} {things}. {k} went away. How many are left?'],
    middle: ['There were {n} {things}, and {k} went away. How many are left?', '{k} just went away. How many {things} are left?'],
    big: ['There were {n} {things} on the meadow, and {k} went away. How many are left?', '{k} of the {n} {things} went away. How many are left?'],
    school: ['There were {n} {things} on the meadow, and {k} just went away. How many are left?', '{k} of our {n} {things} went away. How many are left on the meadow?'],
  },
  'N17:predict': {
    little: ['{k} {things} will go. How many are left then?', 'There are {n} {things}. {k} will go. How many are left then?'],
    middle: ['There are {n} {things}. Soon {k} will go. How many are left then?', '{k} are about to go. How many {things} are left then?'],
    big: ['There are {n} {things}, and {k} will go away soon. How many are left then?', 'When those {k} have gone, how many {things} are left?'],
    school: ['There are {n} {things} on the meadow, and {k} will go soon. How many are left then?', 'Think ahead: {n} {things}, and {k} go away. How many are left on the meadow?'],
  },
  'N17:check': {
    little: ['{k} {things} are gone. {who} says {m} are left. Is that right?', '{who} says {m} {things} are left. Is that right?'],
    middle: ['{k} {things} went away. {who} says {m} are left. Is that right?', '{who} looks and says: {m} {things} are left. Is that right?'],
    big: ['There were {n}, and {k} went away. {who} says {m} are left. Is that right?', '{who} is sure that {m} {things} are left. Is that right?'],
    school: ['{k} of the {n} {things} went away. {who} says {m} are left. Is that right?', '{who} looks at the meadow and says {m} are left. Is that right?'],
  },
  'N15:predict': {
    little: ['There are {n} {things}. You can see {m}. How many are {hideout}?', 'There are {n} {things}. How many are {hideout}?'],
    middle: ['There are {n} {things}. You see {m}. How many are {hideout}?', 'We know there are {n} {things}. How many are {hideout}?'],
    big: ['There are {n} {things}, but you only see {m}. How many are {hideout}?', 'The farmer has {n} {things}. You can see {m}. How many are {hideout}?'],
    school: ['There are {n} {things} in all, and you can see {m}. How many are {hideout}?', 'Of the {n} {things} you can see {m}. How many are {hideout} right now?'],
  },
};
