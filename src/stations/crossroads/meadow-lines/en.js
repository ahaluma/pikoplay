// What the friends say on the meadow, in English (docs/languages.md). The same keys in every language; a test
// checks it. A line is a string, a list (one is picked), a table by age group, or a table by kind of animal
// (sheep, cows, magpies) holding any of these. A conversation is a list of turns [who, line]: 'a' a friend,
// 'b' another friend ('b?' only when there is one), 'p' the player's character, which only asks.
// {things} is the animals of today; {Look|Look} the form for one listener or several.
import { word } from '../../../play/visit.js';

const w = (n) => word(n, 'en');
const W = (n) => { const x = w(n); return x.charAt(0).toUpperCase() + x.slice(1); };
const ONE = { sheep: 'sheep', cows: 'cow', magpies: 'magpie' };
const MANY = { sheep: 'sheep', cows: 'cows', magpies: 'magpies' };
const PLACE = { sheep: 'behind the shed', cows: 'behind the shed', magpies: 'in the tree' };

export default {
  // The words the questions fill in (src/play/visit.js, fill); {things} is set for the animals of the day.
  words: { things: 'animals', singular: { sheep: '1 sheep', cows: '1 cow', magpies: '1 magpie' }, figure: 'the animals', place: 'on the meadow' },
  things: MANY,
  hideout: PLACE,

  // ---------- What somebody says about the number
  are: (n, kind) => `${W(n)} ${n === 1 ? ONE[kind] : MANY[kind]}.`,
  now: (n) => (n === 1 ? 'Now there is one.' : `Now there are ${w(n)}.`),
  left: (n) => (n === 1 ? 'One is left.' : `${W(n)} are left.`),
  hidden: (n, kind) => `${W(n)} ${n === 1 ? 'was' : 'were'} ${PLACE[kind]}.`,
  came: (n) => `${W(n)} came.`,
  then: (n) => (n === 1 ? 'Then there is one.' : `Then there are ${w(n)}.`),
  thenLeft: (n) => (n === 1 ? 'Then one is left.' : `Then ${w(n)} are left.`),
  before: (m) => (m === 1 ? 'Before, there was one.' : `Before, there were ${w(m)}.`),
  // Claims, in the claimant's own words.
  claimNow: (n) => (n === 1 ? 'I think there is only one now.' : `I think there are ${w(n)} now.`),
  claimLeft: (n) => (n === 1 ? 'I think one is left.' : `I think ${w(n)} are left.`),
  rightSay: (yes) => (yes ? 'Yes, that is right.' : 'No, that is not right.'),
  skipped: ['I skipped one.', 'I missed one out.'],
  // After the child brought animals onto the meadow.
  tooMany: (k, kind) => (kind === 'magpies'
    ? (k === 1 ? 'One flies off again.' : `${W(k)} fly off again.`)
    : (k === 1 ? 'One goes back into the shed.' : `${W(k)} go back into the shed.`)),
  stillWaiting: (k, kind) => (kind === 'magpies'
    ? (k === 1 ? 'One is still flying in.' : `${W(k)} are still flying in.`)
    : (k === 1 ? 'One is still waiting at the door.' : `${W(k)} are still waiting at the door.`)),

  // ---------- The story around the maths (docs/concept.md, "The story comes first")
  arrive: {
    sheep: [
      [['a', '{Look|Look}, sheep!'], ['p', 'Can we watch them for a bit?'], ['b?', 'Yes. Let us go to the fence.']],
      [['a', 'The sheep are out on the meadow today.'], ['p', 'Can I stroke them?'], ['a', 'Maybe one will come to the fence.']],
      [['p', 'What is that on the meadow?'], ['a', 'Sheep! Let us watch them before we go.']],
    ],
    cows: [
      [['a', 'The cows are on the meadow today.'], ['p', 'Can we watch them for a bit?'], ['b?', 'Yes, they are so calm.']],
      [['a', '{Look|Look}, cows!'], ['p', 'Are they eating grass?'], ['a', 'All day long.']],
      [['p', 'What is that big one over there?'], ['a', 'A cow! There are cows on the meadow today.']],
    ],
    magpies: [
      [['a', '{Look|Look}, magpies!'], ['p', 'Are they black and white?'], ['b?', 'Yes, with a long tail.']],
      [['a', 'Listen, the magpies are chattering.'], ['p', 'Where are they?'], ['a', 'There, on the meadow.']],
      [['p', 'What are those birds on the meadow?'], ['a', 'Magpies. They hop about all day.']],
    ],
  },
  brought: {
    sheep: ['I brought an apple for the sheep.', 'Here is an apple. Sheep love apples.'],
    cows: ['I brought an apple for the cows.', 'Here is an apple. Cows love apples.'],
    magpies: ['I have a shiny lid. Magpies love shiny things.', 'I brought something that glitters. Magpies are curious.'],
  },
  broughtMine: {
    sheep: [[['p', 'Shall I give them my apple?'], ['a', 'Yes, put it on the fence.']], [['p', 'Do sheep like apples?'], ['a', 'Very much. Good thing you brought one.']]],
    cows: [[['p', 'Shall I give them my apple?'], ['a', 'Yes, put it on the fence.']], [['p', 'Do cows like apples?'], ['a', 'Very much. Good thing you brought one.']]],
    magpies: [[['p', 'Do magpies like my shiny lid?'], ['a', 'They love shiny things.']], [['p', 'Will the magpies come to look at my lid?'], ['a', 'I bet they will. Magpies are curious.']]],
  },
  // Why we count.
  whyCount: {
    sheep: { little: ['Hello, sheep!', 'Are they all here?'], middle: ['I want to say good morning to every sheep.', 'Are all the sheep out of the shed?'], big: ['I want to say good morning to every single sheep.', 'Let us see whether all the sheep are out of the shed.'] },
    cows: { little: ['Hello, cows!', 'Are they all here?'], middle: ['I want to say good morning to every cow.', 'Are all the cows out of the shed?'], big: ['I want to say good morning to every single cow.', 'Let us see whether all the cows are out of the shed.'] },
    magpies: { little: ['Hello, magpies!', 'So many birds.'], middle: ['Let us see how many came for the shiny lid.', 'I want to know how many magpies are here.'], big: ['Let us see how many magpies came to look at the shiny lid.', 'Magpies come in little groups. I wonder how many are here.'] },
  },
  // A few magpies fly past.
  lookUp: { little: ['{Look|Look} up!', 'Birds!'], middle: ['{Look|Look} up, quick!', 'Something is flying past.'], big: ['{Look|Look} up, quick! Something black and white is flying past.', 'Listen to the wings. Something is flying past.'] },
  inTheTree: ['Gone! Into the tree.', 'They are hiding in the leaves.'],
  inTheTreeOne: ['Gone! Into the tree.', 'It is hiding in the leaves.'],
  flyOn: ['Now they fly on.', 'Off they go again.'],
  flyOnOne: ['Now it flies on.', 'Off it goes again.'],
  // One or several come.
  oneComing: {
    sheep: ['{Look|Look}, another sheep is in the doorway.', 'One more is coming out of the shed.'],
    cows: ['{Look|Look}, another cow is in the doorway.', 'One more is coming out of the shed.'],
    magpies: ['Listen, another magpie is coming.', 'One more is flying over.'],
  },
  severalComing: {
    sheep: ['{Look|Look}, more sheep at the door!', 'Some more want to come out.'],
    cows: ['{Look|Look}, more cows at the door!', 'Some more want to come out.'],
    magpies: ['Listen! More magpies.', 'Some more are flying over.'],
  },
  hereTheyCome: {
    sheep: ['Here they come.', 'Out they come onto the grass.'],
    cows: ['Here they come.', 'Slowly, slowly onto the grass.'],
    magpies: ['Here they come.', 'Down they fly.'],
  },
  // One or several go.
  oneGoing: {
    sheep: ['That sheep is going to the shed.', 'One wants to go back in.'],
    cows: ['That cow is going to the shed.', 'One wants to go back in.'],
    magpies: ['One is flapping its wings.', 'One wants to fly off.'],
  },
  severalGoing: {
    sheep: ['Some are going to the shed.', 'A few want to go back in.'],
    cows: ['Some are going to the shed.', 'A few want to go back in.'],
    magpies: ['Some are flapping their wings.', 'A few want to fly off.'],
  },
  bye: {
    sheep: ['Bye, sheep!', 'Off you go into the shed.'],
    cows: ['Bye, cows!', 'Off you go into the shed.'],
    magpies: ['Bye, magpies!', 'Up and away.'],
  },
  // Some hide.
  someHide: {
    sheep: ['Some are walking round the shed.', '{Look|Look}, some are going round the shed.'],
    cows: ['Some are walking round the shed.', '{Look|Look}, some are going round the shed.'],
    magpies: ['Some are hopping into the tree.', '{Look|Look}, some fly up into the tree.'],
  },
  oneHides: {
    sheep: ['One is walking round the shed.', '{Look|Look}, one is going round the shed.'],
    cows: ['One is walking round the shed.', '{Look|Look}, one is going round the shed.'],
    magpies: ['One is hopping into the tree.', '{Look|Look}, one flies up into the tree.'],
  },
  whereAreThey: ["Now I can't see them all.", 'Now some of them are hiding.'],
  comeOut: {
    sheep: ['Here they come back.', 'They are coming out again.'],
    cows: ['Here they come back.', 'They are coming out again.'],
    magpies: ['Here they come back.', 'They are hopping down again.'],
  },
  comesOut: {
    sheep: ['Here it comes back.', 'It is coming out again.'],
    cows: ['Here it comes back.', 'It is coming out again.'],
    magpies: ['Here it comes back.', 'It is hopping down again.'],
  },
  // While the friends go over to the signpost, more come.
  lookAtSignpost: ['Where shall we go today? Let us go and look at the signpost.', 'Let us go over to the signpost for a moment.'],
  moreNow: ['{Look|Look}, the meadow has changed!', 'Has something changed on the meadow?'],
  goodbye: {
    sheep: [[['a', 'Bye, sheep!'], ['p', 'Can we come back tomorrow?'], ['b?', 'Of course.']], [['a', 'Time to go.'], ['b?', 'Bye, sheep!']]],
    cows: [[['a', 'Bye, cows!'], ['p', 'Can we come back tomorrow?'], ['b?', 'Of course.']], [['a', 'Time to go.'], ['b?', 'Bye, cows!']]],
    magpies: [[['a', 'Bye, magpies!'], ['p', 'Can we come back tomorrow?'], ['b?', 'Of course.']], [['a', 'Time to go.'], ['b?', 'Bye, magpies!']]],
  },
};
