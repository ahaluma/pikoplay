// What is said in the treehouse while the game is put away, in English (docs/languages.md). Taken from the English
// of Eulentour's treehouse (js/stationen/baumhaus/saetze.en.js: an.*, k.*, ab.*) where there is a line; the owl is
// Piko here. The same keys as tidy-lines/de.js. Conversations are lists of turns [who, line]: 'a' Piko, 'p' the
// player's character (it only asks). The guest is there while the game is put away.
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const balls = (n) => (n === 1 ? 'one ball' : `${NUMBER[n]} balls`);

export default {
  words: { things: 'hollows', place: 'in the game', singular: { hollows: '1 hollow', balls: '1 ball' } },
  things: { hollows: 'hollows', balls: 'balls' },

  // ---------- Climbing up (Eulentour an.*)
    arrive: [
    [['p', 'Do you live up here?'], ['a', 'Yes. This is where I live.'], ['a', 'Up here nobody can see us.']],
    [['p', 'Is this your treehouse?'], ['a', 'Yes. This is my favourite place.'], ['a', 'Up here nobody can see us.']],
  ],

  // ---------- Putting the game away complete (17a), as a ladder (src/stations/one-each.js)
  gameOut: {
    little: ["Yesterday's ball game is still here."],
    middle: ["Yesterday's ball game is still on the rug. The balls are in the basket."],
    big: ["Yesterday's ball game is still on the rug, and all the balls are in the basket."],
    school: ["Yesterday's ball game is still on the rug. We just threw the balls into the basket."],
  },
  ballsLadder: {
    problem: ['Each hollow gets one ball. Then the game is complete.', 'The game is only complete when there is a ball in each hollow.'],
    askGuest: (g) => [`${g}, will you put the balls into the game?`, `${g}, can you get the balls from the basket?`],
    guestUnsure: ['How many balls, though? I need to know how many hollows there are.', "Hmm, how many hollows does the game have? Otherwise I don't know how many balls."],
    tryFirst: ["I'll take some balls out of the basket.", "I'll get some balls."],
    claimEnough: ["That's enough for all the hollows.", "I think that's enough."],
    right: (yes) => (yes ? "Yes, they're enough." : "No, they're not enough."),
    noticeWaiting: (k) => (k === 1 ? 'One hollow is empty.' : 'Some hollows are empty.'),
    noticeLeft: (k) => (k === 1 ? "There's still a ball here." : `There are still ${NUMBER[k]} balls here.`),
    fits: ['Now there is a ball in each hollow.', 'No hollow is empty now.'],
    mistake: { guessed: ['Oops, I only guessed.', "Oh, I didn't count the hollows at all."], miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'] },
    hintHowMany: ["I'd need to know how many hollows there are first.", 'How many hollows does the game have, anyway?'],
    hintCount: ["Now I don't know how many hollows there are.", "Now I'm all mixed up. How many hollows are there?"],
    hintEach: ['Where is there a ball already, and where not?', 'Which hollow has one already?'],
    eachTogether: ["Come on, let's put a ball in each hollow. {@a}One here, {@b}one here.", "Let's put the balls in one at a time, one in each hollow."],
    total: (n) => `${cap(NUMBER[n])} hollows.`,
    needN: (n) => `${cap(NUMBER[n])} hollows, so we need ${balls(n)}.`,
    addN: (k) => (k === 1 ? "Then I'll get one more." : `Then I'll get ${NUMBER[k]} more.`),
    takeN: (k) => (k === 1 ? "Then I'll put one back." : `Then I'll put ${NUMBER[k]} back.`),
    putOutN: (n) => `Then I'll get ${balls(n)}.`,
    putBack: (k) => (k === 1 ? 'One is too many. It goes back into the basket.' : `${cap(NUMBER[k])} are too many. They go back into the basket.`),
    fetchMore: 'Can you get more balls from the basket?',
    getMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${NUMBER[k]} more.`),
    keepIt: 'What is left goes back into the basket.',
    result: (n) => `${cap(NUMBER[n])} hollows, ${balls(n)}. The game is complete.`,
  },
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
