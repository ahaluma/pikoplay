// Was die Freunde und der Verkäufer am Eiswagen sagen, auf Deutsch. Aus Eulentours Eiswagen (js/stationen/
// spielplatz/saetze.js: e.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem
// Englischen übersetzt. Dieselben Schlüssel wie van-lines/en.js. Ein Name kommt mit seinen Fällen: nom, acc, dat.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const FARBE = ['Rot', 'Gelb', 'Blau'];
const SORTE = ['Erdbeere', 'Vanille', 'Schokolade'];
// Kugeln und Waffeln: eine, zwei, drei; keine.
const eine = (n) => (n === 0 ? 'keine' : n === 1 ? 'eine' : ZAHL[n]);
const muster = (l) => `${l.map((c) => FARBE[c]).join(', ')}.`;
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  words: { things: 'Kugeln', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'in der Schlange', singular: { Kugeln: 'eine Kugel', Waffeln: 'eine Waffel', Ringe: 'ein Ring', Kinder: 'ein Kind' } },
  things: { children: 'Kinder', rings: 'Ringe', cones: 'Waffeln', scoops: 'Kugeln' },
  nameSay: (n) => `${cap(n.nom)}.`,
  numberSay: (n) => `${cap(ZAHL[n])}.`,

  // ---------- Ankommen und anstellen (Eulentour e.ankommen.*, e.lang, e.nochWelche)
  arrive: [
    [['a', 'Der Eiswagen ist da!'], ['b?', 'Es ist so heiß heute.'], ['p', 'Holen wir uns ein Eis?'], ['a', 'Au ja, das machen wir.']],
    [['a', '{Schau|Schaut}, da kommt der Eiswagen.'], ['b?', 'Ich möchte ein Eis.'], ['p', 'Gehen wir hin?'], ['a', 'Ja. Wir gehen hin und stellen uns an.']],
  ],
  longQueue: ['Wir sind nicht die Ersten.', 'Andere wollen auch ein Eis.'],
  moreBehind: ['{Schau|Schaut}, hinter uns geht die Schlange weiter.', 'Jetzt sind wir nicht mehr die Letzten.'],

  // ---------- In der Schlange (Eulentour e.letzter, e.hintenSteht, e.vorUns, e.vorUnsSind)
  waitInQueue: ['Warten ist gar nicht so leicht.', 'Bald sind wir dran.'],
  thanks: 'Danke schön.',
  ourTurn: ['Jetzt sind wir dran.', 'Jetzt stehen wir ganz vorne.'],

  // ---------- Die Kette (Eulentour e.kaputt, e.geflickt, e.angebot, e.annehmen, e.muster, e.dannKommt,
  // e.inDieLuecke, e.hierhin, e.vertan, e.ganz, e.geschenkt)
  broken: 'Oje. Meine Kette ist kaputt.',
  mended: 'Ich habe meine Kette geflickt. Aber sie sieht komisch aus.',
  offer: 'Wer sie repariert, bekommt ein Eis.',
  weDoIt: 'Das machen wir. Wir reparieren sie zusammen.',
  colourSay: (c) => `${FARBE[c]}.`,
  thisOne: 'Der hier.',
  whole: 'Jetzt ist meine Kette wieder ganz.',
  gift: 'Danke. Ihr bekommt alle ein Eis geschenkt.',

  // ---------- Anstellen und warten (plans/playground-teacher-report.md, B1)
  joinBack: ['Wir stellen uns hinten an.', 'Wir stellen uns hinten in die Schlange.'],
  lastResult: (n) => `${cap(n.nom)} stand ganz hinten. Jetzt stehen wir hinter ${n.dat}.`,
  somebodyBehind: (n) => `Oh, hinter ${n.dat} steht ja noch jemand.`,
  lookAlong: 'Schauen wir die Schlange zusammen entlang, von vorne? Du tippst, und ich sage, wer da steht.',
  whenOurTurn: ['Wann sind wir endlich dran?', 'Wann bekommen wir endlich unser Eis?'],
  beforeUs: ['Alle vor uns bekommen zuerst ihr Eis.', 'Wer vor uns steht, bekommt zuerst ein Eis.'],
  iCountThem: 'Ich zähle mit, wer eins bekommt. Dann sind wir dran.',
  stillSomebody: 'Oh, da ist ja noch jemand.',
  stillWaiting: (n) => `Aber ich wollte doch auf ${ZAHL[n]} warten.`,
  ourTurnAlready: '{Schau|Schaut}, wir sind schon dran.',
  aheadResult: (n) => (n === 1 ? 'Vor uns stand einer. Jetzt sind wir dran.' : `Vor uns standen ${ZAHL[n]}. Jetzt sind wir dran.`),
  next: ['Der Nächste, bitte.', 'Wer ist der Nächste?'],

  // ---------- Die Kette gemeinsam reparieren (B2)
  iPutIn: 'Ich hänge den Ring ein.',
  looksDifferent: ['Das sieht anders aus als der Rest der Kette.', 'Hm, das passt nicht zum Rest der Kette.'],
  twoDontFit: 'Jetzt passen ja zwei nicht!',
  sayTogether: ['Sagen wir die Farben zusammen, von links? Du tippst, und ich sage mit.', 'Wir sagen die Farben zusammen, von links. Du tippst, und ich sage mit.'],
  outThis: 'Der Ring kommt ab.',
  outThese: 'Die Ringe kommen ab.',
  hangAgain: 'Hängst du den richtigen hinein?',
  hangAgainAll: 'Hängst du die richtigen hinein?',
  iHelp: ['Ich helfe mit.', 'Ich helfe dir.'],
  iSwap: 'Ich tausche ihn aus.',
  nextResult: (l, c) => `${muster(l)} Dann kommt ${FARBE[c]}.`,
  gapResult: (l, c) => `${muster(l)} In die Lücke kommt ${FARBE[c]}.`,
  fitsNow: (l) => `${muster(l)} Jetzt passt es.`,

  // ---------- Waffeln für alle (B3)
  handOut: ['Hier sind eure Waffeln.', 'Bitte schön.'],
  noCone: 'Ich habe ja keine Waffel!',
  coneLeft: (k) => (k === 1 ? 'Eine Waffel bleibt übrig.' : `${cap(ZAHL[k])} Waffeln bleiben übrig.`),
  countUsCones: 'Wir zählen zusammen: erst uns, dann die Waffeln.',
  weAre: (n) => `Wir sind ${ZAHL[n]}.`,
  conesAre: (n) => (n === 1 ? 'Eine Waffel.' : `${cap(ZAHL[n])} Waffeln.`),
  takeBack: 'Die nehme ich wieder zurück.',
  usCones: (n) => `Wir sind ${ZAHL[n]}, und es gibt ${ZAHL[n]} Waffeln.`,

  // ---------- Die Kugeln teilen (B4)
  scoopsLeft: 'Ich habe noch ein paar Kugeln übrig. Die könnt ihr haben.',
  nScoops: (n) => `${cap(ZAHL[n])} Kugeln.`,
  moreThanMe: 'He, die anderen haben mehr als ich.',
  notSame: 'He, die haben nicht alle gleich viele.',
  countCones: 'Zählen wir jede Waffel? Du tippst, und ich sage, wie viele Kugeln drauf sind.',
  backOnCounter: 'Die übrigen lege ich wieder auf die Theke.',
  shareAgain: 'Verteilst du sie noch mal?',
  everyHas: (n) => `Jetzt hat jeder ${ZAHL[n]}.`,
  iGiveOut: 'Ich verteile sie.',
  stillSome: 'Da sind ja noch welche übrig!',
  allGone: (n) => `Oh, schon alle weg. Keiner hat ${ZAHL[n]} bekommen.`,
  countNew: 'Zählen wir die neuen Kugeln auf jeder Waffel? Du tippst, und ich sage, wie viele.',
  iGiveRest: 'Ich verteile den Rest.',
  perResult: (k, p, per) => `${cap(ZAHL[k])} Kugeln für ${ZAHL[p]}. Jeder bekommt ${ZAHL[per]}.`,
  withFirst: (n) => `Mit den zwei von vorhin hat jetzt jeder ${ZAHL[n]}.`,
  enjoy: ['{Lass es dir|Lasst es euch} schmecken.', 'Guten Appetit!'],

  // ---------- Zusammen essen auf der Bank (B5)
  melted: ['Oh nein, meine Kugel ist geschmolzen.', 'Oh nein, eine Kugel ist mir weggetropft.'],
  extraFirst: 'Du hast mehr als ich. Dann isst du zuerst deine übrigen, und den Rest essen wir zusammen.',
  nowTogether: 'Jetzt essen wir zusammen. Jeder eine Kugel.',
  youStillHave: (n) => `Du hast ja noch ${eine(n)}.`,
  iStillHave: (n) => `Jetzt habe ich noch ${eine(n)} und du nicht mehr.`,
  howManyHad: 'Schauen wir, wie viele jeder hatte?',
  hadMore: (a, n, b, d) => `Du hattest ${eine(a)}, ${n.nom} hatte ${eine(b)}. Du hattest ${eine(d)} mehr.`,

  // ---------- Bestellen (Eulentour e.gutenTag, e.ichNehme, e.gern)
  whatWouldYouLike: 'Guten Tag. Was darf es sein?',
  flavourLabel: (f) => SORTE[f],
  iTake: (f) => `Ich nehme ${SORTE[f]}, bitte.`,
  gladly: (f) => `${SORTE[f]}, gern.`,

  // ---------- Die Waffeln (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)
  conesOut: ['Ich stelle schon mal die Waffeln hin.', 'Zuerst die Waffeln.'],
  enoughSay: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
  getOne: 'Ich hole noch eine.',
  forYou: 'Die ist für dich.',

  // ---------- Die Kugeln (Eulentour e.habe, e.jederHat, e.jederEine)

  // ---------- Auf der Bank (Eulentour e.hastMehr, e.eineMehr, e.nMehr)
  full: ['Ich bin schon satt. Du bekommst eine von mir.', 'Das ist mir zu viel. Hier, eine für dich.'],

  // ---------- Essen und weitergehen (Eulentour e.kalt, e.meins, e.weiter.*)
  eat: [
    [['a', 'Mein Eis ist kalt und süß.'], ['b?', 'Meins ist auch lecker.'], ['p', 'Schmeckt deins?'], ['a', 'Sehr gut.']],
    [['a', 'Lecker. Kalt und süß.'], ['p', 'Darf ich mal probieren?'], ['a', 'Ja, aber nur ein bisschen.']],
  ],
  napkins: ['Die Servietten kommen in den Mülleimer.', 'Wir werfen die Servietten in den Mülleimer.'],
  bye: 'Tschüss. Bis bald!',
  moveOn: [
    [['a', 'Das Eis war lecker.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. {Komm|Kommt}, wir gehen zurück zur Brücke.']],
    [['a', 'Das war ein gutes Eis.'], ['b?', 'Danke, Eiswagen.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir gehen zurück über die Brücke.']],
  ],
};
