// What the friends say while baking, in English (docs/languages.md). Taken from the English of Eulentour's baking
// (js/stationen/zuhause/saetze.en.js: b.*, ze.*, z.*; js/stationen/vorschule-saetze.en.js: vs.h3.*) where there
// is a line. The same keys as bake-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b'
// another friend ('b?' only when there is one), 'p' the player's character (it only asks). It is the player's
// house, so what happened in it is said by a friend.
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const eggs = (n) => (n === 1 ? 'one egg' : `${NUMBER[n]} eggs`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each scene names its own things.
  words: { things: 'eggs', figure: 'us', place: 'in the carton', singular: { eggs: '1 egg' } },
  things: { eggs: 'eggs', steps: 'things', carry: 'things' },
  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),

  // ---------- Arriving (Eulentour b.an.*, b.angefangen, b.nurEier, z.haende)
  arrive: [
    [['a', 'Today we are baking a cake.'], ['p', 'Will you help me?'], ['a', "Yes, I'd love to."], ['b?', 'Me too. I love baking.']],
    [['a', 'Mmm, a cake. I love baking.'], ['p', 'Can you help me?'], ['a', 'Yes. What do we need for it?'], ['b?', 'It says in the recipe.']],
  ],
  started: ['Oh, you have started already. Flour, sugar, butter and salt are in the bowl.', 'Look, the bowl is ready. Flour, sugar, butter and salt are in it.'],
  onlyEggs: ['Now we only need the eggs.', 'Only the eggs are still missing.'],
  hands: ['Our hands are washed. We can start.', 'Hands are clean. Off we go.'],

  // ---------- What comes first (Eulentour vs.h3.*)
  stepByStep: ['Baking goes step by step.', 'When we bake, we do one thing after another.'],
  firstSay: ['First the eggs.', 'First we stir.', 'First we bake.'],
  nextSay: ['Next the eggs.', 'Next we stir.', 'Next we bake.'],
  rightOrder: 'First we stir the dough, then we bake the cake.',
  swappedOrder: 'First we bake the cake, then we stir the dough.',
  tinEmpty: 'The tin is still empty. The dough is in the bowl, and the eggs are in the carton.',
  order: ['First we get the eggs.', 'Then we stir the dough in the bowl.', 'At the end the cake bakes in the oven.'],

  // ---------- The recipe (Eulentour b.rezept, b.brauchen, b.ichHole, b.zuWenig, b.zuViel)
  recipeShows: ['The recipe shows how many eggs we need.', 'Look at the recipe. It shows the eggs.'],
  needSay: (n) => `We need ${eggs(n)}.`,
  getEggs: ['I will get them.', 'I will get the eggs.'],
  getEggsMine: [
    [['p', 'Shall I get the eggs?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the eggs?'], ['a', 'Yes. It is your turn.']],
  ],
  justRight: ['Just as many as the recipe says.', 'That is exactly right for the recipe.'],
  recipeSays: (n) => `The recipe says ${eggs(n)}.`,
  tooMany: 'That is too many. I will put some back.',
  tooFew: 'Some are still missing. I will get them.',
  nowRight: (n) => `Now there are ${eggs(n)}. Just like the recipe.`,

  // ---------- The carton (Eulentour b.nichtVoll, b.reiheUnd, b.imKarton, b.imKarton1)
  notFull: ['The carton is not full any more.', 'Look, the carton has gaps now.'],
  inCarton: 'in the carton',
  stillIn: (n) => (n === 0 ? 'There are no eggs in the carton any more.' : n === 1 ? 'There is still one egg in the carton.' : `There are still ${NUMBER[n]} eggs in the carton.`),
  rowAnd: (row, rest) => (rest === 0 ? `One full row. That is ${NUMBER[row]}.` : `One full row and ${NUMBER[rest]} more. That makes ${NUMBER[row + rest]}.`),

  // ---------- Not enough (Eulentour b.braucht, b.reichen, b.reichenNein, b.fehlenSind, b.fehlt1)
  nearlyEmpty: ['Oh, the carton is nearly empty.', 'Look, there are only a few eggs left in the carton.'],
  enoughSay: (yes) => (yes ? 'Yes, there are enough.' : "No, there aren't enough."),
  needHave: (n, m) => `The recipe needs ${NUMBER[n]}. We have ${NUMBER[m]}.`,
  notEnough: 'There are not enough eggs yet.',
  missingSay: (n) => (n === 1 ? 'One is missing.' : `${cap(NUMBER[n])} are missing.`),
  countOn: (m, n) => {
    const on = Array.from({ length: n - m }, (_, i) => NUMBER[m + 1 + i]).join(', ');
    return `${cap(eggs(m))}. Then ${on}. ${n - m === 1 ? 'One is missing.' : `${cap(NUMBER[n - m])} are missing.`}`;
  },

  // ---------- A new carton (Eulentour b.neuerKarton, b.zusammenSind, b.genug)
  fridge: ['There is another carton in the fridge.', 'I think there are more eggs in the fridge.'],
  getCarton: ['I will get it.', 'I will fetch the carton.'],
  getCartonMine: [
    [['p', 'Shall I get the carton?'], ['a', 'Yes, please.']],
    [['p', 'Can I fetch it?'], ['a', 'Yes. It is your turn.']],
  ],
  togetherSay: (n) => `Together that is ${NUMBER[n]}.`,
  enoughNow: ['Now we have enough.', 'Now there are enough eggs for the cake.'],

  // ---------- Two cartons (Eulentour ze.nehme, ze.und, ze.sind)
  iTook: (a, b) => `${cap(NUMBER[a])} came from this carton and ${NUMBER[b]} from the new one.`,
  sameAsMine: (a, b) => `That's just how I did it. ${cap(NUMBER[a])} and ${NUMBER[b]}.`,
  makeSum: (a, b, n) => `${cap(NUMBER[a])} and ${NUMBER[b]} make ${NUMBER[n]} too.`,

  // ---------- Cracking and stirring (Eulentour b.wer, b.ich, b.liegen, b.liegt1, b.alleDrin, b.ruehren*)
  whoCracks: [
    [['p', 'Who will crack the eggs?'], ['a', 'I will crack them.']],
    [['p', 'Who cracks them?'], ['a', 'Me! I will crack them.']],
  ],
  iCrack: ['I will crack the eggs.', 'I will crack them into the bowl.'],
  lyingSay: (n) => (n === 0 ? 'There are none there any more.' : n === 1 ? 'There is still one there.' : `There are still ${NUMBER[n]} there.`),
  allIn: ['All the eggs are in.', 'Now all the eggs are in the bowl.'],
  stir: [
    [['p', 'May I stir?'], ['a', 'Yes. Stir it well.']],
    [['p', 'Can I stir?'], ['a', 'Yes. Round and round.']],
  ],
  smooth: ['The batter is nice and smooth.', 'Look how smooth it is now.'],
  inOven: ['The cake has to bake now. That takes a while.', 'Into the oven. Now we wait.'],

  // ---------- Clearing up (Eulentour b.ofen2, b.schwerTragen, b.kartonSchwer, b.ichTrage)
  tidyUp: ['We will tidy up while we wait.', 'While it bakes, we clear the table.'],
  cartonHeavier: 'The egg carton.',
  recipeHeavier: 'The recipe.',
  eggsInIt: 'The egg carton is heavier. There are eggs in it.',
  bothHands: 'I will carry the carton with both hands.',

  // ---------- The cake (Eulentour b.ofen3, b.ofen4, b.heissWarten, b.fuerJeden, b.gutGeworden)
  smells: ['It already smells good.', 'Mmm, smell that!'],
  ready: ['The timer is ringing. The cake is ready.', 'Ring, ring! The cake is done.'],
  hot: ['It is still hot. Let us wait a moment.', 'Careful, it is hot. We wait a little.'],
  pieceEach: ['A piece for everyone. It turned out really well.', 'A piece for each of us. Mmm, it tastes good.'],

  // ---------- Going on (Eulentour z.raus, z.rausJa)
  moveOn: [
    [['a', 'That was a good cake.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Let us go back to the crossroads.']],
    [['a', 'I am full.'], ['p', 'Where are we going now?'], ['a', 'Out again, to the crossroads.']],
  ],
  moveOnShort: [
    [['a', 'Good thing there were more eggs in the fridge.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Back to the crossroads.']],
    [['a', 'That was a good cake.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Let us go back to the crossroads.']],
  ],
};
