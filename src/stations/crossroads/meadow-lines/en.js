// What the friends say on the meadow, in English (docs/languages.md). The same keys in every language; a test
// checks it. A line is a string, a list (one is picked), a table by age group, or a table by kind of animal
// (sheep, cows, blackbirds) holding any of these. A conversation is a list of turns [who, line]: 'a' a friend,
// 'b' another friend ('b?' only when there is one), 'p' the player's character, which only asks.
// {things} is the animals of today; {Look|Look} the form for one listener or several.
import { word } from '../../../play/visit.js';

const w = (n) => word(n, 'en');
const W = (n) => { const x = w(n); return x.charAt(0).toUpperCase() + x.slice(1); };
const ONE = { sheep: 'sheep', cows: 'cow', blackbirds: 'blackbird' };
const MANY = { sheep: 'sheep', cows: 'cows', blackbirds: 'blackbirds' };
const PLACE = { sheep: 'behind the shed', cows: 'behind the shed', blackbirds: 'in the tree' };
// Where the food lies: on the fence, or by the shed and under the tree for the ones that were hidden.
const LYING = { fence: 'on the fence', shed: 'by the shed', tree: 'under the tree' };

// One piece of the apple, or one berry on a blackbird day.
const food = (n, kind) => (kind === 'blackbirds' ? (n === 1 ? 'one berry' : `${w(n)} berries`) : (n === 1 ? 'one piece' : `${w(n)} pieces`));

