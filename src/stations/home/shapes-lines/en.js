// What the friends say with the soft blocks in the jumping room, in English (docs/languages.md). Eulentour has no
// jumping room: the lines are new. The same keys as shapes-lines/de.js. Conversations are lists of turns
// [who, line]: 'a' a friend, 'b' another friend ('b?' only when there is one), 'p' the player's character (it
// only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const NAME = { sphere: 'sphere', cube: 'cube', cylinder: 'cylinder', cuboid: 'cuboid', cone: 'cone' };
const A = { sphere: 'a sphere', cube: 'a cube', cylinder: 'a cylinder', cuboid: 'a cuboid', cone: 'a cone' };

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'blocks', figure: 'Piko', place: 'the sphere', singular: { blocks: '1 block' } },
  things: { blocks: 'blocks' },
  shape: Object.fromEntries(Object.entries(NAME).map(([k, n]) => [k, { nom: `the ${n}` }])),

  // ---------- Arriving
  arrive: [
    [['a', 'Hooray, the jumping room!'], ['a', 'But the soft blocks are lying everywhere.'], ['p', 'Will you help me tidy up?'], ['b?', 'Sure. Then we can jump.']],
    [['a', 'Look, the blocks are all over the room.'], ['p', 'Can you help me tidy up?'], ['a', 'Of course. And then we jump!']],
  ],

  // ---------- The blocks into their baskets
  eachBasket: ['Every shape has its basket.', "Look, there's a shape on every basket."],
  whereTo: ['And {@it}this one?', 'Where does this block go?'],
  toBasket: { sphere: 'It goes with the spheres.', cube: 'It goes with the cubes.', cylinder: 'It goes with the cylinders.', cuboid: 'It goes with the cuboids.' },
  belongs: {
    sphere: ["That's a sphere. It goes with the spheres.", "It's round all over. It goes with the spheres."],
    cube: ["That's a cube. It goes with the cubes.", 'It has corners everywhere. It goes with the cubes.'],
    cylinder: ["That's a cylinder. It goes with the cylinders.", "It's round at the top and the bottom. It goes with the cylinders."],
    cuboid: ["That's a cuboid. It goes with the cuboids.", "It's long and has corners. It goes with the cuboids."],
  },
  rollsOut: 'Oops! The sphere rolls out of the basket again.',
  kindTogether: { sphere: 'The spheres with the spheres.', cube: 'The cubes with the cubes.', cylinder: 'The cylinders with the cylinders.', cuboid: 'The cuboids with the cuboids.' },
  rest: ["We'll put the rest away together.", 'And now all together.'],
  allIn: ['Now every block is in its basket.', 'All the blocks are tidied away.'],

  // ---------- Which block is which?
  takeOut: ["I'll take one out of every basket.", 'Look, one of every shape.'],
  thisOne: '{@it}This one.',
  claim: (k) => `That is ${A[k]}.`,
  rightSay: (yes) => (yes ? 'Yes, I think so.' : "No, I don't think that's right."),
  thatIs: (k) => `That is ${A[k]}.`,
  isHere: (k) => `The ${NAME[k]} is here.`,
  about: {
    sphere: "It's round all over.", cube: 'It has corners and edges everywhere.', cylinder: "It's round at the top and the bottom.",
    cuboid: "It's long and has corners.", cone: 'It has a circle at the bottom and a point at the top.',
  },
  backIn: ['And now we put them away again.', 'Now we tidy them away again.'],

  // ---------- Does it roll?
  onSlope: ["I'll put a block on top of the slope.", "Look, I'll put {@it}this one on top of the slope."],
  rollSay: (yes) => (yes ? 'Yes, it rolls.' : 'No, it stays put.'),
  letGo: ['Off it goes!', "I'll let go."],
  rollsAway: (k) => `The ${NAME[k]} rolls down and on and on!`,
  fetch: ["I'll get the block back.", "Stop, I'll get the block!"],
  stays: (k) => `The ${NAME[k]} stays put. It has corners.`,
  standing: "The cylinder stands on its flat round bottom. Standing like that, it doesn't roll.",
  layDown: 'And if we lay it down?',
  nowRolls: 'Now it rolls!',

  // ---------- Can we put one on top?
  // ---------- A tall tower (16)
  arriveTower: [
    [['a', 'Hooray, the jumping room!'], ['a', 'Look, the soft blocks.'], ['p', 'What shall we build?'], ['b?', 'A really tall tower!']],
    [['a', 'Here are the soft blocks.'], ['p', 'Shall we build a tower?'], ['a', 'Oh yes. As tall as we can!']],
  ],
  towerHigh: ["We're building a tall tower. It goes here.", "We'll build the tower here, as tall as it gets."],
  bottomSay: (k) => `The ${NAME[k]}.`,
  bottomClaim: (k) => `The ${NAME[k]} goes at the bottom. We can build on it.`,
  flatBottom: ['At the bottom we need a block that is flat on top.', 'For the bottom we need a block with a flat side on top.'],
  pikoCube: ["I'll take the cube. It's flat on top.", "Look, the cube. It's flat on top."],
  rollsOff: ['And the sphere rolls away.', 'The sphere just rolls away.'],
  stackMistake: ['Oh. Nothing stays on that.', 'Oh I see, nothing stays on top of that.'],
  higher: ['And now higher and higher.', 'Now the other blocks go on top.'],
  knockDown: ['What a tall tower! And now: knock it down!', 'The tower is done. One, two, three: knock it down!'],
  tower: ["We're building a little tower.", 'I want to build a little tower.'],
  holdUp: ['I still have a little cube. Where shall it go?', 'Where shall I put this cube?'],
  onThis: 'On {@it}this one.',
  stackClaim: (k) => `We can put a block on the ${NAME[k]}.`,
  falls: (k) => `Oops! It falls off. ${k === 'sphere' ? 'The sphere is round all over.' : `The ${NAME[k]} has a point at the top.`}`,
  holds: (k) => `It stays on top. The ${NAME[k]} is flat on top.`,
  towerStands: ["Now the tower is standing.", 'A tower of soft blocks!'],

  // ---------- Jumping wildly
  allTidy: ['Everything is tidy. Now we jump!', 'Done! Onto the mat!'],
  weJump: (n) => `We jump ${NUMBER[n]} times!`,
  count: (i) => `${cap(NUMBER[i] ?? String(i))}!`,
  jumpsWere: (n) => (n === 1 ? 'That was one jump.' : `That was ${NUMBER[n] ?? n} jumps.`),
  moreFun: "Even more jumps! That's fun.",
  goOn: (d) => (d === 1 ? 'One more to go. Jump again!' : `${cap(NUMBER[d])} more to go. Keep jumping!`),
  wild: ['And now everybody jumps wildly!', 'Now we all jump together!'],
  whee: ['Hooray!', "Whee, it's so soft!"],

  // ---------- Going on
  moveOn: [
    [['a', 'Phew, that was fun.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Off to the crossroads.']],
    [['a', "I'm all out of breath."], ['p', 'Where are we going now?'], ['a', "Let's go to the crossroads."]],
  ],
};
