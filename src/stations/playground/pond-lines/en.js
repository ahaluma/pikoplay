// What the friends say at the frog pond, in English (docs/languages.md). Taken from the English of Eulentour's
// frog pond (js/stationen/spielplatz/saetze.en.js: f.*) where there is a line. The same keys as pond-lines/de.js.
// Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only when there is one),
// 'p' the player's character (it only asks). A pad is named by its number: "the five".
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const the = (n) => `the ${NUMBER[n]}`;
const hops = (n) => (n === 1 ? 'one hop' : `${NUMBER[n]} hops`);
const pads = (n) => (n === 1 ? 'one pad' : `${NUMBER[n]} pads`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill); each scene names its own things.
  words: { things: 'lily pads', figure: 'Pip', place: 'on the pond', singular: { 'lily pads': '1 lily pad', pads: '1 pad', hops: '1 hop' } },
  things: { pads: 'lily pads', hops: 'hops' },
  numberSay: (n) => `${cap(NUMBER[n])}.`,
  right: (yes) => (yes ? "Yes, that's right." : "I don't think so."),

  // ---------- Arriving (Eulentour f.ankommen.*, f.zuhause, f.zahlen, f.klein, f.helfen)
  arrive: [
    [['a', '{Do you|Do you} hear that? Somebody is croaking.'], ['b?', 'There is a very small frog.'], ['p', 'Why is he so sad?'], ['a', 'I think he cannot find his way home.']],
    [['a', '{Look|Look}, a pond with lily pads.'], ['b?', 'And there sits a very small frog.'], ['p', 'Is he lost?'], ['a', 'I think so. He cannot find his way home.']],
  ],
  livesThere: ['He lives on the big lily pad. His mum is waiting there.', 'His mum is waiting for him on the big lily pad.'],
  numbers: (h) => `There is a number on every lily pad. His home is ${the(h)}.`,
  small: ['But {baby} is still small. He does not know the numbers yet.', '{baby} is only a few days old. He does not know the numbers yet.'],
  help: ['We will help you, {baby}.', 'We will show you the way, {baby}.'],

  // ---------- Hopping (Eulentour f.huepfAuf, f.fliege, f.schnapp)
  hopOnto: (n) => `{baby}, hop onto ${the(n)}!`,
  comeBack: (n) => `{baby}, come back to ${the(n)}!`,
  aFly: ['{Look|Look}, a fly.', 'Here comes a fly.'],
  snap: ['Snap! {baby} caught the fly.', 'Snap! {baby} likes the fly.'],

  // ---------- A friend counts along (Eulentour f.ichZaehle, f.nochmalZaehlen)
  iCount: 'I will count along while {baby} hops.',
  landedOn: (n) => `Now he is on ${the(n)}.`,
  countAgain: 'I will count again.',
  sitsOn: (n) => `He is sitting on ${the(n)} now.`,

  // ---------- One pad further (Eulentour f.zaehlenMit, f.dann)
  weCountAlong: ['{baby} always hops one pad further. We count along.', '{baby} hops one pad at a time. Let us count along.'],
  hopsOnto: (n) => `He hops onto ${the(n)}.`,
  after: (a, b) => `After ${the(a)} comes ${the(b)}.`,

  // ---------- Where is the four (Eulentour f.wohin, f.hier, f.ichDa)
  whereTo: ['{baby} does not know where to go.', '{baby} looks around. Where should he go?'],
  thereIs: (n) => `There is ${the(n)}.`,
  thisIs: (n) => `This is ${the(n)}.`,
  hereIs: (n) => `Here is ${the(n)}.`,

  // ---------- The leaf (Eulentour f.wind, f.laub, f.unterIst)
  wind: ['The wind blows a leaf onto the pond.', 'Whoosh! A leaf blows onto the pond.'],
  onANumber: ['The leaf is lying on a number.', 'Now the leaf covers a number.'],
  underIs: (n) => `Under the leaf is ${the(n)}.`,

  // ---------- Bigger (Eulentour f.vorne, f.istGroesser)
  fliesAhead: ['A fly is buzzing up ahead. {baby} wants to go forward.', 'There is a fly further along. {baby} wants to go there.'],
  noFlyHere: ['There is no fly here.', 'There is no fly back here.'],
  isBigger: (a, b) => `${cap(the(a))} is bigger than ${the(b)}.`,
  isSmaller: (a, b) => `${cap(the(a))} is smaller than ${the(b)}.`,

  // ---------- Forward and back (Eulentour f.blaetterVor, f.blaetterZurueck, f.hintenFliege, f.ichLandet)
  padsForward: (n) => `{baby}, hop ${pads(n)} forward!`,
  padsBack: (n) => `{baby}, hop ${pads(n)} back!`,
  flyBehind: ['A fly is buzzing behind {baby}.', 'Listen, there is a fly behind {baby}.'],
  landsOn: (n) => `He lands on ${the(n)}.`,

  // ---------- The fly (Eulentour f.fliegeSitzt, f.ichBrauche, f.waren)
  flySits: (n) => `The fly is sitting on ${the(n)}.`,
  needsHops: (n) => `He needs ${hops(n)}.`,
  notThereYet: 'He is not there yet. He hops on.',
  tooFar: 'Oops, that was too far. He hops back.',
  thatWere: (n) => (n === 1 ? 'That was one hop.' : `That was ${hops(n)}.`),

  // ---------- Tired (Eulentour f.muede, f.fehlt)
  tired: ['{baby} is getting a little tired.', '{baby} is tired from all that hopping.'],
  missingHops: (n) => (n === 1 ? 'One more hop to go.' : `${cap(hops(n))} more to go.`),
  hopHome: 'And now hop home, {baby}!',

  // ---------- Home and splash (Eulentour f.daheim, f.danke, f.abtauchen, f.dreiZweiEins, f.platsch)
  home: ['{baby} is home. His mum is so happy.', '{baby} is back with his mum.'],
  thanks: ['He croaks happily. That must mean thank you.', 'Croak, croak! I think that means thank you.'],
  dive: 'Now {baby} and his mum jump into the water.',
  countdown: 'Three, two, one!',
  splash: 'Splash! They are gone.',
  moveOn: [
    [['a', 'Bye, little frog.'], ['p', 'Shall we go back?'], ['a', 'Yes. {Come|Come} on, let us go back to the bridge.']],
    [['a', 'Now he is with his mum again.'], ['b?', 'Bye, {baby}!'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],

  // ---------- What is he called today? (Eulentour f.name.*; src/core/frog-name.js) What the guest says, the
  // player's character says without a guest, but only as a question (player*).
  nameIs: ['That is {baby}.', 'His name is {baby}.'],
  nameHello: ['Hello, {baby}.', 'Good day, little {baby}.'],
  nameHow: ['How do you know his name?', 'Do you know him then?'],
  nameSees: { little: ['You can tell just by looking at him.', 'I know him. That is {baby}.'], middle: ['You can tell just by looking. He looks like {baby}.', 'I know him. That is {baby}.'] },
  nameDoubt: ['Is his name really {baby}? Last time he was {before}.', 'Last time he was {before}. Do you really know his name?'],
  playerDoubt: ["Wasn't he called {before} last time?", "Didn't he have another name last time?"],
  nameSure: { little: ['Today he is {baby}.'], middle: ['Today he is {baby}. I am quite sure.', 'Today he is {baby}. You can tell just by looking.'] },
  nameAsk: ["Can't we just ask him?", "Why don't we ask him?"],
  nameCroak: {
    little: ['He only says croak.'],
    middle: ['He cannot talk yet. He only says croak.'],
    big: ['He cannot talk yet. He only says croak, and that can mean anything.'],
    school: ['He cannot talk yet. To be honest, frogs only ever say croak.'],
  },
  nameHunch: { little: ['I know that name.'], middle: ['He was called {baby} once before.', 'I know the name {baby} already.'] },
  playerHunch: ["Wasn't he called {baby} once before?", "Don't we know the name {baby} already?"],
  nameAgain: { little: ['The names come back.'], middle: ['Piko keeps saying the same names.', 'His names keep coming back.'] },
  playerAgain: ["Don't his names keep coming back?", "Don't you always say the same names?"],
  nameLast: { little: ['That was his name.'], middle: ['That is what he was called the last few times.', 'That is what I called him lately.'] },
  nameOne: (name) => `${name}.`,
  nameSuspect: {
    little: ['That is a pattern.'],
    middle: ['I think the names come in a pattern.', 'There must be a pattern in it.'],
    big: ['The names repeat. I think there is a pattern in it.'],
    school: ['The names repeat in a fixed order. That is a pattern.'],
  },
  playerSuspect: ['Do the names come in a pattern?', 'Is there a pattern in it?'],
  nameWatch: { little: ['We will listen well.'], middle: ["Next time we'll listen really well.", 'Let us see what his name is next time.'] },
  nameSeeIf: { little: ['We will listen well.'], middle: ['Let us see if the names follow the pattern again.', 'Let us see what Piko calls him today.'] },
  nameClaim: (name) => `Today he is ${name}, I am sure.`,
  nameToday: ['Today his name is {baby}.'],
  namePattern: {
    AB: { little: ['One time {a}. Next time {b}.'], middle: ['One time {a}, the next time {b}. That is what I call him.'] },
    AAB: { little: ['{a} two times. Then {b}.'], middle: ['{a} two times, then {b} one time. That is what I call him.'] },
    ABB: { little: ['{a} one time. {b} two times.'], middle: ['{a} one time, then {b} two times. That is what I call him.'] },
    ABC: { little: ['{a}, {b}, {c}. Always like that.'], middle: ['First {a}, then {b}, then {c}. And then all over again.'] },
  },
  nameMany: {
    little: ['His name is this, then that.'],
    middle: ['His name is just one thing, then another.', 'He just has several names.'],
    big: ['He just has several names. That is quite normal for frogs.'],
    school: ['He just has several names. With frogs you never quite know.'],
  },
  nameCracked: { little: ['We know your pattern, Piko.'], middle: ['Now we know your name pattern, Piko.'] },
  nameNew: {
    little: ['Then he has a new name now.'],
    middle: ['Then from now on he has a different name.'],
    big: ['Then from now on he has a different name. That will be trickier.'],
    school: ['Then from now on he has a different name. That will be harder to work out.'],
  },
};
