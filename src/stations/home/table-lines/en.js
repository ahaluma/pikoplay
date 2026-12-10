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
  hands: ['Our hands are washed. We can start.', 'Hands are clean. Off we go.'],
  // ---------- The chairs (Eulentour t.fehltWas, t.ohneStuhl, t.stuehleJa, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
  lookChairs: ['Have a look at the chairs at the table.', 'Look at the chairs at the table.'],
  chairsMissingSay: (n) => (n === 1 ? 'One chair is missing.' : `${cap(NUMBER[n])} chairs are missing.`),
  getChairs: ["I'll get them from the wall.", "There are more chairs by the wall. I'll get them."],
  getChairsMine: [
    [['p', 'Shall I get the chairs from the wall?'], ['a', 'Yes, please.']],
    [['p', 'Can I get the chairs?'], ['a', 'Yes. They are by the wall.']],
  ],
  chairLeft: ['That chair was one too many. It goes back to the wall.', 'One chair is left over. It goes back to the wall.'],
  stillNoChair: ['This plate still has no chair.', 'One plate still has no chair.'],
  anotherChair: ["I'll get one more chair.", "We need another chair. I'll get it."],

  // ---------- The spoons (Eulentour t.loeffelRechts, t.legstLoeffel, t.dasRechts, t.fertig, t.dieserLinks, t.jetztRechts, t.alleRechtsJa)
  spoonRight: ['The spoon goes to the right of the plate.', 'The spoons go on the right, next to the plates.'],
  getSpoons: ["I'll get the spoons.", "I'll get the spoons from the box."],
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

  // ---------- The spoons, levels down (13b): the guest asks, Piko shows the right side, Piko moves one first
  whereSpoon: ['Where does the spoon go again?', 'Which side does the spoon go on?'],
  rightIsHere: ['Right is here, on this side of the plate.', 'The spoon goes to the right of the plate. Right is here.'],
  showOne: ["Look, I'll move {@it}this one to the right.", "I'll put {@it}this one to the right of the plate."],
  andThisOne: ['And {@it}this one?', 'And where does {@it}this one go?'],
  spoonMistake: ['Oh, I put {@it}that one on the wrong side.', 'Oops, {@it}that one was on the left.'],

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

  // ---------- A plate for everybody as a ladder (plans/hauptaufgabe-stufen-konzept.md, src/stations/one-each.js):
  // the child puts plates on the dresser, then everybody takes one. Never "you did …": the guest speaks of itself.
  platesLadder: {
    problem: ['Everybody should sit at the table with a plate.', 'Everybody needs a plate, our visitors too.'],
    askGuest: (g) => [`${g}, can you get the plates from the cupboard?`, `${g}, would you put the plates on the dresser?`],
    guestUnsure: ['How many, though? I need to know how many of us there are.', "Hmm, how many are we now, with our visitors? Otherwise I don't know how many plates."],
    tryFirst: ["I'll put some plates out.", "I'll get some plates."],
    claimEnough: ["That's enough for everybody.", "I think that's enough."],
    right: (yes) => (yes ? "Yes, they're enough." : "No, they're not enough."),
    noticeMine: "I haven't got a plate!",
    noticeOther: (n) => `${cap(String(n))} hasn't got a plate yet!`,
    noticeSeveral: (k) => `${cap(NUMBER[k])} of us haven't got a plate yet!`,
    noticeLeft: (k) => (k === 1 ? "There's still a plate on the dresser." : `There are still ${NUMBER[k]} plates on the dresser.`),
    fits: ['Now everybody has a plate.', 'Every place has a plate.'],
    mistake: { guessed: ['Oh, I forgot our visitors.', 'Oops, I only guessed.'], miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'] },
    hintHowMany: ["I'd need to know how many of us there are first.", 'How many are we, anyway, with our visitors?'],
    hintCount: ["Now I don't know how many of us there are.", "Now I'm all mixed up. How many of us are there?"],
    hintEach: ["Who has a plate already, and who hasn't?", 'Who has got one already?'],
    eachTogether: ["Come on, let's give everybody their plate. {@a}One for you, {@b}one for you.", "Let's bring each of us a plate. {@a}One for this one, {@b}one for that one."],
    total: (n) => `We are ${NUMBER[n]}.`,
    needN: (n) => `We are ${NUMBER[n]}, so we need ${plates(n)}.`,
    addN: (k) => (k === 1 ? "Then I'll get one more." : `Then I'll get ${NUMBER[k]} more.`),
    takeN: (k) => (k === 1 ? "Then I'll put one back." : `Then I'll put ${NUMBER[k]} back.`),
    putOutN: (n) => `Then I'll get ${plates(n)}.`,
    putBack: (k) => (k === 1 ? "One is too many. I'll put it back." : `${cap(NUMBER[k])} are too many. I'll put them back.`),
    fetchMore: 'Can you get more plates from the cupboard?',
    getMore: (k) => (k === 1 ? "I'll get one more." : `I'll get ${NUMBER[k]} more.`),
    keepIt: 'They go back into the cupboard.',
    result: (n) => `We are ${NUMBER[n]}, ${plates(n)}. Everybody has one.`,
  },
  // How many chairs were missing (from 6): what was at the table, and what came.
  chairsResult: (n, m, k) => `${cap(plates(n))}, ${NUMBER[m]} chairs were there. ${k === 1 ? 'One was' : `${cap(NUMBER[k])} were`} missing. Now everybody sits.`,
};
