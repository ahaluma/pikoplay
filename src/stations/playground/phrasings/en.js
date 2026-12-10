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

// Mats for the line as a ladder (8c): the child puts the mats by the box; the guest asks if it is enough; the
// children are counted together when it did not fit.
export const MATS = {
  'N8-same:apply': {
    little: ['Every child in the line needs a mat. Put one out for each.', 'One mat for every child. Put the mats by the box.'],
    middle: ['Every child in the line needs a mat. Put one out for each.', 'Everybody slides on a mat, one each. Will you put the mats by the box?'],
    big: ['Put enough mats by the box for every child in the line to get one.', 'Every child in the line gets exactly one mat. Will you put the mats by the box?'],
    school: ['Put just enough mats by the box for every child in the line to get exactly one.', 'Every child should get exactly one mat, or they start squabbling. Will you put the mats by the box?'],
  },
  'N8-same:check': {
    little: ['{who} says: that is enough. Is that right?', '{who} thinks the mats are enough. Is that right?'],
    middle: ['{who} says the mats are enough for the whole line. Is that right?', '{who} thinks that is enough for all. Is that right?'],
    big: ['{who} looks at the mats and says: that is enough. Is that right?', '{who} is sure the mats are enough for all the children. Is that right?'],
    school: ['{who} claims the mats by the box are enough for the whole line. Is that right?', '{who} says there are enough mats for all the children. Is that right?'],
  },
  'N4:do': {
    little: ["Shall we count the children together, each one once? I'll count along.", "Count the children, each one only once. I'll count along."],
    middle: ["Shall we count the children together, each one once? I'll count along.", "Count the children, each one only once. I'll count along."],
    big: ["Shall we count the children together, each one once? I'll count along.", "Count the children, each one only once, and I'll count along."],
    school: ["Count the children one after the other, each exactly once. I'll count along.", "Shall we count the children together? Each exactly once, I'll count along."],
  },
};
