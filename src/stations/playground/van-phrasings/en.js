// The ice-cream van's own questions, in English (flow of 10 December 2026): how many cones we need (9a) and how
// many more scoops the guest has (9b).
export default {
  // The guest orders and asks the child (9a).
  'N8-same:apply': {
    little: ['Each of us gets a cone. Get one for each.', 'A cone for each of us. Get the cones.'],
    middle: ['Each of us gets one cone. Get one for each of us.', 'One cone for each of us. Will you get the cones?'],
    big: ['Get one cone for each of us.', 'Each of us should get exactly one cone. Will you get the cones?'],
    school: ['Get exactly one cone for each of us.', 'Each of us should get exactly one cone at the van. Will you get the cones?'],
  },
  // Counting us together, when the cones did not fit (level 2), and how many we are (level 1).
  'N4:do': {
    little: ["Shall we count us together, each one once? I'll count along.", "Count us, each one only once. I'll count along."],
    middle: ["Shall we count us together, each one once? I'll count along.", "Count us, each one only once. I'll count along."],
    big: ["Shall we count us together, each one once? You count, I'll count along.", "Count us one after the other, each one only once. I'll count along."],
    school: ["Count us one after the other, each exactly once. I'll count along.", "Shall we count us together? Each exactly once, I'll count along."],
  },
  'N6:recognize': {
    little: ['How many of us are there?', 'How many of us want an ice cream?'],
    middle: ['How many of us are there?', 'Look at us all. How many of us want an ice cream?'],
    big: ['We are standing at the van. How many of us are there?', 'How many of us want an ice cream?'],
    school: ['Look at us at the van. How many of us are there?', 'How many of us would like an ice cream?'],
  },
  'N8-same:check': {
    little: ['The cones are enough, says {who}. Is that right?', 'That is enough, thinks {who}. Is that right?'],
    middle: ['{who} says there are enough cones for all. Is that right?', '{who} thinks that is enough for all. Is that right?'],
    big: ['{who} is sure there are enough cones for all. Is that right?', '{who} says that is enough for all of us. Is that right?'],
    school: ['{who} claims there are enough cones for all of us. Is that right?', '{who} says there will be enough cones for all. Is that right?'],
  },
  // The guest has more scoops than the child (9b, from 6).
  'N19:recognize': {
    little: ['How many more {things} has {who} got than you?', 'Look at the {things}. How many more has {who} got than you?'],
    middle: ['How many more {things} has {who} got than you?', 'Look at your {things} and at those of {who}. How many more has {who} got?'],
    big: ['Compare your {things} with those of {who}. How many more has {who} got?', 'How many more {things} has {who} got than you have?'],
    school: ['Compare your {things} with those of {who}. How many more has {who} got?', 'You both have {things}. How many more has {who} got than you?'],
  },
};
