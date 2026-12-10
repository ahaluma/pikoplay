// The crossroads' own wording of its questions, in English (see ../phrasings.js for the rules).
export default {
  'N6:recognize': {
    little: ['How many of us are there?', 'How many of us are here?'],
    middle: ['How many of us are there today?', 'Look at us all. How many of us are there?'],
    big: ['We are all standing in a row. How many of us are there today?', 'How many of us are going on the outing today?'],
    school: ['Look along our row. How many of us are here today?', 'How many of us are coming on the outing today?'],
  },
  // The main task: pretzels on the bench, one for each of us.
  'N8-same:apply': {
    little: ['Everybody should get a pretzel. Put one on the bench for each of us.', 'One pretzel for each of us. Put them on the bench.'],
    middle: ['Everybody should get a pretzel. Put one on the bench for each of us.', 'One pretzel for each of us. Will you put them on the bench?'],
    big: ['Put one pretzel on the bench for each of us.', 'Each of us gets exactly one pretzel for the way. Will you put them on the bench?'],
    school: ['Put exactly one pretzel on the bench for each of us.', 'Each of us should get exactly one pretzel for the way. Will you put them on the bench?'],
  },
  'N8-same:check': {
    little: ['{who} says: that is enough pretzels. Is that right?', '{who} thinks there is enough for all of us. Is that right?'],
    middle: ['{who} says the pretzels are enough for all of us. Is that right?', '{who} thinks there are enough pretzels for all. Is that right?'],
    big: ['{who} looks at the bench and says: that is enough for all. Is that right?', '{who} is sure the pretzels are enough for all of us. Is that right?'],
    school: ['{who} claims there are enough pretzels on the bench for all. Is that right?', '{who} says there are enough pretzels for all of us. Is that right?'],
  },
  'N4:do': {
    little: ["Shall we count us together, each one once? I'll count along.", "Count us, each one only once. I'll count along."],
    middle: ["Shall we count us together, each one once? I'll count along.", "Count us, each one only once. I'll count along."],
    big: ["Shall we count us together, each one once? You count, I'll count along.", "Count us along the row, each one only once. I'll count along."],
    school: ["Count along our row, each one exactly once. I'll count along.", "Shall we count us together? Each exactly once, I'll count along."],
  },
  'S3:apply': {
    little: ['Which way is {place}?', 'Where is {place}?'],
    middle: ['The path goes to both sides here. Which way is {place}?', 'Look along the path. Where is {place}?'],
    big: ['Here the path goes two ways. Which way is {place}?', 'We have turned around and are looking the same way as you. Where is {place}?'],
    school: ['The path goes to both sides here. The way we are looking now, which way is {place}?', 'We are looking the same way as you now. Which way along the path is {place}?'],
  },
};
