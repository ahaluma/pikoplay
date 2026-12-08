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
    things: 'pieces', figure: 'us', place: 'on the tray', onTray: 'on the tray', onYourPlate: 'on your plate',
    singular: { pieces: '1 piece', ...Object.fromEntries(Object.values(SNACK).map(([one, many]) => [many, `1 ${one}`])) },
  },
  snack: Object.fromEntries(Object.entries(SNACK).map(([k, [one, plural]]) => [k, { one, plural }])),
  // Words that change with the snack (German has genders); English needs none.
  gender: () => ({}),

  // ---------- Arriving (Eulentour ankommen.*, decke.*, auspacken.*, saft.*)
  arrive: [
    [['a', 'This is a nice spot.'], ['b?', 'Let us sit here.'], ['p', 'Shall we stay here?'], ['a', 'Yes, we stay here.']],
    [['a', 'It is lovely here.'], ['p', 'Is there room for all of us?'], ['a', 'Yes, plenty of room.']],
    [['a', 'The sun is shining here.'], ['b?', 'I want to sit here.'], ['p', 'Can I sit next to you?'], ['a', 'Of course.']],
    [['a', 'I am hungry.'], ['p', 'Shall we have our picnic here?'], ['a', 'Yes, this is a good spot.']],
  ],
  blanket: [
    [['a', 'I will spread out the blanket.'], ['b?', 'I will hold the corner.']],
    [['a', 'I brought the blanket.'], ['p', 'Is it soft?'], ['a', 'Very soft.']],
    [['p', 'Shall I help with the blanket?'], ['a', 'Thank you. Now it lies flat.']],
  ],
  unpack: [
    [['a', 'I will get my plate.'], ['b?', 'My napkin is here too.']],
    [['a', 'Here is my plate.'], ['p', 'Where is mine?'], ['a', 'Right in front of you.']],
    [['a', 'Now we unpack.'], ['b?', 'I am done already.']],
  ],
  juice: [
    [['a', 'Who is thirsty?'], ['b?', 'I am, please.'], ['a', 'There is apple juice for later.']],
    [['a', 'I brought apple juice.'], ['p', 'Is the juice for all of us?'], ['a', 'Yes, everybody gets a cup.']],
    [['p', 'Did somebody bring juice?'], ['a', 'Yes, it is in the basket for later.']],
  ],
  // Who brought the snack (Eulentour tablett.*). broughtMine: the player's character brought it, and only asks.
  brought: [
    [['a', 'I brought {snacks} today.'], ['b?', 'Lovely, I like {snacks}.'], ['p', 'Can we eat them now?'], ['a', 'Yes, right away.']],
    [['a', 'I brought something.'], ['p', 'What is in the box?'], ['a', '{Snacks}! They are very sweet.']],
    [['p', 'What is in your box?'], ['a', 'Today there are {snacks}.'], ['b?', 'I love {snacks}.']],
  ],
  broughtMine: [
    [['a', 'You brought a box today.'], ['p', 'Shall I open it?'], ['a', '{Snacks}! I love {snacks}.']],
    [['a', 'What did you bring?'], ['p', 'Shall we eat my {snacks}?'], ['a', 'Oh yes, I like them a lot.']],
  ],

  // ---------- The tray
  onTray: ['I will put them on the tray.', 'Onto the tray with them.'],
  whyCount: {
    little: ['Everybody wants some.', 'They are for all of us.'],
    middle: ['Everybody should get some.', 'We want to share them.'],
    big: ['Everybody should get some, so let us see how many there are.', 'We want to share them fairly.'],
  },
  soMany: ['That is a lot of {snacks}.', 'So many {snacks}!'],
  keepForLater: { little: ['The others stay in the box.', 'Some go back in the box.'], middle: ['That is too many for now. The others go back in the box.', 'We keep some for later.'] },
  pieces: (n, kind) => `${cap(of(n, kind))}.`,
  about: (n) => `About ${word(n, 'en')}.`,
  aboutIs: (n, near) => `${W(n)}. That is about ${word(near, 'en')}.`,
  countedAll: (n) => `${W(n)}. You counted each one once.`,

  // ---------- Sharing (Eulentour verteilen.*, 6a to 6f, einigen.*)
  hungry: ['My mouth is watering.', 'I am so hungry.', 'They look so good.'],
  youShare: [
    [['a', 'Who shares them out today?'], ['p', 'Can I share them out?'], ['a', 'Yes, please.']],
    [['a', 'You share them out today.'], ['b?', 'Good idea.']],
  ],
  iShare: ['I will share them out. One for you, one for me.', 'I will share them out, one each, round and round.'],
  iHelp: ['I will help you.', 'I will share out the rest.'],
  eachHas: ['Everybody has {k}.', 'Now everybody has {k}.'],
  thanks: ['Thank you.', 'That looks delicious.', 'I am happy with that.'],
  youHaveMore: 'You have more than me.',
  hasMore: (name) => `${cap(name)} has more.`,
  canIHaveOne: ['Can I have one?', 'May I have one of yours?'],
  forYou: 'Here, this one is for you.',
  forName: (name) => `This one is for ${name}.`,
  putBack: ['We put this one back. Then everybody has {k}.', 'This one goes back on the tray, so everybody has {k}.'],
  leftOver: (n) => (n === 0 ? 'None are left over.' : `${W(n)} ${n === 1 ? 'is' : 'are'} left over.`),

  // ---------- One more, comparing, spreading out
  oneLeft: 'There is one left on the tray. You can have it.',
  moreInBox: 'There are more in the box. You get one more.',
  thenIHave: (n) => `Then I will have ${word(n, 'en')}.`,
  youHave: (n) => `You have ${word(n, 'en')}.`,
  iHave: (n) => `I have ${word(n, 'en')}.`,
  iHaveMore: 'I have more.',
  me: 'me',
  bothHave: (mine, name, theirs) => `You have ${word(mine, 'en')}, ${name} has ${word(theirs, 'en')}.`,
  lookPlates: ['Let us look at our plates.', 'How did it come out?'],
  claimSame: ['I think we all have the same number.', 'We all have the same number, I think.'],
  meToo: 'Then we take one more from the box too. Now it is fair again.',
  spreadMine: 'I will spread mine out.',
  claimSpread: (n) => `Now I have ${word(n, 'en')}.`,
  stillN: (n) => `Still ${word(n, 'en')}. They are only spread out.`,

  // ---------- Eating and tidying up (Eulentour appetit.*, satt.*, tuecher.*, aufraeumen.*, weiter.*)
  takeRest: ['We take the rest along.', 'We will eat the rest later.'],
  appetit: ['Enjoy your meal!', 'Let us eat.', 'Now we eat.'],
  full: ['That was delicious.', 'I am full.', 'They were so sweet.', 'That was lovely.'],
  napkins: [
    [['a', 'Who takes the napkins to the bin?'], ['b?', 'I will take mine.']],
    [['a', 'There are still napkins here.'], ['p', 'Do they go in the bin?'], ['a', 'Yes, in the bin.']],
    [['a', 'The napkins go in the bin.'], ['b?', 'Thank you.']],
  ],
  tidy: [
    [['a', 'Now we tidy up.'], ['b?', 'My things are packed.'], ['a', 'Mine too.']],
    [['a', 'I will pack my plate.'], ['p', 'Where does the tray go?'], ['a', 'Into the basket.']],
    [['a', 'I will roll up the blanket.'], ['b?', 'Good. Then we do not forget anything.']],
  ],
  moveOn: [
    [['a', 'Let us go on.'], ['p', 'Where are we going now?'], ['a', 'Let us look at the signpost.']],
    [['a', 'That was a lovely picnic.'], ['p', 'Shall we go on?'], ['a', 'Yes, come on.']],
  ],

  letUsCount: 'Let us count.',
  // The child counts by hand, the friend says the numbers along.
  countTogether: ['You count them, I will count along.', 'Let us count together. You show me each one.'],
  right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),
};
