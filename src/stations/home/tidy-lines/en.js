// What the friends say while tidying up the bedroom, in English (docs/languages.md). Taken from the English of
// Eulentour's bedroom (js/stationen/zuhause/saetze.en.js: a.*, v.*, z.*) where there is a line. The same keys as
// tidy-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when
// there is one), 'p' the player's character (it only asks). It is the player's room.
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export default {
  words: { things: 'toys', figure: 'Piko', place: 'under the bed', singular: {} },
  things: { toys: 'toys', blocks: 'blocks', ball: 'ball', teddy: 'teddy', halves: 'triangles' },

  // ---------- Arriving (Eulentour a.an.*)
  arrive: [
    [['a', 'Everything is lying on the floor here.'], ['a', "You can't play here at all."], ['p', 'Will you help me tidy up?'], ['b', 'Sure. Together it goes quickly.']],
    [['a', 'Your room is a bit messy.'], ['p', 'Will you help me tidy up?'], ['a', "We'll help you."], ['b?', "Then let's start."]],
  ],

  arrivePlay: [
    [['a', 'The ball and the teddy are lying on the floor.'], ['p', 'What shall we play?'], ['b', "First we put those two away. Then let's play hide and seek."]],
    [['a', 'Almost everything is tidy here.'], ['a', 'Only the ball and the teddy are lying about.'], ['p', 'Shall we play hide and seek then?'], ['b?', 'Oh yes.']],
  ],
  arriveBlocks: [
    [['a', 'The blocks from the shape box are lying here.'], ['p', 'Will you help me put them back?'], ['b', 'Sure.']],
    [['a', 'The blocks fell out of the shape box.'], ['p', 'Where do they go?'], ['a', 'Each one into its hole.']],
  ],
  // ---------- The toys (Eulentour a.jedes, a.falsch.*, a.zu.*, a.rest, a.ohne.*)
  eachBox: ['Everything has its own box.', 'Look, every box has a picture on it.'],
  whereTo: ['Where does this go?', 'What about {@it}this one?'],
  guestWhere: ['Where does this go?', 'Hmm. Where does {@it}this one go?'],
  andThis: ['And {@it}this one?', 'And where does this go?'],
  toBox: { car: 'In the box with the cars.', doll: 'In the box with the dolls.', dino: 'In the box with the dinosaurs.', plane: 'In the box with the planes.', top: 'In the box with the spinning tops.' },
  belongs: {
    car: ['That has wheels. It goes with the cars.', "That's a car. It goes with the cars."],
    doll: ['{@it}That one has hair and a dress. It goes with the dolls.', "That's a doll. It goes with the dolls."],
    dino: ['That has spikes on its back. It goes with the dinosaurs.', "That's a dinosaur. It goes with the dinosaurs."],
    plane: ['That has wings. It goes with the planes.', "That's a plane. It goes with the planes."],
    top: ['You can make {@it}that one spin. It goes with the tops.', "That's a spinning top. It goes with the tops."],
  },
  kindTogether: { car: 'The cars go with the cars.', doll: 'The dolls go with the dolls.', dino: 'The dinosaurs go with the dinosaurs.', plane: 'The planes go with the planes.', top: 'The tops go with the tops.' },
  rest: ["We'll put the rest away together.", 'And now the rest, all together.'],
  allInBoxes: ['Every toy is in its box.', 'Now every toy is in the right box.'],

  // ---------- The shape box (Eulentour a.box, a.passtNicht, a.jetztPasst, a.form.*)
  blocksBox: ['The blocks go into the shape box.', 'And the blocks go into the box with the holes.'],
  thisHole: ['Look at this hole.', 'Now this hole.'],
  notFit: ["It doesn't fit.", "Oh. This block doesn't go in."],
  blockSay: { round: 'The round one.', three: 'The one with three corners.', four: 'The one with four corners.' },
  turnSay: (yes) => (yes ? 'Yes, if we turn it.' : 'No, not even if we turn it.'),
  nowFits: ['If we turn it, it fits.', 'Now it fits. We only had to turn it.'],
  otherShape: "Even if we turn it, it doesn't fit. It's a different shape.",
  notHere: "It doesn't fit in here.",
  guestNoFit: ["That doesn't fit.", "Hmm, that doesn't fit."],
  iTurn: ["I'll turn it once.", "Look, I'll turn it round once."],
  squareLost: ['The block with four corners is gone.', 'Where is the square block?'],
  twoHalves: ['There are two triangles under the bed.', 'Look, here are two triangles.'],
  halvesFitClaim: 'The two triangles fit together into the hole with four corners.',
  halvesNeverClaim: 'Triangles never fit into the hole with four corners.',
  tryHalves: ["Let's try it.", "We'll put them in."],
  halvesResult: ['Two triangles together make a square.', 'The two triangles together fill the hole with four corners.'],
  halvesMistake: ['Oh, they do fit together.', 'Oh I see. Together they fit.'],
  holeIs: { round: 'The hole is round. The round block fits.', three: 'The hole has three corners. The triangle fits.', four: 'The hole has four corners. The square fits.' },
  restBlocks: ['The other blocks go in too.', 'In go the other blocks.'],

  // ---------- The ball and the teddy (Eulentour a.ball, a.ballIst, a.teddy, a.teddyIst, a.ballOhne, a.teddyOhne)
  ballLies: ['The ball is still lying on the floor.', 'Look, the ball.'],
  ballPlace: { under: 'under the bed', on: 'on the bed', next: 'next to the bed' },
  ballIs: { under: 'Now the ball is under the bed.', on: 'Now the ball is on the bed.', next: 'Now the ball is next to the bed.' },
  ballBelongs: { under: 'It belongs under the bed.', on: 'It belongs on the bed.', next: 'It belongs next to the bed.' },
  ballPut: ['The ball goes {place}.', "I'll put the ball {place}."],
  teddyLies: ['And the teddy is lying on the floor too.', 'Look, the teddy.'],
  teddyPlace: { between: 'between the pillows', front: 'in front of the pillows' },
  teddyIs: { between: 'Now the teddy sits between the pillows.', front: 'Now the teddy sits in front of the pillows.', end: 'Now the teddy sits at the end of the bed.' },
  teddyBelongs: { between: 'It belongs between the pillows.', front: 'It belongs in front of the pillows.' },
  teddyPut: ['The teddy sits {place}.', "I'll sit the teddy {place}."],
  restTogether: ["We'll put the rest away together.", 'The rest goes away quickly.'],

  // ---------- Hide and seek (Eulentour a.frei, a.spielen, v.spielen, v.zaehlen, v.niemand, v.gefunden, v.ichWar, v.glaube, v.sehe)
  floorFree: ['Now the floor is clear. Now we can play.', "The floor is clear. Let's play!"],
  iHide: ["We're playing hide and seek. I'll hide.", "Hide and seek! I'll hide."],
  lookAway: ['We count to ten together. No peeking!', 'No peeking. We count to ten together.'],
  countTen: ['One.', 'Two.', 'Three.', 'Four.', 'Five.', 'Six.', 'Seven.', 'Eight.', 'Nine.', 'Ten. Coming!'],
  twoPlaces: (name, a, b) => { const at = { curtain: 'behind the curtain', chest: 'in the chest', tent: 'behind the tent', bed: 'under the loft bed' }; return `Where else can ${name} be? {@a}${cap(at[a])} or {@b}${at[b]}?`; },
  hearSomething: ['Something is wiggling there.', 'Something moved over there.'],
  hidePlace: { curtain: 'behind the curtain', chest: 'in the chest', tent: 'behind the tent', bed: 'under the loft bed' },
  hideSay: { curtain: 'Behind the curtain.', chest: 'In the chest.', tent: 'Behind the tent.', bed: 'Under the loft bed.' },
  iThink: (name, guess) => `I think ${name} is ${{ curtain: 'behind the curtain', chest: 'in the chest', tent: 'behind the tent', bed: 'under the loft bed' }[guess]}.`,
  rightSay: (yes) => (yes ? 'Yes, I think so.' : "No, I don't think so."),
  nobody: "There's nobody here.",
  notThere: 'Hee hee. Not there!',
  found: 'You found me.',
  iWas: { curtain: 'I was behind the curtain.', chest: 'I was in the chest.', tent: 'I was behind the tent.', bed: 'I was under the loft bed.' },

  // ---------- Going on (Eulentour a.ab.*, z.raus, z.rausJa)
  moveOn: [
    [['a', 'The room is tidy.'], ['p', 'Shall we go out again?'], ['a', "Yes. Let's go back to the crossroads."]],
    [['a', "It's much nicer to play in a tidy room."], ['p', 'Where are we going now?'], ['a', 'Out again, to the crossroads.']],
  ],
};
