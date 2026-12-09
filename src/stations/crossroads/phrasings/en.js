// The crossroads' own wording of its questions, in English (see ../phrasings.js for the rules).
export default {
  'N6:recognize': {
    little: ['How many of us are there?', 'How many of us are here?'],
    middle: ['How many of us are there today?', 'Look at us all. How many of us are there?'],
    big: ['We are all standing in a row. How many of us are there today?', 'How many of us are going on the outing today?'],
    school: ['Look along our row. How many of us are here today?', 'How many of us are coming on the outing today?'],
  },
  'N9-more:recognize': {
    little: ['One more came. How many of us are there now?', 'One more is here. How many of us are there now?'],
    middle: ['There were {n} of us. One more came. How many of us are there now?', 'One more is with us now. How many of us are there?'],
    big: ['There were {n} of us, and now one more is here. How many of us are there now?', 'One more joined our group of {n}. How many of us are there now?'],
    school: ['There were {n} of us. Then one more came along. How many of us are there now?', 'One more joined the {n} of us. How many of us are there now?'],
  },
  'N4:check': {
    little: ['{who} counted us. Was each of us counted once?', 'Did {who} count each of us?'],
    middle: ['{who} counted us. Did {who} count each of us once?', 'Did {who} count each one of us once?'],
    big: ['{who} counted along the row. Did {who} count each of us once?', 'Think about how {who} counted. Did {who} count each of us once?'],
    school: ['{who} counted along our row. Did {who} count each of us exactly once?', 'Think about how {who} counted us. Was each of us counted exactly once?'],
  },
  'S3:apply': {
    little: ['Which way is {place}?', 'Where is {place}?'],
    middle: ['The path goes to both sides here. Which way is {place}?', 'Look along the path. Where is {place}?'],
    big: ['Here the path goes two ways. Which way is {place}?', 'We have turned around and are looking the same way as you. Where is {place}?'],
    school: ['The path goes to both sides here. The way we are looking now, which way is {place}?', 'We are looking the same way as you now. Which way along the path is {place}?'],
  },
  'N9-fewer:predict': {
    little: ['One will go soon. How many of us will there be then?', 'There are {n} of us. One will go. How many will there be then?'],
    middle: ['There are {n} of us. Soon one will go on. How many of us will there be then?', '{n} of us are here, and one will go soon. How many will there be then?'],
    big: ['There are {n} of us now, and soon one will go on. How many of us will there be then?', 'Before anybody goes: there are {n} of us, and one will leave. How many will there be then?'],
    school: ['There are {n} of us now. In a moment one will go on alone. How many of us will there be then?', 'Think ahead: there are {n} of us, and one will leave soon. How many will there be then?'],
  },
  'N9-fewer:recognize': {
    little: ['One went on. How many of us are there now?', 'One is gone. How many of us are here now?'],
    middle: ['There were {n} of us. One went on. How many of us are there now?', 'One of us went on. How many of us are there now?'],
    big: ['There were {n} of us, and one of us went on. How many of us are there now?', 'One went away from our group of {n}. How many of us are there now?'],
    school: ['There were {n} of us. Then one went on alone. How many of us are there now?', 'One of the {n} of us went on. How many of us are there now?'],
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
