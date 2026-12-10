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
  flavourLabel: (f) => SORTE[f],
  iTake: (f) => `Ich nehme ${SORTE[f]}, bitte.`,
  gladly: (f) => `${SORTE[f]}, gern.`,

  // ---------- Die Waffeln (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)

  // ---------- Essen und weitergehen (Eulentour e.kalt, e.meins, e.weiter.*)
  bye: 'Tschüss. Bis bald!',

  // ---------- Waffeln als Leiter (plans/hauptaufgabe-stufen-konzept.md, src/stations/one-each.js): Das Kind holt für
  // jeden eine Waffel in den Halter, dann nimmt sich jeder eine. Nie „du hast …“: der Gast spricht von sich.
  conesLadder: {
    problem: ['Jeder kriegt eine Waffel mit Eis.', 'Für jeden von uns eine Waffel, so ist es gerecht.'],
    askGuest: (g) => [`${g}, holst du die Waffeln?`, `${g}, magst du die Waffeln bestellen?`],
    guestUnsure: ['Wie viele denn? Dafür muss ich wissen, wie viele wir sind.', 'Hm, wie viele sind wir eigentlich? Sonst weiß ich nicht, wie viele Waffeln.'],
    tryFirst: ['Ich bestelle mal Waffeln.', 'Ein paar Waffeln, bitte!'],
    claimEnough: ['Das reicht für uns alle.', 'Ich glaube, das reicht.'],
    right: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
    noticeOther: (n) => `${cap(n.nom)} hat ja keine Waffel!`,
    noticeSeveral: (k) => `${cap(ZAHL[k])} von uns haben keine Waffel!`,
    fits: ['Jetzt hat jeder eine Waffel.', 'Alle halten ihre Waffel.'],
    mistake: { guessed: ['Ach, mich habe ich vergessen.', 'Hoppla, mich selbst habe ich nicht mitgezählt.'], miscounted: ['Ach, da habe ich mich verzählt.', 'Oh, falsch gezählt.'] },
    hintHowMany: ['Ich müsste erst wissen, wie viele wir sind.', 'Wie viele sind wir eigentlich?'],
    hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele wir sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind wir denn?'],
    hintEach: ['Wer hat denn schon eine Waffel, und wer nicht?', 'Wer hat schon eine?'],
    eachTogether: ['Komm, wir geben jedem seine Waffel. {@a}Eine für dich, {@b}eine für dich.', 'Wir geben jedem von uns eine Waffel. {@a}Eine für den, {@b}eine für den.'],
    needN: (n) => (n === 1 ? 'Einer, dann brauchen wir eine Waffel.' : `Wir sind ${ZAHL[n]}, dann brauchen wir ${ZAHL[n]} Waffeln.`),
    addN: (k) => (k === 1 ? 'Dann noch eine, bitte.' : `Dann noch ${ZAHL[k]}, bitte.`),
    takeN: (k) => (k === 1 ? 'Dann eine weniger, bitte.' : `Dann ${ZAHL[k]} weniger, bitte.`),
    putOutN: (n) => (n === 1 ? 'Eine Waffel, bitte.' : `${cap(ZAHL[n])} Waffeln, bitte.`),
    putBack: (k) => (k === 1 ? 'Eine ist zu viel. Die geben wir zurück.' : `${cap(ZAHL[k])} sind zu viel. Die geben wir zurück.`),
    fetchMore: 'Holst du noch Waffeln?',
    getMore: (k) => (k === 1 ? 'Noch eine, bitte.' : `Noch ${ZAHL[k]}, bitte.`),
    keepIt: 'Die geben wir zurück.',
  },
};
