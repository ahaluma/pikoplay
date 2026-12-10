// What the friends say at the picnic with the snack (station 4b of the flow of 10 December 2026), in
// English (docs/languages.md). The same keys in every language; a test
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

  // ---------- The short frame: arriving, the mole, unpacking
  arrive: ["This spot is perfect.", "It's lovely here. Let's stay.", 'What a nice spot for a picnic.'],
  moleLives: ['A mole lives here. We always leave a piece for it.', 'Look, a molehill. We always leave a piece for the mole.'],
  unpack: ["Let's unpack.", 'Time to unpack.'],

  // ---------- 4b: the bowl and the sharing
  keepForLater: ["That's too many for now. We'll keep the others for later.", 'We keep some in the box for later.'],
  pieces: (n, kind) => `${cap(of(n, kind))}.`,
  about: (n) => `About ${word(n, 'en')}.`,
  aboutIs: (n, near) => `${W(n)}. That's about ${word(near, 'en')}.`,
  youShare: ['Will you share them out? Everybody should get the same.', 'You share them out today.'],
  iShare: ["I'll share them out. One for you, one for me.", "I'll give everybody one, then another, round and round."],
  iHelp: ["I'll help you.", "I'll share out the rest."],
  thanks: ['Thank you.', 'That looks delicious.', "I'm happy with that."],
  canIHaveOne: ['Can I have one?', 'May I have one of yours?'],
  forYou: 'Here, {@it}this one is for you.',
  forName: (name) => `{@it}This one is for ${name}.`,
  putBack: ["Let's put {@it}this one back. Then everybody has {k}.", '{@it}This one goes back on the tray, so everybody has {k}.'],
  putBackMany: ["Let's put {@it}these back. Then everybody has {k}.", '{@it}These go back on the tray, so everybody has {k}.'],
  moreThanMe: (name) => (name ? `${cap(name)} has more than me!` : "You've got more than me!"),
  fewerThan: (name) => (name ? `${cap(name)} has fewer!` : "You've got fewer!"),
  iHaveMore: (name) => (name ? `I've got more than ${name}!` : "I've got more than you!"),
  // The help when the plates do not come out the same: all back, take turns, and Piko lays the first round.
  allBack: ["Let's put them all back on the tray and share again.", 'All back on the tray, and once more from the start.'],
  takeTurns: ['Take turns: one for each plate, then one more for each.', 'Round and round, one each. Then the next round.'],
  eachPlate: ['Each of us has a plate.', 'Look, there is a plate for each of us.'],
  firstRound: ["I'll do the first round: one on each plate.", "I'll start. One on every plate."],
  goOn: ['Now you. Round and round.', 'Will you go on? One more for each.'],
  youHave: (n) => `You have ${word(n, 'en')}.`,
  iHave: (n) => `I have ${word(n, 'en')}.`,
  hasN: (name, n) => `${cap(name)} has ${word(n, 'en')}.`,
  hasNone: (name) => (name === 'me' ? 'I have none.' : name ? `${cap(name)} has none.` : 'You have none.'),
  evenOut: ['Can you make it fair?', 'Can you move them so we all have the same?'],

  // ---------- What is left over goes to the mole
  toMole: (k) => (k === 0 ? 'Then none go to the mole.' : k === 1 ? "I'll put one by the molehill." : `I'll put ${word(k, 'en')} by the molehill.`),
  stillOnTray: (k) => (k === 1 ? "There's still one on the tray." : `There are still ${word(k, 'en')} on the tray.`),
  noMore: "Oh, there aren't any more.",
  forMole: (n) => (n === 0 ? 'None are left for the mole.' : n === 1 ? 'One is left for the mole.' : `${W(n)} are left for the mole.`),
  // "Seven strawberries. Two, two, two. One is left for the mole."
  result: (n, each, people, rest, kind) => `${cap(of(n, kind))}. ${Array.from({ length: people }, () => word(each, 'en')).join(', ').replace(/^./, (c) => c.toUpperCase())}. ${rest === 1 ? 'One is left for the mole.' : `${W(rest)} are left for the mole.`}`,

  // ---------- Eating, the mole, packing up
  appetit: ['Enjoy your meal!', "Let's eat.", 'Time to eat!'],
  packUp: ["Let's pack up. The napkins go in the bin.", "Let's pack up. The napkins go in the bin first."],
  goOn: ["Let's go.", "Come on, let's go."],

  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),
};
