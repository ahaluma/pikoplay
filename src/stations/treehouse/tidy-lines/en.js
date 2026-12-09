// What Piko says while tidying the treehouse, in English (docs/languages.md). Taken from the English of Eulentour's
// treehouse (js/stationen/baumhaus/saetze.en.js: an.*, r.*, k.*, ab.*) where there is a line; the owl is Piko here.
// The same keys as tidy-lines/de.js. Conversations are lists of turns [who, line]: 'a' Piko, 'p' the player's
// character (it only asks). Only Piko and the player's character are in the treehouse.
export default {
  words: { things: 'things', place: 'under the nest', singular: {} },
  things: { things: 'things', balls: 'balls', box: 'box' },

  // ---------- Climbing up (Eulentour an.*)
  arrive: [
    [['p', 'Do you live up here?'], ['a', 'Yes. This is where I live.'], ['a', 'Up here nobody can see us.']],
    [['p', 'Is this your treehouse?'], ['a', 'Yes. This is my favourite place.'], ['a', 'Up here nobody can see us.']],
  ],

  // ---------- Into the boxes (Eulentour r.voll, r.erst, r.jedes, r.falsch.*, r.hinein.*, r.zu.*, r.ohne*, r.rest)
  full: {
    little: ['Everything is on the floor.'],
    middle: ['The floor is full of things. We cannot play like this.'],
    big: ['The floor is full of things. It looks as if a storm came through.'],
    school: ['The floor is full of things. Not even a detective could find anything here.'],
  },
  first: {
    little: ['First we tidy up.'],
    middle: ['So first we tidy up.'],
    big: ['Before we play, we tidy up. Or we will never find anything.'],
    school: ['Before we play, we tidy up. If things are in order, you search less.'],
  },
  eachBox: {
    little: ['Everything has a box.'],
    middle: ['Everything has its own box.'],
    big: ['Each kind gets its own box. That is called sorting.'],
    school: ['Each kind gets its own box. Scientists call that sorting by features.'],
  },
  belongs: {
    ball: { little: ['The ball goes with the balls.'], middle: ['This one rolls. So it goes with the balls.', 'This is a ball. It goes with the balls.'], big: ['It rolls. So it goes with the balls.'], school: ['It rolls. So it is a ball, and it goes with the balls.'] },
    card: { little: ['The card goes with the cards.'], middle: ['This one is flat. So it goes with the cards.', 'This is a card. It goes with the cards.'], big: ['It is very flat. So it goes with the cards.'], school: ['It is thin and flat. So it goes with the cards.'] },
    bead: { little: ['The bead goes with the beads.'], middle: ['This one has a hole. So it goes with the beads.', 'This is a bead. It goes with the beads.'], big: ['It has a hole. So it goes with the beads.'], school: ['It has a hole for the string. So it goes with the beads.'] },
  },
  goesIn: { ball: 'The balls go in this box.', card: 'The cards go in this box.', bead: 'The beads go in this box.' },
  goesWith: { ball: 'The ball goes with the balls.', card: 'The card goes with the cards.', bead: 'The bead goes with the beads.' },
  kindSay: { ball: 'The balls.', card: 'The cards.', bead: 'The beads.' },
  boxSay: { ball: 'With the balls.', card: 'With the cards.', bead: 'With the beads.' },
  together: { ball: 'The balls with the balls.', card: 'The cards with the cards.', bead: 'The beads with the beads.' },
  whatHere: ['And this box?', 'Look, this box.'],
  holdUp: ['Here is something else.', 'And this one?'],
  rest: {
    little: ['We will put the rest away together.'],
    middle: ['We will put the rest away together.'],
    big: ['We will put the rest away together. Two of us are quicker.'],
    school: ['We will put the rest away together. Four hands are twice as fast as two.'],
  },

  // ---------- The boxes in their places (Eulentour r.regal, r.unterIst, r.zwischenIst)
  shelf: {
    little: ['The boxes go on the shelf.'],
    middle: ['The boxes go on the shelf.'],
    big: ['The boxes go on the shelf. Then the floor is free at last.'],
    school: ['The boxes go on the shelf. That way we use the wall, and the floor stays free.'],
  },
  boxPlace: { under: 'under the nest', between: 'between the two' },
  boxIs: {
    under: 'Now the box is under the nest.', on: 'Now the box is on the nest.', next: 'Now the box is next to the nest.',
    between: 'Now the box is between the other two.', front: 'Now the box is in front of the shelf.', beside: 'Now the box is beside the shelf.',
  },
  boxBelongs: { under: 'It belongs under the nest.', between: 'It belongs between the two.' },
  boxPut: ['I will put the last box {place}.', 'The box goes {place}.'],

  // ---------- A ball is missing (Eulentour k.*)
  check: {
    little: ['Let us count the balls.'],
    middle: ['Let us check that all the balls are here.'],
    big: ['Let us check that all the balls are here. Every space needs a ball.'],
    school: ['Let us check that all the balls are here. Every space in the track needs exactly one ball.'],
  },
  notFull: ['The track is not full yet.', 'There is still room in the track.'],
  empty: (n) => (n === 1 ? 'One space is empty.' : `${['', '', 'Two', 'Three', 'Four', 'Five'][n] ?? n} spaces are empty.`),
  missingSay: (n) => (n === 1 ? 'One ball is missing.' : `${['', '', 'Two', 'Three', 'Four', 'Five'][n] ?? n} balls are missing.`),
  underNest: {
    little: ['There is something under the nest.'],
    middle: ['There is something under the nest.'],
    big: ['There is still something under the nest. Balls like to roll there.'],
    school: ['There is still something under the nest. The floor slopes a little there, so balls roll that way.'],
  },
  full2: {
    little: ['Now the track is full.'],
    middle: ['Now the track is full.'],
    big: ['Now the track is full. No space is empty.'],
    school: ['Now the track is full. Not a single space is empty.'],
  },
  allHere: {
    little: ['Now all the balls are here.'],
    middle: ['Now all the balls are here.'],
    big: ['Now all the balls are here. None of them rolled away.'],
    school: ['Now all the balls are here. The track is complete.'],
  },

  // ---------- Room, and goodbye (Eulentour r.platz, ab.*)
  room: {
    little: ['Now there is room.'],
    middle: ['Now there is room.'],
    big: ['Now we have enough room. Tidying up is worth it.'],
    school: ['Now we have enough room. Tidying up is a bother, but it is worth it.'],
  },
  tomorrow: ['Tomorrow we will play up here.', 'Tomorrow we will take a game off the shelf.'],
  bye: [
    [['a', 'That was lovely. Now I am tired.'], ['p', 'Can I come again?'], ['a', 'Of course. Sleep well. See you tomorrow.']],
    [['a', 'It is getting dark.'], ['p', 'Are we going to sleep now?'], ['a', 'Yes. Let us sleep now. See you tomorrow.']],
  ],
};
