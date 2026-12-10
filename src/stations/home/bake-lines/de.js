// Was die Freunde beim Backen sagen, auf Deutsch. Aus Eulentours Backen (js/stationen/zuhause/saetze.js: b.*,
// ze.*, z.*; js/stationen/vorschule-saetze.js: vs.h3.*), wo es dort einen Satz gibt, sonst auf Deutsch
// geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel wie bake-lines/en.js. Es ist das Haus des
// Spielers: Was darin geschehen ist, sagt ein Freund.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const eier = (n) => (n === 1 ? 'ein Ei' : `${ZAHL[n]} Eier`);

export default {
  words: { things: 'Eier', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'im Karton', singular: { Eier: 'ein Ei' } },
  things: { eggs: 'Eier', steps: 'Sachen', dots: 'Punkte' },
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Ankommen (Eulentour b.an.*, b.angefangen, b.nurEier, z.haende)
  arrive: [
    [['a', 'Heute backen wir einen Kuchen.'], ['p', '{Hilfst du|Helft ihr} mir?'], ['a', 'Ja, gern.'], ['b?', 'Ich auch. Ich backe gern.']],
    [['a', 'Oh, ein Kuchen! Ich backe gern.'], ['p', '{Hilfst du|Helft ihr} mir?'], ['a', 'Ja. Was brauchen wir dafür?'], ['b?', 'Das steht im Rezept.']],
  ],
  started: ['Oh, du hast ja schon angefangen. Mehl, Zucker, Butter und Salz sind schon in der Schüssel.', 'Schau, die Schüssel ist schon fertig. Mehl, Zucker, Butter und Salz sind drin.'],
  onlyEggs: ['Jetzt fehlen nur noch die Eier.', 'Nur die Eier fehlen noch.'],
  hands: ['Die Hände sind gewaschen. Es kann losgehen.', 'Die Hände sind sauber. Dann los.'],

  // ---------- Was zuerst (Eulentour vs.h3.*)
  stepByStep: ['Beim Backen kommt alles der Reihe nach.', 'Backen geht der Reihe nach.'],
  firstSay: ['Zuerst die Eier.', 'Zuerst rühren wir.', 'Zuerst backen wir.'],
  nextSay: ['Dann die Eier.', 'Dann rühren wir.', 'Dann backen wir.'],
  rightOrder: 'Zuerst rühren wir den Teig, dann backen wir den Kuchen.',
  swappedOrder: 'Zuerst backen wir den Kuchen, dann rühren wir den Teig.',
  ovenHint: ['Kann das schon in den Ofen? Die Form ist ja noch leer.', 'Hm, in der Form ist ja noch gar nichts. Kann das schon in den Ofen?'],
  eggsHint: ['In der Schüssel fehlen doch noch die Eier.', 'Rühren? Da sind ja noch gar keine Eier drin.'],
  whatNext: ['Und was kommt dann?', 'Was machen wir danach?'],
  orderMistake: ['Ach, ich hatte es andersherum gedacht.', 'Oh, das habe ich vertauscht.'],
  order: ['Zuerst holen wir die Eier.', 'Dann rühren wir den Teig in der Schüssel.', 'Zum Schluss backt der Kuchen im Ofen.'],

  // ---------- Das Rezept (Eulentour b.rezept, b.brauchen, b.ichHole, b.zuWenig, b.zuViel)
  recipeShows: ['Das Rezept zeigt, wie viele Eier wir brauchen.', 'Schau aufs Rezept. Da sind die Eier aufgemalt.'],
  needSay: (n) => `Wir brauchen ${eier(n)}.`,
  // Ein Ei für jeden Punkt im Rezept, als Leiter (src/stations/one-each.js). Die Punkte sind die aufgemalten Eier.
  eggsLadder: {
    problem: ['Für den Kuchen brauchen wir genau so viele Eier, wie im Rezept aufgemalt sind.', 'Für jeden Punkt im Rezept kommt ein Ei in den Teig.'],
    askGuest: (g) => [`${g}, holst du die Eier aus dem Karton?`, `${g}, schlägst du die Eier auf?`],
    guestUnsure: ['Wie viele Eier denn? Dafür muss ich wissen, wie viele Punkte im Rezept sind.', 'Hm, wie viele Punkte sind das? Sonst weiß ich nicht, wie viele Eier.'],
    tryFirst: ['Ich nehme mal Eier aus dem Karton.', 'Ich hole ein paar Eier.'],
    claimEnough: ['Das reicht für das Rezept.', 'Ich glaube, das sind genug.'],
    right: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
    noticeWaiting: (k) => (k === 1 ? 'Da ist noch ein Punkt ohne Ei.' : 'Da sind noch Punkte ohne Ei.'),
    noticeLeft: (k) => (k === 1 ? 'Da liegt ja noch ein Ei.' : `Da liegen ja noch ${ZAHL[k]} Eier.`),
    fits: ['Jeder Punkt hat sein Ei.', 'Für jeden Punkt ist ein Ei in der Schüssel.'],
    mistake: { guessed: ['Oh, ich habe nur geraten.', 'Ach, die Punkte habe ich gar nicht gezählt.'], miscounted: ['Ach, da habe ich mich verzählt.', 'Oh, falsch gezählt.'] },
    hintHowMany: ['Ich müsste erst wissen, wie viele Punkte im Rezept sind.', 'Wie viele Punkte sind das eigentlich?'],
    hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele Punkte es sind.', 'Jetzt bin ich ganz durcheinander. Wie viele Punkte sind es denn?'],
    hintEach: ['Welcher Punkt hat schon ein Ei, und welcher nicht?', 'Wo fehlt noch ein Ei?'],
    eachTogether: ['Komm, wir nehmen für jeden Punkt ein Ei. {@a}Eins für den, {@b}eins für den.', 'Wir nehmen für jeden Punkt ein Ei, eins nach dem anderen.'],
    total: (n) => `${cap(ZAHL[n])} Punkte.`,
    needN: (n) => `${cap(ZAHL[n])} Punkte, dann brauchen wir ${eier(n)}.`,
    addN: (k) => (k === 1 ? 'Dann hole ich noch eins.' : `Dann hole ich noch ${ZAHL[k]}.`),
    takeN: (k) => (k === 1 ? 'Dann lege ich eins zurück.' : `Dann lege ich ${ZAHL[k]} zurück.`),
    putOutN: (n) => `Dann hole ich ${eier(n)}.`,
    putBack: (k) => (k === 1 ? 'Eins ist zu viel. Das kommt zurück in den Karton.' : `${cap(ZAHL[k])} sind zu viel. Die kommen zurück in den Karton.`),
    fetchMore: 'Holst du noch Eier aus dem Karton?',
    getMore: (k) => (k === 1 ? 'Ich hole noch eins.' : `Ich hole noch ${ZAHL[k]}.`),
    keepIt: 'Was übrig ist, kommt zurück in den Karton.',
    result: (n) => `${cap(ZAHL[n])} Punkte, ${eier(n)}. Genau wie im Rezept.`,
  },
  // ---------- Der Karton (Eulentour b.nichtVoll, b.reiheUnd, b.imKarton, b.imKarton1)
  stillIn: (n) => (n === 0 ? 'Im Karton sind keine Eier mehr.' : n === 1 ? 'Im Karton ist noch ein Ei.' : `Im Karton sind noch ${ZAHL[n]} Eier.`),
  // ---------- Muffins für morgen, ab 5½ (Eulentour b.braucht, b.reichen, b.reichenNein, b.fehlenSind, b.fehlt1)
  backSide: ['Schau, auf der Rückseite steht noch ein Rezept. Muffins für morgen.', 'Hinten auf dem Rezept sind Muffins. Die backen wir morgen.'],
  numeralSays: (n) => `Da steht eine ${['', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs'][n]}. ${cap(eier(n))}.`,
  readWrong: (n) => `Ach, ich dachte, ${n === 1 ? 'eins' : ZAHL[n]}.`,
  lookInCarton: ['Wie viele sind noch im Karton?', 'Ich schaue in den Karton.'],
  notEnoughAfterAll: 'Oh, die reichen ja gar nicht.',
  onList: (k) => (k === 1 ? 'Dann schreibe ich ein Ei auf den Einkaufszettel.' : `Dann schreibe ich ${ZAHL[k]} Eier auf den Einkaufszettel.`),
  thenWeHave: (n) => `Dann hätten wir ${eier(n)}.`,
  listFixed: (k) => (k === 1 ? 'Dann schreibe ich ein Ei auf.' : `Dann schreibe ich ${ZAHL[k]} auf.`),
  muffinsResult: (m, k, n) => `${cap(m === 1 ? 'eins' : ZAHL[m])} im Karton und ${k === 1 ? 'eins' : ZAHL[k]} vom Einkaufen. ${cap(ZAHL[n])}, genug für die Muffins.`,
  enoughSay: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
  missingSay: (n) => (n === 1 ? 'Es fehlt eins.' : `Es fehlen ${ZAHL[n]}.`),
  countOn: (m, n) => {
    const weiter = Array.from({ length: n - m }, (_, i) => ZAHL[m + 1 + i]).join(', ');
    return `${cap(eier(m))}. Dann ${weiter}. ${n - m === 1 ? 'Es fehlt eins.' : `Es fehlen ${ZAHL[n - m]}.`}`;
  },

  // ---------- Aufschlagen und rühren (Eulentour b.wer, b.ich, b.liegen, b.liegt1, b.alleDrin, b.ruehren*)
  allIn: ['Alle Eier sind drin.', 'Jetzt sind alle Eier in der Schüssel.'],
  stir: [
    [['p', 'Darf ich rühren?'], ['a', 'Ja. Rühr schön kräftig.']],
    [['p', 'Kann ich rühren?'], ['a', 'Ja. Immer rundherum.']],
  ],
  smooth: ['Der Teig ist schön glatt.', 'Schau, wie glatt er jetzt ist.'],
  inOven: ['Der Kuchen muss jetzt backen. Das dauert eine Weile.', 'Ab in den Ofen. Jetzt warten wir.'],

  // ---------- Der Kuchen (Eulentour b.ofen3, b.ofen4, b.heissWarten, b.fuerJeden, b.gutGeworden)
  smells: ['Es riecht schon gut.', 'Das riecht aber gut!'],
  ready: ['Die Uhr klingelt. Der Kuchen ist fertig.', 'Kling, kling! Der Kuchen ist fertig.'],
  hot: ['Er ist noch heiß. Wir warten kurz.', 'Vorsicht, heiß! Wir warten ein bisschen.'],
  pieceEach: ['Für jeden ein Stück. Der ist gut geworden.', 'Jeder bekommt ein Stück. Der schmeckt lecker.'],

  // ---------- Weitergehen (Eulentour z.raus, z.rausJa)
  moveOn: [
    [['a', 'Das war ein guter Kuchen.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Dann gehen wir wieder zur Kreuzung.']],
    [['a', 'Ich bin satt.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Noch einmal raus, zur Kreuzung.']],
  ],
};
