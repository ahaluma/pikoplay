// What the friends say at the boat hire, in English (docs/languages.md). The boat hire is new
// (plans/fehlende-faehigkeiten-bericht.md), so there is no Eulentour line to take over. The same keys as
// boat-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const boats = (n) => (n === 1 ? 'one boat' : `${NUMBER[n]} boats`);
const children = (n) => (n === 1 ? 'one child' : `${NUMBER[n]} children`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'children', singular: { children: '1 child' } },
  numberSay: (n) => `${cap(NUMBER[n])}.`,

  // ---------- Arriving: the pedal boats at the hire
  arrive: [
    [['a', 'Look, the boat hire is open.'], ['p', 'Can we go out on the water?'], ['b?', 'In a pedal boat!']],
    [['a', 'Pedal boats! They are lined up at the hire.'], ['p', 'Who is going out in them?'], ['a', "Let's see."]],
  ],
  kidsCome: ['Here come some children from the playground.', 'Look, children from the playground are coming.'],
  wantBoats: (n) => [`${cap(children(n))} want to go out in the pedal boats.`, `${cap(children(n))} would like a ride in the boats.`],
  twoEach: ['Exactly two fit in each boat.', 'Each boat has room for exactly two.'],
  howManyBoats: ['How many boats do they need?', 'Are there enough boats?'],
  // ---------- How many boats (G15)?
  boatsSay: (k) => `${cap(boats(k))}.`,
  claimBoats: (n, k) => [`${cap(children(n))}, so ${boats(k)}.`, `I think they need ${boats(k)}.`],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  fetch: (k) => (k === 1 ? "I'll fetch one boat." : `I'll fetch ${boats(k)}.`),
  stillStanding: (k) => (k === 1 ? 'Oh, one child is still standing on the bank.' : `Oh, ${children(k)} are still standing on the bank.`),
  emptyBoat: (k) => (k === 1 ? 'Oh, that boat is rocking about empty.' : `Oh, ${boats(k)} are rocking about empty.`),
  outAgain: ['Everybody out again, please.', "Let's all get out again."],
  oopsEach: ['Oh, I gave each child a boat of its own.', 'Oops, I thought one boat for each child.'],
  // Levels down
  sameSay: (yes) => (yes ? 'Yes, as many in each.' : 'No.'),
  allStraight: ['All the boats go straight.', 'Every boat glides along nicely.'],
  wobbles: ['That boat is so low in the water, and that one goes round in circles.', 'Oh, one boat wobbles, and one only goes round and round.'],
  changeBoat: ['One of you changes boats. Two in each.', 'You come over here. Now it is two in each.'],
  hintPairs: ['How do they best get in?', 'Who goes with whom?'],
  standInTwos: ['Everybody find a partner and stand in twos.', 'Stand in twos, please.'],
  pairsSay: (k) => (k === 1 ? 'One pair.' : `${cap(NUMBER[k])} pairs.`),
  pairByPair: ["I'll put you in pair by pair.", 'Pair by pair into the boats.'],
  boatCount: (k) => (k === 1 ? 'One boat.' : `${cap(boats(k))}.`),
  // Piko brings it together.
  offWeGo: ['Off you go, one round!', 'Pedal away, one round on the pond!'],
  result: (n, k) => `${cap(children(n))}, always two, that is ${boats(k)}.`,
  // ---------- More children come (G6, G16)
  moreCome: (k) => (k === 1 ? 'Look, another child is running over!' : 'Look, two more children are running over!'),
  nowWeAre: (n) => `Now there are ${children(n)}.`,
  partnerSay: (yes) => (yes ? 'Yes, everyone has a partner.' : 'No.'),
  leftSay: (k) => (k === 0 ? 'None.' : k === 1 ? 'One.' : 'Two.'),
  aloneSay: ['One child has no partner.', 'This one is on its own.'],
  withPiko: ['You come with me. We take the next boat together.', 'Then you go with me in the next boat.'],
  everyonePartner: ['Everyone has a partner.', 'Every child has someone.'],
  resultLeft: (n, k) => `${cap(children(n))}, always two: ${boats(k)}, and one is left over.`,
  // ---------- Going on
  goodbye: [
    [['a', 'Bye, see you at the playground!'], ['p', 'Where are we going now?'], ['a', "Let's go on."]],
    [['a', 'That was a lovely round.'], ['p', 'Shall we go on?'], ['b?', 'Yes, come on.']],
  ],
};
