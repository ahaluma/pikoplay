// What the friends say at the pond, in English (docs/languages.md). The same keys in every language; a test
// checks it. A line is a string, a function of numbers, a list (one is picked), a table by age group, or a
// conversation (see the story lines below).
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'en'); return w.charAt(0).toUpperCase() + w.slice(1); };
const en = (n, one, many) => `${word(n, 'en')} ${n === 1 ? one : many}`;
const En = (n, one, many) => `${W(n)} ${n === 1 ? one : many}`;

export default {
  // The words the questions fill in (src/play/visit.js, fill).
  words: {
    things: 'ducks',
    singular: { ducks: '1 duck', 'pieces of bread': '1 piece of bread', pieces: '1 piece' },
    figure: 'the ducks',
    place: 'on the pond',
    bread: (n) => (n === 1 ? 'piece of bread' : 'pieces of bread'),
    // What the ducks get: pieces of bread at the feeding, crumbs afterwards ({food} in the landing questions).
    food: { pieces: 'pieces of bread', crumbs: 'crumbs' },
  },
  // ---------- The story around the maths (docs/concept.md, "The story comes first"). A line is a string, a
  // list (one is picked), or a table by age group (little, middle, big, school; a missing group takes the
  // next simpler one). A conversation is a list of turns [who, text]: 'a' the one who brought the bread,
  // 'b' another friend ('b?' only said when there is one), 'p' the player's character, which only asks.
  // {Look|Look} picks the form for one listener or several.
  arrive: [
    [['a', "There's the pond."], ['b', 'Oh look, the ducks are already waiting!'], ['a', 'Good thing I brought bread.']],
    [['p', 'Where are the ducks?'], ['a', "Way out there, look. Wait, I'll get the bread out."]],
    [['a', 'I love feeding the ducks.'], ['b?', "Me too. It's so peaceful here."], ['a', 'I brought a whole bag of bread.']],
  ],
  // The player's character brought the bread. It only asks, so a friend says the rest.
  arriveMine: [
    [['a', "There's the pond."], ['p', 'Shall I get the bread out?'], ['a', 'Yes, please. The ducks are already waiting!']],
    [['p', 'Where are the ducks?'], ['a', 'Way out there. Good thing you brought bread.']],
    [['a', 'I love feeding the ducks.'], ['p', 'Did I bring enough bread?'], ['a', 'A whole bag! That will do.'], ['b?', 'The ducks will be happy.']],
  ],
  comeOver: {
    little: ['Here they come!', 'They saw us!', 'Look, they are coming!'],
    middle: ['Here they come!', "They've spotted us!", 'Look, they are swimming over.'],
    big: ['Here they come! They know we have bread.', "They've spotted the bag already.", 'Look, they are racing each other over.'],
  },
  hungry: {
    little: ['They look hungry.', 'They want bread.', 'Hungry ducks!'],
    middle: ['They look really hungry.', 'I bet they want some bread.', 'Listen, they are quacking for bread.'],
    big: ['They look hungry. They have been looking for food all morning.', 'Listen to them quack. They want their breakfast.', 'They look hungry. Every one of them wants a piece.'],
  },
  // Why we need to know how many there are.
  whyCount: {
    little: ['Each one needs bread.', 'Every duck wants some.'],
    middle: ['I need to know how much bread we need.', 'Every duck should get some bread.'],
    big: ['Before we start, I need to know how much bread we need.', 'Every duck should get some. No duck should stay hungry.'],
    school: ['First we need to know how many ducks there are. Then we know how much bread we need.', 'Every duck should get something, so we had better know how many there are.'],
  },
  // Why one piece each.
  onePieceEach: {
    little: ['One piece for each duck.', 'Each duck gets one piece.'],
    middle: ['Each duck should get one piece.', "One piece for every duck, that's fair."],
    big: ['Each duck should get one piece, or they start fighting over it.', 'One piece each. Otherwise the fast ones get it all.'],
    school: ['Each duck gets exactly one piece. Otherwise the fastest ducks gobble up everything.', "One piece per duck, that's the rule."],
  },
  // Opening the bag, when the question itself says why (one piece for each duck).
  breadTime: ['Now for the bread.', 'Time for the bread!', "Let's open the bag."],
  // After feeding.
  eaten: {
    little: ['Yum!', 'They like it!', 'All gone!'],
    middle: ['They like it.', 'Listen to them quacking!', 'That one gobbled it right up.'],
    big: ['They like it. Listen to them quacking!', 'That one gobbled it up in one go.', 'Now they are much happier.'],
  },
  // Watching before something happens: no maths.
  watch: {
    little: ['They swim so fast!', 'Look how they bob!', 'The water sparkles!'],
    middle: ['They swim so fast!', 'Look how they bob up and down.', 'Look how the water sparkles.'],
    big: ['They swim so fast! Their feet must be paddling like crazy.', 'Look how they bob up and down on the little waves.', 'Look how the water sparkles in the sun.'],
    school: ['Their webbed feet work like little paddles under the water.', 'They bob on the waves like little boats.', 'The sun makes the water sparkle like glass.'],
  },
  // The ducks go for the crumbs that sank, and why we watch them.
  whatAreTheyDoing: [[['p', 'What are they doing?'], ['a', "They're diving for the crumbs at the bottom."]], [['a', '{Look|Look}, they are diving for crumbs!']]],
  watchThem: {
    little: ['Will they come back?', 'How long can they stay down there?'],
    middle: ['I hope they all come back up.', "Let's keep watching them."],
    big: ['I want to make sure they all come back up.', "Let's keep watching until they're back."],
  },
  // Just before ducks land or fly away: what is about to happen, without numbers (the question tells them).
  // Before the feeding the newcomers are hungry too; after it they come for what is left.
  landing: { little: ['Listen! More ducks!', 'Look up! Visitors!'], middle: ['Listen, more ducks are coming.', "Look up, we're getting visitors!"], big: ['Listen, more ducks are coming. They want bread too.', "Look up, we're getting visitors! I hope we have enough bread."] },
  landingFed: { little: ['Listen! More ducks!', 'Look up! Visitors!'], middle: ['Listen, more ducks are coming.', "Look up, we're getting visitors!"], big: ['Listen, more ducks are coming. They must have smelled the bread.', "Look up, we're getting visitors! They heard there was bread."] },
  landingOne: { little: ['Listen! A duck!', 'Look up! A visitor!'], middle: ['Listen, another duck is coming.', "Look up, we're getting a visitor!"], big: ['Listen, another duck is coming. It wants bread too.', "Look up, we're getting a visitor! I hope we have enough bread."] },
  landingFedOne: { little: ['Listen! A duck!', 'Look up! A visitor!'], middle: ['Listen, another duck is coming.', "Look up, we're getting a visitor!"], big: ['Listen, another duck is coming. It must have smelled the bread.', "Look up, we're getting a visitor! It heard there was bread."] },
  leavingOne: { little: ['One is full.', 'One wants to go.'], middle: ['One of them looks full.', 'One is flapping its wings.'], big: ["One of them looks full. It's flapping its wings.", "One has had enough. It's getting ready to fly."] },
  leaving: { little: ['Some are full.', 'Some want to go.'], middle: ['Some of them look full.', 'Some are flapping their wings.'], big: ['Some of them look full. They are flapping their wings.', 'Some have had enough. They are getting ready to fly.'] },
  // Saying goodbye, and moving on.
  goodbye: [
    [['a', 'The ducks are full now.'], ['b?', 'Bye, ducks!']],
    [['a', 'Now they are swimming back out.'], ['b?', 'See you next time, ducks!']],
    [['a', 'They have had enough.'], ['p', 'Can we come back tomorrow?'], ['b', "Of course. We'll bring bread again."]],
  ],
  moveOn: [[['a', 'That was lovely.'], ['p', 'Where shall we go now?']], [['a', 'Time to go.']], [['a', "I'll come back here soon."], ['b?', 'Me too. Come on.']]],
  ducks: (n) => `${En(n, 'duck', 'ducks')}.`,
  // ---------- Piko as teacher (decided 9 December 2026): the guest fetches, puts out and claims; it notices
  // what does not fit and names its own mistake afterwards; Piko says the result after every answer.
  // The guest is about to fetch bread: one piece for each duck, so we need to know how many ducks there are.
  getBreadEach: ["I'll get the bread out. One piece for each duck.", "I'll get the bread. Every duck gets one piece."],
  // Piko brought three small bags of bread (which bag has one piece for each duck?).
  bagsBrought: ['I brought three little bags of bread.', 'Look, I have three little bags of bread.'],
  thisBag: 'This bag.',
  emptyBag: ["I'll tip it out onto the board.", "I'll empty it onto the board."],
  // After the child counted the ducks.
  putOutThen: (n) => `Then I'll put out ${en(n, 'piece', 'pieces')}.`,
  // The guest tries first: puts some bread out before anybody counted.
  tryFirst: ["I'll put some bread out already.", "I'll just put some bread out."],
  // The guest notices what does not fit (an observation, never a verdict).
  noticeWaiting: (k) => (k === 1 ? ["That one hasn't got anything yet!", 'Oh, that duck got nothing!'] : ["Those ones haven't got anything yet!", 'Oh, some ducks got nothing!']),
  noticeLeft: (k) => (k === 1 ? ["Oh, there's a piece left over.", 'Look, one is still lying there.'] : [`Oh, there are ${word(k, 'en')} left over.`, `Look, ${word(k, 'en')} are still lying there.`]),
  // The guest names its own mistake, lightly, once the world has shown it.
  mistake: {
    miscounted: ['Oh, I miscounted.', 'Oops, I counted wrong.'],
    guessed: ["Oh, that wasn't enough after all.", 'Oops, I only guessed.'],
    forgot: ['Oh, I forgot the ones under the water.', 'Oops, I forgot the divers.'],
  },
  putBack: (k) => (k === 1 ? "I'll put one back." : `I'll put ${word(k, 'en')} back.`),
  // The result, said after every answer: what is there, never about the child.
  result: (n, food) => `${En(n, 'duck', 'ducks')}, ${en(n, food === 'crumbs' ? 'crumb' : 'piece', food === 'crumbs' ? 'crumbs' : 'pieces')}. One for each.`,
  resultLeft: (n, food, k) => `${En(n, 'duck', 'ducks')}, ${en(n, food === 'crumbs' ? 'crumb' : 'piece', food === 'crumbs' ? 'crumbs' : 'pieces')}. ${W(k)} ${k === 1 ? 'is' : 'are'} left over.`,
  eachGets: {
    pieces: ['The new ones want bread too. Every duck gets one piece.', 'Every duck should get a piece of bread, the new ones too.'],
    crumbs: ['The new ones want something too. Every duck gets a crumb.', 'Every duck gets one more crumb, the new ones too.'],
    goodbye: ['The ones that stay get a goodbye crumb.', 'Every duck that stays gets one last crumb.'],
  },
  // Crumbs after the feeding: for newcomers, for everybody once the divers are back, or to say goodbye.
  putOutCrumbs: (n) => `I'll put out ${en(n, 'crumb', 'crumbs')}.`,
  claimCrumbs: (n, all) => (all ? `I'll get the crumbs. There are still ${en(n, 'duck', 'ducks')}.` : `I'll get the crumbs. Now there are only ${en(n, 'duck', 'ducks')}.`),
  claimNowCrumbs: (n, food) => `Now there are ${en(n, 'duck', 'ducks')}. I'll get ${word(n, 'en')} ${food === 'crumbs' ? (n === 1 ? 'crumb' : 'crumbs') : (n === 1 ? 'piece' : 'pieces')}.`,
  // Waiting for the divers to come back up.
  waitFor: (n) => `Then we wait for ${word(n, 'en')}.`,
  allBack: ['All back!', "They're all back up!"],
  anotherOne: ["Oh, there's another one!", 'Look, one more is coming up!'],
  stillOne: ['Is another one still down there?', "I'm still waiting for one."],
  divedResult: (k) => `${k === 1 ? 'One' : W(k)} dived. Now ${k === 1 ? "it's" : "they're all"} back up.`,
  topUnderAll: (m, k, n) => `${W(m)} on top, ${word(k, 'en')} under the water. ${En(n, 'duck', 'ducks')}.`,
  // Bread
  pieces: (n) => `${En(n, 'piece', 'pieces')}.`,
  putOutN: (n) => `I'll put out ${en(n, 'piece', 'pieces')}.`,
  // What the guest claims, said in its own words before it asks the child for help (docs/concept.md, "The story
  // comes first"). A claim may be wrong; nobody says so, the scene shows it.
  claimPieces: (n) => `That makes ${en(n, 'piece', 'pieces')}, one for each duck.`,
  claimEnough: { little: ["That's enough.", "I think that's enough."], middle: ["I think that's enough.", 'That should be enough for all of them.'], big: ["I think that's enough. But I'm not quite sure.", 'That should be enough for all of them.'] },
  claimDived: (n) => `I think ${n === 1 ? 'one' : word(n, 'en')} dived.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  breadAndDucks: (b, n) => `${En(b, 'piece', 'pieces')}, and ${en(n, 'duck', 'ducks')}.`,
  feedNow: "Look, they're coming over to us. Now we can feed them.",
  keepIt: "We'll keep it for later.",
  fetchMore: 'Can you get more bread from the bag?',
  getMore: (k) => `I'll get ${word(k, 'en')} more from the bag.`,
  // Diving
  underWater: (n) => `${W(n)} ${n === 1 ? 'is' : 'are'} under the water.`,
  dived: (k) => (k === 1 ? 'One dived.' : `${W(k)} dived.`),
};
