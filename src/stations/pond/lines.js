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
      hideout: 'the reeds',
      bread: (n) => (n === 1 ? 'piece of bread' : 'pieces of bread'),
    },
    hereTheyCome: 'Here they come!',
    bye: 'Bye, ducks! See you soon.',
    whereNext: 'Where shall we go next?',
    ducks: (n) => `${En(n, 'duck', 'ducks')}.`,
    letUsCount: 'Let us count.',
    eachTappedOnce: (n) => `${En(n, 'duck', 'ducks')}. Each one tapped once.`,
    putOutExact: (n) => `I put out ${en(n, 'piece', 'pieces')}, one for each duck.`,
    putOutSome: 'I put out some bread.',
    enough: (yes) => (yes ? 'Yes, there is enough.' : 'No, that is not enough.'),
    missing: (k) => `${En(k, 'piece is', 'pieces are')} missing.`,
    right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),
    countBread: 'Let us count the bread.',
    breadAndDucks: (b, n) => `${En(b, 'piece', 'pieces')}, and ${en(n, 'duck', 'ducks')}.`,
    feedNow: 'Now we feed them.',
    leftOver: (k) => `${En(k, 'piece is', 'pieces are')} left over.`,
    keepIt: 'We keep it for later.',
    justEnough: 'Every duck got one piece. It was just enough!',
    gotNothing: (k) => (k === 1 ? 'Oh, one duck got nothing.' : 'Oh, some ducks got nothing.'),
    getMore: (k) => `I get ${word(k, 'en')} more from the bag.`,
    number: (n) => `${W(n, 'en')}!`,
    upAgain: (n) => `There they are again. ${En(n, 'duck', 'ducks')}.`,
    comeOut: 'Come out, ducks!',
    intoReeds: 'Look, some ducks swim behind the reeds.',
    hidden: (n) => `${W(n, 'en')} ${n === 1 ? 'is' : 'are'} hidden.`,
    wereHidden: (n) => `${W(n, 'en')} ${n === 1 ? 'was' : 'were'} hidden.`,
    // Said while pointing into one bay, then into the other.
    here: (n) => (n === 1 ? 'Here is one.' : `Here are ${word(n, 'en')}.`),
    there: (n) => ({ 0: 'There are none.', 1: 'There is one.' })[n] ?? `There are ${word(n, 'en')}.`,
    side: (which) => `${which === 'more' ? 'More' : 'Fewer'} in this bay.`,
    someSwimOver: 'Some swim over there.',
    split: (a, b, n) => `${W(a, 'en')} here and ${word(b, 'en')} there. That makes ${word(n, 'en')}.`,
    ducklings: 'Look, a duck mother with her ducklings!',
    behindMother: 'The one right behind the mother.',
    firstOne: 'The first one swims right behind its mother.',
    countThem: 'I count them.',
    moreFewerSame: { more: 'more', fewer: 'fewer', same: 'the same' },
    sameNumber: 'The same number.',
    moreNow: 'There are more now.',
    fewerNow: 'There are fewer now.',
    still: (n) => `Close together or far apart: still ${en(n, 'duck', 'ducks')}.`,
    flockComing: 'Look up! A big flock is coming.',
    twenty: 'Twenty ducks on the pond!',
    flockFar: 'A flock lands far out on the water.',
    about: (n) => `About ${word(n, 'en')}.`,
    aboutRight: (yes) => (yes ? 'Yes, about that many.' : 'Hmm, I think it is a different number.'),
    flockCount: (n) => `${W(n, 'en')} ducks.`,
  },

  de: {
    words: {
      things: 'Enten',
      singular: { Enten: 'eine Ente', Brotstücke: 'ein Brotstück', Stücke: 'ein Stück' },
      figure: { nom: 'die Enten', acc: 'die Enten', dat: 'den Enten' },
      place: 'auf dem Teich',
      hideout: 'im Schilf',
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
    putOutExact: (n) => `Ich lege ${de(n, 'ein Brotstück', 'Brotstücke')} hin, für jede Ente eins.`,
    putOutSome: 'Ich lege Brot hin.',
    enough: (yes) => (yes ? 'Ja, das reicht.' : 'Nein, das reicht nicht.'),
    missing: (k) => (k === 1 ? 'Ein Brotstück fehlt.' : `${W(k, 'de')} Brotstücke fehlen.`),
    right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
    countBread: 'Ich zähle das Brot.',
    breadAndDucks: (b, n) => `${De(b, 'ein Brotstück', 'Brotstücke')} und ${de(n, 'eine Ente', 'Enten')}.`,
    feedNow: 'Jetzt füttern wir sie.',
    leftOver: (k) => (k === 1 ? 'Ein Brotstück ist noch da.' : `${W(k, 'de')} Brotstücke sind noch da.`),
    keepIt: 'Das heben wir auf.',
    justEnough: 'Jede Ente hat ein Brotstück bekommen. Das Brot hat genau gereicht.',
    gotNothing: (k) => (k === 1 ? 'Die Ente hier hat noch nichts.' : 'Die Enten hier haben noch nichts.'),
    getMore: () => 'Ich hole noch Brot aus der Tüte.',
    number: (n) => `${W(n, 'de')}!`,
    upAgain: (n) => `Jetzt sind sie wieder oben. ${De(n, 'eine Ente', 'Enten')}.`,
    comeOut: 'Kommt wieder heraus, Enten!',
    intoReeds: 'Schaut, ein paar Enten schwimmen ins Schilf.',
    hidden: (n) => (n === 1 ? 'Eine ist im Schilf.' : `${W(n, 'de')} sind im Schilf.`),
    wereHidden: (n) => (n === 1 ? 'Eine war im Schilf.' : `${W(n, 'de')} waren im Schilf.`),
    // Eulentour buchten.hier, buchten.dort, buchten.hier1, buchten.dort1.
    here: (n) => (n === 1 ? 'Hier ist eine.' : `Hier sind ${word(n, 'de')}.`),
    there: (n) => ({ 0: 'Dort ist keine.', 1: 'Dort ist eine.' })[n] ?? `Dort sind ${word(n, 'de')}.`,
    side: (which) => (which === 'more' ? 'In dieser Bucht sind mehr.' : 'In dieser Bucht sind weniger.'),
    someSwimOver: 'Die einen schwimmen hierhin, die anderen dorthin.',
    split: (a, b, n) => `${a === 1 ? 'Eine' : W(a, 'de')} und ${b === 1 ? 'eine' : word(b, 'de')} sind zusammen ${word(n, 'de')}.`,
    ducklings: 'Schaut, da sind Küken.',
    behindMother: 'Das direkt hinter der Mutter.',
    firstOne: 'Das erste Küken schwimmt direkt hinter der Mutter.',
    countThem: 'Ich zähle sie.',
    moreFewerSame: { more: 'mehr', fewer: 'weniger', same: 'gleich viele' },
    sameNumber: 'Gleich viele.',
    // Eulentour kueken.mehr: "Jetzt sind es mehr."
    moreNow: 'Jetzt sind es mehr.',
    fewerNow: 'Jetzt sind es weniger.',
    still: (n) => `${De(n, 'eine Ente', 'Enten')}. Es sind gleich viele geblieben.`,
    flockComing: 'Schaut nach oben! Da kommen ganz viele Enten.',
    twenty: 'Zwanzig Enten sind es. So viele habe ich noch nie gesehen.',
    flockFar: 'Weit draußen landen ganz viele Enten.',
    about: (n) => `Ungefähr ${word(n, 'de')}.`,
    aboutRight: (yes) => (yes ? 'Ja, ungefähr so viele.' : 'Ich glaube, das stimmt nicht.'),
    flockCount: (n) => `${W(n, 'de')} Enten sind es.`,
  },
};
