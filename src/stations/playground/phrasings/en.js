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
  'N16:apply': {
    little: ['{m} {things} are waiting. {k} more come. How many are there now?', '{m} {things} are in line. {k} more come. How many are there now?'],
    middle: ['{m} {things} are waiting, and {k} more come. How many are waiting now?', '{m} {things} are in the line. {k} more come. How many are there now?'],
    big: ['{m} {things} are waiting, then {k} more come along. How many are waiting now?', 'There were {m} {things} in the line, and {k} more come. How many are there now?'],
    school: ['{m} {things} are waiting at the slide. Then {k} more come. How many are waiting now?', 'There are {m} {things} in the line, and {k} more come. How many are waiting now?'],
  },
  'N17:apply': {
    little: ['{n} {things} were waiting. {k} go home. How many are still waiting?', '{k} {things} go home. How many are still waiting?'],
    middle: ['{n} {things} were waiting, and {k} go home. How many are still waiting?', '{n} {things} were in the line. {k} go home. How many are still waiting?'],
    big: ['There were {n} {things} waiting, then {k} went home. How many are still waiting?', '{n} {things} were in the line, and {k} go home. How many are still waiting?'],
    school: ['{n} {things} were waiting at the slide. Then {k} went home. How many are still waiting?', 'Of the {n} {things} in the line, {k} go home. How many are still waiting?'],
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

// Which step is somebody standing on, counted from the bottom ({place}: who)?
export const WHICH_STEP = {
  'N11:recognize': {
    little: ['Count from the bottom. Who is on the {place} step?', 'Start at the bottom. Who stands on the {place} step?'],
    middle: ['Counting from the bottom, who is on the {place} step?', 'Count the steps from the bottom. Who is on the {place} one?'],
    big: ['Children are waiting on the steps. Who is on the {place} step from the bottom?', 'Count from the bottom. Who is standing on the {place} step?'],
    school: ['Counting from the bottom, who is standing on the {place} step?', 'Children are waiting on the steps. Who is on the {place} step, from the bottom?'],
  },
};

// How many blocks are in the step under somebody?
export const BLOCKS = {
  'N6:recognize': {
    little: ['How many blocks are under {place}?', 'How many blocks are in the step under {place}?'],
    middle: ['{place} stands on a step. How many blocks does it have?', 'How many blocks are in the step under {place}?'],
    big: ['Look at the step {place} is standing on. How many blocks does it have?', 'The steps are made of blocks. How many blocks are under {place}?'],
    school: ['The step {place} is standing on is made of blocks. How many are there?', 'The steps are built from soft blocks. How many blocks are in the step under {place}?'],
  },
};

// The next step has one block more ({n}: the blocks under {place}). How many?
export const NEXT_STEP = {
  'N9-more:predict': {
    little: ['Under {place} are {n} blocks. The next step has one more. How many blocks does it have?', '{place} stands on {n} blocks. The next step has one more. How many blocks is that?'],
    middle: ['{place} stands on {n} blocks. The next step has one block more. How many blocks does it have?', 'The step under {place} has {n} blocks. The next one has one more. How many is that?'],
    big: ['{place} is standing on a step with {n} blocks. The next step has one more. How many blocks does it have?', 'There are {n} blocks under {place}. The step above has one block more. How many blocks are in it?'],
    school: ['{place} is standing on a step with {n} blocks. The step above has one block more. How many blocks does that step have?', 'The step under {place} is {n} blocks high. The next step up has one more. How many blocks does it have?'],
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

// A block fell off: which step is missing it?
export const FALLEN = {
  'P4:recognize': {
    little: ['A block fell off. Which step is missing one?', 'Which step is missing a block?'],
    middle: ['A block fell down. Which step is missing a block now?', 'One step is missing a block. Where does it belong?'],
    big: ['A block has fallen off the steps. Which step is missing a block?', 'Look along the steps. One is missing a block. Which one?'],
    school: ['A block fell off one of the steps. Which step is missing a block now?', 'Look at the steps one after another. Which one is missing a block?'],
  },
};

// How many steps higher ({place}: the fox than the mouse)?
export const HIGHER = {
  'N19:recognize': {
    little: ['How many steps higher is {place}?', 'Count the steps. How many steps higher is {place}?'],
    middle: ['Look at the two. How many steps higher is {place}?', 'Look at the steps. How many steps higher is {place}?'],
    big: ['Both are waiting on the steps. How many steps higher is {place}?', 'Look at the steps between them. How many steps higher is {place}?'],
    school: ['Two of them are waiting on the steps. How many steps higher is {place}?', 'Count the steps between the two. How many steps higher is {place}?'],
  },
};
