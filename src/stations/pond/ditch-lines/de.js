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
  wantBunch: ['Ich möchte einen großen Strauß fürs Nest pflücken.', 'Wir pflücken einen Strauß fürs Nest. Einen großen!'],
  claimMore: {
    here: ['Hier sind mehr. Hier pflücken wir.', 'Hier sind mehr Blumen. Ich pflücke hier.'],
    there: ['Drüben sind mehr. Drüben pflücken wir.', 'Drüben sind mehr Blumen. Da pflücken wir.'],
  },
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  tinyBunch: ['Das wird ja nur ein winziger Strauß.', 'Hm. Das gibt nur ein Sträußchen.'],
  pickHere: ['Dann pflücke ich hier.', 'Dann nehmen wir die hier.'],
  hardlyAny: ['Oh, hier gibt es ja kaum welche.', 'Oh, hier ist ja fast nichts.'],
  leaveHere: ['Dann lassen wir die hier stehen und pflücken drüben.', 'Die dürfen stehen bleiben. Wir pflücken drüben.'],
  needAcross: ['Dann müssen wir hinüber.', 'Dann müssen wir über den Graben.'],
  fewHere: (h) => `Hier sind nur ${ZAHL[h]}. Drüben sind ganz viele.`,
  moreThere: ['Drüben sind mehr Blumen.', 'Drüben gibt es mehr Blumen.'],
  fewerHere: ['Hier sind weniger Blumen.', 'Hier gibt es weniger Blumen.'],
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
  rowClaim: ['So. Vom kürzesten zum längsten. Das letzte ist das längste.', 'Jetzt liegen sie der Länge nach. Das letzte ist das längste.'],
  rowSay: (yes) => (yes ? 'Ja, die Reihe passt.' : 'Ich glaube, die Reihe passt nicht.'),
  shorterThanBefore: ['Das hier ist ja kürzer als das davor!', 'Oh, das ist kürzer als das davor.'],
  mistakeRow: ['Hoppla, die zwei habe ich vertauscht.', 'Ach, die zwei lagen falsch herum.'],
  takeLast: ['Das letzte brauchen wir.', 'Ich nehme das letzte.'],
  rowFits: ['Schau: Jedes Brett ist länger als das davor.', 'Jedes Brett ist länger als das davor.'],

  // ---------- Über den Graben (Eulentour brett.*)
  claimShort: ['Das reicht bestimmt.', 'Das hier reicht bestimmt.'],
  claimLong: ['Das lange hier reicht hinüber.', 'Das hier reicht bestimmt.'],
  reachSay: (yes) => (yes ? 'Ja, das reicht.' : 'Ich glaube, das reicht nicht.'),
  letsTry: ['Das probieren wir aus.', 'Wir probieren es.'],
  splash: 'Platsch!',
  tooShort: ['Es ist zu kurz.', 'Es reicht nicht.'],
  fishOut: ['Ich fische es raus.', 'Schnell, ich hole es aus dem Wasser.'],
  longest: ['Wir nehmen das längste.', 'Dann das längste.'],
  liesOn: ['Es liegt auf beiden Seiten.', 'Es liegt auf beiden Ufern.'],
  thoughtReach: ['Ach, ich dachte, das reicht.', 'Hoppla, ich dachte, das ist lang genug.'],
  reachResult: ['Das lange Brett reicht hinüber.', 'Das längste Brett reicht über den Graben.'],

  // ---------- Über das Brett (Eulentour hinueber.*)
  goFirst: ['Ich gehe vor.', 'Ich gehe zuerst hinüber.'],
  stepInPrints: ['Ich will genau in die Spuren treten.', 'Ich trete in jede Spur.'],
  numbers: ['Eins.', 'Zwei.', 'Drei.', 'Vier.', 'Fünf.', 'Sechs.', 'Sieben.'],
  counted: (n) => (n === 1 ? 'Eine Fußspur.' : `${gross(ZAHL[n])} Fußspuren.`),
  stepsSay: (x) => (x === 1 ? 'Ein Schritt.' : `${gross(ZAHL[x])} Schritte.`),
  needSteps: (n) => `Also brauche ich ${ZAHL[n]} Schritte.`,
  notYet: ['Ich bin ja noch gar nicht drüben!', 'Oh, ich stehe noch auf dem Brett!'],
  already: ['Oh, ich bin ja schon drüben.', 'Nanu, ich bin schon drüben.'],
  made: ['Ich bin drüben.', 'Geschafft. In jede Spur getreten.'],
  mistakeCount: { skipped: ['Ach, eine habe ich ausgelassen.', 'Hoppla, eine vergessen.'], twice: ['Ach, eine habe ich doppelt gezählt.', 'Hoppla, die habe ich zweimal gezählt.'] },
  printsSteps: (n) => `${gross(ZAHL[n])} Fußspuren, ${ZAHL[n]} Schritte.`,
  dry: ['Die Spuren trocknen schon.', 'Schau, die Spuren trocknen.'],
  nowYou: ['Jetzt du.', 'Du bist dran. Komm herüber.'],

  // ---------- Drüben (Eulentour drueben.*)
  moveOn: [
    [['a', 'Die Blumen riechen gut.'], ['b?', 'Hier ist es schön.'], ['p', 'Lassen wir das Brett liegen?'], ['a', 'Ja. Dann kommen auch andere hinüber.']],
    [['a', 'Jetzt sind wir alle drüben.'], ['p', 'Wohin geht der Weg?'], ['a', 'Der Weg geht hier weiter. {Komm|Kommt}.']],
  ],
};
