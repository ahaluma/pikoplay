// What the friends say at the picnic, in English (docs/languages.md). The same keys in every language; a test
// checks it. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks). {snacks} and {Snacks} are today's snack, {k} a
// number; {Look|Look} the form for one listener or several.
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'en'); return w.charAt(0).toUpperCase() + w.slice(1); };
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const SNACK = {
  biscuit: ['biscuit', 'biscuits'], grape: ['grape', 'grapes'], strawberry: ['strawberry', 'strawberries'],
  cherry: ['cherry', 'cherries'], blueberry: ['blueberry', 'blueberries'],
  apple: ['piece of apple', 'pieces of apple'], mandarin: ['piece of mandarin', 'pieces of mandarin'],
};
const of = (n, kind) => `${word(n, 'en')} ${n === 1 ? SNACK[kind][0] : SNACK[kind][1]}`;

export default {
  // The words the shared questions fill in (src/play/visit.js, fill). The snack changes every visit, so each
  // question brings its own {things}.
  words: {
    things: 'pieces', figure: 'us', place: 'on the tray', onTray: 'on the tray',
    singular: { pieces: '1 piece', ...Object.fromEntries(Object.values(SNACK).map(([one, many]) => [many, `1 ${one}`])) },
  },
  snack: Object.fromEntries(Object.entries(SNACK).map(([k, [one, plural]]) => [k, { one, plural }])),
  // Words that change with the snack (German has genders); English needs none.
  gender: () => ({}),

  // ---------- Arriving (Eulentour ankommen.*, decke.*, auspacken.*, saft.*)
  arrive: [
    [['a', 'This is a nice spot.'], ['b?', 'And the grass is so soft.'], ['p', 'Shall we stay here?'], ['a', "Yes, let's stay here."]],
    [['a', "It's lovely here."], ['p', 'Is there room for all of us?'], ['a', 'Yes, plenty of room.']],
    [['a', 'The sun is shining here.'], ['b?', 'I like it here.'], ['p', 'Can I stand next to you?'], ['a', 'Of course.']],
    [['a', "I'm hungry."], ['p', 'Shall we have our picnic here?'], ['a', 'Yes, this is a good spot.']],
  ],
  blanket: [
    [['a', "I'll spread out the blanket."], ['b?', "I'll hold the corner."]],
    [['a', 'I brought the blanket.'], ['p', 'Is it soft?'], ['a', 'Very soft.']],
    [['p', 'Shall I help with the blanket?'], ['a', 'Thank you. Now it lies flat.']],
  ],
  unpack: [
    [['a', "I'll get my plate."], ['b?', 'My napkin is here too.']],
    [['a', "Here's my plate."], ['p', "Where's mine?"], ['a', 'Right in front of you.']],
    [['a', "Let's unpack."], ['b?', "I'm done already."]],
  ],
  // Who brought the snack (Eulentour tablett.*). broughtMine: the player's character brought it, and only asks.
  brought: [
    [['a', 'I brought {snacks} today.'], ['b?', 'Lovely, I like {snacks}.'], ['p', 'Can we eat them now?'], ['a', 'Yes, right away.']],
    [['a', 'I brought something.'], ['p', "What's in the box?"], ['a', '{Snacks}! They are very sweet.']],
    [['p', "What's in your box?"], ['a', 'Today there are {snacks}.'], ['b?', 'I love {snacks}.']],
  ],
  broughtMine: [
    [['a', 'You brought a box today.'], ['p', 'Shall we look inside?'], ['a', '{Snacks}! I love {snacks}.']],
    [['a', 'What did you bring?'], ['p', 'Shall we eat my {snacks}?'], ['a', 'Oh yes, I like them a lot.']],
  ],

  // ---------- The tray
  onTray: ["I'll put them on the tray.", 'They go on the tray.'],
  // The paper cases (plans/picnic-teacher-report.md, A1): the guest brought them, one for every piece.
  casesBrought: ['I brought paper cases. One for each piece.', "I've got little paper cases. Every piece goes in one."],
  packsBrought: ["I've got three packs of paper cases. Which one shall I open?", 'Look, three packs of paper cases. Which one do I open?'],
  casesOn: (k) => (k === 1 ? "I'll take one case." : `I'll take ${word(k, 'en')} cases.`),
  openPack: (k) => `I'll open the pack with about ${word(k, 'en')}.`,
  noCase: (k) => (k === 1 ? "That one hasn't got a case!" : "Those haven't got a case!"),
  emptyCase: (k) => (k === 1 ? "There's an empty case." : `There are ${word(k, 'en')} empty cases.`),
  moreCases: (k) => (k === 1 ? "I'll take one more." : `I'll take ${word(k, 'en')} more.`),
  casesBack: (k, pack = false) => (k === 1 ? `That one goes back ${pack ? 'in the pack' : 'on the stack'}.` : `Those go back ${pack ? 'in the pack' : 'on the stack'}.`),
  casesResult: (n, kind) => `${cap(of(n, kind))}, ${n === 1 ? 'one case' : `${word(n, 'en')} cases`}.`,
  soMany: ["That's a lot of {snacks}.", 'So many {snacks}!'],
  keepForLater: { little: ['The others stay in the box.', 'Some go back in the box.'], middle: ["That's too many for now. The others go back in the box.", 'We keep some for later.'] },
  pieces: (n, kind) => `${cap(of(n, kind))}.`,
  about: (n) => `About ${word(n, 'en')}.`,
  aboutIs: (n, near) => `${W(n)}. That's about ${word(near, 'en')}.`,

  // ---------- Sharing (Eulentour verteilen.*, 6a to 6f, einigen.*)
  hungry: ['My mouth is watering.', "I'm so hungry.", 'They look so good.'],
  youShare: [
    [['a', 'Who shares them out today?'], ['p', 'Can I share them out?'], ['a', 'Yes, please.']],
    [['a', 'You share them out today.'], ['b?', 'Good idea.']],
  ],
  iShare: ["I'll share them out. One for you, one for me.", "I'll give everybody one, then another, round and round."],
  iHelp: ["I'll help you.", "I'll share out the rest."],
  eachHas: ['Everybody has {k}.', 'Now everybody has {k}.'],
  thanks: ['Thank you.', 'That looks delicious.', "I'm happy with that."],
  hasMore: (name) => `${cap(name)} has more.`,
  canIHaveOne: ['Can I have one?', 'May I have one of yours?'],
  forYou: 'Here, this one is for you.',
  forName: (name) => `This one is for ${name}.`,
  putBack: ["Let's put this one back. Then everybody has {k}.", 'This one goes back on the tray, so everybody has {k}.'],
  putBackMany: ["Let's put these back. Then everybody has {k}.", 'These go back on the tray, so everybody has {k}.'],
  // When the plates are not the same, the guest notices (A2).
  moreThanMe: (name) => (name ? `${cap(name)} has more than me!` : "You've got more than me!"),
  fewerThan: (name) => (name ? `${cap(name)} has fewer!` : "You've got fewer!"),
  hasN: (name, n) => `${cap(name)} has ${word(n, 'en')}.`,
  hasNone: (name) => (name === 'me' ? 'I have none.' : name ? `${cap(name)} has none.` : 'You have none.'),
  evenOut: ['Can you make it fair?', 'Can you move them so we all have the same?'],
  // What is left over goes back into the box (A2, N12:apply).
  restToBox: ["What's left goes back in the box for later.", 'The rest goes back in the box.'],
  besideBox: (k) => (k === 0 ? 'Then none go back in the box.' : `I'll put ${word(k, 'en')} by the box.`),
  stillOnTray: (k) => (k === 1 ? "There's still one on the tray." : `There are still ${word(k, 'en')} on the tray.`),
  noMore: "Oh, there aren't any more.",
  intoBox: ['In they go.', 'Back in the box.'],
  leftOver: (n) => (n === 0 ? 'None are left over.' : `${W(n)} ${n === 1 ? 'is' : 'are'} left over.`),

  // ---------- One more, comparing, spreading out
  thenIHave: (n) => `Then I'll have ${word(n, 'en')}.`,
  youHave: (n) => `You have ${word(n, 'en')}.`,
  iHave: (n) => `I have ${word(n, 'en')}.`,
  iHaveMore: 'I have more.',
  me: 'me',
  bothHave: (mine, name, theirs) => `You have ${word(mine, 'en')}, ${name} has ${word(theirs, 'en')}.`,
  spreadMine: "I'll spread mine out.",
  stillN: (n) => `Still ${word(n, 'en')}. They're just spread out more.`,

  // ---------- One more (A3): the guest wants just as many as the child will have
  oneMoreAll: ["There are more in the box! You get one more. I'll take mine first. I want just as many as you.", "Look, there are more in the box. One more for you! But I'll take mine first. I want as many as you."],
  fillTo: (k, name) => `Then ${name} and I will have ${word(k, 'en')} too.`,
  fewerThanUs: "You've got fewer than us!",
  iHaveFewer: "I've got fewer than you!",
  weTakeBack: (k, name) => `${cap(name)} and I put ${k === 1 ? 'one' : word(k, 'en')} back.`,
  weTakeMore: (k, name) => `${cap(name)} and I take ${k === 1 ? 'one' : word(k, 'en')} more.`,
  oneMoreResult: (n, total) => `${W(n)} and one more. ${W(total)} each.`,
  // ---------- Who has more (A4): the guest ate one already, and a sparrow comes
  ateOne: ["Mmm, I've eaten one already.", "I couldn't wait. I've eaten one already."],
  sparrowCame: ['Look, a sparrow!', 'Oh, a little sparrow!'],
  sparrowRule: ['It should stay fair. Whoever has more gives the sparrow a piece.', "Let's keep it fair. Whoever has more gives the sparrow one."],
  hereSparrow: ['Here you are, sparrow.', 'This one is for you, little sparrow.'],
  evenFewer: (self) => (self ? "Now I've got even fewer!" : "Now you've got even fewer!"),
  pikoToo: 'I give the sparrow a piece too. Then we all have the same.',
  sameBoth: (n) => `${W(n)} and ${word(n, 'en')}. The same.`,
  // ---------- Do we all have the same? (A4): the guest hands out one more each and may forget Piko
  oneMoreEach: ['There are a few more in the box. One more for everybody!', "There are some left in the box. I'll give everybody one more!"],
  claimSameEat: ['Now we all have the same. Then we can eat!', 'Now everybody has the same. Time to eat!'],
  noneLeftFirst: (name) => `${cap(name)} has none left, and we still have some!`,
  forgot: (name) => `Oh, I forgot ${name}.`,
  allGone: ['All gone at the same time!', 'We all finished together!'],
  hadEach: (k) => `Everybody had ${word(k, 'en')}.`,
  // ---------- Spreading out (A5): the guest's claim, right about half the time
  claimSpreadWrong: (n) => `Look! Now I've got ${word(n, 'en')}, more than you. I'll give you one.`,
  claimSpreadRight: (n) => `Look! Still ${word(n, 'en')}. As many as you.`,
  looksEmpty: 'Hm, now mine looks so empty.',
  miscounted: 'Oh, I miscounted.',
  giveBack: 'Can I have it back?',

  // ---------- Eating and tidying up (Eulentour appetit.*, satt.*, tuecher.*, aufraeumen.*, weiter.*)
  takeRest: ["Let's take the rest with us.", "We'll eat the rest later."],
  appetit: ['Enjoy your meal!', "Let's eat.", 'Time to eat!'],
  full: ['That was delicious.', "I'm full.", 'They were so sweet.', 'That was lovely.'],
  napkins: [
    [['a', 'Who takes the napkins to the bin?'], ['b?', "I'll take mine."]],
    [['a', 'There are still napkins here.'], ['p', 'Do they go in the bin?'], ['a', 'Yes, in the bin.']],
    [['a', 'The napkins go in the bin.'], ['b?', 'Thank you.']],
  ],
  tidy: [
    [['a', "Now let's tidy up."], ['b?', 'My things are packed.'], ['a', 'Mine too.']],
    [['a', "I'll pack my plate."], ['p', 'Where does the tray go?'], ['a', 'Into the backpack.']],
    [['a', "I'll roll up the blanket."], ['b?', "Good. Then we won't forget anything."]],
  ],
  moveOn: [
    [['a', "Let's keep going."], ['p', 'Where are we going now?'], ['a', "Let's look at the signpost."]],
    [['a', 'That was a lovely picnic.'], ['p', 'Shall we go on?'], ['a', 'Yes, come on.']],
  ],

  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),
};
