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
  right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),

  // ---------- Arriving (Eulentour f.ankommen.*, f.zuhause, f.zahlen, f.klein, f.helfen)
  arrive: [
    [['a', '{Do you|Do you} hear that? Somebody is croaking.'], ['b?', 'There is a very small frog.'], ['p', 'Why is he so sad?'], ['a', 'I think he cannot find his way home.']],
    [['a', '{Look|Look}, a pond with lily pads.'], ['b?', 'And there sits a very small frog.'], ['p', 'Is he lost?'], ['a', 'I think so. He cannot find his way home.']],
  ],
  livesThere: ['That is Pip. He lives on the big lily pad. His mum is waiting there.', 'His name is Pip. His mum is waiting on the big lily pad.'],
  numbers: (h) => `There is a number on every lily pad. His home is ${the(h)}.`,
  small: ['But Pip is still small. He does not know the numbers yet.', 'Pip is only a few days old. He does not know the numbers yet.'],
  help: ['We will help you, Pip.', 'We will show you the way, Pip.'],

  // ---------- Hopping (Eulentour f.huepfAuf, f.fliege, f.schnapp)
  hopOnto: (n) => `Pip, hop onto ${the(n)}!`,
  comeBack: (n) => `Pip, come back to ${the(n)}!`,
  aFly: ['{Look|Look}, a fly.', 'Here comes a fly.'],
  snap: ['Snap! Pip caught the fly.', 'Snap! Pip likes the fly.'],

  // ---------- A friend counts along (Eulentour f.ichZaehle, f.nochmalZaehlen)
  iCount: 'I will count along while Pip hops.',
  landedOn: (n) => `Now he is on ${the(n)}.`,
  countAgain: 'I will count again.',
  sitsOn: (n) => `He is sitting on ${the(n)} now.`,

  // ---------- One pad further (Eulentour f.zaehlenMit, f.dann)
  weCountAlong: ['Pip always hops one pad further. We count along.', 'Pip hops one pad at a time. Let us count along.'],
  hopsOnto: (n) => `He hops onto ${the(n)}.`,
  after: (a, b) => `After ${the(a)} comes ${the(b)}.`,

  // ---------- Where is the four (Eulentour f.wohin, f.hier, f.ichDa)
  whereTo: ['Pip does not know where to go.', 'Pip looks around. Where should he go?'],
  thereIs: (n) => `There is ${the(n)}.`,
  thisIs: (n) => `This is ${the(n)}.`,
  hereIs: (n) => `Here is ${the(n)}.`,

  // ---------- The leaf (Eulentour f.wind, f.laub, f.unterIst)
  wind: ['The wind blows a leaf onto the pond.', 'Whoosh! A leaf blows onto the pond.'],
  onANumber: ['The leaf is lying on a number.', 'Now the leaf covers a number.'],
  underIs: (n) => `Under the leaf is ${the(n)}.`,

  // ---------- Bigger (Eulentour f.vorne, f.istGroesser)
  fliesAhead: ['Flies are buzzing up ahead. Pip wants to go forward.', 'There are flies further along. Pip wants to go there.'],
  isBigger: (a, b) => `${cap(the(a))} is bigger than ${the(b)}.`,
  isSmaller: (a, b) => `${cap(the(a))} is smaller than ${the(b)}.`,

  // ---------- Forward and back (Eulentour f.blaetterVor, f.blaetterZurueck, f.hintenFliege, f.ichLandet)
  padsForward: (n) => `Pip, hop ${pads(n)} forward!`,
  padsBack: (n) => `Pip, hop ${pads(n)} back!`,
  flyBehind: ['A fly is buzzing behind Pip.', 'Listen, there is a fly behind Pip.'],
  landsOn: (n) => `He lands on ${the(n)}.`,

  // ---------- The fly (Eulentour f.fliegeSitzt, f.ichBrauche, f.waren)
  flySits: (n) => `The fly is sitting on ${the(n)}.`,
  needsHops: (n) => `He needs ${hops(n)}.`,
  notThereYet: 'He is not there yet. He hops on.',
  tooFar: 'Oops, that was too far. He hops back.',
  thatWere: (n) => (n === 1 ? 'That was one hop.' : `That was ${hops(n)}.`),

  // ---------- Tired (Eulentour f.muede, f.fehlt)
  tired: ['Pip is getting a little tired.', 'Pip is tired from all that hopping.'],
  missingHops: (n) => (n === 1 ? 'One more hop.' : `${cap(hops(n))} more.`),
  hopHome: 'And now hop home, Pip!',

  // ---------- Home and splash (Eulentour f.daheim, f.danke, f.abtauchen, f.dreiZweiEins, f.platsch)
  home: ['Pip is home. His mum is so happy.', 'Pip is back with his mum.'],
  thanks: ['He croaks happily. That must mean thank you.', 'Croak, croak! I think that means thank you.'],
  dive: 'Now Pip and his mum jump into the water.',
  countdown: 'Three, two, one!',
  splash: 'Splash! They are gone.',
  moveOn: [
    [['a', 'Bye, little frog.'], ['p', 'Shall we go back?'], ['a', 'Yes. {Come|Come} on, let us go back to the bridge.']],
    [['a', 'Now he is with his mum again.'], ['b?', 'Bye, Pip!'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],
};
