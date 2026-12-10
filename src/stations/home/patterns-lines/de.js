// Was die Freunde beim Bauen von Schlangen aus weichen Blöcken sagen, auf Deutsch (docs/languages.md). Eulentour hat
// kein Hüpfzimmer: Die Sätze sind direkt auf Deutsch geschrieben, nicht übersetzt. Dieselben Schlüssel wie
// patterns-lines/en.js. Gespräche sind Listen von Zügen [wer, Satz]: 'a' ein Freund, 'b' ein anderer ('b?' nur,
// wenn es einen gibt), 'p' die Spielfigur (sie fragt nur).
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const NAME = { sphere: 'Kugel', cube: 'Würfel', cylinder: 'Zylinder' };
const EIN = { sphere: 'eine Kugel', cube: 'ein Würfel', cylinder: 'ein Zylinder' };

export default {
  words: { things: 'Blöcke', figure: 'Piko', place: 'hier', singular: { 'Blöcke': '1 Block' } },
  things: { blocks: 'Blöcke' },

  // ---------- Ankommen
  arrive: [
    [['a', 'Schau mal, die weichen Blöcke!'], ['a', 'Daraus bauen wir eine lange Schlange.'], ['p', '{Machst du|Macht ihr} mit?'], ['b?', 'Au ja!']],
    [['a', 'Heute bauen wir mit den Blöcken eine Schlange.'], ['p', 'Wie geht das?'], ['a', 'Immer schön abwechselnd. Ich zeige es dir.']],
  ],

  // ---------- Die Schlange geht weiter
  snakeStart: ['Ich fange an.', 'Schau, so fängt die Schlange an.'],
  longStart: ['Jetzt kommt eine schwierigere Schlange.', 'Diese Schlange geht ein bisschen anders.'],
  pattern: (kinds) => `${kinds.map((k) => NAME[k]).join(', ')} …`,
  hereGoes: (k) => `Hier gehört ${EIN[k]} hin.`,
  claimNext: (k) => `Als Nächstes kommt ${EIN[k]}.`,
  pickSay: (k) => `${gross(EIN[k])}.`,
  rightSay: (yes) => (yes ? 'Ja, ich glaube schon.' : 'Nein, ich glaube, das stimmt nicht.'),
  together: ['Den Rest legen wir zusammen.', 'Und weiter geht es.'],
  snakeDone: ['Die Schlange ist fertig.', 'Schau, wie lang die Schlange ist!'],

  // ---------- Ein Block ist falsch, eine Lücke
  wrongStart: ['Ich baue noch eine Schlange.', 'Hier ist noch eine Schlange.'],
  mixedUp: ['Hoppla, da ist etwas durcheinandergeraten.', 'Moment, da stimmt etwas nicht.'],
  gap: ['Oh, da fehlt ein Block.', 'Schau, da ist eine Lücke.'],
  isRight: 'Der ist richtig.',
  swapped: 'Jetzt stimmt die Schlange wieder.',

  // ---------- Nachbauen
  planStart: ['Ich baue zuerst eine kurze Schlange.', 'Schau, das ist meine Schlange.'],
  copyBelow: ['Darunter bauen wir die gleiche.', 'Und jetzt bauen wir die gleiche noch einmal darunter.'],
  copyFix: (k) => `Oben ist hier ${EIN[k]}. Also kommt hier auch ${EIN[k]} hin.`,
  same: ['Genau gleich!', 'Die beiden Schlangen sind gleich.'],

  // ---------- Weitergehen
  moveOn: [
    [['a', 'Jetzt liegen da lauter bunte Schlangen.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Auf zur Kreuzung.']],
    [['a', 'Puh, ich bin ganz außer Atem.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir gehen zur Kreuzung.']],
  ],
};
