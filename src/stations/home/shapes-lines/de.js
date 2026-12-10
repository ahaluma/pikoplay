// Was die Freunde mit den weichen Blöcken im Hüpfzimmer sagen, auf Deutsch (docs/languages.md). Eulentour hat kein
// Hüpfzimmer: Die Sätze sind direkt auf Deutsch geschrieben, nicht übersetzt. Dieselben Schlüssel wie
// shapes-lines/en.js. Gespräche sind Listen von Zügen [wer, Satz]: 'a' ein Freund, 'b' ein anderer ('b?' nur, wenn
// es einen gibt), 'p' die Spielfigur (sie fragt nur).
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
// Die Formen mit Artikel, in den Fällen, die die Sätze brauchen.
const FORM = {
  sphere: { nom: 'die Kugel', acc: 'die Kugel', dat: 'der Kugel', ein: 'eine Kugel', er: 'sie' },
  cube: { nom: 'der Würfel', acc: 'den Würfel', dat: 'dem Würfel', ein: 'ein Würfel', er: 'er' },
  cylinder: { nom: 'der Zylinder', acc: 'den Zylinder', dat: 'dem Zylinder', ein: 'ein Zylinder', er: 'er' },
  cuboid: { nom: 'der Quader', acc: 'den Quader', dat: 'dem Quader', ein: 'ein Quader', er: 'er' },
  cone: { nom: 'der Kegel', acc: 'den Kegel', dat: 'dem Kegel', ein: 'ein Kegel', er: 'er' },
};

