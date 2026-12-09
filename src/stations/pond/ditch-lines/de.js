// Was die Freunde am Graben sagen, auf Deutsch (docs/languages.md). Aus Eulentours Graben übernommen
// (js/stationen/teich/saetze.js: graben.*, ordnen.*, brett.*, hinueber.*, drueben.*), wo es einen Satz gibt; neue
// Sätze sind auf Deutsch geschrieben. Dieselben Schlüssel wie ditch-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  words: { things: 'Bretter', figure: 'Piko', place: 'hier', singular: { Fußspuren: '1 Fußspur', Bretter: '1 Brett' } },
  things: { flowers: 'Blumen', boards: 'Bretter', footprints: 'Fußspuren' },

  // ---------- Ankommen (Eulentour graben.A*, graben.B*)
  arrive: [
    [['a', '{Schau|Schaut}, drüben blühen Blumen.'], ['b?', 'Da möchte ich hin.'], ['a', 'Der Graben ist zu breit zum Springen.'], ['p', 'Wie kommen wir hinüber?'], ['a', 'Dort liegen Bretter. Eines legen wir hinüber.']],
    [['a', 'Hier geht der Weg nicht weiter.'], ['p', 'Wie kommen wir über den Graben?'], ['a', 'Dort liegen Bretter.'], ['b?', 'Eines legen wir hinüber.']],
  ],
  carry: ['Ich trage eins.', 'Ich nehme eins.'],
  carryMine: [
    [['p', 'Soll ich eins tragen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich auch ein Brett tragen?'], ['a', 'Ja. Du bist dran.']],
  ],
  mixedUp: ['Wenn sie so durcheinander liegen, sieht man nicht, welches das längste ist.', 'So sieht man nicht, welches länger ist.'],

  // ---------- Die Blumen
  lookFlowers: ['Schau dir die Blumen drüben an.', 'Drüben blühen so viele Blumen.'],
  sideSay: { here: 'Hier.', there: 'Drüben.' },
  claimMore: { here: 'Hier sind mehr.', there: 'Drüben sind mehr.' },
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Nein, das stimmt nicht.'),
  fewHere: (h) => `Hier sind nur ${ZAHL[h]}. Drüben sind ganz viele.`,
  goThere: ['Da wollen wir hin.', 'Drüben können wir daran riechen.'],

  // ---------- Zwei Bretter (Eulentour ordnen.sehen, ordnen.gut)
  stickHere: ['Hier liegt ein Stock. Daran schieben wir die Bretter.', 'Mit dem Stock können wir die Bretter vergleichen.'],
  sticksOut: 'Das Ende steht vor. So sieht man nicht, welches länger ist.',
  nowSee: ['Jetzt sieht man es gut.', 'Jetzt sieht man, welches länger ist.'],
  boardSay: ['Das obere.', 'Das untere.'],
  thisLonger: 'Das hier ist länger.',
  tryFirst: ['Das probieren wir zuerst aus.', 'Das probieren wir aus.'],

  // ---------- Die Reihe (Eulentour ordnen.kurz, ordnen.dann, ordnen.lang)
  iOrder: ['Ich lege sie der Länge nach hin, vom kurzen zum langen.', 'Ich lege sie in eine Reihe.'],
  rowClaim: ['Jetzt liegen sie der Länge nach.', 'So. Vom kürzesten zum längsten.'],
  rowSay: (yes) => (yes ? 'Ja, die Reihe passt.' : 'Nein, die Reihe passt nicht.'),
  rowFits: ['Schau: Jedes Brett ist länger als das davor.', 'Jedes Brett ist ein bisschen länger als das davor.'],
  swapped: 'Die zwei sind vertauscht.',
  nowRow: ['Jetzt passt die Reihe.', 'Jetzt sieht man es gut.'],

  // ---------- Über den Graben (Eulentour brett.*)
  claimShort: ['Das reicht bestimmt.', 'Das hier reicht bestimmt.'],
  claimLong: ['Das lange hier reicht hinüber.', 'Das hier reicht bestimmt.'],
  reachSay: (yes) => (yes ? 'Ja, das reicht.' : 'Nein, das ist zu kurz.'),
  letsTry: ['Das probieren wir aus.', 'Wir probieren es.'],
  splash: 'Platsch!',
  tooShort: ['Es ist zu kurz.', 'Es reicht nicht.'],
  fishOut: ['Ich fische es raus.', 'Schnell, ich hole es aus dem Wasser.'],
  longer: ['Wir nehmen ein längeres.', 'Wir brauchen ein längeres.'],
  longest: ['Wir nehmen das längste.', 'Dann das längste.'],
  liesOn: ['Es liegt auf beiden Seiten.', 'Es liegt auf beiden Ufern.'],

  // ---------- Über das Brett (Eulentour hinueber.*)
  goFirst: ['Ich gehe vor.', 'Ich gehe zuerst hinüber.'],
  iCount: ['Ich zähle die Spuren.', 'Ich zähle mal die Spuren.'],
  numbers: ['Eins.', 'Zwei.', 'Drei.', 'Vier.', 'Fünf.', 'Sechs.', 'Sieben.'],
  counted: (n) => (n === 1 ? 'Eine Fußspur.' : `${gross(ZAHL[n])} Fußspuren.`),
  stepsSay: (x) => (x === 1 ? 'Ein Schritt.' : `${gross(ZAHL[x])} Schritte.`),
  were: (n) => `${gross(ZAHL[n])} Schritte waren es.`,
  skipped: 'Eine haben wir ausgelassen.',
  dry: ['Die Spuren trocknen schon.', 'Schau, die Spuren trocknen.'],
  mySteps: (n) => `Ich habe ${ZAHL[n]} Schritte gebraucht.`,
  smallSteps: (n) => `Ich habe ${ZAHL[n]} Schritte gebraucht. Meine Schritte sind kleiner.`,
  bigSteps: (n) => `Ich habe nur ${ZAHL[n]} Schritte gebraucht. Meine Schritte sind größer.`,
  nowYou: ['Jetzt du.', 'Du bist dran. Komm herüber.'],

  // ---------- Drüben (Eulentour drueben.*)
  moveOn: [
    [['a', 'Die Blumen riechen gut.'], ['b?', 'Hier ist es schön.'], ['p', 'Lassen wir das Brett liegen?'], ['a', 'Ja. Dann kommen auch andere hinüber.']],
    [['a', 'Jetzt sind wir alle drüben.'], ['p', 'Wohin geht der Weg?'], ['a', 'Der Weg geht hier weiter. {Komm|Kommt}.']],
  ],
};
