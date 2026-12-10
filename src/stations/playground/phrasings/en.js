// The playground's own wording of its questions, in English (content/model/phrasings.js has the shared wording,
// which speaks of ducks and a row of swimmers): the line on the steps of blocks up to the slide, the children
// waiting in it.
export default {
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

// One more child is coming (8c, the main task since 10 December 2026): how many mats will we need then? Or the
// guest says how many. Below it: how many are waiting now (COUNT), and counting the children together.
export const ONE_MORE = {
  'N9-more:predict': {
    little: ['{n} children are waiting. One more is coming. How many mats will we need then?', 'One more child is coming. How many mats will we need then?'],
    middle: ['{n} children have a mat. One more is coming. How many mats will we need then?', '{n} children are waiting, and one more is coming. How many mats will we need?'],
    big: ['{n} children are waiting with their mats, and one more is coming. How many mats will we need then?', 'One more is coming to the {n} children. How many mats will we need then?'],
    school: ['{n} children are waiting at the slide, and one more is on the way. How many mats will we need altogether?', 'Think ahead: {n} children and one more. How many mats will that be?'],
  },
  'N9-more:check': {
    little: ['{n} are waiting, and one more is coming. {who} says we need {m} mats. Is that right?', 'One more is coming. {who} says {m} mats. Is that right?'],
    middle: ['{n} are waiting, and one more is coming. {who} says we need {m} mats. Is that right?', 'One more is coming to the {n}. {who} says {m} mats. Is that right?'],
    big: ['{n} children are waiting, and one more is coming. {who} says we need {m} mats. Is that right?', '{who} works it out: {n} children and one more need {m} mats. Is that right?'],
    school: ['One more is coming to the {n} children. {who} says we need {m} mats. Is that right?', '{who} claims that {n} children and one more need {m} mats. Is that right?'],
  },
  'N4:do': {
    little: ["Shall we count the children together, each one once? I'll count along.", "Count the children, each one only once. I'll count along."],
    middle: ["Shall we count the children together, each one once? I'll count along.", "Count the children, each one only once. I'll count along."],
    big: ["Shall we count the children together, each one once? I'll count along.", "Count the children, each one only once, and I'll count along."],
    school: ["Count the children one after the other, each exactly once. I'll count along.", "Shall we count the children together? Each exactly once, I'll count along."],
  },
};
