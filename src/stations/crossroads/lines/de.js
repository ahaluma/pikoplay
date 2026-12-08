// What the friends say at the crossroads, in German. The lines come from Eulentour's crossroads
// (js/stationen/kreuzung/saetze.js, saetze-alter.js) where it has one, and are otherwise written in German, not
// translated from the English. The same keys as lines/en.js.
import { word } from '../../../play/visit.js';
import NAMES from '../../../../content/lang/de/names.js';

const W = (n) => { const w = word(n, 'de'); return w.charAt(0).toUpperCase() + w.slice(1); };

export default {
  words: { things: 'Freunde', singular: { Freunde: 'ein Freund' }, figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'hier' },
  // Wie sich die Freunde rufen: „Guten Morgen, Bär.“
  call: (name, c) => NAMES[c]?.name ?? name,
  to: { home: 'nach Hause', pond: 'zum Teich', playground: 'zum Spielplatz' },
  side: { left: 'links', right: 'rechts' },

  // ---------- Der Morgen (Eulentour morgen.*)
  morning: [
    [['a', 'Guten Morgen.'], ['p', 'Machen wir heute einen Ausflug?'], ['a', 'Ja. Ich freue mich schon.']],
    [['a', 'Guten Morgen. Die Sonne scheint schon.'], ['b?', 'Das wird ein schöner Tag.'], ['p', 'Wohin gehen wir?']],
    [['a', 'Da ist schon der Wegweiser.'], ['p', 'Beginnt hier unser Ausflug?'], ['a', 'Ja, genau hier.']],
  ],
  // Der Gast wartet auf der Bank (Eulentour gast.*).
  guestWaiting: [
    [['guest', 'Ich warte schon auf euch.'], ['a', 'Guten Morgen, {guest}. Komm mit uns.']],
    [['a', 'Da sitzt ja {guest}.'], ['guest', 'Darf ich mitkommen?'], ['a', 'Ja, gern.']],
    [['p', 'Sitzt da {guest} auf der Bank?'], ['guest', 'Guten Morgen! Ich komme heute mit.']],
  ],
  whyCount: {
    little: ['Wer ist heute da?', 'Alle sind da.'],
    middle: ['Mal sehen, wer heute alles mitkommt.', 'Jetzt sind alle da.'],
    big: ['Mal sehen, wer heute alles bei unserem Ausflug dabei ist.', 'Jetzt sind alle da. Was für eine schöne Runde.'],
  },
  // Eulentour kommt.A1, kommt.B1
  someoneComing: { little: ['{Schau|Schaut}, da kommt jemand!', 'Wer ist das?'], middle: ['{Schau|Schaut}, da kommt jemand.', 'Da kommt jemand den Weg entlang.'], big: ['{Schau|Schaut}, da kommt jemand den Weg entlang.', 'Ich sehe jemanden den Weg herunterkommen.'] },
  // Eulentour kommt.A2, kommt.B3
  joins: [
    [['visitor', 'Guten Morgen, ihr alle!'], ['a', 'Guten Morgen, {visitor}.'], ['visitor', 'Darf ich ein Stück mit euch gehen?'], ['b?', 'Ja, gern!']],
    [['visitor', 'Hallo! Schön, euch zu sehen.'], ['p', 'Kommst du mit uns?'], ['visitor', 'Nur ein kleines Stück.']],
    [['a', 'Hallo, {visitor}!'], ['visitor', 'Hallo! Darf ich mich zu euch stellen?'], ['b?', 'Ja, komm zu uns.']],
  ],
  biggerGroup: { little: ['Jetzt sind wir mehr.', 'Unsere Gruppe ist größer.'], middle: ['Unsere Gruppe wird größer.', 'Jetzt sind wir mehr.'], big: ['Unsere Gruppe wird größer. Zusammen macht der Ausflug mehr Spaß.', 'Jetzt sind wir mehr.'] },
  // Eulentour zaehlen.ich, verzaehlt.mich
  letMeCount: { little: ['Ich zähle uns.', 'Sind alle da?'], middle: ['Ich zähle uns.', 'Mal sehen, ob alle da sind.'], big: ['Ich zähle uns, dann wissen wir, ob alle da sind.', 'Ich schaue mal, ob alle da sind.'] },
  forgotMe: ['Stimmt. Mich habe ich vergessen.', 'Ach, mich selbst habe ich vergessen!'],
  // Eulentour weg.*
  lookingFor: (to) => `Ich suche den Weg ${to}.`,
  signShows: ['Der Wegweiser zeigt es.', 'Wir schauen auf den Wegweiser.'],
  wayGoes: (to, side) => `${to.charAt(0).toUpperCase()}${to.slice(1)} geht es nach ${side}.`,
  // Eulentour weg.ichLinks, weg.ichRechts, weg.dort
  toSide: (side) => `Nach ${side}.`,
  thereIs: (side) => `Dort ist ${side}.`,
  thanks: ['Danke. Jetzt weiß ich es.', 'Danke! Jetzt verlaufe ich mich nicht.'],
  // Eulentour geht.*
  mustGo: (to) => `Ich muss jetzt weiter ${to}.`,
  bye: ['Tschüss!', 'Bis bald!'],
  byeVisitor: (name) => `Tschüss, ${name}!`,
  asBefore: (n) => `Einer ist gekommen, und einer ist gegangen. Jetzt sind wir wieder ${word(n, 'de')}, so viele wie vorher.`,
  setOff: [
    [['a', 'Jetzt kann es losgehen.'], ['p', 'Wohin gehen wir?'], ['b?', 'Komm, das finden wir heraus.']],
    [['p', 'Gehen wir jetzt los?'], ['a', 'Ja, los geht es!']],
    [['a', 'Sind alle bereit?'], ['p', 'Können wir jetzt los?'], ['a', 'Auf geht es!']],
  ],

  // Eulentour zaehlen.sind: „{Z} sind wir.“
  weAre: (n) => `${W(n)} sind wir.`,
  areLeft: (n) => (n === 1 ? 'Einer ist noch da.' : `${W(n)} sind noch da.`),
  letUsCount: 'Wir zählen nach.',
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
};
