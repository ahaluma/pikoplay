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
    [['a', 'I am hungry.'], ['p', 'What are we having today?'], ['a', 'Soup. And visitors are coming.'], ['b?', 'Then let us lay the table.']],
    [['a', 'Mmm, something smells good.'], ['p', 'What are we having today?'], ['a', 'Soup. And visitors are coming soon.'], ['b?', 'Then we lay the table.']],
  ],
  arriveAlone: [
    [['a', 'I am hungry.'], ['p', 'What are we having today?'], ['a', 'Soup. It smells good.'], ['b?', 'Then let us lay the table.']],
    [['a', 'Mmm, something smells good.'], ['p', 'What are we having today?'], ['a', 'Today we are having soup.'], ['b?', 'Let us lay the table.']],
  ],
  hands: ['Our hands are washed. We can start.', 'Hands are clean. Off we go.'],
  weAre: (people, visitors) => (visitors
    ? `There are ${NUMBER[people]} of us, and ${visitors === 1 ? 'one more is' : `${NUMBER[visitors]} more are`} coming.`
    : `There are ${NUMBER[people]} of us.`),

  // ---------- The plates (Eulentour t.schrank, t.ichHoleTeller, t.brauchenTeller, t.platzLeer, t.zuViel, t.jederTeller)
  cupboard: ['The plates are in the cupboard.', 'The plates are over there in the cupboard.'],
  getPlates: ['I will get the plates.', 'I will get them.'],
  getPlatesMine: [
    [['p', 'Shall I get the plates?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the plates?'], ['a', 'Yes. It is your turn.']],
  ],
  needPlates: (n) => `We need ${plates(n)}.`,
  everyPlace: ['Every place has a plate.', 'There is a plate at every place.'],
  needBecause: (people, visitors, n) => (visitors
    ? `${cap(NUMBER[people])} of us and ${visitors === 1 ? 'one visitor' : `${NUMBER[visitors]} visitors`}. We need ${plates(n)}.`
    : `There are ${NUMBER[people]} of us. We need ${plates(n)}.`),
  missingPlates: (k) => (k === 1 ? 'A plate is still missing here. I will get it.' : `${cap(NUMBER[k])} plates are still missing. I will get them.`),
  tooManyPlates: (k) => (k === 1 ? 'One plate is left over. It goes back.' : `${cap(NUMBER[k])} plates are left over. They go back.`),

  // ---------- The chairs (Eulentour t.fehltWas, t.ohneStuhl, t.stuehleJa, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
  lookChairs: ['Have a look at the chairs at the table.', 'Look at the chairs at the table.'],
  enoughSay: (yes) => (yes ? 'Yes, there are enough chairs.' : 'No, there are not enough chairs.'),
  noChair: 'This plate has no chair.',
  chairsMissingSay: (n) => (n === 1 ? 'One chair is missing.' : `${cap(NUMBER[n])} chairs are missing.`),
  getChairs: ['I will get them from the wall.', 'There are more chairs by the wall. I will get them.'],
  getChairsMine: [
    [['p', 'Shall I get the chairs from the wall?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the chairs?'], ['a', 'Yes. They are by the wall.']],
  ],
  chairLeft: ['That chair was one too many. It goes back to the wall.', 'One chair is left over. It goes back to the wall.'],
  stillNoChair: ['This plate still has no chair.', 'One plate still has no chair.'],
  everyChair: ['Every plate has a chair.', 'Now there is a chair at every plate.'],
  anotherChair: ['I will get one more chair.', 'We need another chair. I will get it.'],

  // ---------- The spoons (Eulentour t.loeffelRechts, t.legstLoeffel, t.dasRechts, t.fertig, t.dieserLinks, t.jetztRechts, t.alleRechtsJa)
  spoonRight: ['The spoon goes to the right of the plate.', 'The spoons go on the right, next to the plates.'],
  getSpoons: ['I will get the spoons.', 'I will get the spoons from the box.'],
  getSpoonsMine: [
    [['p', 'Shall I get the spoons?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the spoons?'], ['a', 'Yes. They are in the box.']],
  ],
  spoonsOut: ['The spoons are out.', 'There. The spoons are on the table.'],
  allRightClaim: 'All the spoons are on the right.',
  rightSay: (yes) => (yes ? 'Yes, they are all on the right.' : 'No, not all of them.'),
  thatsRight: ['All the spoons are on the right.', 'Every spoon is on the right.'],
  thisLeft: 'This spoon is on the left.',
  nowRight: 'Now they are all on the right.',
  allRight: 'All the spoons are on the right.',

  // ---------- The napkins (Eulentour t.ohne2, t.eckig, t.tellerRund)
  getNapkins: ['I will put the napkins out.', 'I will get the napkins.'],
  getNapkinsMine: [
    [['p', 'Shall I put the napkins out?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the napkins?'], ['a', 'Yes. It is your turn.']],
  ],
  napkinsSquare: ['The napkins are square.', 'Look, the napkins have four corners.'],
  shapes: { round: 'round', three: 'shaped like a triangle' },
  thingSay: { dish: 'The plate.', napkin: 'The napkin.', sandwiches: 'The sandwiches.' },
  shapeIs: { dish: 'The plate is round.', napkin: 'The napkin has four corners.', sandwiches: 'The sandwiches have three corners.' },
  laidQuietly: ['Now the table is laid.', 'There. The table is laid.'],

  // ---------- The doorbell (Eulentour t.klingelt, t.komm, t.kommt, t.nochJemand, t.jetztTeller, t.setzt)
  ring: ['The doorbell is ringing. I will open the door.', 'Ding dong! I will open the door.'],
  hello: ['{hello}'],
  welcome: ['How nice that you are here. Come in.', '{hello} Come in.'],
  welcomeAll: ['How nice that you are all here. Come in.', '{hello} Come in.'],
  cameAlong: ['Someone else has come along too.', 'I brought a friend along. Is that all right?'],
  surprise: ['{hello} I was just passing by.', '{hello} Something smells good here.'],
  ofCourse: ['Come in. Eat with us.', '{hello} Come in, there is enough soup.'],
  needPlatesNow: (n) => `Now we need ${plates(n)}.`,
  platesBack: (k) => (k === 1 ? 'Then one plate goes back.' : `Then ${NUMBER[k]} plates go back.`),
  cameIn: (m, k, n) => `${cap(NUMBER[m])} live here, and ${NUMBER[k]} came in. That makes ${NUMBER[n]}.`,
  sitDown: ['Sit down. There is a place for everyone.', 'Come, sit down.'],

  // ---------- Sitting down (Eulentour t.sitzen, t.kommenNochSind, t.kommtNoch1)
  sittingAlready: (k) => (k === 1 ? 'I am sitting already.' : `${cap(NUMBER[k])} of us are sitting already.`),
  comingSay: (n) => (n === 1 ? 'One more is coming.' : `${cap(NUMBER[n])} more are coming.`),
  emptyChairs: 'These chairs are still empty.',
  comeSit: ['Come and sit with us.', 'Come, sit down too.'],

  // ---------- The meal (Eulentour t.appetit, t.warm.Suppe, t.schmeckt)
  appetite: ['Enjoy your meal.', 'Enjoy!'],
  warm: ['The soup is nice and warm.', 'Mmm, warm soup.'],
  tastes: ['Thank you. It tastes good.', 'This soup is good.'],

  // ---------- The cake (Eulentour t.geschnitten, t.fuerDich, t.jederHat, t.jederEins, t.ohneKuchen, t.kuchenGut)
  cakeToo: ['And now there is cake.', 'There is cake for dessert.'],
  cut: (n) => `I have cut ${NUMBER[n]} pieces.`,
  eachGetsSay: (k) => (k === 1 ? 'Everyone gets one piece.' : `Everyone gets ${NUMBER[k]} pieces.`),
  eachHasSay: (k) => (k === 1 ? 'Everyone has one piece.' : `Everyone has ${NUMBER[k]} pieces.`),
  notSame: 'That is not the same number for everyone.',
  stillOnCake: 'There are still pieces on the cake plate.',
  oneForYou: 'One for you.',
  cakeGood: ['The cake tastes good.', 'Mmm, good cake.'],
  cakeQuiet: ['A piece of cake for everyone.', 'And a piece of cake for everyone.'],

  // ---------- Going home (Eulentour t.ab.*, z.bisMorgenGast, z.raus, z.rausJa)
  thanks: ['Thank you for the meal.', 'It was lovely at your house.'],
  goodbye: ['Get home safely.', 'Bye! Come again soon.'],
  moveOn: [
    [['a', 'I am full.'], ['p', 'Shall we go out again?'], ['a', 'Yes. Let us go back to the crossroads.']],
    [['a', 'That was a lovely meal.'], ['p', 'Where are we going now?'], ['a', 'Out again, to the crossroads.']],
  ],
};
