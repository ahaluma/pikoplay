// What the friends say in every station (docs/languages.md). Same keys in every language.
export default {
  // After the child's answer, Piko takes it up and goes on with it, without a verdict: the same lines after an
  // answer that fits and after one that does not (docs/concept.md, "Every answer counts"). number: the child
  // said a number ({n}, the number word); other: a tap, a side, a yes; doubt: the child said no to a claim.
  takeUp: {
    number: ['Good, then {n}.', 'Okay, {n}.', 'All right, {n}.'],
    other: ["Okay, let's do that.", "All right, let's go with that.", "Okay, we'll do that."],
    doubt: ["Then let's look together.", "Then let's see together."],
  },
  // When the world shows that something does not fit, Piko invites the child to look again together.
  lookTogether: ["Let's look together.", 'Shall we look together?'],
  // Whenever the child counts after an answer, the child taps and Piko counts along. countTogether comes first,
  // unless Piko has just said to look together.
  countTogether: 'Shall we count together?',
  countAlong: "You count, and I'll count along.",
  // The guest asks the child for help with what the guest just claimed.
  askHelp: ['Is that right?', 'What do you think?', 'Am I right?'],
  // Labels for screen readers: the scene and the buttons in the answer bar (never spoken by the friends).
  labels: { scene: 'The scene', yes: 'Yes', no: 'No', next: 'Next' },
  // Every character greets and says goodbye in its own words (Eulentour js/skript/saetze.en.js: gruss.*,
  // tschuess.*). The kangaroo, the unicorn and the penguin are not in Eulentour; their words are new. Piko always
  // says "Hello." A line with {hello} or {bye} gets the words of whoever says it.
  greetings: {
    piko: { hello: 'Hello.', bye: 'Bye.' },
    polarbear: { hello: 'Hey there, ice-cream fans.', bye: 'Stay cool.' },
    bear: { hello: 'Howdy.', bye: 'So long.' },
    kangaroo: { hello: 'Hellooo.', bye: 'Hop, hop, bye.' },
    dino: { hello: 'Hello, everyone.', bye: 'Bye, everyone.' },
    unicorn: { hello: 'Hello, my dears.', bye: 'See you soon, my dears.' },
    fox: { hello: 'Hiya.', bye: 'See you soon.' },
    hare: { hello: 'Good day.', bye: 'Goodbye.' },
    cat: { hello: 'G’day.', bye: 'Catch you later.' },
    squirrel: { hello: 'Hi, all.', bye: 'Take care, all.' },
    hedgehog: { hello: 'How do you do.', bye: 'Cheerio.' },
    penguin: { hello: 'Good day, good day.', bye: 'Goodbye, goodbye.' },
    frog: { hello: 'Hey, hey.', bye: 'Ciao.' },
    mouse: { hello: 'Hello, hello.', bye: 'Bye for now.' },
    smiley: { hello: 'Yoo-hoo.', bye: 'Bye-bye.' },
  },
};
