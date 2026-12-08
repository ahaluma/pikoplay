// What the friends say at the pond, in every language (docs/languages.md). Same keys in every language; a
// test checks it. The German lines come from Eulentour's pond (js/stationen/teich/saetze.js) where it has
// one, and are otherwise written in German, not translated from the English.
//
// A line is a string or a function of numbers. word(n, code) gives the number word.
import { word } from '../../play/visit.js';

const W = (n, code) => { const w = word(n, code); return w.charAt(0).toUpperCase() + w.slice(1); };
const en = (n, one, many) => `${word(n, 'en')} ${n === 1 ? one : many}`;
const En = (n, one, many) => `${W(n, 'en')} ${n === 1 ? one : many}`;
// German: "eine Ente", "ein Brotstück", "drei Enten".
const de = (n, one, many) => (n === 1 ? one : `${word(n, 'de')} ${many}`);
const De = (n, one, many) => { const t = de(n, one, many); return t.charAt(0).toUpperCase() + t.slice(1); };

export const LINES = {
  en: {
    // The words the questions fill in (src/play/visit.js, fill).
    words: {
      things: 'ducks',
      singular: { ducks: '1 duck', 'pieces of bread': '1 piece of bread', pieces: '1 piece' },
      figure: 'the ducks',
      place: 'on the pond',
      bread: (n) => (n === 1 ? 'piece of bread' : 'pieces of bread'),
    },
    hereTheyCome: 'Here they come!',
    bye: 'Bye, ducks! See you soon.',
    whereNext: 'Where shall we go next?',
    ducks: (n) => `${En(n, 'duck', 'ducks')}.`,
    letUsCount: 'Let us count.',
    eachTappedOnce: (n) => `${En(n, 'duck', 'ducks')}. Each one tapped once.`,
    // Bread
    pieces: (n) => `${En(n, 'piece', 'pieces')}.`,
    putOutN: (n) => `I put out ${en(n, 'piece', 'pieces')}.`,
    putOutExact: (n) => `I put out ${en(n, 'piece', 'pieces')}, one for each duck.`,
    putOutSome: 'I put out some bread.',
    right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),
    countBread: 'Let us count the bread.',
    breadAndDucks: (b, n) => `${En(b, 'piece', 'pieces')}, and ${en(n, 'duck', 'ducks')}.`,
    feedNow: 'Now we feed them.',
    leftOver: (k) => `${En(k, 'piece is', 'pieces are')} left over.`,
    keepIt: 'We keep it for later.',
    justEnough: 'Every duck got one piece.',
    gotNothing: (k) => (k === 1 ? 'One duck got nothing yet.' : 'Some ducks got nothing yet.'),
    fetchMore: 'Can you get more bread from the bag?',
    getMore: (k) => `I get ${word(k, 'en')} more from the bag.`,
    // Diving
    diveForCrumbs: 'Look, they dive for crumbs.',
    comeUp: (n) => `${W(n, 'en')} will come up.`,
    underWater: (n) => `${W(n, 'en')} ${n === 1 ? 'is' : 'are'} under the water.`,
    onTop: 'On top',
    under: 'Under the water',
    moreOnTop: 'More are on top.',
    moreUnder: 'More are under the water.',
    onTopAndUnder: (m, k) => `${W(m, 'en')} stayed on top, ${word(k, 'en')} ${k === 1 ? 'was' : 'were'} under the water.`,
    dived: (k) => (k === 1 ? 'One dived.' : `${W(k, 'en')} dived.`),
  },

  de: {
    words: {
      things: 'Enten',
      singular: { Enten: 'eine Ente', Brotstücke: 'ein Brotstück', Stücke: 'ein Stück' },
      figure: { nom: 'die Enten', acc: 'die Enten', dat: 'den Enten' },
      place: 'auf dem Teich',
      bread: (n) => (n === 1 ? 'Brotstück' : 'Brotstücke'),
    },
    // What the one who brought the bread says on arrival. English takes the activity's occasions
    // (content/model/activities.js). Eulentour: ankommen.A3, ankommen.C2, brot.jede.
    occasions: ['Ich habe Brot dabei. Die Enten haben bestimmt Hunger.', 'Jede Ente soll ein Brotstück bekommen. Ich habe Brot dabei.'],
    hereTheyCome: 'Da kommen sie angeschwommen.',
    bye: 'Bis zum nächsten Mal, Enten.',
    whereNext: 'Das war schön. Wohin gehen wir jetzt?',
    ducks: (n) => `${De(n, 'eine Ente', 'Enten')}.`,
    letUsCount: 'Wir zählen nach.',
    eachTappedOnce: (n) => `${De(n, 'eine Ente', 'Enten')}. Jede einmal gezählt.`,
    // Eulentour brot.sind, brot.lege, fuettern.*
    pieces: (n) => (n === 1 ? 'Ein Brotstück.' : `${W(n, 'de')} Brotstücke.`),
    putOutN: (n) => (n === 1 ? 'Ich lege ein Brotstück hin.' : `Ich lege ${word(n, 'de')} Brotstücke hin.`),
    putOutExact: (n) => `Ich lege ${de(n, 'ein Brotstück', 'Brotstücke')} hin, für jede Ente eins.`,
    putOutSome: 'Ich lege Brot hin.',
    right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
    countBread: 'Ich zähle das Brot.',
    breadAndDucks: (b, n) => `${De(b, 'ein Brotstück', 'Brotstücke')} und ${de(n, 'eine Ente', 'Enten')}.`,
    feedNow: 'Jetzt füttern wir sie.',
    leftOver: (k) => (k === 1 ? 'Ein Brotstück ist noch da.' : `${W(k, 'de')} Brotstücke sind noch da.`),
    keepIt: 'Das heben wir auf.',
    justEnough: 'Jede Ente hat ein Brotstück bekommen.',
    gotNothing: (k) => (k === 1 ? 'Die Ente hier hat noch nichts.' : 'Die Enten hier haben noch nichts.'),
    fetchMore: 'Holst du noch Brot aus der Tüte?',
    getMore: () => 'Ich hole noch Brot aus der Tüte.',
    // Eulentour tauchen.kruemel, tauchen.sind, tauchen.ich1, tauchen.wieder
    diveForCrumbs: 'Schaut, sie tauchen nach den Krümeln.',
    comeUp: (n) => (n === 1 ? 'Eine kommt wieder hoch.' : `${W(n, 'de')} kommen wieder hoch.`),
    underWater: (n) => (n === 1 ? 'Eine ist unter Wasser.' : `${W(n, 'de')} sind unter Wasser.`),
    onTop: 'Oben',
    under: 'Unter Wasser',
    moreOnTop: 'Oben sind mehr.',
    moreUnder: 'Unter Wasser sind mehr.',
    onTopAndUnder: (m, k) => `${m === 1 ? 'Eine ist' : `${W(m, 'de')} sind`} oben geblieben, ${k === 1 ? 'eine war' : `${word(k, 'de')} waren`} unter Wasser.`,
    dived: (k) => (k === 1 ? 'Eine ist getaucht.' : `${W(k, 'de')} sind getaucht.`),
  },
};
