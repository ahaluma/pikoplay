// What the friends say at the signpost, in English. The same keys as signpost-lines/de.js. Tables by age group
// (little, middle, big; school takes big), lists: one is picked. {Come|Come}: one listener or several.
export default {
  // The first return of the day (Eulentour zurueck.1).
  thereAgain: {
    little: ["There's the signpost again.", "We're back here."],
    middle: ["There's the signpost again.", "Now we're back at the signpost."],
    big: ["There's the signpost again.", "Here we are again, back at our signpost."],
  },
  // The child chooses (wahl.frage, wahl.nochmal). Asks to the child are the same in every group.
  whereTo: ['Where shall we go?', 'Where do we go next?'],
  tapSign: ['Which way would you like to go?', 'Which sign do you want?'],
  // The player's character says what the child chose (los.*).
  go: {
    pond: "We're going to the pond.", picnic: "We're going on a picnic.", playground: "We're going to the playground.",
    home: "{Come|Come on}, let's play at my place.",
  },
  agree: ['Oh yes.', "Yes, let's.", 'Good idea.'],
  atYours: ["All right. Let's play at your place.", 'Oh yes, at your place.'],
  // A friend chooses (wunsch.*), with a reason.
  wish: {
    pond: {
      little: ['I want to go to the pond.', 'I want to see the ducks.'],
      middle: ['I would like to go to the pond. The ducks are waiting.', "Let's go to the pond and feed the ducks."],
      big: ['I would like to go to the pond. The ducks must be waiting for bread.', "Let's go to the pond. I like to watch the ducks swim."],
    },
    picnic: {
      little: ['I want a picnic.', "I'm hungry. Shall we have a picnic?"],
      middle: ["I'm hungry. Let's have a picnic.", "I would like a picnic. There's lots of room on the grass."],
      big: ["I would like a picnic. On the grass there's room for a big blanket.", 'My tummy is rumbling. Shall we have a picnic?'],
    },
    playground: {
      little: ['I want to go to the playground.', 'I want to slide.'],
      middle: ['I want to go to the playground.', "Let's go and slide."],
      big: ["I want to go to the playground. I'm the fastest on the slide.", "Let's go over the bridge to the playground."],
    },
    home: {
      little: ['I want to go to your place.', 'Shall we play at your place?'],
      middle: ['I would like to play at your place.', "Let's go to your place. There's always something to do."],
      big: ["I would like to play at your place. It's so cosy there.", "Let's go to your place. There's always something to do there."],
    },
  },
  nextTime: {
    little: ["Next time it's your turn.", 'Then you choose.'],
    middle: ["Next time it's your turn.", 'Next time you choose.'],
    big: ["Next time it's your turn to choose. I promise.", 'Next time you get to choose.'],
  },
  whichRather: ['Which one would you like better?', '{a} or {b}? Which would you like?'],
  to: { pond: 'To the pond', picnic: 'To the picnic', playground: 'To the playground', home: 'To your place' },
  rest: {
    little: ["I'll rest for a moment.", "I'll close my eyes for a moment."],
    middle: ["I'll rest for a moment.", "I'll close my eyes for a moment."],
    big: ["I'll rest for a moment. My wings feel so heavy.", "I'll close my eyes for a moment. Will you wake me?"],
  },
  awake: ['Oh, there you are.', "Now I'm awake again."],

  // ---------- Getting tired (Eulentour muede.*) and the goodbye (heim.*)
  tired: {
    little: ["I'm sleepy.", "I'm sleepy. I need to sleep."],
    middle: ["I'm getting sleepy. I need to sleep.", "I'm an owl. Owls sleep in the daytime."],
    big: ["I'm getting sleepy. I need to sleep.", "I'm an owl, and owls sleep when the sun is out."],
  },
  letUsGoHome: ["Then let's go home.", "Then that's all for today."],
  tomorrow: {
    little: ["We'll meet again tomorrow.", 'Tomorrow we play again.'],
    middle: ["We'll meet again tomorrow.", 'Tomorrow our outing goes on.'],
    big: ["We'll meet again tomorrow, here at the signpost.", 'Tomorrow our outing goes on, I promise.'],
  },
  guestHome: ["I'm going home now too.", 'Time for me to go home too.'],
  bye: ['{bye}', '{bye} See you!'],
  byeGuest: ['See you tomorrow, {guest}.', 'Bye, {guest}. See you tomorrow.'],
  seeYou: ['See you tomorrow.', 'Sleep well. See you tomorrow.'],
};
