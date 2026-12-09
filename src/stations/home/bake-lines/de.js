// Was die Freunde beim Backen sagen, auf Deutsch. Aus Eulentours Backen (js/stationen/zuhause/saetze.js: b.*,
// ze.*, z.*; js/stationen/vorschule-saetze.js: vs.h3.*), wo es dort einen Satz gibt, sonst auf Deutsch
// geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel wie bake-lines/en.js. Es ist das Haus des
// Spielers: Was darin geschehen ist, sagt ein Freund.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const eier = (n) => (n === 1 ? 'ein Ei' : `${ZAHL[n]} Eier`);

export default {
  words: { things: 'Eier', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'im Karton', singular: { Eier: 'ein Ei' } },
  things: { eggs: 'Eier', steps: 'Sachen', carry: 'Sachen' },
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
  tinEmpty: 'Die Form ist ja noch leer. Der Teig ist in der Schüssel, und die Eier sind im Karton.',
  order: ['Zuerst holen wir die Eier.', 'Dann rühren wir den Teig in der Schüssel.', 'Zum Schluss backt der Kuchen im Ofen.'],

  // ---------- Das Rezept (Eulentour b.rezept, b.brauchen, b.ichHole, b.zuWenig, b.zuViel)
  recipeShows: ['Das Rezept zeigt, wie viele Eier wir brauchen.', 'Schau aufs Rezept. Da sind die Eier aufgemalt.'],
  needSay: (n) => `Wir brauchen ${eier(n)}.`,
  getEggs: ['Ich hole sie.', 'Ich hole die Eier.'],
  getEggsMine: [
    [['p', 'Soll ich die Eier holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Eier holen?'], ['a', 'Ja. Du bist dran.']],
  ],
  justRight: ['Genau so viele, wie im Rezept stehen.', 'Das passt genau zum Rezept.'],
  recipeSays: (n) => `Im Rezept stehen ${eier(n)}.`.replace('stehen ein Ei', 'steht ein Ei'),
  tooMany: 'Das sind zu viele. Ich lege welche zurück.',
  tooFew: 'Es fehlen noch welche. Ich hole sie.',
  nowRight: (n) => `Jetzt sind es ${eier(n)}. Genau wie im Rezept.`.replace('sind es ein Ei', 'ist es ein Ei'),

  // ---------- Der Karton (Eulentour b.nichtVoll, b.reiheUnd, b.imKarton, b.imKarton1)
  notFull: ['Der Karton ist nicht mehr voll.', 'Schau, im Karton sind jetzt Lücken.'],
  inCarton: 'im Karton',
  stillIn: (n) => (n === 0 ? 'Im Karton sind keine Eier mehr.' : n === 1 ? 'Im Karton ist noch ein Ei.' : `Im Karton sind noch ${ZAHL[n]} Eier.`),
  rowAnd: (reihe, rest) => (rest === 0 ? `Eine volle Reihe. Das sind ${ZAHL[reihe]}.` : `Eine volle Reihe und ${rest === 1 ? 'eins' : ZAHL[rest]}. Das sind ${ZAHL[reihe + rest]}.`),

  // ---------- Es reicht nicht (Eulentour b.braucht, b.reichen, b.reichenNein, b.fehlenSind, b.fehlt1)
  nearlyEmpty: ['Oh, der Karton ist fast leer.', 'Schau, im Karton sind nur noch wenige Eier.'],
  enoughSay: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
  needHave: (n, m) => `Das Rezept braucht ${ZAHL[n]}. Wir haben ${m === 1 ? 'eins' : ZAHL[m]}.`,
  notEnough: 'Die Eier reichen noch nicht.',
  missingSay: (n) => (n === 1 ? 'Es fehlt eins.' : `Es fehlen ${ZAHL[n]}.`),
  countOn: (m, n) => {
    const weiter = Array.from({ length: n - m }, (_, i) => ZAHL[m + 1 + i]).join(', ');
    return `${cap(eier(m))}. Dann ${weiter}. ${n - m === 1 ? 'Es fehlt eins.' : `Es fehlen ${ZAHL[n - m]}.`}`;
  },

  // ---------- Ein neuer Karton (Eulentour b.neuerKarton, b.zusammenSind, b.genug)
  fridge: ['Im Kühlschrank ist noch ein Karton.', 'Ich glaube, im Kühlschrank sind noch Eier.'],
  getCarton: ['Ich hole ihn.', 'Ich hole den Karton.'],
  getCartonMine: [
    [['p', 'Soll ich den Karton holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich ihn holen?'], ['a', 'Ja. Du bist dran.']],
  ],
  togetherSay: (n) => `Zusammen sind es ${ZAHL[n]}.`,
  enoughNow: ['Jetzt haben wir genug.', 'Jetzt reichen die Eier für den Kuchen.'],

  // ---------- Zwei Kartons (Eulentour ze.nehme, ze.und, ze.sind)
  iTook: (a, b) => `${a === 1 ? 'Ein Ei kam' : `${cap(ZAHL[a])} kamen`} aus diesem Karton und ${b === 1 ? 'eins' : ZAHL[b]} aus dem neuen.`,
  sameAsMine: (a, b) => `So war es vorhin auch. ${cap(a === 1 ? 'eins' : ZAHL[a])} und ${b === 1 ? 'eins' : ZAHL[b]}.`,
  makeSum: (a, b, n) => `${cap(a === 1 ? 'eins' : ZAHL[a])} und ${b === 1 ? 'eins' : ZAHL[b]} sind auch ${ZAHL[n]}.`,

  // ---------- Aufschlagen und rühren (Eulentour b.wer, b.ich, b.liegen, b.liegt1, b.alleDrin, b.ruehren*)
  whoCracks: [
    [['p', 'Wer schlägt die Eier auf?'], ['a', 'Ich schlage sie auf.']],
    [['p', 'Wer macht die Eier auf?'], ['a', 'Ich! Ich schlage sie auf.']],
  ],
  iCrack: ['Ich schlage die Eier auf.', 'Ich schlage sie in die Schüssel.'],
  lyingSay: (n) => (n === 0 ? 'Da liegt keins mehr.' : n === 1 ? 'Da liegt noch eins.' : `Da liegen noch ${ZAHL[n]}.`),
  allIn: ['Alle Eier sind drin.', 'Jetzt sind alle Eier in der Schüssel.'],
  stir: [
    [['p', 'Darf ich rühren?'], ['a', 'Ja. Rühr schön kräftig.']],
    [['p', 'Kann ich rühren?'], ['a', 'Ja. Immer rundherum.']],
  ],
  smooth: ['Der Teig ist schön glatt.', 'Schau, wie glatt er jetzt ist.'],
  inOven: ['Der Kuchen muss jetzt backen. Das dauert eine Weile.', 'Ab in den Ofen. Jetzt warten wir.'],

  // ---------- Aufräumen (Eulentour b.ofen2, b.schwerTragen, b.kartonSchwer, b.ichTrage)
  tidyUp: ['Solange räumen wir auf.', 'Während er backt, räumen wir den Tisch ab.'],
  cartonHeavier: 'Der Eierkarton.',
  recipeHeavier: 'Das Rezept.',
  eggsInIt: 'Der Eierkarton ist schwerer. Da sind Eier drin.',
  bothHands: 'Ich trage den Karton mit beiden Händen.',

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
  moveOnShort: [
    [['a', 'Gut, dass im Kühlschrank noch Eier waren.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Zurück zur Kreuzung.']],
    [['a', 'Das war ein guter Kuchen.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Dann gehen wir wieder zur Kreuzung.']],
  ],
};