export default {
  // The words the questions fill in (src/play/visit.js, fill); {things} is set for the animals of the day.
  words: { things: 'animals', singular: { sheep: '1 sheep', cows: '1 cow', blackbirds: '1 blackbird' }, figure: 'the animals', place: 'on the meadow' },
  things: MANY,
  hideout: PLACE,

  // ---------- What somebody says about the number
  are: (n, kind) => `${W(n)} ${n === 1 ? ONE[kind] : MANY[kind]}.`,
  now: (n) => (n === 1 ? "Now there's one." : `Now there are ${w(n)}.`),
  left: (n) => (n === 1 ? 'One is left.' : `${W(n)} are left.`),
  hidden: (n, kind) => `${W(n)} ${n === 1 ? 'was' : 'were'} ${PLACE[kind]}.`,
  came: (n) => `${W(n)} came.`,
  then: (n) => (n === 1 ? "Then there's one." : `Then there are ${w(n)}.`),
  thenLeft: (n) => (n === 1 ? 'Then one is left.' : `Then ${w(n)} are left.`),
  before: (m) => (m === 1 ? 'Before, there was one.' : `Before, there were ${w(m)}.`),
  // Claims, in the claimant's own words.
  claimNow: (n) => (n === 1 ? "I think there's only one now." : `I think there are ${w(n)} now.`),
  claimLeft: (n) => (n === 1 ? 'I think one is left.' : `I think ${w(n)} are left.`),
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  skipped: ['I skipped one.', 'I missed one out.'],
  // After the child brought animals onto the meadow.
  tooMany: (k, kind) => (kind === 'blackbirds'
    ? (k === 1 ? 'One flies off again.' : `${W(k)} fly off again.`)
    : (k === 1 ? 'One goes back into the shed.' : `${W(k)} go back into the shed.`)),
  stillWaiting: (k, kind) => (kind === 'blackbirds'
    ? (k === 1 ? 'One is still flying in.' : `${W(k)} are still flying in.`)
    : (k === 1 ? 'One is still waiting at the door.' : `${W(k)} are still waiting at the door.`)),

  // ---------- The story around the maths (docs/concept.md, "The story comes first")
  arrive: {
    sheep: [
      [['a', '{Look|Look}, sheep!'], ['p', 'Can we watch them for a bit?'], ['b?', "Yes. Let's go to the fence."]],
      [['a', 'The sheep are out on the meadow today.'], ['p', 'Can I stroke them?'], ['a', 'Maybe one will come to the fence.']],
      [['p', "What's that on the meadow?"], ['a', "Sheep! Let's watch them before we go."]],
    ],
    cows: [
      [['a', 'The cows are on the meadow today.'], ['p', 'Can we watch them for a bit?'], ['b?', 'Yes, they are so calm.']],
      [['a', '{Look|Look}, cows!'], ['p', 'Are they eating grass?'], ['a', 'All day long.']],
      [['p', "What's that big one over there?"], ['a', 'A cow! There are cows on the meadow today.']],
    ],
    blackbirds: [
      [['a', '{Look|Look}, blackbirds!'], ['p', 'Are they all black?'], ['b?', 'Yes, and they have a yellow beak.']],
      [['a', 'Listen, the blackbirds are singing.'], ['p', 'Where are they?'], ['a', 'There, on the meadow.']],
      [['p', 'What are those birds on the meadow?'], ['a', 'Blackbirds. They hop about looking for worms.']],
    ],
  },
  brought: {
    sheep: ['I brought an apple for the sheep.', "Here's an apple. Sheep love apples."],
    cows: ['I brought an apple for the cows.', "Here's an apple. Cows love apples."],
    blackbirds: ['I brought some blueberries. Blackbirds love berries.', 'I have a few blueberries for the birds.'],
  },
  broughtMine: {
    sheep: [[['p', 'Shall I give them my apple?'], ['a', 'Yes, put it on the fence.']], [['p', 'Do sheep like apples?'], ['a', 'Very much. Good thing you brought one.']]],
    cows: [[['p', 'Shall I give them my apple?'], ['a', 'Yes, put it on the fence.']], [['p', 'Do cows like apples?'], ['a', 'Very much. Good thing you brought one.']]],
    blackbirds: [[['p', 'Do blackbirds like my blueberries?'], ['a', 'They love berries.']], [['p', 'Will the blackbirds come for my blueberries?'], ['a', 'I bet they will. Blackbirds love berries.']]],
  },
  // Why we count.
  // A few blackbirds fly past.
  lookUp: { little: ['{Look|Look} up!', 'Birds!'], middle: ['{Look|Look} up, quick!', 'Something is flying past.'], big: ['{Look|Look} up, quick! Something black is flying past.', 'Listen to the wings. Something is flying past.'] },
  inTheTree: ['Gone! Into the tree.', 'They are hiding in the leaves.'],
  inTheTreeOne: ['Gone! Into the tree.', "It's hiding in the leaves."],
  flyOn: ['Now they fly on.', 'Off they go again.'],
  flyOnOne: ['Now it flies on.', 'Off it goes again.'],
  // One or several come.
  oneComing: {
    sheep: ['{Look|Look}, another sheep is in the doorway.', 'One more is coming out of the shed.'],
    cows: ['{Look|Look}, another cow is in the doorway.', 'One more is coming out of the shed.'],
    blackbirds: ['Listen, another blackbird is coming.', 'One more is flying over.'],
  },
  severalComing: {
    sheep: ['{Look|Look}, more sheep at the door!', 'Some more want to come out.'],
    cows: ['{Look|Look}, more cows at the door!', 'Some more want to come out.'],
    blackbirds: ['Listen! More blackbirds.', 'Some more are flying over.'],
  },
  hereTheyCome: {
    sheep: ['Here they come.', 'Out they come onto the grass.'],
    cows: ['Here they come.', 'Slowly, slowly onto the grass.'],
    blackbirds: ['Here they come.', 'Down they fly.'],
  },
  // One or several go.
  oneGoing: {
    sheep: ['That sheep is going to the shed.', 'One wants to go back in.'],
    cows: ['That cow is going to the shed.', 'One wants to go back in.'],
    blackbirds: ['One is flapping its wings.', 'One wants to fly off.'],
  },
  severalGoing: {
    sheep: ['Some are going to the shed.', 'A few want to go back in.'],
    cows: ['Some are going to the shed.', 'A few want to go back in.'],
    blackbirds: ['Some are flapping their wings.', 'A few want to fly off.'],
  },
  bye: {
    sheep: ['Bye, sheep!', 'Off you go into the shed.'],
    cows: ['Bye, cows!', 'Off you go into the shed.'],
    blackbirds: ['Bye, blackbirds!', 'Up and away.'],
  },
  // Some hide.
  someHide: {
    sheep: ['Some are walking round the shed.', '{Look|Look}, some are going round the shed.'],
    cows: ['Some are walking round the shed.', '{Look|Look}, some are going round the shed.'],
    blackbirds: ['Some are hopping into the tree.', '{Look|Look}, some fly up into the tree.'],
  },
  oneHides: {
    sheep: ['One is walking round the shed.', '{Look|Look}, one is going round the shed.'],
    cows: ['One is walking round the shed.', '{Look|Look}, one is going round the shed.'],
    blackbirds: ['One is hopping into the tree.', '{Look|Look}, one flies up into the tree.'],
  },
  whereAreThey: ["Now I can't see them all.", 'Now some of them are hiding.'],
  comeOut: {
    sheep: ['Here they come back.', 'They are coming out again.'],
    cows: ['Here they come back.', 'They are coming out again.'],
    blackbirds: ['Here they come back.', 'They are hopping down again.'],
  },
  comesOut: {
    sheep: ['Here it comes back.', "It's coming out again."],
    cows: ['Here it comes back.', "It's coming out again."],
    blackbirds: ['Here it comes back.', "It's hopping down again."],
  },
  // While the friends go over to the signpost, more come.
  lookAtSignpost: ["Where shall we go today? Let's go and look at the signpost.", "Let's go over to the signpost for a moment."],
  moreNow: ['{Look|Look}, the meadow has changed!', 'Has something changed on the meadow?'],
  goodbye: {
    sheep: [[['a', 'Bye, sheep!'], ['p', 'Can we come back tomorrow?'], ['b?', 'Of course.']], [['a', 'Time to go.'], ['b?', 'Bye, sheep!']]],
    cows: [[['a', 'Bye, cows!'], ['p', 'Can we come back tomorrow?'], ['b?', 'Of course.']], [['a', 'Time to go.'], ['b?', 'Bye, cows!']]],
    blackbirds: [[['a', 'Bye, blackbirds!'], ['p', 'Can we come back tomorrow?'], ['b?', 'Of course.']], [['a', 'Time to go.'], ['b?', 'Bye, blackbirds!']]],
  },
  // ---------- Feeding at the fence (plans/crossroads-teacher-report.md, B): one piece (one berry) for each.
  cutRule: {
    sheep: ["I'll break the apple into pieces. One for each sheep.", 'Every sheep gets a piece of apple.'],
    cows: ["I'll break the apple into pieces. One for each cow.", 'Every cow gets a piece of apple.'],
    blackbirds: ["I'll put the berries out. One for each blackbird.", 'Every blackbird gets a berry.'],
  },
  berryEach: ['Each one gets a berry from the bush.', "I'll pick a berry for each of them."],
  newOnesToo: { sheep: 'The new ones want a piece too.', cows: 'The new ones want a piece too.', blackbirds: 'The new ones want a berry too.' },
  stayersGet: { sheep: 'The ones that stay get a piece.', cows: 'The ones that stay get a piece.', blackbirds: 'The ones that stay get a berry.' },
  putOut: (n, kind) => `Then I'll put out ${food(n, kind)}.`,
  soFood: (n, kind) => `So ${food(n, kind)}.`,
  comeEat: {
    sheep: ['Come on, sheep! Apple!', 'Here you are, sheep!'],
    cows: ['Come on, cows! Apple!', 'Here you are, cows!'],
    blackbirds: ['Here you are, blackbirds!', 'Come and get your berries!'],
  },
  noticeWaiting: (k, kind) => (k === 1 ? `That ${ONE[kind]} hasn't got ${kind === 'blackbirds' ? 'a berry' : 'anything'} yet!` : `${W(k)} ${MANY[kind]} haven't got ${kind === 'blackbirds' ? 'a berry' : 'anything'} yet!`),
  noticeLeft: (k, kind, at = 'fence') => (k === 1 ? `There's still ${food(1, kind).replace(/^one/, 'a')} ${LYING[at]}.` : `There are still ${food(k, kind)} ${LYING[at]}.`),
  keepIt: (k) => (k === 1 ? "I'll keep it for later." : "I'll keep them for later."),
  more: (k, kind) => `I'll put out ${food(k, kind).replace(/^one/, 'one more').replace(/^(\w+) (pieces|berries)$/, '$1 more $2')}.`,
  mistake: { miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'], skipped: ['Oh, I left one out.', 'Oh, I skipped one.'], twice: ['Oh, I counted one twice.', 'Oops, I counted one two times.'] },
  result: (n, kind) => (n === 1 ? `One ${ONE[kind]}, ${food(1, kind)}.` : `${W(n)} ${MANY[kind]}, ${food(n, kind)}. One for each.`),
  // Bringing animals out (B3): the guest put out a piece too many, or a few.
  tooMuchFood: (k, m, kind) => `Oops, I put out ${food(k, kind)}. But there ${m === 1 ? `is only one ${ONE[kind]}` : `are only ${w(m)} ${MANY[kind]}`}.`,
  // The hidden ones get theirs by the shed or under the tree (B5).
  hiddenGet: {
    sheep: ['The ones behind the shed get a piece too.', "The ones behind the shed mustn't miss out."],
    cows: ['The ones behind the shed get a piece too.', "The ones behind the shed mustn't miss out."],
    blackbirds: ['The ones in the tree get a berry too.', "The ones in the tree mustn't miss out."],
  },
  putThere: (n, kind) => `Then I'll put ${food(n, kind)} ${kind === 'blackbirds' ? 'under the tree' : 'by the shed'}.`,
  hideResult: (m, h, kind) => `${W(m)} here, ${w(h)} ${PLACE[kind]}. ${W(m + h)} ${m + h === 1 ? ONE[kind] : MANY[kind]}.`,
  // The ones that came while we looked away (B6): straw on their backs, a leaf for a blackbird.
  newNeed: {
    sheep: ["The new ones have straw on their backs. They haven't had a piece yet.", "The ones with straw haven't had any apple yet."],
    cows: ["The new ones have straw on their backs. They haven't had a piece yet.", "The ones with straw haven't had any apple yet."],
    blackbirds: ["The new ones have a leaf on their backs. They haven't had a berry yet.", "The ones with a leaf haven't had a berry yet."],
  },
  changedResult: (m, k, kind) => `${W(m)} and ${w(k)} more. ${W(m + k)} ${MANY[kind]}.`,
};
