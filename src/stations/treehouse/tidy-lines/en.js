// What is said in the treehouse while the game is put away, in English (docs/languages.md). Taken from the English
// of Eulentour's treehouse (js/stationen/baumhaus/saetze.en.js: an.*, k.*, ab.*) where there is a line; the owl is
// Piko here. The same keys as tidy-lines/de.js. Conversations are lists of turns [who, line]: 'a' Piko, 'p' the
// player's character (it only asks). The guest is there while the game is put away.
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const balls = (n) => (n === 1 ? 'one ball' : `${NUMBER[n]} balls`);

export default {
  words: { things: 'balls', place: 'in the game', singular: { hollows: '1 hollow', balls: '1 ball' } },
  things: { hollows: 'hollows', balls: 'balls' },

  // ---------- Climbing up (Eulentour an.*)
    arrive: [
    [['p', 'Do you live up here?'], ['a', 'Yes. This is where I live.'], ['a', 'Up here nobody can see us.']],
    [['p', 'Is this your treehouse?'], ['a', 'Yes. This is my favourite place.'], ['a', 'Up here nobody can see us.']],
  ],

  // ---------- Are they still all the balls? (17a, the amount stays the same since 10 December 2026, N7)
  gameOut: {
    little: ["Yesterday's ball game is still here."],
    middle: ["Yesterday's ball game is still on the rug. The balls are in the board."],
    big: ["Yesterday's ball game is still on the rug, with all its balls in the board."],
    school: ["Yesterday's ball game is still on the rug. Every ball is still in its hollow."],
  },
  inBoard: (n) => `${cap(balls(n))} in the board.`,
  bump: ['Oops! I bumped the board.', 'Oh no, I knocked against it!'],
  rolledAll: ['Now they are all over the rug.', 'They rolled everywhere.'],
  backIn: ['They go back into the board. Then the game is complete.', 'We put them back, and the game goes into its box.'],
  claimBalls: (c, n) => (c > n ? `Now there are lots more! ${cap(NUMBER[c])}. Some aren't ours.` : c < n ? `Now there are only ${NUMBER[c]}.` : `I think there are still ${NUMBER[c]}.`),
  thenN: (n) => (n === 1 ? 'Then there is one.' : `Then there are ${NUMBER[n]}.`),
  onRugN: (n) => (n === 1 ? 'One ball is lying there.' : `${cap(balls(n))} are lying there.`),
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  putBack: ["I'll put them back.", "I'll put them back into the board."],
  notOurs: (k) => (k === 1 ? "Then one isn't ours. It goes into the basket." : `Then ${NUMBER[k]} aren't ours. They go into the basket.`),
  stillOnRug: (k) => (k === 1 ? "There's still one on the rug!" : 'There are still some on the rug!'),
  hollowEmpty: (k) => (k === 1 ? 'Oh, a hollow is empty. It belongs to the game after all.' : 'Oh, some hollows are empty. They belong to the game after all.'),
  outOfBasket: (k) => (k === 1 ? ["I'll get it out of the basket again.", 'Back out of the basket with it.'] : ["I'll get them out of the basket again.", 'Back out of the basket with them.']),
  mistake: ['Oh, I miscounted.', 'Oops, they only looked like more.'],
  hintHowMany: ['How many are lying there, anyway?', 'How many balls are on the rug?'],
  hintCount: ["Now I don't know how many there are.", "Now I'm all mixed up. How many are there?"],
  ballsN: (n) => `${cap(balls(n))}.`,
  stillN: (n) => `Still ${balls(n)}. They were only further apart.`,
  toShelf: ['Then the game goes on the shelf.', "I'll put the game on the shelf."],

  // ---------- Too few balls in the basket (from 5 and a half; Eulentour k.*)
  trayToo: {
    little: ['The tray is part of the game too.'],
    middle: ['The tray is part of the game too. Each hollow gets a ball.'],
    big: ['The tray belongs to the game as well. There too, each hollow gets a ball.'],
    school: ['The tray belongs to the game as well. Only when each hollow there has a ball is the game complete.'],
  },
  fewLeft: (m) => `There are only ${NUMBER[m]} balls left in the basket.`,
    missingSay: (n) => (n === 1 ? 'One ball is missing.' : `${['', '', 'Two', 'Three', 'Four', 'Five'][n] ?? n} balls are missing.`),
    underNest: {
    little: ["There's something under the nest."],
    middle: ["There's something under the nest."],
    big: ["There's still something under the nest. Balls like to roll there."],
    school: ["There's still something under the nest. The floor slopes a little there, so balls roll that way."],
  },
  onlyThese: (k) => (k === 1 ? "There's only one." : `There are only ${NUMBER[k]}.`),
  fetchN: (k) => (k === 1 ? "I'll get one." : `I'll get ${NUMBER[k]}.`),
  stillEmpty: (k) => (k === 1 ? 'One hollow is still empty.' : 'Some hollows are still empty.'),
  emptyNow: (k) => (k === 1 ? 'One hollow is empty.' : `${cap(NUMBER[k])} hollows are empty.`),
  missingResult: (m, k, n) => `${cap(NUMBER[m])} there, ${NUMBER[k]} here. ${cap(NUMBER[n])}. The game is complete.`,

  // ---------- Room, and goodbye (Eulentour r.platz, ab.*)
    room: {
    little: ["Now there's room."],
    middle: ["Now there's room."],
    big: ['Now we have enough room. Tidying up is worth it.'],
    school: ["Now we have enough room. Tidying up is boring, but it's worth it."],
  },
    bye: [
    [['a', "That was lovely. Now I'm tired."], ['p', 'Can I come again?'], ['a', 'Of course. Sleep well. See you tomorrow.']],
    [['a', "It's getting dark."], ['p', 'Are we going to sleep now?'], ['a', "Yes. Let's sleep now. See you tomorrow."]],
  ],
};
