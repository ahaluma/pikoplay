// What the friends say at the table, in English (docs/languages.md). Taken from the English of Eulentour's meal
// (js/stationen/zuhause/saetze.en.js: t.*, z.*) where there is a line. The same keys as table-lines/de.js.
// Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when there is one),
// 'p' the player's character (it only asks). Visitors say their own lines (who says what is in lay-table.js).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const plates = (n) => (n === 1 ? 'one plate' : `${NUMBER[n]} plates`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each scene names its own things.
  words: { things: 'plates', figure: 'us', place: 'round', singular: { plates: '1 plate', chairs: '1 chair', pieces: '1 piece' } },
  things: { plates: 'plates', chairs: 'chairs', spoons: 'spoons', shapes: 'things', places: 'places', pieces: 'pieces' },

  // ---------- Arriving (Eulentour t.an.*, t.wirSind*, z.haende)
  arrive: [
    [['a', "I'm hungry."], ['p', 'What are we having today?'], ['a', 'Soup. And visitors are coming.'], ['b?', "Then let's lay the table."]],
    [['a', 'Mmm, something smells good.'], ['p', 'What are we having today?'], ['a', 'Soup. And visitors are coming soon.'], ['b?', "Then let's lay the table."]],
  ],
  // Just the three of us (up to 3): nobody rings.
  arriveAlone: [
    [['a', "I'm hungry."], ['p', 'What are we having today?'], ['a', 'Soup. Just for the three of us.'], ['b?', "Then let's lay the table."]],
    [['a', 'Mmm, something smells good.'], ['p', 'What are we having today?'], ['a', 'Soup. Today it is only us.'], ['b?', "Then let's lay the table."]],
  ],
  hands: ['Our hands are washed. We can start.', 'Hands are clean. Off we go.'],
  // ---------- Are there enough chairs? (the ladder): the plates are taken to the places first, without a question.
  getPlates: ["I'll get the plates.", "I'll get the plates from the cupboard."],
  getPlatesMine: [
    [['p', 'Shall I get the plates?'], ['a', 'Yes, please. Everybody takes one to their place.']],
    [['p', 'Can I get the plates?'], ['a', 'Yes. They are in the cupboard.']],
  ],
  sitDown: ['Everybody sit down, please.', "Let's all sit down."],
  guessChairs: ['Let me have a look at the chairs.', "I'll look at the chairs."],
  guessedChairs: ['Oh, I only guessed.', 'Oops, I looked too quickly.'],
  hintCountChairs: ["Now I don't know how many chairs are missing.", "Now I'm all mixed up."],
  rightOrNot: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  placesWithout: (n) => (n === 1 ? 'One place has no chair.' : `${cap(NUMBER[n])} places have no chair.`),
  hadNoChair: (n) => (n === 1 ? 'One place had no chair.' : `${cap(NUMBER[n])} places had no chair.`),
  // ---------- The chairs (Eulentour t.fehltWas, t.ohneStuhl, t.stuehleJa, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
  lookChairs: ['Have a look at the chairs at the table.', 'Look at the chairs at the table.'],
  chairsMissingSay: (n) => (n === 1 ? 'One chair is missing.' : `${cap(NUMBER[n])} chairs are missing.`),
  getChairs: ["I'll get them from the wall.", "There are more chairs by the wall. I'll get them."],
  getChairsMine: [
    [['p', 'Shall I get the chairs from the wall?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the chairs?'], ['a', 'Yes. They are by the wall.']],
  ],
  chairLeft: (k) => (k === 1 ? ['That chair was one too many. It goes back to the wall.', 'One chair is left over. It goes back to the wall.'] : [`${cap(NUMBER[k])} chairs are left over. They go back to the wall.`, `Those were ${NUMBER[k]} chairs too many. They go back to the wall.`]),
  takeBack: ['Then they all go back first, and we look again.', 'Back to the wall with them for now. Let\'s look at the places again.'],
  stillNoChair: (k) => (k === 1 ? ['This plate still has no chair.', 'One plate still has no chair.'] : ['These plates still have no chair.', 'Some plates still have no chair.']),
  moreChairs: (k) => (k === 1 ? ["I'll get one more chair.", "We need another chair. I'll get it."] : [`I'll get ${NUMBER[k]} more chairs.`, `We need ${NUMBER[k]} more chairs. I'll get them.`]),
  anotherChair: ["I'll get one more chair.", "We need another chair. I'll get it."],



  // ---------- The doorbell (Eulentour t.klingelt, t.komm, t.kommt, t.nochJemand, t.jetztTeller, t.setzt)
  ring: ["The doorbell is ringing. I'll open the door.", "Ding dong! I'll open the door."],
  hello: ['{hello}'],
  welcome: ["How nice that you're here. Come in.", '{hello} Come in.'],
  welcomeAll: ["How nice that you're all here. Come in.", '{hello} Come in.'],
  // ---------- The meal (Eulentour t.appetit, t.warm.Suppe, t.schmeckt)
  appetite: ['Enjoy your meal.', 'Enjoy!'],
  warm: ['The soup is nice and warm.', 'Mmm, warm soup.'],
  tastes: ['Thank you. It tastes good.', 'This soup is good.'],

  // ---------- Going home (Eulentour t.ab.*, z.bisMorgenGast, z.raus, z.rausJa)
  thanks: ['Thank you for the meal.', 'It was lovely at your house.'],
  goodbye: ['Get home safely.', 'Bye! Come again soon.'],
  moveOn: [
    [['a', "I'm full."], ['p', 'Shall we go out again?'], ['a', "Yes. Let's go back to the crossroads."]],
    [['a', 'That was a lovely meal.'], ['p', 'Where are we going now?'], ['a', 'Out again, to the crossroads.']],
  ],

  // Piko brings it together: what was at the table, and how many were missing.
  chairsResult: (n, m, k) => `${cap(plates(n))}, ${NUMBER[m]} chairs were there. ${k === 1 ? 'One was' : `${cap(NUMBER[k])} were`} missing. Now everybody sits.`,
};
