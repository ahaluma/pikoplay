// The crossroads' own wording of its questions, in English (see ../phrasings.js for the rules).
export default {
  // The main task: how many pretzels are left in the bag (nobody can see in).
  'N17:predict': {
    little: ['There were {n} pretzels in the bag. We ate {k} of them. How many are left in the bag?', 'We took {k} out of the bag. How many are left in it?'],
    middle: ['There were {n} pretzels in the bag, and we ate {k} of them. How many are left in the bag?', '{n} pretzels went into the bag, and {k} came out again. How many are left in it?'],
    big: ['There were {n} pretzels in the bag. We ate {k} of them. How many are left in the bag now?', 'Nobody can see into the bag. {n} went in, {k} came out. How many are left?'],
    school: ['{n} pretzels went into the bag, and we ate {k} of them. How many are left in the bag?', 'Think it out without looking: {n} in the bag, {k} taken out. How many are left?'],
  },
  'N17:check': {
    little: ['{who} says {m} are left in the bag. Is that right?', '{who} thinks {m} are left in there. Is that right?'],
    middle: ['{who} shook the bag and says {m} are left. Is that right?', '{who} thinks {m} pretzels are left in the bag. Is that right?'],
    big: ['{n} went in, {k} came out. {who} says {m} are left. Is that right?', '{who} is sure {m} pretzels are left in the bag. Is that right?'],
    school: ['{n} in the bag, {k} taken out. {who} says {m} are left. Is that right?', '{who} claims {m} pretzels are left in the bag. Is that right?'],
  },
  // A level down: the pretzels stay on the bench, and we see them taken.
  'N6:recognize': {
    little: ['We ate {k} of them. How many are left on the bench?', 'How many pretzels are left on the bench?'],
    middle: ['There were {n} pretzels, and we ate {k} of them. How many are left on the bench?', 'Look at the bench. How many pretzels are left for the way home?'],
    big: ['There were {n} pretzels on the bench, and we ate {k} of them. How many are left?', 'How many pretzels are left on the bench for the way home?'],
    school: ['{n} pretzels lay on the bench, and {k} were taken. How many are left?', 'How many pretzels are left on the bench for the way home?'],
  },
  'N4:do': {
    little: ["How many are left for the way home? Shall we count them together? I'll count along.", "How many pretzels are left? Count them with me. I'll count along."],
    middle: ["How many are left for the way home? Shall we count them together? I'll count along.", "How many pretzels are left? Count them, one after the other. I'll count along."],
    big: ["How many are left for the way home? Count the pretzels, one after the other. I'll count along.", "How many pretzels are left? You count, I'll count along."],
    school: ["How many pretzels are left? Count them, one after the other. I'll count along.", "How many are left for the way home? You count, I'll count along."],
  },
  'S3:apply': {
    little: ['Which way is {place}?', 'Where is {place}?'],
    middle: ['The path goes to both sides here. Which way is {place}?', 'Look along the path. Where is {place}?'],
    big: ['Here the path goes two ways. Which way is {place}?', 'We have turned around and are looking the same way as you. Where is {place}?'],
    school: ['The path goes to both sides here. The way we are looking now, which way is {place}?', 'We are looking the same way as you now. Which way along the path is {place}?'],
  },
};
