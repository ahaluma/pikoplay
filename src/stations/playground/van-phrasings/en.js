// The ice-cream van's own questions, in English (flow of 10 December 2026): how many cones we need (9a) and how
// many more scoops the guest has (9b).
export default {
  // The guest orders and asks the child (9a).
  'N8-same:apply': {
    little: ['Each of us gets a cone. How many cones do we need?', 'A cone for each of us. How many is that?'],
    middle: ['Each of us gets one cone. How many cones do we need?', 'One cone for each of us. How many cones is that?'],
    big: ['Each of us should get a cone. How many cones do we need?', 'One cone for each of us. How many shall we order?'],
    school: ['Each of us should get exactly one cone. How many cones do we need?', 'Exactly one cone for each of us. How many shall we order?'],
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
