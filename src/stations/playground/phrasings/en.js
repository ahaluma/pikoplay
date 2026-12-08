// The playground's own wording of its questions, in English (content/model/phrasings.js has the shared wording,
// which speaks of ducks and a row of swimmers): the line at the slide, the children waiting in it.
export default {
  'N11:recognize': {
    little: ['Who is first in line?', 'Who is first?'],
    middle: ['Who is first in the line?', 'Look at the ladder. Who is first?'],
    big: ['They are waiting in a line. Who is first?', 'Look where the line starts. Who is first?'],
    school: ['Everybody waits in a line to the ladder. Who is first?', 'Look where the line begins, at the ladder. Who is first?'],
  },
  'N7:recognize': {
    little: ['Now close together. More, fewer, or the same number?', 'They moved closer. More, fewer, or the same number?'],
    middle: ['They moved closer together. Are there more, fewer or the same number?', 'The line is short now. Are there more, fewer or the same number?'],
    big: ['Everybody moved closer together. Are there more, fewer or the same number now?', 'The gaps are gone. Are there more, fewer or the same number of {things}?'],
    school: ['The {things} moved close together. Does that make more, fewer or the same number?', 'The line is shorter now. Are there more, fewer or the same number as before?'],
  },
  'N16:apply': {
    little: ['{m} are waiting. {k} more come. How many now?', '{m} wait, and {k} more come. How many now?'],
    middle: ['{m} are waiting, and {k} more come. How many are waiting now?', '{m} {things} are in the line. {k} more come. How many now?'],
    big: ['{m} {things} are waiting, then {k} more come along. How many are waiting now?', 'There were {m} in the line, and {k} more come. How many now?'],
    school: ['{m} {things} are waiting at the slide. Then {k} more come. How many are waiting now?', 'There are {m} {things} in the line, and {k} more come. How many are waiting now?'],
  },
  'N17:apply': {
    little: ['{n} waited. {k} go home. How many still wait?', '{k} go home. How many still wait?'],
    middle: ['{n} were waiting, and {k} go home. How many are still waiting?', '{n} {things} were in the line. {k} go home. How many still wait?'],
    big: ['There were {n} {things} waiting, then {k} went home. How many are still waiting?', '{n} were in the line, and {k} go home. How many still wait?'],
    school: ['{n} {things} were waiting at the slide. Then {k} went home. How many are still waiting?', 'Of the {n} {things} in the line, {k} go home. How many are still waiting?'],
  },
};

// The line moved up: which place is the child's character in now? The same question type as "who is first",
// in other words (src/play/visit.js, eventPhrasings).
export const MOVE_UP = {
  'N11:recognize': {
    little: ['Which place are you in now?', 'Where are you in line now?'],
    middle: ['The line moved up. Which place are you in now?', 'Count from the ladder. Which place are you in now?'],
    big: ['Some have slid down already. Which place are you in now?', 'Count from the ladder. Which place are you in now?'],
    school: ['The line has moved up. Counting from the ladder, which place are you in?', 'Some children have slid down. Which place are you in now?'],
  },
};
