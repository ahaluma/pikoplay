// What the friends say while building the staircase to the platform in the jumping room, in English (docs/languages.md). Eulentour
// has no staircase: the lines are new. The same keys as stairs-lines/de.js. Conversations are lists of turns
// [who, line]: 'a' a friend, 'b' another friend ('b?' only when there is one), 'p' the player's character (it
// only asks). The jumping room is in the player's house.
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const blocks = (n) => (n === 1 ? 'one block' : `${NUMBER[n]} blocks`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'steps', figure: 'Piko', place: 'here', singular: { blocks: '1 block', steps: '1 step' } },
  things: { steps: 'steps', blocks: 'blocks' },

  // ---------- Arriving
  arrive: [
    [['a', 'Oh! The staircase to the platform has fallen apart.'], ['p', 'Will you help me build it again?'], ['b?', 'Yes, of course.'], ['a', 'Then we can climb up and jump onto the mat.']],
    [['a', 'Look. The steps are lying all over the jumping room.'], ['p', 'Can you help me build the staircase again?'], ['a', 'Yes. And then we jump!']],
  ],

  // ---------- The steps in order
  eachStep: ['Every step is a tower of soft blocks.', 'The steps are towers made of soft blocks.'],
  smallestFirst: ['The smallest one goes at the bottom.', 'We start with the smallest one.'],
  colourSay: ['The red one.', 'The yellow one.', 'The blue one.', 'The green one.', 'The pink one.'],
  together: ['We stand them up together.', 'Everybody helps. One step each.'],
  restSteps: ['We stand the others up together.', 'And now the others.'],
  looksLikeStairs: ["From small to big. Now it's a staircase.", 'Now it looks like a staircase again.'],
  // ---------- The levels down and the guest's staircase (15)
  blocksTotal: (n) => `${cap(blocks(n))}.`,
  crooked: ["{@it}This one's all crooked.", "It's all crooked here."],
  whichHere: ['Which step goes here?', 'Which step belongs here?'],
  guestBuilds: ["I'll stand the steps up.", "I'll build the stairs."],
  stairsClaim: ['Done. Every step is higher than the one before.', 'Done. From small to big.'],
  stairsSay: (yes) => (yes ? 'Yes, the stairs are right.' : "No, something isn't right."),
  stairsMistake: ['Oh, I swapped those two.', 'Oops, those two were the wrong way round.'],
  tryIt: ["I'll try it.", "I'll climb up and see."],
  tooHigh: "{@it}This one is too high. My foot can't reach.",
  smallerForward: '{@it}This one is smaller. It goes in front.',
  nowStairs: ['Now every step is one block higher.', 'Now I can climb up, step by step.'],

  // ---------- Two steps compared
  lookSteps: ['Look at the steps.', 'Some steps are high, and some are low.'],
  thisStep: 'Here, {@it}this step.',
  thatStep: 'And there, {@it}that one.',
  higherClaim: ['{@a}This step is higher than {@b}that one.', '{@a}This one is higher than {@b}that one.'],
  higherSay: (yes) => (yes ? "Yes, it's higher." : "No, it's lower."),
  thisHigher: '{@it}This one is higher.',
  thatHigher: '{@it}That one is higher.',
  blocksMore: (d, mine = null) => `${mine === null ? 'It' : mine ? '{@it}This one' : '{@it}That one'} has ${blocks(d)} more.`,

  // ---------- The top step wobbles
  tryTop: ["I'll try the stairs.", "I'll climb up."],
  wobbles: ['Whoa! It wobbles.', "Oops! It's falling apart."],
  rolled: (d) => (d === 1 ? 'A block rolled under the platform.' : `${cap(NUMBER[d])} blocks rolled under the platform.`),
  needSay: (x) => `It needs ${blocks(x)}.`,
  missingSay: (x) => (x === 1 ? 'One is missing.' : `${cap(NUMBER[x])} are missing.`),
  getBlocks: ["I'll get the blocks from under the platform.", "I'll get them."],
  getBlocksMine: [
    [['p', 'Shall I get the blocks?'], ['a', 'Yes, please. They are under the platform.']],
    [['p', 'Can I get them from under the platform?'], ['a', "Yes. It's your turn."]],
  ],
  oneMore: (k) => `{@before}The step before has ${blocks(k - 1)}. {@it}This one needs ${blocks(k)}.`,
  tooManyBlocks: (x) => (x === 1 ? "That's one block too many. It comes off." : `That is ${NUMBER[x]} blocks too many. They come off.`),
  tooFewBlocks: (x) => (x === 1 ? 'One block is still missing.' : `${cap(NUMBER[x])} blocks are still missing.`),
  fitsNow: ["Now it's one block higher than the one before.", 'That fits. One more than the step before.'],

  // ---------- Up to the platform, and down onto the mat
  standsNow: ['The staircase stands.', 'Now the staircase is ready.'],
  stepsSay: (x) => (x === 1 ? 'One step.' : `${cap(NUMBER[x])} steps.`),
  upWeGo: ['Up we go!', 'Up to the platform!'],
  upTop: ["It's high up here.", "Now we're all up at the top."],
  jumpNow: ['And now we jump onto the mat!', 'Ready, steady, jump!'],
  landed: ['Hooray! That was great!', 'Whee! The mat is so soft.'],

  // ---------- Going on
  moveOn: [
    [['a', 'Whee, that was a long way down.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Back to the crossroads.']],
    [['a', 'That was fun.'], ['p', 'Where are we going now?'], ['a', "Let's go to the crossroads."]],
  ],
};
