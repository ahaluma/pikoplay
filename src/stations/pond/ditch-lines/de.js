// Was die Freunde am Graben sagen, auf Deutsch (docs/languages.md). Aus Eulentours Graben übernommen
// (js/stationen/teich/saetze.js: graben.*, ordnen.*, brett.*, hinueber.*, drueben.*), wo es einen Satz gibt; neue
// Sätze sind auf Deutsch geschrieben. Dieselben Schlüssel wie ditch-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];

export default {
  words: { things: 'Bretter', figure: 'Piko', place: 'hier', singular: { Bretter: '1 Brett' } },
  things: { flowers: 'Blumen', boards: 'Bretter' },


  wantBunch: ['Ich möchte einen großen Strauß fürs Nest pflücken.', 'Wir pflücken einen Strauß fürs Nest. Einen großen!'],
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  onlyFew: ['Hier sind aber nur wenige.', 'Hm, hier stehen ja nur ein paar.'],
  twoRows: ['Wir stellen die Blumen in zwei Reihen nebeneinander.', '{Schau|Schaut}, so stehen sie in zwei Reihen, Blume neben Blume.'],
  tinyBunch: ['Das wird ja nur ein winziger Strauß.', 'Hm. Das gibt nur ein Sträußchen.'],

  // ---------- Zwei Bretter (Eulentour ordnen.sehen, ordnen.gut)
  stickHere: ['Hier liegt ein Stock. Daran schieben wir die Bretter.', 'Mit dem Stock können wir die Bretter vergleichen.'],
  sticksOut: 'Das Ende steht vor. So sieht man nicht, welches länger ist.',
  nowSee: ['Jetzt sieht man es gut.', 'Jetzt sieht man, welches länger ist.'],
  boardSay: ['Das obere.', 'Das untere.'],
  thisLonger: '{@it}Das hier ist länger.',
  tryFirst: ['{@it}Das probieren wir zuerst aus.', '{@it}Das probieren wir aus.'],


  // ---------- Über den Graben (Eulentour brett.*)
  claimShort: ['{@it}Das reicht bestimmt.', '{@it}Das hier reicht bestimmt.'],
  claimLong: ['{@it}Das lange hier reicht hinüber.', '{@it}Das hier reicht bestimmt.'],
  reachSay: (yes) => (yes ? 'Ja, das reicht.' : 'Ich glaube, das reicht nicht.'),
  letsTry: ['Das probieren wir aus.', 'Wir probieren es.'],
  splash: 'Platsch!',
  thatBoard: ['{@it}Das da.', '{@it}Das hier.'],
  bothSides: ['Das Brett muss auf beiden Seiten aufliegen.', 'Hm. Das muss hier und da drüben liegen.'],
  toStick: ['Wir schieben beide Bretter an den Stock.', 'Komm, wir legen beide an den Stock.'],
  tooShort: ['Es ist zu kurz.', 'Es reicht nicht.'],
  fishOut: ['Ich fische es raus.', 'Schnell, ich hole es aus dem Wasser.'],
  longest: ['Wir nehmen das lange.', 'Dann das lange.'],
  liesOn: ['Es liegt auf beiden Seiten.', 'Es liegt auf beiden Ufern.'],
  thoughtReach: ['Ach, ich dachte, {@it}das reicht.', 'Hoppla, ich dachte, {@it}das ist lang genug.'],


  // ---------- Der Rahmen der zwei kurzen Besuche (Ablauf vom 10. Dezember 2026)
  flowerWords: { things: 'Blumen', figure: 'Piko', place: 'hier', singular: { Blumen: 'eine Blume' } },
  flowersArrive: ['{Schau|Schaut} mal, am Weg blühen Blumen.', 'Oh, Blumen! Auf beiden Seiten vom Weg.'],
  flowersClosing: ['Was für ein schöner Strauß. Wir gehen weiter.', 'Der kommt ins Nest. {Komm|Kommt}.'],
  arrive: ['Drüben geht der Weg weiter. Der Graben ist zu breit zum Springen.', 'Der Graben ist zu breit zum Springen. Wir legen ein Brett hinüber.'],
  closing: ['Alle sind drüben. Wir gehen weiter.', 'Geschafft. {Komm|Kommt}.'],
  // ---------- Die Blumen am Weg (pick-flowers.js)
  sideSay: { left: '{@it}Die hier.', right: '{@it}Die da.' },
  claimMore: ['Hier sind mehr Blumen. Hier pflücken wir.', 'Hier sind mehr. Ich pflücke hier.'],
  thoughtMore: ['Ach, ich dachte, hier sind mehr.', 'Hoppla, da habe ich nur kurz geguckt.'],
  fewHere: (h) => `Hier sind nur ${ZAHL[h]}.`,
  lotsThere: ['Dort sind viel mehr.', '{Schau|Schaut}, dort sind ganz viele.'],
  goOver: ['Dann pflücken wir dort.', '{Komm|Kommt}, wir gehen da hin.'],
  bigBunch: ['Hier sind viel mehr. Das wird ein großer Strauß.', 'Hier sind ganz viele. Das gibt einen großen Strauß.'],
  // ---------- Über die Wiese (cross-meadow.js): Der Weg zum Teich geht quer über eine Wiese.
  meadowArrive: ['Zum Teich geht es quer über eine Wiese. Dabei wollen wir möglichst wenige Blumen zertreten.', 'Wir gehen über die Wiese zum Teich. Wir wollen so wenig Blumen wie möglich platt treten.'],
  meadowClosing: ['Alle sind drüben, und den Blumen geht es gut. Weiter zum Teich.', 'Wir sind drüben. {Komm|Kommt}, zum Teich.'],
  claimFewer: ['Hier sind weniger Blumen. Hier gehen wir lang.', 'Hier sind weniger. Ich gehe hier lang.'],
  trodden: ['Oh nein, hier treten wir ja lauter Blumen platt!', 'Hoppla, wir treten ja Blumen platt!'],
  thoughtFewer: ['Ach, ich dachte, hier sind weniger.', 'Hoppla, da habe ich nur kurz geguckt.'],
  standUp: ['Puh, die richten sich wieder auf.', 'Gut, die Blumen stehen wieder auf.'],
  manyHere: ['Hier sind ganz viele Blumen.', 'Hier stehen viele Blumen.'],
  fewThere: (h) => `Dort sind nur ${ZAHL[h]}.`,
  crossThere: ['Dann gehen wir dort lang.', '{Komm|Kommt}, wir gehen da lang.'],
  fewerResult: ['Hier sind weniger Blumen. Wir gehen vorsichtig dazwischen durch.', 'Hier sind weniger Blumen. Da passen wir gut dazwischen durch.'],
  // ---------- Das Brett (cross-ditch.js): Piko führt alles zusammen.
  reachResult: ['Das lange Brett liegt hier auf und da auf. Es hält.', 'Das lange Brett liegt auf beiden Seiten. Es hält.'],
};
