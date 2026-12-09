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
  'N4:check': {
    little: ['{who} counted us. Each one once?', 'Did {who} count each of us?'],
    middle: ['{who} counted us. Did {who} count each of us once?', 'Did {who} count each one of us once?'],
    big: ['{who} counted along the row. Did {who} count each of us once?', 'Think about how {who} counted. Did {who} count each of us once?'],
    school: ['{who} counted along our row. Did {who} count each of us exactly once?', 'Think about how {who} counted us. Was each of us counted exactly once?'],
  },
  'S3:apply': {
    little: ['Which way is {place}?', 'Where is {place}?'],
    middle: ['The path goes to both sides here. Which way is {place}?', 'Look along the path. Where is {place}?'],
    big: ['Here the path goes two ways. Which way is {place}?', 'We have turned round and look the way you look. Where is {place}?'],
    school: ['The path goes to both sides here. Seen the way we look now, which way is {place}?', 'We look the same way as you now. Which end of the path is {place}?'],
  },
  'N9-fewer:predict': {
    little: ['One will go soon. How many are we then?', 'We are {n}. One will go. How many then?'],
    middle: ['We are {n}. Soon one will go on. How many are we then?', '{n} of us are here, and one will go soon. How many then?'],
    big: ['We are {n} now, and soon one will go on. How many are we then?', 'Before anybody goes: we are {n}, and one will leave. How many are we then?'],
    school: ['We are {n} now. In a moment one will go on alone. How many are we then?', 'Think ahead: {n} of us, and one will leave soon. How many are we then?'],
  },
  'N9-fewer:recognize': {
    little: ['One went on. How many now?', 'One is gone. How many are we?'],
    middle: ['We were {n}. One went on. How many are we now?', 'One of us went on. How many are we now?'],
    big: ['We were {n}, and one of us went on. How many are we now?', 'One went away from our group of {n}. How many are we now?'],
    school: ['There were {n} of us. Then one went on alone. How many are we now?', 'One of the {n} of us went on. How many are we now?'],
  },
  // How will the guest say hello today? {who}: who is about to greet.
  'P3:predict': {
    little: ['How will {who} say hello?', 'What will {who} say today?'],
    middle: ['How will {who} say hello today?', 'What do you think {who} will say today?'],
    big: ['Think of the pattern. How will {who} say hello today?', 'What will {who} say to greet us today?'],
    school: ['Think of the pattern of greetings. How will {who} say hello today?', 'Which greeting will {who} use today, if the pattern goes on?'],
  },
  'P5:predict': {
    little: ['How will {who} say hello?', 'What will {who} say today?'],
    middle: ['How will {who} say hello today?', 'What do you think {who} will say today?'],
    big: ['Think of the pattern. How will {who} say hello today?', 'What will {who} say to greet us today?'],
    school: ['Think of the pattern of greetings. How will {who} say hello today?', 'Which greeting will {who} use today, if the pattern goes on?'],
  },
};
