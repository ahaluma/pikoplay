// Die eigenen Formulierungen am Graben, auf Deutsch. Aus Eulentours Graben (saetze.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) und den Formulierungen G1, G2, G5 und Z6, wo sie passen.
export default {
  // The two sides are the two sides of the ditch: here, and over there.
  'N1-more:recognize': {
    little: ['Hier oder drüben? Wo sind mehr {things}?', 'Auf welcher Seite sind mehr {things}?'],
    middle: ['Wo sind mehr {things}, hier oder drüben?', 'Schau über den Graben. Wo sind mehr {things}?'],
    big: ['Hier sind {things} und drüben auch. Wo sind mehr?', 'Schau dir beide Seiten vom Graben an. Wo sind mehr {things}?'],
    school: ['Vergleich die beiden Seiten vom Graben. Wo sind mehr {things}?', 'Auf beiden Seiten vom Graben sind {things}. Auf welcher Seite sind es mehr?'],
  },
  'N1-fewer:recognize': {
    little: ['Hier oder drüben? Wo sind weniger {things}?', 'Auf welcher Seite sind weniger {things}?'],
    middle: ['Wo sind weniger {things}, hier oder drüben?', 'Schau über den Graben. Wo sind weniger {things}?'],
    big: ['Hier sind {things} und drüben auch. Wo sind weniger?', 'Schau dir beide Seiten vom Graben an. Wo sind weniger {things}?'],
    school: ['Vergleich die beiden Seiten vom Graben. Wo sind weniger {things}?', 'Auf beiden Seiten vom Graben sind {things}. Auf welcher Seite sind es weniger?'],
  },
  // Jemand zeigt auf ein Ufer und sagt, dort sind mehr: der Satz nennt keine Seite, das Zeigen zeigt sie.
  'N1-more:check': {
    little: ['{who} sagt, wo mehr Blumen sind. Stimmt das?', '{who} zeigt hin und sagt: Dort sind mehr Blumen. Stimmt das?'],
    middle: ['{who} sagt, wo mehr Blumen sind. Stimmt das?', '{who} zeigt auf eine Seite: Dort sind mehr Blumen. Stimmt das?'],
    big: ['{who} zeigt auf eine Seite: Dort sind mehr Blumen. Stimmt das?', '{who} ist sich sicher, wo mehr sind. Stimmt das?'],
    school: ['{who} behauptet: Auf der Seite sind mehr Blumen. Stimmt das?', '{who} zeigt auf eine Seite und sagt, dort sind mehr. Stimmt das?'],
  },
  'M1:do': {
    little: ['Schieb die Bretter an den Stock.', 'Schieb beide Bretter an den Stock, bitte.'],
    middle: ['Schiebst du die Bretter an den Stock? Dann sieht man es.', 'Schieb beide Bretter an den Stock. Dann sieht man, welches länger ist.'],
    big: ['Schieb beide Bretter an den Stock. Dann sieht man, welches länger ist.', 'Legst du beide Bretter genau an den Stock? Welches ist dann länger?'],
    school: ['Schieb beide Bretter bis an den Stock, damit man sieht, welches länger ist.', 'Leg beide Bretter genau an den Stock, dann sieht man, welches länger ist.'],
  },
  'M1:recognize': {
    little: ['Welches Brett ist länger?', 'Welches ist länger?'],
    middle: ['Welches Brett ist länger?', 'Schau dir beide Bretter an. Welches ist länger?'],
    big: ['Die Bretter liegen nebeneinander. Welches ist länger?', 'Schau dir beide Bretter genau an. Welches ist länger?'],
    school: ['Vergleich die beiden Bretter. Welches ist länger?', 'Beide Bretter fangen am Stock an. Welches ist länger?'],
  },
  'M2:check': {
    little: ['{who} hat die Bretter in eine Reihe gelegt. Passt das?', '{who} ist fertig. Passt die Reihe?'],
    middle: ['{who} hat die Bretter geordnet. Passt die Reihe?', '{who} sagt: Die Bretter sind geordnet. Stimmt das?'],
    big: ['{who} hat die Bretter der Länge nach gelegt. Passt die Reihe?', '{who} ist sich sicher: Die Bretter liegen der Länge nach. Stimmt das?'],
    school: ['{who} behauptet: Die Bretter liegen vom kürzesten zum längsten. Stimmt das?', '{who} hat die Bretter geordnet. Stimmt die Reihe ganz genau?'],
  },
  'M1:check': {
    little: ['Hat {who} recht mit dem Brett?', '{who} sagt: Das Brett reicht. Stimmt das?'],
    middle: ['{who} sagt: Das Brett reicht hinüber. Stimmt das?', 'Hat {who} recht mit dem Brett?'],
    big: ['{who} ist sich sicher: Das Brett reicht. Stimmt das?', 'Schau dir das Brett und den Graben an. Hat {who} recht?'],
    school: ['{who} sagt, das Brett reicht über den Graben. Stimmt das?', 'Vergleich das Brett mit dem Graben. Hat {who} recht?'],
  },
  'M5:apply': {
    little: ['Wie viele Schritte waren das?', 'Wie viele Schritte waren es hinüber?'],
    middle: ['Wie viele Schritte waren das?', 'Schau dir die Fußspuren an. Wie viele Schritte waren das?'],
    big: ['Auf dem Brett sind Fußspuren. Wie viele Schritte waren das?', 'Schau dir die Fußspuren an. Wie viele Schritte waren es hinüber?'],
    school: ['Die Fußspuren zeigen die Schritte. Wie viele Schritte waren es hinüber?', 'Schau dir die nassen Fußspuren an. Wie viele Schritte waren es?'],
  },
  'N6:check': {
    little: ['{who} hat {n} Fußspuren gezählt. Stimmt das?', '{who} sagt: Das sind {n} Fußspuren. Stimmt das?'],
    middle: ['{who} hat {n} Fußspuren gezählt. Stimmt das?', '{who} sagt: Das sind {n} Fußspuren. Stimmt das?'],
    big: ['{who} hat die Fußspuren gezählt und sagt: {n}. Stimmt das?', '{who} hat fertig gezählt: {n} Fußspuren. Stimmt das?'],
    school: ['{who} hat die Fußspuren gezählt und kommt auf {n}. Stimmt das?', '{who} behauptet: Das sind genau {n} Fußspuren. Stimmt das?'],
  },
};
