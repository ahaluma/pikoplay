// Was die Freunde und der Verkäufer am Eiswagen sagen, auf Deutsch. Aus Eulentours Eiswagen (js/stationen/
// spielplatz/saetze.js: e.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem
// Englischen übersetzt. Dieselben Schlüssel wie van-lines/en.js. Ein Name kommt mit seinen Fällen: nom, acc, dat.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const FARBE = ['Rot', 'Gelb', 'Blau'];
const SORTE = ['Erdbeere', 'Vanille', 'Schokolade'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const eis = (n) => (n === 1 ? 'ein Eis' : `${ZAHL[n]} Eis`);

export default {
  words: { things: 'Kugeln', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'in der Schlange', singular: { Kugeln: 'eine Kugel', Waffeln: 'eine Waffel', Ringe: 'ein Ring', Kinder: 'ein Kind' } },
  things: { children: 'Kinder', rings: 'Ringe', cones: 'Waffeln', scoops: 'Kugeln' },
  nameSay: (n) => `${cap(n.nom)}.`,
  numberSay: (n) => `${cap(ZAHL[n])}.`,

  // ---------- Ankommen und anstellen (Eulentour e.ankommen.*, e.lang, e.nochWelche)
  arrive: [
    [['a', 'Der Eiswagen ist da!'], ['b?', 'Es ist so heiß heute.'], ['p', 'Holen wir uns ein Eis?'], ['a', 'Ja. Dann holen wir uns ein Eis.']],
    [['a', '{Schau|Schaut}, da kommt der Eiswagen.'], ['b?', 'Ich möchte ein Eis.'], ['p', 'Gehen wir hin?'], ['a', 'Ja. Wir gehen hin und stellen uns an.']],
  ],
  longQueue: ['Wir sind nicht die Ersten. Wir stellen uns hinten an.', 'Andere wollen auch ein Eis. Wir stellen uns hinten an.'],
  moreBehind: ['{Schau|Schaut}, hinter uns geht die Schlange weiter.', 'Jetzt sind wir nicht mehr die Letzten.'],

  // ---------- In der Schlange (Eulentour e.letzter, e.hintenSteht, e.vorUns, e.vorUnsSind)
  waitInQueue: ['Warten ist gar nicht so leicht.', 'Bald sind wir dran.'],
  lastIsBack: 'Der Letzte steht ganz hinten.',
  lastIs: (n) => `Ganz hinten steht ${n.nom}.`,
  aheadAre: (n) => (n === 1 ? 'Vor uns steht nur einer.' : `Vor uns stehen ${ZAHL[n]}.`),
  next: ['Der Nächste, bitte.', 'Wer ist der Nächste?'],
  thanks: 'Danke schön.',
  ourTurn: ['Jetzt sind wir dran.', 'Jetzt stehen wir ganz vorne.'],

  // ---------- Die Kette (Eulentour e.kaputt, e.geflickt, e.angebot, e.annehmen, e.muster, e.dannKommt,
  // e.inDieLuecke, e.hierhin, e.vertan, e.ganz, e.geschenkt)
  broken: 'Oje. Meine Kette ist kaputt.',
  mended: 'Ich habe meine Kette geflickt. Aber sie sieht komisch aus.',
  offer: (n) => `Wer sie repariert, bekommt ${eis(n)}.`,
  weDoIt: 'Das machen wir. Wir reparieren sie zusammen.',
  colourSay: (c) => `${FARBE[c]}.`,
  thisOne: 'Der hier.',
  pattern: (list) => `${list.map((c) => FARBE[c]).join(', ')}.`,
  thenComes: (c) => `Dann kommt ${FARBE[c]}.`,
  intoGap: (c) => `In die Lücke kommt ${FARBE[c]}.`,
  belongsHere: (c) => `Hierhin gehört ${FARBE[c]}.`,
  myMistake: 'Da habe ich mich vertan.',
  whole: 'Jetzt ist meine Kette wieder ganz.',
  gift: (n) => `Danke. Ihr bekommt ${eis(n)} geschenkt.`,

  // ---------- Bestellen (Eulentour e.gutenTag, e.ichNehme, e.gern)
  whatWouldYouLike: 'Guten Tag. Was darf es sein?',
  flavourLabel: (f) => SORTE[f],
  iTake: (f) => `Ich nehme ${SORTE[f]}, bitte.`,
  gladly: (f) => `${SORTE[f]}, gern.`,

  // ---------- Die Waffeln (Eulentour e.reichen, e.reichenJa, e.uebrig, e.fehlt, e.hole, e.fuerDich)
  conesOut: ['Ich stelle schon mal die Waffeln hin.', 'Zuerst die Waffeln.'],
  enoughSay: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
  everyoneCone: 'Jeder hat eine Waffel.',
  oneLeftOver: 'Eine Waffel bleibt übrig.',
  oneMissing: 'Eine Waffel fehlt noch.',
  getOne: 'Ich hole noch eine.',
  forYou: 'Eine für dich.',

  // ---------- Die Kugeln (Eulentour e.habe, e.jederHat, e.jederEine)
  scoopsLeft: (n) => `Ich habe noch ${ZAHL[n]} Kugeln übrig.`,
  thisHasMore: 'Hier sind es mehr. Ich gebe eine ab.',
  eachGot: (k, n) => `Jeder bekommt ${ZAHL[k]} davon. Mit der ersten Kugel hat jetzt jeder ${ZAHL[n]}.`,
  enjoy: ['{Lass es dir|Lasst es euch} schmecken.', 'Guten Appetit!'],

  // ---------- Auf der Bank (Eulentour e.hastMehr, e.eineMehr, e.nMehr)
  full: ['Ich bin schon satt. Du bekommst eine von mir.', 'Das ist mir zu viel. Hier, eine für dich.'],
  melting: ['Oh, mein Eis schmilzt. Ich esse schnell eine Kugel.', 'Schnell, mein Eis tropft. Ich esse eine Kugel.'],
  youHave: (a, n, b) => `Du hast ${ZAHL[a]}, ${n.nom} hat ${ZAHL[b]}.`,
  nMoreIs: (n) => (n === 1 ? 'Du hast eine Kugel mehr.' : `Du hast ${ZAHL[n]} Kugeln mehr.`),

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
