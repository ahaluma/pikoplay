// Was Piko beim Aufräumen im Baumhaus sagt, auf Deutsch (docs/languages.md). Aus Eulentours Baumhaus
// (js/stationen/baumhaus/saetze.js und saetze-alter.js: an.*, r.*, k.*, ab.*), wo es einen Satz gibt; die Eule
// heißt hier Piko. Dieselben Schlüssel wie tidy-lines/en.js. Gespräche sind Listen von Zügen [wer, Satz]: 'a' Piko,
// 'p' die Figur des Spielers (sie fragt nur). Im Baumhaus sind nur Piko und die Figur des Spielers.
export default {
  words: { things: 'Sachen', place: 'unter das Nest', singular: {} },
  things: { things: 'Sachen', balls: 'Kugeln', box: 'Kiste' },

  // ---------- Hinaufklettern (Eulentour an.*)
  arrive: [
    [['p', 'Wohnst du hier oben?'], ['a', 'Ja. Hier wohne ich.'], ['a', 'Hier oben sieht uns keiner.']],
    [['p', 'Ist das dein Baumhaus?'], ['a', 'Ja. Hier bin ich am liebsten.'], ['a', 'Hier oben sieht uns keiner.']],
  ],

  // ---------- In die Kisten (Eulentour r.voll, r.erst, r.jedes, r.falsch.*, r.hinein.*, r.zu.*, r.ohne*, r.rest)
  full: {
    little: ['Hier liegt alles am Boden.'],
    middle: ['Der Boden liegt voll. So können wir hier nicht spielen.'],
    big: ['Der Boden liegt voll. Hier sieht es aus wie nach einem Sturm.'],
    school: ['Der Boden liegt voll. Selbst ein Detektiv würde hier nichts mehr finden.'],
  },
  first: {
    little: ['Wir räumen erst auf.'],
    middle: ['Dann räumen wir erst auf.'],
    big: ['Bevor wir spielen, räumen wir auf. Sonst finden wir nichts wieder.'],
    school: ['Bevor wir spielen, räumen wir auf. Wer Ordnung hat, muss weniger suchen.'],
  },
  eachBox: {
    little: ['Jedes Ding hat eine Kiste.'],
    middle: ['Jedes Ding hat seine Kiste.'],
    big: ['Jede Sorte bekommt ihre eigene Kiste. Das nennt man sortieren.'],
    school: ['Jede Sorte bekommt ihre eigene Kiste. Forscher nennen das sortieren nach Merkmalen.'],
  },
  // Piko schaut, was das Ding ausmacht, und sagt, wohin es kommt.
  belongs: {
    ball: { little: ['Die Kugel kommt zu den Kugeln.'], middle: ['Die ist rund. Die kommt zu den Kugeln.', 'Das ist eine Kugel. Die kommt zu den Kugeln.'], big: ['Die rollt. Also kommt sie zu den Kugeln.'], school: ['Die rollt. Also ist sie eine Kugel und kommt zu den Kugeln.'] },
    card: { little: ['Die Karte kommt zu den Karten.'], middle: ['Die ist flach. Die kommt zu den Karten.', 'Das ist eine Karte. Die kommt zu den Karten.'], big: ['Die ist ganz flach. Also kommt sie zu den Karten.'], school: ['Die ist dünn und flach. Also kommt sie zu den Karten.'] },
    bead: { little: ['Die Perle kommt zu den Perlen.'], middle: ['Die hat ein Loch. Die kommt zu den Perlen.', 'Das ist eine Perle. Die kommt zu den Perlen.'], big: ['Die hat ein Loch. Also kommt sie zu den Perlen.'], school: ['Die hat ein Loch für die Schnur. Also kommt sie zu den Perlen.'] },
  },
  goesIn: { ball: 'In diese Kiste kommen die Kugeln.', card: 'In diese Kiste kommen die Karten.', bead: 'In diese Kiste kommen die Perlen.' },
  goesWith: { ball: 'Die Kugel kommt zu den Kugeln.', card: 'Die Karte kommt zu den Karten.', bead: 'Die Perle kommt zu den Perlen.' },
  // Was die Figur des Spielers sagt, wenn das Kind etwas antippt.
  kindSay: { ball: 'Die Kugeln.', card: 'Die Karten.', bead: 'Die Perlen.' },
  boxSay: { ball: 'Zu den Kugeln.', card: 'Zu den Karten.', bead: 'Zu den Perlen.' },
  together: { ball: 'Die Kugeln zu den Kugeln.', card: 'Die Karten zu den Karten.', bead: 'Die Perlen zu den Perlen.' },
  whatHere: ['Und diese Kiste?', 'Schau mal, diese Kiste.'],
  holdUp: ['Hier ist noch was.', 'Und das hier?'],
  rest: {
    little: ['Den Rest räumen wir zusammen ein.'],
    middle: ['Den Rest räumen wir zusammen ein.'],
    big: ['Den Rest räumen wir zusammen ein. Zu zweit geht es schneller.'],
    school: ['Den Rest räumen wir zusammen ein. Vier Hände sind doppelt so schnell wie zwei.'],
  },

  // ---------- Die Kisten an ihren Platz (Eulentour r.regal, r.unterIst, r.zwischenIst)
  shelf: {
    little: ['Die Kisten kommen ins Regal.'],
    middle: ['Die Kisten kommen ins Regal.'],
    big: ['Die Kisten kommen ins Regal. Dann ist der Boden endlich frei.'],
    school: ['Die Kisten kommen ins Regal. So nutzen wir die Wand, und der Boden bleibt frei.'],
  },
  boxPlace: { under: 'unter das Nest', between: 'zwischen die beiden' },
  boxIs: {
    under: 'Jetzt steht die Kiste unter dem Nest.', on: 'Jetzt steht die Kiste auf dem Nest.', next: 'Jetzt steht die Kiste neben dem Nest.',
    between: 'Jetzt steht die Kiste zwischen den beiden anderen.', front: 'Jetzt steht die Kiste vor dem Regal.', beside: 'Jetzt steht die Kiste neben dem Regal.',
  },
  boxBelongs: { under: 'Sie gehört unter das Nest.', between: 'Sie gehört zwischen die beiden.' },
  boxPut: ['Die letzte Kiste stelle ich {place}.', 'Die Kiste kommt {place}.'],

  // ---------- Eine Kugel fehlt (Eulentour k.*)
  check: {
    little: ['Wir zählen die Kugeln.'],
    middle: ['Wir prüfen, ob alle Kugeln da sind.'],
    big: ['Wir prüfen, ob alle Kugeln da sind. Jeder Platz braucht eine Kugel.'],
    school: ['Wir prüfen, ob alle Kugeln da sind. Jeder Platz in der Bahn braucht genau eine Kugel.'],
  },
  notFull: ['Die Bahn ist noch nicht voll.', 'Da ist noch Platz in der Bahn.'],
  empty: (n) => (n === 1 ? 'Ein Platz ist leer.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf'][n] ?? n} Plätze sind leer.`),
  missingSay: (n) => (n === 1 ? 'Eine Kugel fehlt.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf'][n] ?? n} Kugeln fehlen.`),
  underNest: {
    little: ['Unter dem Nest liegt etwas.'],
    middle: ['Da liegt noch etwas unter dem Nest.'],
    big: ['Unter dem Nest liegt noch etwas. Dahin rollen gern Kugeln.'],
    school: ['Unter dem Nest liegt noch etwas. Der Boden ist dort etwas schief, darum rollen Kugeln gern hin.'],
  },
  full2: {
    little: ['Jetzt ist die Bahn voll.'],
    middle: ['Jetzt ist die Bahn voll.'],
    big: ['Jetzt ist die Bahn voll. Kein Platz ist mehr leer.'],
    school: ['Jetzt ist die Bahn voll. Kein einziger Platz ist mehr leer.'],
  },
  allHere: {
    little: ['Jetzt sind alle Kugeln da.'],
    middle: ['Jetzt sind alle Kugeln da.'],
    big: ['Jetzt sind alle Kugeln da. Keine hat sich davongerollt.'],
    school: ['Jetzt sind alle Kugeln da. Die Bahn ist vollständig.'],
  },

  // ---------- Platz, und der Abschied (Eulentour r.platz, ab.*)
  room: {
    little: ['Jetzt ist Platz.'],
    middle: ['Jetzt ist Platz.'],
    big: ['Jetzt haben wir genug Platz. Aufräumen lohnt sich eben.'],
    school: ['Jetzt haben wir genug Platz. Aufräumen ist lästig, aber es lohnt sich.'],
  },
  // Bis die Spiele gebaut sind, wird erst morgen gespielt.
  tomorrow: ['Morgen spielen wir hier oben.', 'Morgen holen wir ein Spiel aus dem Regal.'],
  bye: [
    [['a', 'Das war schön. Jetzt bin ich müde.'], ['p', 'Darf ich wiederkommen?'], ['a', 'Gern. Schlaf gut. Bis morgen.']],
    [['a', 'Es wird schon dunkel.'], ['p', 'Schlafen wir jetzt?'], ['a', 'Ja. Dann schlafen wir jetzt. Bis morgen.']],
  ],
};
