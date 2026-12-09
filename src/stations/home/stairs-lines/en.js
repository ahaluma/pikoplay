// What the friends say while building the staircase to the loft bed, in English (docs/languages.md). Eulentour
// has no staircase: the lines are new. The same keys as stairs-lines/de.js. Conversations are lists of turns
// [who, line]: 'a' a friend, 'b' another friend ('b?' only when there is one), 'p' the player's character (it
// only asks). It is the player's room and the player's bed.
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const blocks = (n) => (n === 1 ? 'one block' : `${NUMBER[n]} blocks`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'steps', figure: 'Piko', place: 'here', singular: { blocks: '1 block', steps: '1 step' } },
  things: { steps: 'steps', blocks: 'blocks' },

  // ---------- Arriving
  arrive: [
    [['a', 'Oh! Your staircase has fallen apart.'], ['p', 'Will you help me build it again?'], ['b?', 'Yes, of course.'], ['a', 'Then we can climb up to your bed.']],
    [['a', 'Look. The steps are lying all over the floor.'], ['p', 'Can you help me build the staircase again?'], ['a', 'Yes. Then we can climb up to your bed.']],
  ],

  // ---------- The steps in order
  eachStep: ['Every step is a tower of soft blocks.', 'The steps are towers made of soft blocks.'],
  smallestFirst: ['The smallest one goes at the bottom.', 'We start with the smallest one.'],
  colourSay: ['The red one.', 'The yellow one.', 'The blue one.', 'The green one.', 'The pink one.'],
  together: ['We stand them up together.', 'Everybody helps. One step each.'],
  restSteps: ['We stand the others up together.', 'And now the others.'],
  looksLikeStairs: ['Small to big. That is a staircase.', 'Now it looks like a staircase again.'],
  tryIt: ['I will try it.', 'I will climb up and see.'],
  tooHigh: 'This one is too high. My foot does not reach.',
  smallerForward: 'This one is smaller. It goes further forward.',
  nowStairs: ['Now every step is one block higher.', 'Now I can climb up, step by step.'],

  // ---------- Two steps compared
  lookSteps: ['Look at the steps.', 'Some steps are high, and some are low.'],
  higherClaim: ['This step is higher than that one.', 'This one is higher than that one.'],
  higherSay: (yes) => (yes ? 'Yes, it is higher.' : 'No, it is lower.'),
  thisHigher: 'This one is higher.',
  thatHigher: 'That one is higher.',
  blocksMore: (d, mine = null) => `${mine === null ? 'It' : mine ? 'This one' : 'That one'} has ${blocks(d)} more.`,

  // ---------- The top step wobbles
  tryTop: ['I will try the top step.', 'I will climb up to the top.'],
  wobbles: ['Whoa! It wobbles.', 'Oops! It is falling apart.'],
  rolled: (d) => (d === 1 ? 'A block rolled under the bed.' : `${cap(NUMBER[d])} blocks rolled under the bed.`),
  needSay: (x) => `It needs ${blocks(x)}.`,
  missingSay: (x) => (x === 1 ? 'One is missing.' : `${cap(NUMBER[x])} are missing.`),
  getBlocks: ['I will get the blocks from under the bed.', 'I will get them.'],
  getBlocksMine: [
    [['p', 'Shall I get the blocks?'], ['a', 'Yes, please. They are under the bed.']],
    [['p', 'Can I get them from under the bed?'], ['a', 'Yes. It is your turn.']],
  ],
  oneMore: (k) => `The step before has ${blocks(k - 1)}. This one needs ${blocks(k)}.`,
  tooManyBlocks: (x) => (x === 1 ? 'One block too many. It comes off.' : `${cap(NUMBER[x])} blocks too many. They come off.`),
  tooFewBlocks: (x) => (x === 1 ? 'One block is still missing.' : `${cap(NUMBER[x])} blocks are still missing.`),
  fitsNow: ['Now it is one block higher than the one before.', 'That fits. One more than the step before.'],

  // ---------- Up to the bed
  standsNow: ['The staircase stands.', 'Now the staircase is ready.'],
  stepsSay: (x) => (x === 1 ? 'One step.' : `${cap(NUMBER[x])} steps.`),
  upWeGo: ['Up we go!', 'Up to the bed!'],
  upInBed: ['It is cosy up here.', 'Now we are all up in the bed.'],

  // ---------- Going on
  moveOn: [
    [['a', 'You can see the whole room from up here.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Down the stairs, and back to the crossroads.']],
    [['a', 'That was fun.'], ['p', 'Where are we going now?'], ['a', 'We climb down and go to the crossroads.']],
  ],
};
