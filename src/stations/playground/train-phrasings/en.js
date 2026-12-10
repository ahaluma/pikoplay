// The little train's own questions, in English: put a friend into the car it would like, counted from the
// locomotive (N11, the main task since 10 December 2026), or the guest gets in by itself and says which car it
// is; counting the cars from the locomotive (level 1); and from 5 a child of the playground who would like to sit
// between two of us (S2).
export default {
  'N11:do': {
    little: ['{who} would like to sit in {place}. Can you put {who.acc} in?', 'Can you put {who.acc} in {place}, please?'],
    middle: ['{who} would like to sit in {place}. Can you put {who.acc} in?', 'Can you take {who.acc} to {place}?'],
    big: ['Count from the locomotive. Can you put {who.acc} in {place}?', '{who} wants {place}. Where is that? Put {who.acc} in.'],
    school: ['Counting from the locomotive, can you put {who.acc} in {place}?', '{who} would like {place}, counted from the locomotive. Can you put {who.acc} there?'],
  },
  'N11:check': {
    little: ['{who} says that is {place}. Is that right?', '{who} thinks that is {place}. Is that right?'],
    middle: ['{who} says that is {place}. Is that right?', 'Is {who} sitting in {place} now? Is that right?'],
    big: ['{who} counted and says that is {place}. Is that right?', '{who} is sure that is {place}. Is that right?'],
    school: ['{who} counted from the locomotive and says that is {place}. Is that right?', '{who} claims to be sitting in {place}. Is that right?'],
  },
  // Counting the cars from the locomotive, up to the car somebody would like (level 1).
  'N4:do': {
    little: ["Let's count the cars from the locomotive, each one once. I'll count along.", 'Count the cars from the locomotive, each one only once.'],
    middle: ["Let's count the cars from the locomotive up to {place}, each one once. I'll count along.", "Count every car from the locomotive once. I'll count along."],
    big: ["Count the cars from the locomotive up to {place}, each one only once. I'll count along.", "Start at the locomotive and count each car once, up to {place}. I'll count along."],
    school: ["Start at the locomotive and count each car exactly once, up to {place}. I'll count along.", "Count from the locomotive, each car exactly once, up to {place}. I'll count along."],
  },
  // Between (from 5): {figure} is the child of the playground, {place} "between you and the bear".
  'S2:do': {
    little: ['{figure} would like to sit {place}. Can you put {figure.acc} there?', 'Put {figure.acc} in the car {place}, please.'],
    middle: ['{figure} would like to sit {place}. Where is there room?', 'Can you put {figure.acc} in the car {place}?'],
    big: ['Look at who is sitting where. Can you put {figure.acc} {place}?', '{figure} would like to sit {place}. Where is there room?'],
    school: ['Look along the train. Can you put {figure.acc} in the car {place}?', '{figure} wants to sit right {place}. Where is there room for {figure.acc}?'],
  },
};
