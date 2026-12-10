// The playground's own wording of its questions, in English (content/model/phrasings.js has the shared wording,
// which speaks of ducks and a row of swimmers): the line on the steps of blocks up to the slide, the children
// waiting in it.
export default {
  'S2:check': {
    little: ['{who} says who stands where. Is that right?', '{who} tells us who stands where. Is that right?'],
    middle: ['{who} says who stands where in the line. Is that right?', '{who} told us who stands where in the line. Is that right?'],
    big: ['{who} looked at the line and said who stands where. Is that right?', '{who} is sure who stands where in the line. Is that right?'],
    school: ['{who} claims to know who stands where in the line. Is that right?', '{who} looked along the line and said who stands where. Is that right?'],
  },
  // Somebody says which place they have in the line; nobody counts it aloud before.
  'N11:check': {
    little: ['{who} says which place it is. Is that right?', '{who} tells us the place in the line. Is that right?'],
    middle: ['{who} says which place that is. Is that right?', '{who} says the place in the line. Is that right?'],
    big: ['{who} says the place in the line. Is that right?', '{who} is sure about the place in the line. Is that right?'],
    school: ['{who} names a place in the line. Is that place right?', '{who} claims to know the place in the line. Is that right?'],
  },
  'N11:recognize': {
    little: ['Who is first in line?', 'Who is first, at the top?'],
    middle: ['Who is first in the line?', 'Look at the top of the steps. Who is first?'],
    big: ['They are waiting in a line. Who is first?', 'Look where the line starts. Who is first?'],
    school: ['Everybody waits in a line up the steps. Who is first?', 'Look where the line begins, at the top. Who is first?'],
  },
};

// The line moved up: which place is the child's character in now? The same question type as "who is first",
// in other words (src/play/visit.js, eventPhrasings).
export const MOVE_UP = {
  // Everybody slides in order from the top: who slides second, third, ...? ({place}: "second")
  'N11:recognize': {
    little: ['Count from the top. Who slides {place}?', 'Start at the top. Who goes down {place}?'],
    middle: ['We slide one after the other, from the top. Who slides {place}?', 'Counting from the top, who slides {place}?'],
    big: ['Everybody slides in turn, from the top. Who slides {place}?', 'Count from the top of the line. Who goes down the slide {place}?'],
    school: ['We all slide in order, starting at the top. Who will slide {place}?', 'Counting from the top of the steps, who goes down the slide {place}?'],
  },
};




// One more child comes, or one goes home: first one, later more (N16:apply, N17:apply above).
export const COME_ONE = {
  'N9-more:recognize': {
    little: ['{m} {things} are waiting. One more comes. How many are there now?', '{m} {things} are in line. One more comes. How many are there now?'],
    middle: ['{m} {things} are waiting, and one more comes. How many are waiting now?', '{m} {things} are in the line. One more comes. How many are there now?'],
    big: ['{m} {things} are waiting, then one more comes along. How many are waiting now?', 'There were {m} {things} in the line, and one more comes. How many are there now?'],
    school: ['{m} {things} are waiting at the slide. Then one more comes. How many are waiting now?', 'There are {m} {things} in the line, and one more comes. How many are waiting now?'],
  },
};
export const GO_ONE = {
  'N9-fewer:recognize': {
    little: ['{n} {things} were waiting. One goes home. How many are still waiting?', 'One child goes home. How many are still waiting?'],
    middle: ['{n} {things} were waiting, and one goes home. How many are still waiting?', '{n} {things} were in the line. One goes home. How many are still waiting?'],
    big: ['There were {n} {things} waiting, then one went home. How many are still waiting?', '{n} {things} were in the line, and one goes home. How many are still waiting?'],
    school: ['{n} {things} were waiting at the slide. Then one went home. How many are still waiting?', 'Of the {n} {things} in the line, one goes home. How many are still waiting?'],
  },
};

// Station 8c: everybody in the line needs a mat.
export const COUNT = {
  'N6:recognize': {
    little: ['Everybody in the line needs a mat. How many children are there?', 'How many children are in the line? They all need mats.'],
    middle: ['Everybody in the line needs a mat. How many children are in the line?', 'Look at the line. How many children are waiting?'],
    big: ['All the children in the line need mats. How many children are waiting?', 'Count the line, all together. How many children are there?'],
    school: ['The mats have to be ready for the whole line. How many children are waiting?', 'All together: how many children are in the line?'],
  },
};
