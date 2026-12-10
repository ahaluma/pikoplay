// What Piko says at the treehouse games, in English (docs/languages.md). Taken from the English of Eulentour's
// treehouse (js/stationen/baumhaus/saetze.en.js: heute.*, ku.*, ta.*, d.*, me.*, w.*, pe.*) where there is a line; the owl is
// Piko here. The same keys as game-lines/de.js. Piko, the guest of the day and the player's character are in the
// treehouse; the player's character only says what the child answers.
import { word, Word } from '../../../play/visit.js';
// A name at the start of a sentence ("the mouse" becomes "The mouse").
const up = (s) => { const t = String(s ?? ''); return t.charAt(0).toUpperCase() + t.slice(1); };
export default {
  words: { things: 'balls', singular: { balls: 'ball', beads: 'bead' } },
  things: { balls: 'balls', pairs: 'pairs', beads: 'beads' },
  // ---------- A game (Eulentour heute.*)
  today: { balls: "Today we'll use the balls.", cards: "Today we'll use the cards.", beads: "Today we'll use the beads.", colours: "Today we'll guess colours.", dice: "Today we'll play the dice game." },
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
  yourTurn: ["Now it's your turn.", "It's your turn again."],
  myTurn: ["Now I'll turn.", "It's my turn."],
  colour: {
    blue: ['Blue. {@it}That one is for you.', 'A blue one. You get it.'],
    red: ['Red. {@it}That one is for me.', 'A red one. I get it.'],
    yellow: {
      little: ['Yellow. {@it}That one is for nobody.', "A yellow one. It doesn't count."],
      middle: ['Yellow. {@it}That one is for nobody.', "A yellow one. It doesn't count."],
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
  // ---------- The guest at the ball machine: the yellow balls are its own (new, 10 December 2026)
  rulesGuest: ['And yellow is mine!', 'Then yellow is for me!'],
  colourMine: ['Yellow! That one is mine.', 'A yellow one. That one is for me.'],
  guestNeeds: (n) => (n === 1 ? 'I only need one more!' : `I still need ${word(n, 'en')}.`),
  guestAsks: ['Am I right?', 'Is that right?'],
  guestEmpty: (n, who) => `${n === 1 ? 'One place is' : `${Word(n, 'en')} places are`} still empty. ${up(who)} needs ${word(n, 'en')} more.`,
  guestOops: ['Oh, I counted wrong.', 'Oops, I miscounted.'],
  wonGuest: ['My tray is full first!', 'My tray is full! That was lucky.'],
  noStar: (who) => `${up(who)} was quickest today. No star for the two of us this time.`,
  // Putting the balls back: the guest puts some in first.
  guestPuts: ["I'll help. I'll put some of your balls in.", "Let me help. Some of your balls go in."],
  guestPutClaim: (k) => `There. That's exactly ${word(k, 'en')}.`,
  // Hiding beads, the second round: the guest guesses first.
  guestGuess: (n) => (n === 1 ? 'I think Piko hid one bead.' : `I think Piko hid ${word(n, 'en')} beads.`),
  guessOops: ['Oh, I guessed wrong.', 'Oops, that was a wrong guess.'],
  // ---------- The star on the chalkboard (Eulentour ta.*)
  starYou: ['Your star goes on the board.', "I'll draw a star on the board for you."],
  starMe: ['My star goes on the board.', "I'll draw a star on the board for me."],
  // ---------- Afterwards (Eulentour d.*)
  back: { little: ['The balls go into the track.'], middle: ['The balls go back into the ball track.'] },
  lie: (n) => (n === 0 ? 'The track is still empty.' : n === 1 ? "There's one ball in the track." : `There are ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n} balls in the track.`),
  mine: ["I'll add mine."],
  missingSay: (n) => (n === 1 ? 'One is still missing.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} are still missing.`),
  away: {
    little: ['The game goes in the box.'],
    middle: ["We'll put the game back in the box."],
    big: ["We'll put the game back in its box. Then we'll find it again tomorrow."],
    school: ["We'll put the game back in its box. Then nothing will be missing tomorrow."],
  },
  inPlace: {
    little: ['Everything is tidy.'],
    middle: ['Everything is back in its place.'],
    big: ["Everything is back in its place. That's how I like my treehouse."],
    school: ["Everything is back in its place. The treehouse looks as if we never played."],
  },
  // ---------- Which game (Eulentour w.*)
  which: ['Which game shall we play?'],
  take: { balls: "I'll take the balls.", cards: "I'll take the cards.", beads: "I'll take the beads.", colours: 'I want to guess colours.', dice: "I'll take the dice game." },
  then: ["Then we'll play that."],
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
    big: ["They are different. I'll remember where they are."],
    school: ["They are different. I'll remember both places for later."],
  },
  myCards: ["Now it's my turn.", "I'll turn over two cards."],
  yourCards: ["Now it's your turn.", "It's your turn again."],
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
  // Memory for three (17b): the real rules, and afterwards who has more pairs, the child or the guest.
  goAgainRule: ['Whoever finds a pair goes again.', 'Find a pair, and you get another go.'],
  againYou: ['You go again.', 'Another go for you.'],
  againMe: ['I go again.', 'Another go for me.'],
  allFound: ['All the pairs are found.', 'There are no cards left face down.'],
  claimMore: ['I think I have more pairs.', 'I think I have more.'],
  claimOops: ['Oh, I have fewer.', 'Oh, I looked wrong.'],
  oneToOne: ["I'll put one pair opposite each pair.", "Now I'll lay them opposite each other, one by one."],
  pickAgain: ['Look where a pair lies alone. Who has more pairs?', 'Look at the pairs opposite each other. Who has more?'],
  whoMoreSay: (side, name) => (side === 'me' ? 'I have more pairs.' : side === 'piko' ? 'You have more pairs.' : `${cap(String(name))} has more pairs.`),
  pairsResult: (me, other, name, kind) => (name
    ? `You have ${pairsN(me)}, ${String(name)} ${pairsN(other)}. ${kind === 'me' ? 'You have more.' : kind === 'other' ? `${cap(String(name))} has more.` : 'You both have the same.'}`
    : `You have ${pairsN(me)}, I have ${pairsN(other)}. ${kind === 'me' ? 'You have more.' : kind === 'other' ? 'I have more.' : 'We both have the same.'}`),
  myPairs: (n) => `I have ${pairsN(n)}.`,
  guestMost: ['{who} found the most pairs.'],
  // ---------- The dice game (17d)
  takeBox: { 0: "I'll take the balls.", 1: "I'll take the box with the cards." },
  cardsOrDice: ['Shall we play memory or the dice game?', 'There are two games in the box. Memory or the dice game?'],
  iChoose: ['I won the dice game, so I get to choose.', 'I may choose today.'],
  youChoose: ['You won the dice game. You get to choose.', 'Today you choose.'],
  diceRule: {
    little: ['We roll the die and move that many fields.'],
    middle: ['We roll the die and move that many fields.'],
    big: ['We roll the die. As many dots, as many fields the piece moves on.'],
    school: ['We roll the die. As many dots as it shows, that many fields the piece moves on.'],
  },
  diceWin: ['Whoever reaches the goal first chooses the game next time.'],
  youRoll: ['Your turn to roll.', 'Tap, and the die rolls.'],
  iRoll: ['My turn to roll.', "I'll roll."],
  diceWon: { me: ['You are at the goal first. Next time you choose the game.'], piko: ['I am at the goal first. Next time I choose the game.'], guest: ['I am at the goal first! Next time I choose.'] },
  dotsSay: (n) => (n === 1 ? 'One dot.' : `${Word(n)} dots.`),
  dots: (n) => (n === 1 ? 'One dot.' : `${Word(n)} dots.`),
  dotsFields: (n) => (n === 1 ? 'One dot, one field.' : `${Word(n)} dots, ${word(n)} fields.`),
  landSay: (i) => `On field ${word(i)}.`,
  countOn: (k, m, to) => `${Word(k)} and ${word(m)}, ${word(to)}.`,
  guestWonders: ['Hm, does the die show that many dots?', 'Were there that many dots?'],
  guestWondersOn: ['Hm, was that the right number of fields?', 'Did it go that many fields?'],
  countDots: ["Shall we count the dots together?", "Let's count the dots together."],
  fieldByField: ['Back again, and now field by field.', 'The piece goes back. Now we move field by field.'],
  countOnFrom: (k) => `You are on field ${word(k)}. We count on from there.`,
  countWord: (n) => `${Word(n)}.`,
  // ---------- Hiding beads (Eulentour pe.*)
  beadsOn: (n) => `There are ${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n} beads on the string.`,
  cover: {
    little: ["I'll cover the beads. Then I'll hide some."],
    middle: ["I'll cover them and hide some."],
    big: ["I'll cover the string and hide a few beads in my bag."],
    school: ["I'll cover the string and hide a few beads in my bag. How many? That's my secret."],
  },
  again: ["I'll hide some again.", "Now I'll hide some once more."],
  howMany: ['How many beads did I hide?', 'How many went into my bag?'],
  hiddenSay: (n) => (n === 1 ? 'One bead.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} beads.`),
  wereIn: (n) => (n === 1 ? 'One bead was in the bag.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] ?? n} beads were in the bag.`),
  starForYou: ['The star is for you.'],
  starForMe: ['The star is for me.'],
  turnAround: {
    little: ["Now I'll turn around."],
    middle: ["Now I'll turn around and not look."],
    big: ["Now I'll turn around and not look. I promise."],
    school: ["Now I'll turn around. I could peek over my shoulder, but I won't."],
  },
  youHide: ['Will you hide some?', 'Now you hide some in your bag.'],
  guess: (n) => (n === 1 ? 'Did you hide one bead?' : `Did you hide ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] ?? n} beads?`),
  yes: 'Yes.',
  no: 'No.',
  allThere: ['All the beads are still here.', "You didn't hide any. They are all still here."],
  itWas: (n) => (n === 1 ? 'It was one bead.' : `It was ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] ?? n} beads.`),
  beadScore: (me, piko) => `You have ${stars(me)}. I have ${stars(piko)}.`,
  beadsWon: {
    me: { little: ['You have more stars.'], middle: ['You collected more stars.', 'You looked more closely.'], big: ['You collected more stars. You looked closely.', 'You looked more closely than me.'], school: ['You collected more stars. You looked closely and thought about it.', 'You looked more closely than me.'] },
    piko: { little: ['I have more stars.'], middle: ['This time I was lucky.', 'This time I collected more.'], big: ['This time I was lucky with my guesses.', 'This time I collected more. That can change quickly.'], school: ['This time I was lucky with my guesses.', 'This time I collected more. Next time it may be different.'] },
    both: ['We have the same number of stars.'],
  },
  // ---------- Guess the colour (new, the user's idea of 9 December 2026; not from Eulentour)
  raceOrColours: ['Shall we play the race or guess colours?', 'There are two games in the box. Shall we play the race or guess colours?'],
  takeMachine: { balls: 'I want to play the race.', colours: 'I want to guess colours.', cards: 'I want to play memory.', dice: 'I want to play the dice game.' },
  colourRule: {
    little: ['We guess the colour. If you guess right, you keep the ball.'],
    middle: ['We guess which colour comes out. Whoever guesses right keeps the ball.'],
    big: ['We take turns guessing which colour comes out. Whoever guesses right keeps the ball. We play seven rounds.'],
    school: ['We take turns guessing which colour comes out. If you guess right, you keep the ball. If not, nobody gets it. We play seven rounds.'],
  },
  iStart: ["I'll start.", "Today I'll start."],
  fillFirst: { little: ['Look what goes into the bag.'], middle: ['I am filling the bag. Look closely at what goes in.'] },
  fillAgain: ['New balls go into the bag.', 'Here are new balls for the bag.', "I'll fill the bag again."],
  whatInside: ['Hm, what is in the bag, anyway?', 'What went into the bag again?'],
  emptyBag: ['We empty the bag. Then we see what is inside.', "Let's tip the bag out and look."],
  backInBag: ['Everything goes back into the bag.', 'Back into the bag.'],
  yourGuess: ['Which colour do you guess?', 'What do you guess?'],
  iGuess: { blue: 'I guess blue.', red: 'I guess red.', yellow: 'I guess yellow.' },
  guessForYou: { blue: "Then I'll guess for you: blue.", red: "Then I'll guess for you: red.", yellow: "Then I'll guess for you: yellow." },
  pikoGuess: {
    blue: ['Most of them are blue. I guess blue.', 'I guess blue. Most of them are blue.'],
    red: ['Most of them are red. I guess red.', 'I guess red. Most of them are red.'],
    yellow: ['Most of them are yellow. I guess yellow.', 'I guess yellow. Most of them are yellow.'],
  },
  keepYou: { blue: ['Blue! The ball is yours.'], red: ['Red! The ball is yours.'], yellow: ['Yellow! The ball is yours.'] },
  keepMe: { blue: ["Blue! I'll keep {@it}that one."], red: ["Red! I'll keep {@it}that one."], yellow: ["Yellow! I'll keep {@it}that one."] },
  nobody: { blue: ['Blue. Nobody gets {@it}that one.', 'A blue one. It goes back into the box.'], red: ['Red. Nobody gets {@it}that one.', 'A red one. It goes back into the box.'], yellow: ['Yellow. Nobody gets {@it}that one.', 'A yellow one. It goes back into the box.'] },
  kept: (me, piko) => `You kept ${balls(me)}. I kept ${balls(piko)}.`,
  colourWon: {
    me: { little: ['You have more balls.'], middle: ['You kept more balls.', 'You guessed right more often.'], big: ['You guessed right more often than me.', 'You kept more balls. Luck was on your side today.'] },
    piko: { little: ['I have more balls.'], middle: ['This time I was lucky.', 'I guessed right more often.'], big: ['This time I was lucky with my guesses.', 'I guessed right more often. Next time it may be different.'], school: ['This time I was lucky. You can guess cleverly, but in the end, luck decides.'] },
    both: ['We have the same number of balls.', 'A draw. We have the same number.'],
  },
  colourName: { blue: 'blue', red: 'red', yellow: 'yellow' },
  colourBalls: { blue: 'blue balls', red: 'red balls', yellow: 'yellow balls' },
  countColour: (c, n) => `${{ blue: 'Blue', red: 'Red', yellow: 'Yellow' }[c]}: ${['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n}.`,
  canSay: (yes) => (yes ? 'Yes, they can come out.' : "No, they can't come out."),
  canShow: (c, n, all) => {
    if (n === 0) return `There are no ${c} ones inside. A ${c} one can't come out.`;
    if (n === all) return `There are only ${c} ones inside. A ${c} one will come out for sure.`;
    return n === 1 ? `There's one ${c} one inside. It can come out.` : `There are ${c} ones inside. A ${c} one can come out.`;
  },
};

const pairs = (n) => (n === 0 ? 'no pair yet' : n === 1 ? 'one pair' : `${['', '', 'two', 'three', 'four', 'five', 'six'][n] ?? n} pairs`);
const stars = (n) => (n === 0 ? 'no star yet' : n === 1 ? 'one star' : `${['', '', 'two'][n] ?? n} stars`);
const balls = (n) => (n === 0 ? 'no balls' : n === 1 ? 'one ball' : `${['', '', 'two', 'three', 'four', 'five', 'six', 'seven'][n] ?? n} balls`);
const pairsN = (n) => (n === 0 ? 'no pairs' : n === 1 ? 'one pair' : `${['', '', 'two', 'three', 'four', 'five', 'six'][n] ?? n} pairs`);
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
