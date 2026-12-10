// What the friends say while building snakes of soft blocks in the jumping room, in English (docs/languages.md).
// Eulentour has no jumping room: the lines are new. The same keys as patterns-lines/de.js. Conversations are lists
// of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when there is one), 'p' the player's character
// (it only asks).
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const NAME = { sphere: 'sphere', cube: 'cube', cylinder: 'cylinder' };
const A = { sphere: 'a sphere', cube: 'a cube', cylinder: 'a cylinder' };

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'blocks', figure: 'Piko', place: 'here', singular: { blocks: '1 block' } },
  things: { blocks: 'blocks' },

  // ---------- Arriving
  arrive: [
    [['a', 'Look, the soft blocks!'], ['a', 'We can build a long snake with them.'], ['p', 'Can I join in?'], ['b?', 'Oh yes!']],
    [['a', "Today we're building a snake with the blocks."], ['p', 'How does that work?'], ['a', "The blocks take turns. I'll show you."]],
  ],

  // ---------- The snake goes on
  snakeStart: ["I'll start.", 'Look, this is how the snake starts.'],
  longStart: ["Now here's a trickier snake.", 'This snake goes a little differently.'],
  pattern: (kinds) => `${cap(kinds.map((k) => NAME[k]).join(', '))} …`,
  hereGoes: (k) => `${cap(A[k])} goes here.`,
  claimNext: (k) => `Next comes ${A[k]}.`,
  pickSay: (k) => `${cap(A[k])}.`,
  rightSay: (yes) => (yes ? 'Yes, I think so.' : "No, I don't think that's right."),
  together: ["Let's lay the rest together.", 'And on it goes.'],
  snakeDone: ['The snake is finished.', 'Look how long the snake is!'],

  // ---------- A block is wrong, a gap
  wrongStart: ["I'll build another snake.", "Here's another snake."],
  mixedUp: ['Oops, something got mixed up.', 'Wait, something is wrong here.'],
  gap: ['Oh, a block is missing.', "Look, there's a gap."],
  isRight: '{@it}That one is right.',
  swapped: 'Now the snake is right again.',

  // ---------- Building it again
  planStart: ["I'll build a short snake first.", 'Look, this is my snake.'],
  copyBelow: ["Let's build the same one below it.", 'And now we build the same one again below.'],
  copyFix: (k) => `At the top, there is ${A[k]} here. So ${A[k]} goes here too.`,
  same: ['Exactly the same!', 'The two snakes are the same.'],

  // ---------- Going on
  moveOn: [
    [['a', 'Look at all the colourful snakes.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Off to the crossroads.']],
    [['a', "Phew, I'm all out of breath."], ['p', 'Where are we going now?'], ['a', "Let's go to the crossroads."]],
  ],
};
