// The ice-cream van's own wording of its questions, in English: the queue at the van, the seller's chain of
// rings, the scoops. Eulentour's questions (saetze.en.js: e.letzter, e.vorUns, e.naechste, e.legstDu, e.wo,
// e.fuer, e.wieViele) where they fit the rules.
export default {
  'N12:do': {
    little: ['Share out the {things}. We should all get the same number.', 'Share out the {things} so we all have the same number.'],
    middle: ['Share out the {things}, the same number for us all.', 'Can you share out the {things}? We all get the same number.'],
    big: ['Share out the {things} so we all get the same number.', 'Can you share out the {things}? Everybody should get the same number.'],
    school: ['Share out the {things} fairly, so that everybody gets the same number.', 'Can you share the {things} out so we all get the same number?'],
  },
  'N19:recognize': {
    little: ['How many more {things} do you have than {who}?', 'You have more {things} than {who}. How many more?'],
    middle: ['How many more {things} do you have than {who}?', 'Look at your {things} and at {who}. How many more do you have?'],
    big: ['Compare your {things} with those of {who}. How many more do you have?', 'How many more {things} do you have than {who} has?'],
    school: ['Compare your {things} with those of {who}. How many more do you have?', 'You and {who} both have some {things}. How many more do you have?'],
  },
  'N11:recognize': {
    little: ['Who is last in the queue?', 'Who is right at the back?'],
    middle: ['Who is the last one in the queue?', 'Look at the queue. Who is last?'],
    big: ['Look at the end of the queue. Who is last?', 'Children are queueing for ice cream. Who is the last one?'],
    school: ['Look where the queue ends, away from the van. Who is last?', 'Everybody is queueing for ice cream. Who is the last one?'],
  },
  'N6:recognize': {
    little: ['How many are in front of us?', 'How many are waiting in front of us?'],
    middle: ['How many {things} are in front of us?', 'Look ahead. How many are in front of us?'],
    big: ['Look towards the van. How many {things} are in front of us?', 'How many {things} are still in front of us?'],
    school: ['Look along the queue to the van. How many are in front of us?', 'How many {things} are still waiting in front of us?'],
  },
  'P3:predict': {
    little: ['Which ring comes next?', 'And which ring comes now?'],
    middle: ['Look at the chain. Which ring comes next?', 'Which ring comes next on the chain?'],
    big: ['The chain always goes the same way. Which ring comes next?', 'Look at the colours. Which ring comes next?'],
    school: ['Look how the colours of the chain go. Which ring comes next?', 'The chain goes on the same way. Which ring comes at the end?'],
  },
  'P5:predict': {
    little: ['Which ring comes next?', 'And which ring comes now?'],
    middle: ['Look at the chain. Which ring comes next?', 'Which ring comes next on the chain?'],
    big: ['The chain always goes the same way. Which ring comes next?', 'Look at the colours. Which ring comes next?'],
    school: ['Look how the colours of the chain go. Which ring comes next?', 'The chain goes on the same way. Which ring comes at the end?'],
  },
  'P4:do': {
    little: ['Which ring goes in the gap?', 'There is a gap. Which ring goes in?'],
    middle: ['There is a gap in the chain. Which ring goes in?', 'Can you put the right ring into the gap?'],
    big: ['Look at the chain. Can you put the right ring into the gap?', 'There is a gap in the chain. Which ring fits in?'],
    school: ['Look how the chain goes. Which ring belongs in the gap?', 'There is a gap in the chain. Can you put the right ring in?'],
  },
  'P4:recognize': {
    little: ['One ring is wrong. Which one?', 'Which ring is wrong?'],
    middle: ['Something is wrong with the chain. Which ring is swapped?', 'One ring is wrong. Which one is it?'],
    big: ['Look at the chain closely. Which ring is swapped?', 'One ring is in the wrong place. Which one?'],
    school: ['Look how the chain goes. Which ring is in the wrong place?', 'Something is wrong with the chain. Which ring is swapped?'],
  },
  'N12:apply': {
    little: ['{n} scoops for {k} of us. How many does each of us get?', 'How many scoops does each get?'],
    middle: ['{n} scoops for {k} of us. How many does each get?', 'There are {n} scoops for {k} of us. How many does each get?'],
    big: ['{n} scoops are shared by {k} of us. How many does each get?', 'We share {n} scoops between {k} of us. How many does each get?'],
    school: ['{n} scoops are shared fairly between {k} of us. How many does each get?', 'If {k} of us share {n} scoops fairly, how many does each get?'],
  },
};
