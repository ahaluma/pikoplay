// Die eigenen Formulierungen am Graben, auf Deutsch. Aus Eulentours Graben (saetze.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) und den Formulierungen G1, G2, G5 und Z6, wo sie passen.
export default {
  // Jemand zeigt auf ein Ufer und sagt, dort sind mehr: der Satz nennt keine Seite, das Zeigen zeigt sie.
  'N1-more:check': {
    little: ['{who} sagt, wo mehr sind. Stimmt das?', '{who} zeigt hin und sagt: mehr. Stimmt das?'],
    middle: ['{who} sagt, wo mehr sind. Stimmt das?', '{who} zeigt auf eine Seite und sagt: Dort sind mehr. Stimmt das?'],
    big: ['{who} zeigt auf eine Seite und sagt: Dort sind mehr. Stimmt das?', '{who} ist sich sicher, wo mehr sind. Stimmt das?'],
    school: ['{who} behauptet: Auf der Seite sind mehr Blumen. Stimmt das?', '{who} zeigt auf eine Seite und sagt, dort sind mehr. Stimmt das?'],
  },
  'M1:do': {
    little: ['Schieb die Bretter an den Stock.', 'Beide Bretter an den Stock, bitte.'],
    middle: ['Schiebst du die Bretter an den Stock? Dann sieht man es.', 'Schieb beide Bretter an den Stock. Dann sieht man, welches länger ist.'],
    big: ['Schieb beide Bretter an den Stock. Dann sieht man, welches länger ist.', 'Legst du die Bretter am Stock gleich hin? Welches ist dann länger?'],
    school: ['Schieb beide Bretter bis an den Stock, damit man sieht, welches länger ist.', 'Leg die Bretter am Stock gleich, dann sieht man, welches länger ist.'],
  },
  'M1:recognize': {
    little: ['Welches Brett ist länger?', 'Welches ist länger?'],
    middle: ['Welches Brett ist länger?', 'Schau dir beide Bretter an. Welches ist länger?'],
    big: ['Die Bretter liegen nebeneinander. Welches ist länger?', 'Schau dir beide Bretter genau an. Welches ist länger?'],
    school: ['Vergleich die beiden Bretter. Welches ist länger?', 'Die Bretter liegen am Stock gleich. Welches ist länger?'],
  },
  'M2:check': {
    little: ['{who} hat geordnet. Passt das?', '{who} ist fertig. Passt die Reihe?'],
    middle: ['{who} hat die Bretter geordnet. Passt die Reihe?', '{who} sagt: Die Bretter sind geordnet. Stimmt das?'],
    big: ['{who} hat die Bretter der Länge nach gelegt. Passt die Reihe?', '{who} ist sich sicher: Die Reihe ist geordnet. Stimmt das?'],
    school: ['{who} behauptet: Die Bretter liegen vom kürzesten zum längsten. Stimmt das?', '{who} hat die Bretter geordnet. Ist die Reihe ohne Fehler?'],
  },
  'M1:check': {
    little: ['Hat {who} recht?', '{who} sagt das. Stimmt das?'],
    middle: ['{who} sagt: Das Brett reicht hinüber. Stimmt das?', 'Hat {who} recht mit dem Brett?'],
    big: ['{who} ist sich sicher: Das Brett reicht. Stimmt das?', 'Schau dir das Brett und den Graben an. Hat {who} recht?'],
    school: ['{who} sagt, das Brett reicht über den Graben. Stimmt das?', 'Vergleich das Brett mit dem Graben. Hat {who} recht?'],
  },
  'M5:apply': {
    little: ['Wie viele Schritte waren das?', 'Wie viele Schritte hinüber?'],
    middle: ['Wie viele Schritte waren das?', 'Schau dir die Fußspuren an. Wie viele Schritte waren das?'],
    big: ['Auf dem Brett sind Fußspuren. Wie viele Schritte waren das?', 'Schau dir die Fußspuren an. Wie viele Schritte waren es hinüber?'],
    school: ['Die Fußspuren zeigen die Schritte. Wie viele Schritte waren es hinüber?', 'Schau dir die nassen Fußspuren an. Wie viele Schritte waren es?'],
  },
  'N6:check': {
    little: ['{who} hat {n} gezählt. Stimmt das?', '{who} sagt: {n}. Stimmt das?'],
    middle: ['{who} hat {n} Fußspuren gezählt. Stimmt das?', '{who} sagt: Das sind {n} Fußspuren. Stimmt das?'],
    big: ['{who} hat die Fußspuren gezählt und sagt: {n}. Stimmt das?', '{who} ist fertig mit Zählen: {n} Fußspuren. Stimmt das?'],
    school: ['{who} hat die Fußspuren gezählt und kommt auf {n}. Stimmt das?', '{who} behauptet: Das sind genau {n} Fußspuren. Stimmt das?'],
  },
};