export default {
  words: { things: 'Blöcke', figure: 'Piko', place: 'die Kugel', singular: { 'Blöcke': '1 Block' } },
  things: { blocks: 'Blöcke' },
  shape: Object.fromEntries(Object.entries(FORM).map(([k, f]) => [k, { nom: f.nom, acc: f.acc, dat: f.dat }])),

  // ---------- Ankommen
  arrive: [
    [['a', 'Juhu, das Hüpfzimmer!'], ['a', 'Aber hier liegen ja überall die weichen Blöcke.'], ['p', '{Räumst du|Räumt ihr} mit mir auf?'], ['b?', 'Klar. Dann können wir springen.']],
    [['a', 'Schau mal, die Blöcke liegen im ganzen Zimmer.'], ['p', '{Hilfst du|Helft ihr} mir beim Aufräumen?'], ['a', 'Na klar. Und dann wird gehüpft!']],
  ],

  // ---------- Die Blöcke in ihre Körbe
  eachBasket: ['Jede Form hat ihren Korb.', 'Schau, auf jedem Korb ist eine Form.'],
  whereTo: ['{@it}Und der hier?', 'Wohin kommt dieser Block?'],
  toBasket: { sphere: 'Der kommt zu den Kugeln.', cube: 'Der kommt zu den Würfeln.', cylinder: 'Der kommt zu den Zylindern.', cuboid: 'Der kommt zu den Quadern.' },
  belongs: {
    sphere: ['Das ist eine Kugel. Die kommt zu den Kugeln.', 'Die ist ganz rund. Die kommt zu den Kugeln.'],
    cube: ['Das ist ein Würfel. Der kommt zu den Würfeln.', 'Der hat überall Ecken. Der kommt zu den Würfeln.'],
    cylinder: ['Das ist ein Zylinder. Der kommt zu den Zylindern.', 'Der ist oben und unten rund. Der kommt zu den Zylindern.'],
    cuboid: ['Das ist ein Quader. Der kommt zu den Quadern.', 'Der ist lang und eckig. Der kommt zu den Quadern.'],
  },
  rollsOut: 'Hoppla! Die Kugel rollt wieder aus dem Korb.',
  kindTogether: { sphere: 'Die Kugeln zu den Kugeln.', cube: 'Die Würfel zu den Würfeln.', cylinder: 'Die Zylinder zu den Zylindern.', cuboid: 'Die Quader zu den Quadern.' },
  rest: ['Den Rest räumen wir zusammen auf.', 'Und jetzt alle zusammen.'],
  allIn: ['Jetzt ist jeder Block in seinem Korb.', 'Alle Blöcke sind aufgeräumt.'],

  // ---------- Welcher Block ist welcher?
  takeOut: ['Ich nehme aus jedem Korb einen heraus.', 'Schau mal, von jeder Form einer.'],
  thisOne: '{@it}Der hier.',
  claim: (k) => `Das ist ${FORM[k].ein}.`,
  rightSay: (yes) => (yes ? 'Ja, ich glaube schon.' : 'Nein, ich glaube, das stimmt nicht.'),
  thatIs: (k) => `Das ist ${FORM[k].ein}.`,
  isHere: (k) => `${gross(FORM[k].nom)} ist hier.`,
  about: {
    sphere: 'Sie ist ganz rund.', cube: 'Er hat überall Ecken und Kanten.', cylinder: 'Er ist oben und unten rund.',
    cuboid: 'Er ist lang und eckig.', cone: 'Er hat unten einen Kreis und oben eine Spitze.',
  },
  backIn: ['Und jetzt räumen wir sie wieder weg.', 'Die räumen wir wieder weg.'],

  // ---------- Rollt er?
  onSlope: ['Ich lege einen Block oben auf die Schräge.', 'Schau, ich lege {@it}den hier oben auf die Schräge.'],
  rollSay: (yes) => (yes ? 'Ja, der rollt.' : 'Nein, der bleibt liegen.'),
  letGo: ['Und los!', 'Ich lasse los.'],
  rollsAway: (k) => `${gross(FORM[k].nom)} rollt hinunter und immer weiter!`,
  fetch: ['Ich hole den Block zurück.', 'Halt, ich hole den Block!'],
  stays: (k) => `${gross(FORM[k].nom)} bleibt liegen. ${gross(FORM[k].er)} hat Ecken.`,
  standing: 'Der Zylinder steht auf seinem flachen, runden Boden. So rollt er nicht.',
  layDown: 'Und wenn wir ihn hinlegen?',
  nowRolls: 'Jetzt rollt er!',

  // ---------- Können wir einen draufstellen?
  // ---------- Ein hoher Turm (16)
  arriveTower: [
    [['a', 'Juhu, das Hüpfzimmer!'], ['a', 'Schau mal, die weichen Blöcke.'], ['p', 'Was bauen wir damit?'], ['b?', 'Einen ganz hohen Turm!']],
    [['a', 'Hier liegen die weichen Blöcke.'], ['p', 'Bauen wir einen Turm?'], ['a', 'Au ja. So hoch wie möglich!']],
  ],
  towerHigh: ['Wir bauen einen hohen Turm. Hier soll er stehen.', 'Hier bauen wir den Turm, so hoch es geht.'],
  bottomSay: (k) => `${gross(FORM[k].nom)}.`,
  bottomClaim: (k) => `${gross(FORM[k].nom)} kommt nach unten. Darauf können wir gut bauen.`,
  flatBottom: ['Unten brauchen wir einen Block, der oben flach ist.', 'Für unten brauchen wir einen Block mit einer flachen Seite oben.'],
  pikoCube: ['Ich nehme den Würfel. Der ist oben flach.', 'Schau, der Würfel. Der ist oben flach.'],
  rollsOff: ['Und die Kugel rollt weg.', 'Die Kugel rollt einfach weg.'],
  stackMistake: ['Oh. Darauf hält ja nichts.', 'Ach so, darauf bleibt nichts liegen.'],
  higher: ['Und jetzt immer höher.', 'Jetzt kommen die anderen Blöcke obendrauf.'],
  knockDown: ['So ein hoher Turm! Und jetzt: umwerfen!', 'Der Turm ist fertig. Eins, zwei, drei: umwerfen!'],
  tower: ['Wir bauen einen kleinen Turm.', 'Ich möchte einen kleinen Turm bauen.'],
  holdUp: ['Ich habe noch einen kleinen Würfel. Wohin damit?', 'Wo stelle ich diesen Würfel drauf?'],
  onThis: '{@it}Auf den hier.',
  stackClaim: (k) => `Auf ${FORM[k].acc} können wir einen Block stellen.`,
  falls: (k) => `Hoppla! Er fällt herunter. ${FORM[k].nom === 'die Kugel' ? 'Die Kugel ist ganz rund.' : `${gross(FORM[k].nom)} hat oben eine Spitze.`}`,
  holds: (k) => `Er bleibt oben. ${gross(FORM[k].nom)} ist oben flach.`,
  towerStands: ['Jetzt steht der Turm.', 'Ein Turm aus weichen Blöcken!'],

  // ---------- Wild springen
  allTidy: ['Alles ist aufgeräumt. Jetzt wird gehüpft!', 'Fertig! Ab auf die Matte!'],
  weJump: (n) => `Wir springen ${ZAHL[n]} Mal!`,
  count: (i) => `${gross(ZAHL[i] ?? String(i))}!`,
  jumpsWere: (n) => (n === 1 ? 'Das war ein Sprung.' : `Das waren ${ZAHL[n] ?? n} Sprünge.`),
  moreFun: 'Noch mehr Sprünge! Das macht Spaß.',
  goOn: (d) => (d === 1 ? 'Einer fehlt noch. Spring noch einmal!' : `Es fehlen noch ${ZAHL[d]}. Spring weiter!`),
  wild: ['Und jetzt springen alle wild durcheinander!', 'Jetzt hüpfen wir alle zusammen!'],
  whee: ['Juhu!', 'Hui, ist das weich!'],

  // ---------- Weitergehen
  moveOn: [
    [['a', 'Puh, das war lustig.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Auf zur Kreuzung.']],
    [['a', 'Ich bin ganz außer Atem.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir gehen zur Kreuzung.']],
  ],
};
