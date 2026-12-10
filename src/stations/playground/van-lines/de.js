// Was die Freunde und der Verkäufer am Eiswagen sagen, auf Deutsch. Aus Eulentours Eiswagen (js/stationen/
// spielplatz/saetze.js: e.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem
// Englischen übersetzt. Dieselben Schlüssel wie van-lines/en.js. Ein Name kommt mit seinen Fällen: nom, acc, dat.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const SORTE = ['Erdbeere', 'Vanille', 'Schokolade'];
// Kugeln und Waffeln: eine, zwei, drei; keine.
const eine = (n) => (n === 0 ? 'keine' : n === 1 ? 'eine' : ZAHL[n]);
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  words: { things: 'Kugeln', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'in der Schlange', singular: { Kugeln: 'eine Kugel', Waffeln: 'eine Waffel', Kinder: 'ein Kind' } },
  things: { children: 'Kinder', cones: 'Waffeln', scoops: 'Kugeln' },
  numberSay: (n) => `${cap(ZAHL[n])}.`,

  // ---------- In der Schlange: die Kinder vor uns bekommen zuerst ihr Eis
  thanks: 'Danke schön.',
  ourTurn: ['Jetzt sind wir dran.', 'Jetzt stehen wir ganz vorne.'],

  next: ['Der Nächste, bitte.', 'Wer ist der Nächste?'],

  // ---------- Waffeln für alle (9a)
  handOut: ['Hier sind eure Waffeln.', 'Bitte schön.'],
  noCone: 'Ich habe ja keine Waffel!',
  coneLeft: (k) => (k === 1 ? 'Eine Waffel bleibt übrig.' : `${cap(ZAHL[k])} Waffeln bleiben übrig.`),
  weAre: (n) => `Wir sind ${ZAHL[n]}.`,
  usCones: (n) => (n === 1 ? 'Eine Waffel für einen.' : `${cap(ZAHL[n])} sind wir, ${ZAHL[n]} Waffeln.`),

  enjoy: ['{Lass es dir|Lasst es euch} schmecken.', 'Guten Appetit!'],

  // ---------- Der kurze Rahmen und die Waffeln (Ablauf vom 10. Dezember 2026, 9a)
  arriveVan: ['Es ist so heiß. Da kommt der Eiswagen!', 'Puh, ist das heiß. {Schau|Schaut}, der Eiswagen!'],
  iPay: ['Ich bezahle.', 'Und ich bezahle.'],
  price: ['Jedes Eis kostet zwei Euro.', 'Zwei Euro pro Eis, bitte.'],
  costTogether: (n, t) => `${['', 'Ein Eis kostet', 'Zwei Eis kosten', 'Drei Eis kosten', 'Vier Eis kosten', 'Fünf Eis kosten'][n] ?? `${n} Eis kosten`} ${['null', 'einen', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][t] ?? t} Euro.`,
  youPay: ['Heute bezahlst du. Hier ist mein Geld.', 'Magst du bezahlen? Ich hab mein Geld hingelegt.'],
  thisMoney: ['Das Geld hier.', 'Das da.'],
  euroSay: (k) => (k === 1 ? 'Ein Euro.' : `${['Null', 'Ein', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn', 'Elf', 'Zwölf'][k] ?? k} Euro.`),
  moreMoney: ['Ein bisschen mehr, bitte.', 'Hm, das reicht noch nicht ganz.'],
  stillWaiting: ['Oh, die Hand ist ja immer noch offen.', 'Da wird noch gewartet.'],
  tooMuch: ['Das ist zu viel. Hier, einer zurück.', 'Du bekommst einen Euro zurück.'],
  gotBack: ['Oh, wir haben einen zurückbekommen.', 'Oh, das war einer zu viel.'],
  thisOne: (t) => `Hier sind ${['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][t] ?? t} Euro.`,
  thanksMoney: ['Danke schön!', 'Danke, das passt.'],
  paidResult: (n, t) => `${['', 'Ein Eis', 'Zwei Eis', 'Drei Eis', 'Vier Eis', 'Fünf Eis'][n] ?? `${n} Eis`}, ${['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][t] ?? t} Euro.`,
  yummy: ['Lecker. Kalt und süß.', 'Mmh, lecker.'],
  // ---------- Bestellen (Eulentour e.gutenTag, e.ichNehme, e.gern)
  hello: ['Guten Tag!', 'Hallo, ihr!'],
  whichFlavour: ['Und welche Sorte?', 'Welche Sorte möchtet ihr?'],
  flavourLabel: (f) => SORTE[f],
  iTake: (f) => `Ich nehme ${SORTE[f]}, bitte.`,
  gladly: (f) => `${SORTE[f]}, gern.`,

  // ---------- Die Waffeln (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)

  // ---------- Essen und weitergehen (Eulentour e.kalt, e.meins, e.weiter.*)
  bye: 'Tschüss. Bis bald!',

  // ---------- Mit den Fingern bestellen (9a, die Hauptaufgabe seit 10. Dezember 2026, N13): Die Musik vom Eiswagen
  // ist so laut, dass man uns am Fenster nicht hört. Also zeigen wir mit den Fingern, wie viele Waffeln wir wollen.
  loudMusic: ['Die Musik ist ja laut!', 'Hört ihr die Musik? Da versteht man ja kein Wort.'],
  cantHear: ['Wie bitte? Ich höre euch nicht!', 'Was? Die Musik ist zu laut!'],
  showFingers: ['Dann zeigen wir es mit den Fingern.', 'Wir zeigen es einfach mit den Fingern.'],
  behindAsk: (k) => (k === 1 ? 'Bestellt ihr für mich mit?' : 'Bestellt ihr für uns mit?'),
  behindYes: (k) => (k === 1 ? 'Klar, wir bestellen für dich mit.' : 'Klar, wir bestellen für euch beide mit.'),
  fingers: (k) => (k === 1 ? 'ein Finger' : `${ZAHL[k]} Finger`),
  thisMany: (k) => [`${cap(eine(k))}, bitte!`, `So viele, bitte: ${eine(k)}.`],
  claimHand: ['So viele sind wir.', 'So viele brauchen wir.'],
  rightSay: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  hintHowMany: ['Ich müsste wissen, wie viele wir sind.', 'Wie viele sind wir eigentlich?'],
  hintCount: ['Jetzt weiß ich nicht mehr, wie viele wir sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind wir denn?'],
  noticeOther: (n) => `${cap(n)} hat ja keine Waffel!`,
  noticeSeveral: (k) => `${cap(ZAHL[k])} haben ja keine Waffel!`,
  mistake: ['Ach, mich selbst habe ich vergessen.', 'Oh, da habe ich mich verzählt.'],
  giveBack: ['Die übrigen geben wir zurück.', 'Was übrig ist, geht zurück.'],
  moreCones: (k) => (k === 1 ? 'Noch eine, bitte.' : `Noch ${ZAHL[k]}, bitte.`),
  understood: ['Verstanden!', 'Alles klar!'],
  fingersResult: (n) => `${cap(ZAHL[n])} Finger, ${ZAHL[n]} Waffeln.`,
};
