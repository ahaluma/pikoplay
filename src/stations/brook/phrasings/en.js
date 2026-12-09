// The brook's own wording of its questions, in English (content/model/phrasings.js has the shared wording).
// Every question says what it is about: the slats in the railing, the boards and the hole in the floor.
// Counting starts on the left.
const next = {
  do: {
    little: ['Which slats come next?', 'How does the railing go on?'],
    middle: ['The pattern stops here. Which slats come next?', 'Can you put the slats in the same way?'],
    big: ['The plan stops here. Can you go on with the slats the same way?', 'How does the pattern in the railing go on? Put the next slats in.'],
    school: ['The plan only shows the beginning. Can you go on with the slats the same way?', 'Carry on the same way, please. Which slats come next in the railing?'],
  },
  recognize: {
    little: ['Which slat comes next?', 'Which slat comes now?'],
    middle: ['Look at the railing. Which slat comes next?', 'Which slat goes into the railing now?'],
    big: ['Look at the railing closely. Which slat comes next?', 'The pattern always goes the same way. Which slat comes next?'],
    school: ['Look how the pattern in the railing goes. Which slat comes next?', 'The pattern goes on the same way. Which slat comes next?'],
  },
  predict: {
    little: ['Which slat goes at the end?', 'Which slat goes right at the end?'],
    middle: ['Which slat goes right at the end of the railing?', 'Think ahead. Which slat goes at the end?'],
    big: ['Think ahead: which slat goes right at the end of the railing?', 'There are gaps in between. Which slat goes at the end?'],
    school: ['Think ahead without filling the gaps. Which slat goes at the end?', 'Which slat goes at the end, if the pattern goes on the same way?'],
  },
  check: {
    little: ['{who} says which slat comes next. Is that right?', '{who} thinks that slat comes next. Is that right?'],
    middle: ['{who} says which slat comes next. Is that right?', '{who} thinks that slat comes next. Is that right?'],
    big: ['{who} looks at the railing and says which slat comes next. Is that right?', '{who} is sure which slat comes next. Is that right?'],
    school: ['{who} claims to know which slat comes next. Is that right?', '{who} says the railing goes on with that slat. Is that right?'],
  },
};

