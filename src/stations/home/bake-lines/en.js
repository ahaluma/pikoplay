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
  things: { eggs: 'eggs', steps: 'things', dots: 'dots' },
  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),

  // ---------- Arriving (Eulentour b.an.*, b.angefangen, b.nurEier, z.haende)
  arrive: [
    [['a', "Today we're baking a cake."], ['p', 'Will you help me?'], ['a', "Yes, I'd love to."], ['b?', 'Me too. I love baking.']],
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
  ovenHint: ['Can it go in the oven yet? The tin is still empty.', "Hmm, there's nothing in the tin yet. Can it go in the oven already?"],
  eggsHint: ['The eggs are still missing from the bowl.', "Stir? There aren't any eggs in it yet."],
  whatNext: ['And what comes next?', 'What do we do after that?'],
  orderMistake: ['Oh, I thought it was the other way round.', 'Oops, I mixed them up.'],
  order: ['First we get the eggs.', 'Then we stir the dough in the bowl.', 'At the end the cake bakes in the oven.'],

  // ---------- The recipe (Eulentour b.rezept, b.brauchen, b.ichHole, b.zuWenig, b.zuViel)
  recipeShows: ['The recipe shows how many eggs we need.', 'Look at the recipe. It shows the eggs.'],
  needSay: (n) => `We need ${eggs(n)}.`,
  // An egg for each dot on the recipe, as a ladder (src/stations/one-each.js). The dots are the eggs drawn on it.
  eggsLadder: {
    problem: ['For the cake we need exactly as many eggs as the recipe shows.', 'Each dot on the recipe means one egg in the dough.'],
    askGuest: (g) => [`${g}, can you get the eggs from the carton?`, `${g}, will you crack the eggs?`],
    guestUnsure: ['How many eggs, though? I need to know how many dots there are on the recipe.', "Hmm, how many dots are those? Otherwise I don't know how many eggs."],
    tryFirst: ["I'll take some eggs out of the carton.", "I'll get some eggs."],
    claimEnough: ["That's enough for the recipe.", 'I think those are enough.'],
    right: (yes) => (yes ? "Yes, they're enough." : "No, they're not enough."),
    noticeWaiting: (k) => (k === 1 ? "There's still a dot without an egg." : 'Some dots have no egg yet.'),
    noticeLeft: (k) => (k === 1 ? "There's still an egg here." : `There are still ${NUMBER[k]} eggs here.`),
    fits: ['Each dot has its egg.', 'There is an egg in the bowl for each dot.'],
    mistake: { guessed: ['Oops, I only guessed.', "Oh, I didn't count the dots at all."], miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'] },
    hintHowMany: ["I'd need to know how many dots there are first.", 'How many dots are those, anyway?'],
    hintCount: ["Now I don't know how many dots there are.", "Now I'm all mixed up. How many dots are there?"],
    hintEach: ['Which dot has an egg already, and which not?', 'Where is an egg still missing?'],
    eachTogether: ["Come on, let's take an egg for each dot. {@a}One for this one, {@b}one for that one.", "Let's do it one at a time: an egg for each dot."],
    total: (n) => `${cap(NUMBER[n])} dots.`,
    needN: (n) => `${cap(NUMBER[n])} dots, so we need ${eggs(n)}.`,
    addN: (k) => (k === 1 ? "Then I'll get one more." : `Then I'll get ${NUMBER[k]} more.`),
    takeN: (k) => (k === 1 ? "Then I'll put one back." : `Then I'll put ${NUMBER[k]} back.`),
    putOutN: (n) => `Then I'll get ${eggs(n)}.`,
    putBack: (k) => (k === 1 ? 'One is too many. It goes back into the carton.' : `${cap(NUMBER[k])} are too many. They go back into the carton.`),
    fetchMore: 'Can you get more eggs from the carton?',
    getMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${NUMBER[k]} more.`),
    keepIt: 'What is left goes back into the carton.',
    result: (n) => `${cap(NUMBER[n])} dots, ${eggs(n)}. Just like the recipe.`,
  },
  // ---------- The carton (Eulentour b.nichtVoll, b.reiheUnd, b.imKarton, b.imKarton1)
  stillIn: (n) => (n === 0 ? 'There are no eggs in the carton any more.' : n === 1 ? "There's still one egg in the carton." : `There are still ${NUMBER[n]} eggs in the carton.`),
  // ---------- Muffins for tomorrow, from 5 and a half (Eulentour b.braucht, b.reichen, b.fehlenSind, b.fehlt1)
  backSide: ['Look, there is another recipe on the back. Muffins for tomorrow.', 'On the back of the recipe there are muffins. We will bake them tomorrow.'],
  numeralSays: (n) => `It says ${NUMBER[n]}. ${cap(eggs(n))}.`,
  readWrong: (n) => `Oh, I thought ${NUMBER[n]}.`,
  lookInCarton: ['How many are still in the carton?', "I'll look in the carton."],
  notEnoughAfterAll: "Oh, they're not enough after all.",
  onList: (k) => (k === 1 ? "Then I'll write one egg on the shopping list." : `Then I'll write ${NUMBER[k]} eggs on the shopping list.`),
  thenWeHave: (n) => `Then we would have ${eggs(n)}.`,
  listFixed: (k) => (k === 1 ? "Then I'll write down one egg." : `Then I'll write down ${NUMBER[k]}.`),
  muffinsResult: (m, k, n) => `${cap(NUMBER[m])} in the carton and ${NUMBER[k]} from the shop. ${cap(NUMBER[n])}, enough for the muffins.`,
  enoughSay: (yes) => (yes ? 'Yes, there are enough.' : "No, there aren't enough."),
  missingSay: (n) => (n === 1 ? 'One is missing.' : `${cap(NUMBER[n])} are missing.`),
  countOn: (m, n) => {
    const on = Array.from({ length: n - m }, (_, i) => NUMBER[m + 1 + i]).join(', ');
    return `${cap(eggs(m))}. Then ${on}. ${n - m === 1 ? 'One is missing.' : `${cap(NUMBER[n - m])} are missing.`}`;
  },

  // ---------- Cracking and stirring (Eulentour b.wer, b.ich, b.liegen, b.liegt1, b.alleDrin, b.ruehren*)
  allIn: ['All the eggs are in.', 'Now all the eggs are in the bowl.'],
  stir: [
    [['p', 'May I stir?'], ['a', 'Yes. Stir it well.']],
    [['p', 'Can I stir?'], ['a', 'Yes. Round and round.']],
  ],
  smooth: ['The batter is nice and smooth.', "Look how smooth it is now."],
  inOven: ['The cake has to bake now. That takes a while.', 'Into the oven. Now we wait.'],

  // ---------- The cake (Eulentour b.ofen3, b.ofen4, b.heissWarten, b.fuerJeden, b.gutGeworden)
  smells: ['It already smells good.', 'Mmm, smell that!'],
  ready: ['The timer is ringing. The cake is ready.', 'Ring, ring! The cake is done.'],
  hot: ["It's still hot. Let's wait a moment.", "Careful, it's hot. We wait a little."],
  pieceEach: ['A piece for everyone. It turned out really well.', 'A piece for each of us. Mmm, it tastes good.'],

  // ---------- Going on (Eulentour z.raus, z.rausJa)
  moveOn: [
    [['a', 'That was a good cake.'], ['p', 'Shall we go out again?'], ['a', "Yes. Let's go back to the crossroads."]],
    [['a', "I'm full."], ['p', 'Where are we going now?'], ['a', 'Out again, to the crossroads.']],
  ],
};
