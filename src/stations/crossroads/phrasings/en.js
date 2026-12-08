// The crossroads' own wording of its questions, in English (see ../phrasings.js for the rules).
export default {
  'N6:recognize': {
    little: ['How many are we?', 'How many of us are here?'],
    middle: ['How many are we today?', 'Look at us all. How many are we?'],
    big: ['We are all standing in a row. How many are we today?', 'How many of us are going on the outing today?'],
    school: ['Look along our row. How many of us are here today?', 'How many of us are coming on the outing today?'],
  },
  'N9-more:recognize': {
    little: ['One more came. How many now?', 'One more is here. How many are we?'],
    middle: ['We were {n}. One more came. How many are we now?', 'One more is with us now. How many are we?'],
    big: ['We were {n}, and now one more is here. How many are we now?', 'One more joined our group of {n}. How many are we now?'],
    school: ['There were {n} of us. Then one more came along. How many are we now?', 'One more joined the {n} of us. How many are we now?'],
  },
  'N16:apply': {
    little: ['{m} of us. {k} more came. How many now?', 'We were {m}. {k} more. How many now?'],
    middle: ['We were {m}, and {k} more came. How many are we now?', '{m} of us were here. {k} more came. How many now?'],
    big: ['There were {m} of us, then {k} more came along. How many are we now?', 'We were {m} at the signpost, and {k} more joined. How many are we now?'],
    school: ['There were {m} of us. Then {k} more came along. How many are we now?', '{k} more joined the {m} of us at the signpost. How many are we now?'],
  },
  'N4:check': {
    little: ['{who} counted us. Each one once?', 'Did {who} count each of us?'],
    middle: ['{who} counted us. Did {who} count each of us once?', 'Did {who} count each one of us once?'],
    big: ['{who} counted along the row. Did {who} count each of us once?', 'Think about how {who} counted. Did {who} count each of us once?'],
    school: ['{who} counted along our row. Did {who} count each of us exactly once?', 'Think about how {who} counted us. Was each of us counted exactly once?'],
  },
  'S3:apply': {
    little: ['Which way is {place}?', 'Where is {place}?'],
    middle: ['The path splits here. Which way is {place}?', 'Look along the path. Where is {place}?'],
    big: ['Here the path goes two ways. Which way is {place}?', 'We look the way the path goes. Where is {place}?'],
    school: ['Here the path splits in two. Looking ahead, which way is {place}?', 'We look the way we walk. Which end of the path is {place}?'],
  },
  'N17:predict': {
    little: ['{k} will go soon. How many are left?', 'We are {n}. {k} will go. How many are left?'],
    middle: ['We are {n}. Soon {k} will go on. How many are left then?', '{n} of us are here, and {k} will go soon. How many are left then?'],
    big: ['We are {n} now, and soon {k} will go on. How many are left then?', 'Before anybody goes: we are {n}, and {k} will leave. How many are left then?'],
    school: ['We are {n} now. In a moment {k} will go on alone. How many are left then?', 'Think ahead: {n} of us, and {k} will leave soon. How many are left then?'],
  },
  'N17:apply': {
    little: ['{k} went on. How many are left?', 'We were {n}. {k} went. How many are left?'],
    middle: ['We were {n}, and {k} went on. How many are left?', '{n} of us were here. {k} went on. How many are left?'],
    big: ['There were {n} of us, then {k} went on alone. How many are left?', 'We were {n} at the signpost, and {k} went on. How many are left?'],
    school: ['There were {n} of us. Then {k} went on alone. How many are left now?', 'Of the {n} of us at the signpost, {k} went on. How many are left?'],
  },
  'N9-fewer:recognize': {
    little: ['One went on. How many now?', 'One is gone. How many are we?'],
    middle: ['We were {n}. One went on. How many are we now?', 'One of us went on. How many are we now?'],
    big: ['We were {n}, and one of us went on. How many are we now?', 'One went away from our group of {n}. How many are we now?'],
    school: ['There were {n} of us. Then one went on alone. How many are we now?', 'One of the {n} of us went on. How many are we now?'],
  },
};
