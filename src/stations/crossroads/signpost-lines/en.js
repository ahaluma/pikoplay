// What the friends say at the signpost, in English. The same keys as signpost-lines/de.js. Tables by age group
// (little, middle, big; school takes big), lists: one is picked. {Come|Come}: one listener or several.
export default {
  // The first return of the day (Eulentour zurueck.1).
  thereAgain: {
    little: ['There is the signpost again.', 'We are back here.'],
    middle: ['There is the signpost again.', 'Now we are back at the signpost.'],
    big: ['There is the signpost again.', 'Here we are again, back at our signpost.'],
  },
  // The child chooses (wahl.frage, wahl.nochmal). Asks to the child are the same in every group.
  whereTo: ['Where shall we go?', 'Where do we go next?'],
  tapSign: ['Can you tap a sign?', 'Which sign do you want?'],
  // The player's character says what the child chose (los.*).
  go: {
    pond: 'We are going to the pond.', picnic: 'We are going to the meadow.', playground: 'We are going to the playground.',
    home: '{Come|Come on}, let us play at my place.',
  },
  agree: ['Oh yes.', 'Yes, let us.', 'Good idea.'],
  atYours: ['All right. Let us play at your place.', 'Oh yes, at your place.'],
  // A friend chooses (wunsch.*), with a reason.
  wish: {
    pond: {
      little: ['I want to go to the pond.', 'I want to see the ducks.'],
      middle: ['I would like to go to the pond. The ducks are waiting.', 'Let us go to the pond. I brought bread.'],
      big: ['I would like to go to the pond. The ducks must be waiting for bread.', 'Let us go to the pond. Maybe we will see a frog today.'],
    },
    picnic: {
      little: ['I want to go to the meadow.', 'I am hungry. Picnic?'],
      middle: ['I am hungry. Let us have a picnic.', 'I would like to go to the meadow. There is lots of room.'],
      big: ['I would like a picnic on the meadow. There is room for a big blanket.', 'My tummy is rumbling. Shall we have a picnic on the meadow?'],
    },
    playground: {
      little: ['I want to go to the playground.', 'I want to slide.'],
      middle: ['I want to go to the playground.', 'Let us go and slide.'],
      big: ['I want to go to the playground. I am the fastest on the slide.', 'Let us go over the bridge to the playground.'],
    },
    home: {
      little: ['I want to go to your place.', 'Shall we play at your place?'],
      middle: ['I would like to play at your place.', 'Let us go to your place. We could bake a cake.'],
      big: ['I would like to play at your place. It is so cosy there.', 'Let us go to your place. Maybe we can bake a cake.'],
    },
  },
  nextTime: {
    little: ['Next time it is your turn.', 'Then you choose.'],
    middle: ['Next time it is your turn.', 'Next time you choose.'],
    big: ['Next time it is your turn to choose. I promise.', 'Next time you get to choose.'],
  },
  whichRather: ['Which would you like more?', '{a} or {b}? Which would you like?'],
  to: { pond: 'To the pond', picnic: 'To the meadow', playground: 'To the playground', home: 'To your place' },
  rest: {
    little: ['I will rest for a moment.', 'I will close my eyes for a moment.'],
    middle: ['I will rest for a moment.', 'I will close my eyes for a moment.'],
    big: ['I will rest for a moment. My wings feel so heavy.', 'I will close my eyes for a moment. Will you wake me?'],
  },
  awake: ['Oh, there you are.', 'Now I am awake again.'],

  // ---------- Getting tired (Eulentour muede.*) and the goodbye (heim.*)
  tired: {
    little: ['I am sleepy.', 'I am sleepy. I need to sleep.'],
    middle: ['I am getting sleepy. I need to sleep.', 'I am a night bird. In the daytime I sleep.'],
    big: ['I am getting sleepy. I need to sleep.', 'I am a night bird. When the sun shines, I sleep.'],
  },
  letUsGoHome: ['Then let us go home.', 'Then that is all for today.'],
  tomorrow: {
    little: ['We will meet again tomorrow.', 'Tomorrow we play again.'],
    middle: ['We will meet again tomorrow.', 'Tomorrow our outing goes on.'],
    big: ['We will meet again tomorrow, here at the signpost.', 'Tomorrow our outing goes on, I promise.'],
  },
  guestHome: ['I am going home now too.', 'I am off home too.'],
  bye: ['{bye}', '{bye} See you!'],
  byeGuest: ['See you tomorrow, {guest}.', 'Bye, {guest}. See you tomorrow.'],
  seeYou: ['See you tomorrow.', 'Sleep well. See you tomorrow.'],
};
