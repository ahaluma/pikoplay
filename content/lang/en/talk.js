// What the friends say in every station (docs/languages.md). Same keys in every language.
export default {
  // The player's character answers somebody else's answer (docs/concept.md, "What the player's character says").
  letsCheck: "Let's check.",
  // After an answer that did not fit, the child counts by hand and the friend counts along.
  countAlong: "You count them, and I'll count with you.",
  // A friend agrees with the child's answer (docs/concept.md, "Every answer counts"): one of these, never the
  // same twice in a row, and never the words the player's character just said.
  agree: ['I think so too.', "That's right.", 'I see it that way too.', "That's what I think too.", 'Yes, I agree.'],
  // Somebody asks about what they just said themselves (only when nobody else is there to ask).
  isThatRight: 'Is that right?',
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
