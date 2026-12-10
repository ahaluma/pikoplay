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
  takeBack: 'Die nehme ich wieder zurück.',
  usCones: (n) => (n === 1 ? 'Eine Waffel für einen.' : `${cap(ZAHL[n])} sind wir, ${ZAHL[n]} Waffeln.`),

  enjoy: ['{Lass es dir|Lasst es euch} schmecken.', 'Guten Appetit!'],

  // ---------- Der kurze Rahmen und die Waffeln (Ablauf vom 10. Dezember 2026, 9a)
  arriveVan: ['Es ist so heiß. Da kommt der Eiswagen!', 'Puh, ist das heiß. {Schau|Schaut}, der Eiswagen!'],
  coneEach: ['Jeder kriegt eine Waffel mit Eis.', 'Für jeden von uns eine Waffel mit Eis.'],
  howManyCones: ['Ich bestelle. Aber wie viele Waffeln brauchen wir denn?', 'Ich sage, wie viele. Hm, wie viele Waffeln sind das?'],
  conesSay: (n) => (n === 1 ? 'Eine Waffel.' : `${cap(ZAHL[n])} Waffeln.`),
  claimCones: (n) => (n === 1 ? 'Ich bestelle eine Waffel. Das reicht für uns.' : `Ich bestelle ${ZAHL[n]} Waffeln. Das reicht für uns alle.`),
  orderCones: (n) => (n === 1 ? 'Eine Waffel, bitte.' : `${cap(ZAHL[n])} Waffeln, bitte.`),
  forgotMe: ['Ach, mich habe ich vergessen.', 'Hoppla, mich selbst habe ich nicht mitgezählt.'],
  iPay: ['Ich bezahle.', 'Und ich bezahle.'],
  yummy: ['Lecker. Kalt und süß.', 'Mmh, lecker.'],
  // ---------- Mehr Kugeln (9b)
  iHaveMore: ['Oh, ich habe ja mehr Kugeln als du.', 'Guck mal, auf meiner Waffel sind mehr Kugeln.'],
  allSame: ['Alle sollen gleich viele Kugeln haben.', 'Wir sollen alle gleich viele haben.'],
  moreScoops: (n) => (n === 1 ? 'Gern, noch eine.' : `Gern, noch ${ZAHL[n]}.`),
  nowYouMore: 'Jetzt hast du ja mehr als ich.',
  stillLess: 'Du hast ja immer noch weniger als ich.',
  countScoops: ['Wir zählen die Kugeln zusammen.', 'Zählen wir die Kugeln?'],
  hasScoops: (n, k) => `${cap(n.nom)} hat ${eine(k)}.`,
  hadScoops: (k) => `Du hattest ${eine(k)}.`,
  takeScoop: 'Dann nehme ich wieder welche weg.',
  addScoop: 'Dann lege ich noch welche drauf.',
  moreResult: (n, b, a, d) => `${cap(n.nom)} hat ${eine(b)}, du hattest ${eine(a)}. ${d === 1 ? 'Eine' : cap(ZAHL[d])} mehr. Jetzt habt ihr gleich viele.`,
  // ---------- Bestellen (Eulentour e.gutenTag, e.ichNehme, e.gern)
  hello: ['Guten Tag!', 'Hallo, ihr!'],
  whichFlavour: ['Und welche Sorte?', 'Welche Sorte möchtet ihr?'],
  getMore: (k) => (k === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${ZAHL[k]}.`),
  flavourLabel: (f) => SORTE[f],
  iTake: (f) => `Ich nehme ${SORTE[f]}, bitte.`,
  gladly: (f) => `${SORTE[f]}, gern.`,

  // ---------- Die Waffeln (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)
  enoughSay: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),

  // ---------- Essen und weitergehen (Eulentour e.kalt, e.meins, e.weiter.*)
  bye: 'Tschüss. Bis bald!',
};
