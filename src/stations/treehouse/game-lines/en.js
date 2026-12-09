// What Piko says at the treehouse games, in English (docs/languages.md). Taken from the English of Eulentour's
// treehouse (js/stationen/baumhaus/saetze.en.js: heute.*, ku.*, ta.*, d.*, me.*, w.*, pe.*) where there is a line; the owl is
// Piko here. The same keys as game-lines/de.js. Only Piko and the player's character are in the treehouse; the
// player's character only says what the child answers.
export default {
  words: { things: 'balls', singular: { balls: 'ball', beads: 'bead' } },
  things: { balls: 'balls', pairs: 'pairs', beads: 'beads' },
  // ---------- A game (Eulentour heute.*)
  today: { balls: 'Today we will use the balls.', cards: 'Today we will use the cards.', beads: 'Today we will use the beads.', colours: 'Today we will guess colours.' },
  // ---------- The ball machine (Eulentour ku.*)
  rules: {
    little: ['Blue for you. Red for me.'],
    middle: ['Blue is for you. Red is for me.'],
  },
  first: {
    little: ['Who will have {n} balls first?'],
    middle: ['Whoever has {n} balls on their tray first wins.'],
    school: ['Whoever has {n} balls on their tray first wins. The machine decides, not us.'],
  },
  turn: ['Can you turn the knob?'],
  yourTurn: ['Now it is your turn.', 'It is your turn again.'],
  myTurn: ['Now I will turn.', 'It is my turn.'],
  colour: {
    blue: ['Blue. That one is for you.', 'A blue one. You get it.'],
    red: ['Red. That one is for me.', 'A red one. I get it.'],
    yellow: {
      little: ['Yellow. That one is for nobody.', 'A yellow one. It does not count.'],
      middle: ['Yellow. That one is for nobody.', 'A yellow one. It does not count.'],
      big: ["Yellow. It isn't yours or mine, so it doesn't count."],
      school: ["Yellow. It isn't yours or mine, so nobody gets it."],
    },
  },
  empty: (n) => (n === 1 ? 'One space is still empty.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} spaces are still empty.`),
  needSay: (n) => (n === 1 ? 'One more.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} more.`),
  won: {
    me: {
      little: ['Your tray is full.', 'Your tray is full first.'],
      middle: ['Your tray was full first.', 'Your tray is full. You got there first.'],
      big: ['Your tray was full first.', 'Your tray is full. You were faster than me.'],
      school: ['Your tray was full first.', 'Your tray is full. The machine was on your side today.'],
    },
    piko: {
      little: ['My tray is full.', 'My tray is full. Lucky me.'],
      middle: ['My tray is full. That was luck.', 'My tray is full. I was lucky.', 'This time I was faster than you.'],
      big: ['My tray is full. That was pure luck.', 'My tray is full. I was lucky with the knob.', 'This time I was faster. Next time it may be you.'],
      school: ["My tray is full. That was pure luck. It has nothing to do with being good at it.", 'My tray is full. Anyone can be lucky with the knob. Today it was me.', 'This time I was faster. Next time it could be the other way round.'],
    },
  },
  close: {
    little: ['That was close.'],
    middle: ['That was close.'],
    big: ['That was close. It nearly went the other way.'],
    school: ['That was close. One more ball and it would have gone the other way.'],
  },
  // ---------- The star on the chalkboard (Eulentour ta.*)
  starYou: ['Your star goes on the board.', 'I will draw a star on the board for you.'],
  starMe: ['My star goes on the board.', 'I will draw a star on the board for me.'],
  // ---------- Afterwards (Eulentour d.*)
  back: { little: ['The balls go into the track.'], middle: ['The balls go back into the ball track.'] },
  lie: (n) => (n === 0 ? 'The track is still empty.' : n === 1 ? 'There is one ball in the track.' : `There are ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n} balls in the track.`),
  mine: ['I will add mine.'],
  missingSay: (n) => (n === 1 ? 'One is still missing.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} are still missing.`),
  away: {
    little: ['The game goes in the box.'],
    middle: ['We will put the game back in the box.'],
    big: ['We will put the game back in its box. Then we will find it again tomorrow.'],
    school: ["We'll put the game back in its box. Then nothing will be missing tomorrow."],
  },
  inPlace: {
    little: ['Everything is tidy.'],
    middle: ['Everything is back in its place.'],
    big: ['Everything is back in its place. That is how I like my treehouse.'],
    school: ["Everything is back in its place. The treehouse looks as if we never played."],
  },
  // ---------- Which game (Eulentour w.*)
  which: ['Which game shall we play?'],
  take: { balls: 'I will take the balls.', cards: 'I will take the cards.', beads: 'I will take the beads.', colours: 'I want to guess colours.' },
  then: ['Then we will play that.'],
  starBoth: ['We both get a star.', 'A star goes on the board for each of us.'],
  // ---------- Memory (Eulentour me.*, d.neben, d.du, d.ich, d.mehr)
  cardsRule: {
    little: ['We look for two cards that are the same.'],
    middle: ['We look for two cards that are the same.'],
    big: ['We look for two cards that are the same. If you remember where they are, you find more.'],
    school: ['We look for two cards that are the same. If you remember the places, you find more pairs.'],
  },
  youStart: ['You start.', 'You go first.'],
  pairYou: ["They're the same. That pair is yours."],
  pairMe: ["They're the same. That pair is mine."],
  different: {
    little: ['They are different.'],
    middle: ['They are different.'],
    big: ['They are different. I will remember where they are.'],
    school: ['They are different. I will remember both places for later.'],
  },
  myCards: ['Now it is my turn.', 'I will turn over two cards.'],
  yourCards: ['Now it is your turn.', 'It is your turn again.'],
  score: (me, piko) => `You have ${pairs(me)}. I have ${pairs(piko)}.`,
  cardsWon: {
    me: { little: ['You have more pairs.'], middle: ['You found more pairs.', 'You remembered more cards.'], big: ['You found more pairs. You have a strong memory.', 'You remembered more cards than me.'], school: ['You found more pairs. Your memory works like a camera.', 'You remembered more cards than me.'] },
    piko: { little: ['I have more pairs.'], middle: ['This time I was lucky.', 'This time I found more.'], big: ['This time I was lucky turning them over.', 'This time I found more. That can change quickly.'], school: ['This time I was lucky turning them over.', 'This time I found more. In this game, that can change quickly.'] },
    both: ['We have the same number of pairs.'],
  },
  rows: {
    little: ['My pairs are at the top. Yours are at the bottom.'],
    middle: ['My pairs are at the top. Yours are at the bottom.'],
    big: ['My pairs are at the top, yours at the bottom. That makes them easy to compare.'],
    school: ['My pairs are at the top, yours at the bottom. Side by side, you can see right away which row is longer.'],
  },
  longer: { me: 'Your row is longer.', piko: 'My row is longer.' },
  longerSay: { me: 'My row is longer.', piko: 'Your row is longer.' },
  morePairs: (n) => (n === 1 ? 'One more pair.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][n] ?? n} more pairs.`),
  moreBalls: (n) => (n === 1 ? 'One more ball.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][n] ?? n} more balls.`),
  // ---------- Hiding beads (Eulentour pe.*)
  beadsOn: (n) => `There are ${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n} beads on the string.`,
  cover: {
    little: ["I'll cover the beads. Then I'll hide some."],
    middle: ['I will cover them and hide some.'],
    big: ['I will cover the string and hide a few beads in my bag.'],
    school: ["I'll cover the string and hide a few beads in my bag. How many? That's my secret."],
  },
  again: ['I will hide some again.', 'Now I will hide some once more.'],
  howMany: ['How many beads did I hide?', 'How many went into my bag?'],
  hiddenSay: (n) => (n === 1 ? 'One bead.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} beads.`),
  wereIn: (n) => (n === 1 ? 'One bead was in the bag.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} beads were in the bag.`),
  starForYou: ['The star is for you.'],
  starForMe: ['The star is for me.'],
  turnAround: {
    little: ['Now I will turn around.'],
    middle: ['Now I will turn around and not look.'],
    big: ['Now I will turn around and not look. I promise.'],
    school: ["Now I'll turn around. I could peek over my shoulder, but I won't."],
  },
  youHide: ['Will you hide some?', 'Now you hide some in your bag.'],
  guess: (n) => (n === 1 ? 'Did you hide one bead?' : `Did you hide ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] ?? n} beads?`),
  yes: 'Yes.',
  no: 'No.',
  allThere: ['All the beads are still here.', 'You did not hide any. They are all still here.'],
  itWas: (n) => (n === 1 ? 'It was one bead.' : `It was ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] ?? n} beads.`),
  beadScore: (me, piko) => `You have ${stars(me)}. I have ${stars(piko)}.`,
  beadsWon: {
    me: { little: ['You have more stars.'], middle: ['You collected more stars.', 'You looked more closely.'], big: ['You collected more stars. You looked closely.', 'You looked more closely than me.'], school: ['You collected more stars. You looked closely and thought about it.', 'You looked more closely than me.'] },
    piko: { little: ['I have more stars.'], middle: ['This time I was lucky.', 'This time I collected more.'], big: ['This time I was lucky with my guesses.', 'This time I collected more. That can change quickly.'], school: ['This time I was lucky with my guesses.', 'This time I collected more. Next time it may be different.'] },
    both: ['We have the same number of stars.'],
  },
  // ---------- Guess the colour (new, the user's idea of 9 December 2026; not from Eulentour)
  raceOrColours: ['Shall we play the race or guess colours?', 'There are two games in the box. Shall we play the race or guess colours?'],
  takeMachine: { balls: 'I want to play the race.', colours: 'I want to guess colours.' },
  colourRule: {
    little: ['We guess the colour. If you guess right, you keep the ball.'],
    middle: ['We guess which colour comes out. Whoever guesses right keeps the ball.'],
    big: ['We take turns guessing which colour comes out. Whoever guesses right keeps the ball. We play seven rounds.'],
    school: ['We take turns guessing which colour comes out. If you guess right, you keep the ball. If not, nobody gets it. We play seven rounds.'],
  },
  iStart: ['I will start.', 'Today I will start.'],
  fillFirst: { little: ["Look what's inside."], middle: ['I will fill the machine. Look closely at what is inside.'] },
  fillAgain: ['I will mix new ones.', 'Here are new balls.', 'I will fill it again.'],
  yourGuess: ['Which colour do you guess?', 'What do you guess?'],
  iGuess: { blue: 'I guess blue.', red: 'I guess red.', yellow: 'I guess yellow.' },
  guessForYou: { blue: 'Then I will guess for you: blue.', red: 'Then I will guess for you: red.', yellow: 'Then I will guess for you: yellow.' },
  pikoGuess: {
    blue: ['Most of them are blue. I guess blue.', 'I guess blue. Most of them are blue.'],
    red: ['Most of them are red. I guess red.', 'I guess red. Most of them are red.'],
    yellow: ['Most of them are yellow. I guess yellow.', 'I guess yellow. Most of them are yellow.'],
  },
  keepYou: { blue: ['Blue! The ball is yours.'], red: ['Red! The ball is yours.'], yellow: ['Yellow! The ball is yours.'] },
  keepMe: { blue: ['Blue! I will keep that one.'], red: ['Red! I will keep that one.'], yellow: ['Yellow! I will keep that one.'] },
  nobody: { blue: ['Blue. Nobody gets that one.', 'A blue one. It goes back into the box.'], red: ['Red. Nobody gets that one.', 'A red one. It goes back into the box.'], yellow: ['Yellow. Nobody gets that one.', 'A yellow one. It goes back into the box.'] },
  kept: (me, piko) => `You kept ${balls(me)}. I kept ${balls(piko)}.`,
  colourWon: {
    me: { little: ['You have more balls.'], middle: ['You kept more balls.', 'You guessed right more often.'], big: ['You guessed right more often than me.', 'You kept more balls. Luck was on your side today.'] },
    piko: { little: ['I have more balls.'], middle: ['This time I was lucky.', 'I guessed right more often.'], big: ['This time I was lucky with my guesses.', 'I guessed right more often. Next time it may be different.'], school: ['This time I was lucky. You can guess cleverly, but in the end, luck decides.'] },
    both: ['We have the same number of balls.', 'A draw. We have the same number.'],
  },
  ballRows: {
    little: ['My balls are at the top. Yours are at the bottom.'],
    middle: ['My balls are at the top. Yours are at the bottom.'],
    big: ['My balls are at the top, yours at the bottom. That makes it easy to compare.'],
  },
  colourName: { blue: 'blue', red: 'red', yellow: 'yellow' },
  colourBalls: { blue: 'blue balls', red: 'red balls', yellow: 'yellow balls' },
  mostSay: { blue: 'Most of them are blue.', red: 'Most of them are red.', yellow: 'Most of them are yellow.' },
  countColour: (c, n) => `${{ blue: 'Blue', red: 'Red', yellow: 'Yellow' }[c]}: ${['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n}.`,
  canSay: (yes) => (yes ? 'Yes, they can come out.' : "No, they can't come out."),
  canShow: (c, n, all) => {
    if (n === 0) return `There are no ${c} ones inside. A ${c} one can't come out.`;
    if (n === all) return `There are only ${c} ones inside. A ${c} one will come out for sure.`;
    return n === 1 ? `There is one ${c} one inside. It can come out.` : `There are ${c} ones inside. A ${c} one can come out.`;
  },
};

const pairs = (n) => (n === 0 ? 'no pair yet' : n === 1 ? 'one pair' : `${['', '', 'two', 'three', 'four', 'five', 'six'][n] ?? n} pairs`);
const stars = (n) => (n === 0 ? 'no star yet' : n === 1 ? 'one star' : `${['', '', 'two'][n] ?? n} stars`);
const balls = (n) => (n === 0 ? 'no balls' : n === 1 ? 'one ball' : `${['', '', 'two', 'three', 'four', 'five', 'six', 'seven'][n] ?? n} balls`);
