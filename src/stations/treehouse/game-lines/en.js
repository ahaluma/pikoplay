// What Piko says at the treehouse games, in English (docs/languages.md). Taken from the English of Eulentour's
// treehouse (js/stationen/baumhaus/saetze.en.js: heute.*, ku.*, ta.*, d.*, me.*, w.*, pe.*) where there is a line; the owl is
// Piko here. The same keys as game-lines/de.js. Only Piko and the player's character are in the treehouse; the
// player's character only says what the child answers.
export default {
  words: { things: 'balls', singular: { balls: 'ball', beads: 'bead' } },
  things: { balls: 'balls', pairs: 'pairs', beads: 'beads' },
  // ---------- A game (Eulentour heute.*)
  today: { balls: 'Today we will use the balls.', cards: 'Today we will use the cards.', beads: 'Today we will use the beads.' },
  // ---------- The ball machine (Eulentour ku.*)
  rules: {
    little: ['Blue for you. Red for me.'],
    middle: ['Blue is for you. Red is for me.'],
  },
  first: {
    little: ['Who has {n} balls first?'],
    middle: ['Whoever’s tray has {n} balls first is done first.'],
    school: ['Whoever’s tray has {n} balls first is done first. The machine decides, not us.'],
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
      big: ['Yellow. It belongs to neither of us, so it does not count.'],
      school: ['Yellow. It belongs to neither of us, so it counts for nobody.'],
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
      school: ['My tray is full. That was pure luck, it has nothing to do with skill.', 'My tray is full. Anyone can be lucky turning the knob, today it was me.', 'This time I was faster. Next time it could be just the other way round.'],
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
    school: ['We will put the game back in its box. Then it will be complete tomorrow.'],
  },
  inPlace: {
    little: ['Everything is tidy.'],
    middle: ['Everything is back in its place.'],
    big: ['Everything is back in its place. That is how I like my treehouse.'],
    school: ['Everything is back in its place. The treehouse looks as if nothing had happened.'],
  },
  // ---------- Which game (Eulentour w.*)
  which: ['Which game shall we play?'],
  take: { balls: 'I will take the balls.', cards: 'I will take the cards.', beads: 'I will take the beads.' },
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
  pairYou: ['Two the same. That pair is yours.'],
  pairMe: ['Two the same. That pair is mine.'],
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
    piko: { little: ['I have more pairs.'], middle: ['This time I was lucky.', 'This time I found more.'], big: ['This time I was lucky turning them over.', 'This time I found more. That can change quickly.'], school: ['This time I was lucky turning them over.', 'This time I found more. In memory that can turn round quickly.'] },
    both: ['We have the same number of pairs.'],
  },
  rows: {
    little: ['My pairs are at the top. Yours are at the bottom.'],
    middle: ['My pairs are at the top. Yours are at the bottom.'],
    big: ['My pairs are at the top, yours at the bottom. That makes them easy to compare.'],
    school: ['My pairs are at the top, yours at the bottom. Side by side you see at once which row is longer.'],
  },
  longer: { me: 'Your row is longer.', piko: 'My row is longer.' },
  longerSay: { me: 'My row is longer.', piko: 'Your row is longer.' },
  morePairs: (n) => (n === 1 ? 'One more pair.' : `${['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][n] ?? n} more pairs.`),
  // ---------- Hiding beads (Eulentour pe.*)
  beadsOn: (n) => `There are ${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n} beads on the string.`,
  cover: {
    little: ['I will cover them. I will hide some.'],
    middle: ['I will cover them and hide some.'],
    big: ['I will cover the string and hide a few beads in my bag.'],
    school: ['I will cover the string and hide a few beads in my bag. How many is my secret.'],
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
    school: ['Now I will turn around. I could peek over my shoulder, but I will not.'],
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
};

const pairs = (n) => (n === 0 ? 'no pair yet' : n === 1 ? 'one pair' : `${['', '', 'two', 'three', 'four', 'five', 'six'][n] ?? n} pairs`);
const stars = (n) => (n === 0 ? 'no star yet' : n === 1 ? 'one star' : `${['', '', 'two'][n] ?? n} stars`);
