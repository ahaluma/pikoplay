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

  // ---------- Arriving (Eulentour f.ankommen.*, f.zuhause, f.zahlen, f.klein, f.helfen)
  arrive: [
    [['a', '{Do you|Do you} hear that? Somebody is croaking.'], ['b?', "There's a very small frog."], ['p', 'Why is he so sad?'], ['a', "I think he can't find his way home."]],
    [['a', '{Look|Look}, a pond with lily pads.'], ['b?', 'And there sits a very small frog.'], ['p', 'Is he lost?'], ['a', "I think so. He can't find his way home."]],
  ],
  livesThere: ['He lives on the big lily pad. His mum is waiting there.', 'His mum is waiting for him on the big lily pad.'],
  numbers: (h) => `There's a number on every lily pad. His home is ${the(h)}.`,
  small: ["But {baby} is still small. He doesn't know the numbers yet.", "{baby} is only a few days old. He doesn't know the numbers yet."],
  help: ["We'll help you, {baby}.", "We'll show you the way, {baby}."],

  // ---------- Hopping (Eulentour f.huepfAuf, f.fliege, f.schnapp)
  hopOnto: (n) => `{baby}, hop onto ${the(n)}!`,
  comeBack: (n) => `{baby}, come back to ${the(n)}!`,

  // ---------- One pad further (Eulentour f.zaehlenMit, f.dann)
  weCountAlong: ['{baby} always hops one pad further. We count along.', "{baby} hops one pad at a time. Let's count along."],
  hopsOnto: (n) => `He hops onto ${the(n)}.`,
  after: (a, b) => `After ${the(a)} comes ${the(b)}.`,

  // ---------- Where is the four (Eulentour f.wohin, f.hier, f.ichDa)
  whereTo: ["{baby} doesn't know where to go.", '{baby} looks around. Where should he go?'],
  thereIs: (n) => `There is ${the(n)}.`,

  // ---------- Forward (Eulentour f.blaetterVor)
  padsForward: (n) => `{baby}, hop ${pads(n)} forward!`,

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
    [['a', 'Bye, little frog.'], ['p', 'Shall we go back?'], ['a', "Yes. {Come|Come} on, let's go back to the bridge."]],
    [['a', 'Now he is with his mum again.'], ['b?', 'Bye, {baby}!'], ['p', 'Where are we going now?'], ['a', 'Back over the bridge.']],
  ],

  // ---------- Piko as teacher (plans/playground-teacher-report.md, section C)
  readTogether: ["Shall we read the numbers together? You tap, and I'll read them.", "Let's read the numbers together. You tap, and I'll read them."],
  notNext: "That wasn't the next pad.",
  // Pip's little flower (one more, one fewer up to 10).
  flowerBehind: ['Oh, {baby} has lost his little flower. It is lying on the pad behind him.', 'Look, his flower fell off. Now it is on the pad behind him, and he wants it back.'],
  flowerAhead: ['Look, a little flower is floating onto the pad in front of {baby}.', 'A flower drifts over to the pad in front of {baby}. He wants it.'],
  noFlower: ["The flower isn't here.", "Where's the flower? Not here."],
  gotFlower: ['{baby} has his flower.', 'Got it! {baby} holds his flower.'],
  oneBack: (a, b) => `One back from ${the(a)} is ${the(b)}.`,
  oneFurther: (a, b) => `One further from ${the(a)} is ${the(b)}.`,
  isThis: (n) => `Is this ${the(n)}?`,
  foundResult: (n) => `Here is ${the(n)}. {baby} sits on ${the(n)}.`,
  // The help when Pip is not home yet: how far still, then pad by pad.
  howFar: ['How far is it still?', 'How far is it to his home?'],
  padByPad: ["Let's count pad by pad? You tap, and I'll count along.", "Come, we'll count pad by pad all the way home."],
  notHomeYet: "He's not home yet.",
  intoWater: 'Splash! {baby} hopped into the water. He climbs back onto his pad.',
  hoppedPast: 'Oops, he hopped right past.',
  hoppedAlready: (m) => `He has already hopped ${m === 1 ? 'one' : NUMBER[m]}. We count on.`,
  homeResult: (k) => (k === 1 ? 'One more hop. {baby} is home.' : `${cap(NUMBER[k])} more hops. {baby} is home.`),
};
