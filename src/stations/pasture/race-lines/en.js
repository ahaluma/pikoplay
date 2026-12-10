// What the friends and the farmer say at the race to the tree, in English (docs/languages.md). The race is new
// (plans/fehlende-faehigkeiten-bericht.md), so there is no Eulentour line to take over. The same keys as
// race-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const row = (list) => list.map((n, i) => (i ? NUMBER[n] : cap(NUMBER[n]))).join(', ');
const upTo = (r) => Array.from({ length: r }, (_, i) => i + 1);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'stones', figure: 'us', singular: { stones: '1 stone' } },
  things: { stones: 'stones' },
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  numberCall: (n) => `${cap(NUMBER[n])}!`,
  // A count as one line: "One, two, three …" (stuck: it ends open).
  counting: (list, open = false) => `${row(list)}${open ? ' …' : ','}`,

  // ---------- Arriving: a long empty path, a race, and the farmer with his flag
  arrive: [
    [['a', 'What a long path.'], ['p', 'Shall we have a race?'], ['a', "Yes! Who's first at the tree?"]],
    [['a', 'The path is empty today.'], ['p', 'Can we race to the tree?'], ['b?', "Oh yes, let's!"]],
  ],
  farmerHello: ['A race? Then I will hold the flag.', 'A race! I will be at the flag.'],
  farmerRule: (r) => [`Here is one stone for each number. Somebody counts to ${NUMBER[r]}, and at the last stone it's go.`, `I'll lay a stone for every number. At the last stone, at ${NUMBER[r]}, everybody runs.`],
  toStart: ['Everybody to the start line!', 'On the line, everybody.'],
  iCount: ["I'll count!", 'Can I count?'],
  // ---------- Counting (N3): stuck, or the whole row
  stuck: ['Hm, what comes now?', "Oh, I don't know how it goes on."],
  go: ['Go!', 'And go!'],
  claimGo: (n) => [`${cap(NUMBER[n])}, go!`, `${cap(NUMBER[n])}, and go!`],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  // What the world shows: go too early with dark stones, or the stones run out before the last number.
  tooEarly: ['Stop, come back! There are still dark stones.', 'Wait, back to the line! Not every stone is lit.'],
  noStone: (n) => [`Hold on, the ${NUMBER[n]} has no stone.`, `Wait, there is no stone left for the ${NUMBER[n]}.`],
  notThereYet: (r) => [`All the stones are lit, but we are not at ${NUMBER[r]} yet.`, `Hm, no stone is left, and it isn't ${NUMBER[r]} yet.`],
  oopsSkip: (n) => [`Oh, I forgot the ${NUMBER[n]}.`, `Oops, I left out the ${NUMBER[n]}.`],
  oopsTwice: (n) => [`Oh, I said ${NUMBER[n]} twice.`, `Oops, the ${NUMBER[n]} came twice.`],
  oopsJump: ['Oh, we left out some numbers.', 'Oops, that went too fast.'],
  backToLine: ['Back to the line.', 'Everybody back on the line.'],
  // The lowest level: Piko counts slowly, the child taps along.
  pikoSlow: ["Let's count slowly together. You tap, and I'll say the numbers.", "I'll count slowly. You tap, one stone at each number."],
  // Piko brings it together.
  result: (r) => `${row(upTo(r))}, go. Every stone was lit.`,
  // ---------- The race
  wave: ['Off you go!', 'Run, run, run!'],
  first: (name) => [`${cap(name)} was first.`, `${cap(name)} got there first.`],
  firstMe: ['You were first.', 'You got there first.'],
  atTree: ['Phew, that was fast!', 'I am out of breath.'],
  // ---------- Like a rocket (G4, up from 6½): the race back, from ten down
  rocketIntro: ['And back again! This time we start like a rocket: from ten down.', 'Back to the start! Like a rocket, from ten down to one.'],
  rocketStuck: ['Hm, which number comes now?', 'Oh, I am stuck. And then?'],
  rocketResult: () => `${row([10, 9, 8, 7, 6, 5, 4, 3, 2, 1])}, go. Every stone was lit.`,
  rocketEarly: ['Stop! The rocket has not got to one yet.', 'Wait, not every stone is lit!'],
  rocketNotYet: ['All the stones are lit, but we are not at one yet.', 'Hm, no stone is left, and it is not one yet.'],
  backAtStart: ['Back at the start!', 'Home again at the line.'],
  // ---------- Going on
  thanks: ['Thank you for holding the flag!', 'Thanks for the race!'],
  goodbye: [
    [['a', 'That was a good race.'], ['p', 'Where are we going now?'], ['a', "Let's go on."]],
    [['a', 'My legs are tired.'], ['p', 'Shall we go on?'], ['b?', 'Yes, come on.']],
  ],
};