export default {
  'P1:do': {
    little: ['Put the slats of the same colour together, please.', 'Put slats of one colour together.'],
    middle: ['Can you put the slats together by colour?', 'Put the slats together by colour, please.'],
    big: ['The slats are mixed up. Can you put the same colours together?', 'Can you sort the slats by colour?'],
    school: ['The slats are mixed up. Can you sort them by their colour?', 'Sort the slats, please: the same colours together.'],
  },
  'P1:check': {
    little: ['{who} says the slats are sorted now. Is that right?', '{who} thinks all the slats are sorted. Is that right?'],
    middle: ['{who} says the slats are sorted by colour. Is that right?', '{who} thinks the same slats are together now. Is that right?'],
    big: ['{who} looks at the slats and says they are all sorted. Is that right?', '{who} is sure the slats are sorted by colour. Is that right?'],
    school: ['{who} claims that the slats are sorted by colour. Is that right?', '{who} says slats of the same colour lie together now. Is that right?'],
  },
  // Two or three slats are missing: the shared wording speaks of one gap.
  'P2:do': {
    little: ['Which slats go in the gaps?', 'Look at the plan. Which slat goes where?'],
    middle: ['Look at the plan. Which slats go in the gaps?', 'Can you put the slats in like the plan?'],
    big: ['Look at the plan. Which slats go into the gaps in the railing?', 'Can you put the slats back in like the plan?'],
    school: ['Compare with the plan. Which of the slats belong in the gaps?', 'Can you fix the railing so that it looks like the plan?'],
  },
  'P2:check': {
    little: ['{who} says the railing looks like the plan. Is that right?', '{who} thinks the railing matches the plan. Is that right?'],
    middle: ['{who} says the railing looks like the plan now. Is that right?', '{who} thinks the railing is like the plan again. Is that right?'],
    big: ['{who} compares and says: the railing is like the plan. Is that right?', '{who} is sure the railing looks like the plan now. Is that right?'],
    school: ['{who} claims the railing looks exactly like the plan now. Is that right?', '{who} says the railing matches the plan again. Is that right?'],
  },
  'P3:do': next.do, 'P3:recognize': next.recognize, 'P3:predict': next.predict, 'P3:check': next.check,
  'P5:do': next.do, 'P5:recognize': next.recognize, 'P5:predict': next.predict, 'P5:check': next.check,
  'P4:do': {
    little: ['Which slat goes in the gap?', 'There is a gap. Which slat goes in?'],
    middle: ['There is a gap in the railing. Which slat goes in?', 'Which slat fits into the gap?'],
    big: ['There is a gap in the railing. Which slat goes in?', 'Look at the pattern. Which slat fits into the gap?'],
    school: ['There is a gap in the railing. Which slat belongs there?', 'Look how the pattern goes. Which slat fits into the gap?'],
  },
  'P4:recognize': {
    little: ['One slat is wrong. Which one?', 'Which slat is wrong?'],
    middle: ['One slat in the railing is wrong. Which one?', 'One slat is wrong here. Which one is it?'],
    big: ['One of the slats is in the wrong place. Which one?', 'Look at the pattern. Which slat is wrong?'],
    school: ['One of the slats is in the wrong place. Which one do we change?', 'Look how the pattern goes. Which slat is wrong?'],
  },
  'P4:check': {
    little: ['{who} says that slat is wrong. Is that right?', '{who} thinks that slat is in the wrong place. Is that right?'],
    middle: ['{who} says that slat is wrong. Is that right?', '{who} thinks that slat is swapped. Is that right?'],
    big: ['{who} points at a slat and says it is wrong. Is that right?', '{who} is sure that slat is swapped. Is that right?'],
    school: ['{who} claims that slat is in the wrong place. Is that right?', '{who} says that slat is swapped. Is that right?'],
  },
  'P6:do': {
    little: ['Make the same pattern with these other slats, please.', 'These slats have other colours. Can you make the same pattern?'],
    middle: ['We use other colours. Can you put the slats in the same pattern?', 'Same pattern, other colours. Can you do it with these slats?'],
    big: ['We use slats in other colours now. Can you make the same pattern?', 'The colours change, the pattern in the railing stays. Can you do it?'],
    school: ['Make the same pattern with slats in other colours, please.', 'The slats have other colours now. Can you make the same pattern?'],
  },
  'P6:check': {
    little: ['{who} says the slats make the same pattern. Is that right?', '{who} thinks the pattern is the same. Is that right?'],
    middle: ['{who} says the slats make the same pattern. Is that right?', '{who} thinks the pattern in the railing is the same. Is that right?'],
    big: ['{who} says: other colours, but the same pattern in the railing. Is that right?', '{who} is sure the slats make the same pattern. Is that right?'],
    school: ['{who} claims the slats make the same pattern, only in other colours. Is that right?', '{who} says the pattern in the railing stayed the same. Is that right?'],
  },
  'P7:recognize': {
    little: ['Which slats come again and again?', 'Which part of the railing repeats?'],
    middle: ['Which part of the railing comes again and again?', 'Look at the railing. Which slats come again and again?'],
    big: ['Look at the whole railing. Which part comes again and again?', 'Which slats in the railing come again and again?'],
    school: ['Look at the whole railing. Which part keeps coming again?', 'The railing is made of one part again and again. Which one?'],
  },
  'P7:check': {
    little: ['{who} says these slats come again and again. Is that right?', '{who} thinks these slats keep coming back. Is that right?'],
    middle: ['{who} says that part of the railing keeps repeating. Is that right?', '{who} thinks those slats repeat. Is that right?'],
    big: ['{who} points at a few slats: these come again and again. Is that right?', '{who} is sure that part of the railing repeats. Is that right?'],
    school: ['{who} claims the railing is made of that part again and again. Is that right?', '{who} says those slats keep coming again. Is that right?'],
  },
  'N11:recognize': {
    little: ['The first slat is on the left. Which one is the {place}?', 'Start with the first slat on the left. Where is the {place}?'],
    middle: ['Start at the first slat on the left. Where is the {place}?', 'Count from the first slat on the left. Where is the {place}?'],
    big: ['The first slat is on the far left. Which one is the {place}?', 'Start counting at the first slat on the left. Which is the {place}?'],
    school: ['Counting from the first slat on the left, which one is the {place}?', 'Count the slats from the first one on the left. Which one is the {place}?'],
  },
  'M1:predict': {
    little: ['Which board is long enough?', 'Which board reaches across the hole?'],
    middle: ['Which board is long enough for the hole?', 'Look at both. Which board reaches across the hole?'],
    big: ['Look at both boards closely. Which one reaches all the way across the hole?', 'Which of the two boards is long enough for the hole?'],
    school: ['Before we try: which of the two boards reaches right across the hole?', 'Compare the two boards. Which one is long enough for the hole?'],
  },
  // The floor has a hole, not a gap.
  'M5:predict': {
    little: ['How many boards fit into the hole?', 'How many boards will fit in?'],
    middle: ['One board is this wide. How many fit into the hole?', 'How many boards will fit into the hole?'],
    big: ['One board is this wide. How many boards will fit into the hole?', 'Before we lay them: how many boards will fit into the hole?'],
    school: ['One board is this wide. How many of them will fit into the hole?', 'Think before we lay them. How many boards will fit into the hole?'],
  },
  // The new boards are lighter than the old ones.
  'N18:predict': {
    little: ['There are {n} old boards and {k} new ones. How many is that altogether?', '{n} boards were already there. Then {k} new ones came. How many boards altogether?'],
    middle: ['{n} old boards were there. {k} new ones came. How many boards is that altogether?', 'There were {n} boards, and {k} new ones came. How many boards are there now?'],
    big: ['{n} old boards were there already, and {k} new ones came. How many boards is that altogether?', 'Count on from {n}: {k} new boards came. How many is that altogether?'],
    school: ['There were {n} old boards already. Count on: {k} new ones came. How many boards is that altogether?', 'Start at {n} and count on {k}. How many boards is that altogether?'],
  },
  'N11:apply': {
    little: ['Count from the left and go to {place}.', 'Count from the left. Can you go to {place}?'],
    middle: ['Count from the left. Can you go and stand on {place}?', 'Where is {place}, counted from the left? Can you go there?'],
    big: ['Count the boards from the left. Can you go to {place}?', 'Can you find {place}, counted from the left, and go there?'],
    school: ['Counting from the left, can you go and stand on {place}?', 'Find {place}, counted from the left, and go there.'],
  },
};
