// Die eigenen Formulierungen am Graben, auf Deutsch. Aus Eulentours Graben (saetze.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) und den Formulierungen G1, G2, G5 und Z6, wo sie passen.
export default {
  // The two sides are the two sides of the ditch: here, and over there.
  'N1-more:recognize': {
    little: ['Wir wollen einen großen Strauß. Wo sind mehr {things}, hier oder drüben?', 'Ein großer Strauß! Auf welcher Seite sind mehr {things}?'],
    middle: ['Wir wollen einen großen Strauß pflücken. Wo sind mehr {things}, hier oder drüben?', 'Für einen großen Strauß: Wo sind mehr {things}, hier oder drüben?'],
    big: ['Wir wollen einen großen Strauß pflücken. Wo sind mehr {things}, hier oder drüben?', 'Ein großer Strauß fürs Nest: Auf welcher Seite vom Graben sind mehr {things}?'],
    school: ['Wir wollen einen großen Strauß fürs Nest. Auf welcher Seite vom Graben sind mehr {things}?', 'Für einen großen Strauß: Vergleich die beiden Seiten vom Graben. Wo sind mehr {things}?'],
  },
  'N1-fewer:recognize': {
    little: ['Wo nur wenige {things} sind, lassen wir sie stehen. Wo sind weniger?', 'Wo wenige stehen, dürfen sie bleiben. Wo sind weniger {things}?'],
    middle: ['Wo nur wenige {things} sind, lassen wir sie stehen. Wo sind weniger, hier oder drüben?', 'Wo wenige stehen, dürfen sie bleiben. Wo sind weniger {things}, hier oder drüben?'],
    big: ['Wo nur wenige {things} sind, lassen wir sie stehen, damit sie wachsen. Wo sind weniger?', 'Wo wenige stehen, dürfen sie bleiben. Auf welcher Seite vom Graben sind weniger {things}?'],
    school: ['Die Seite mit weniger {things} lassen wir stehen, damit sie wachsen. Wo sind weniger?', 'Wo wenige stehen, dürfen sie weiterwachsen. Auf welcher Seite vom Graben sind weniger {things}?'],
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
    little: ['Wir brauchen das längere Brett. Welches nehmen wir?', 'Welches Brett ist länger? Das nehmen wir.'],
    middle: ['Für den Graben brauchen wir das längere Brett. Welches nehmen wir?', 'Wir brauchen das längere Brett. Welches ist es?'],
    big: ['Für den Graben brauchen wir das längere Brett. Schau genau: Welches nehmen wir?', 'Die Bretter liegen nebeneinander. Wir brauchen das längere. Welches ist es?'],
    school: ['Nur das längere Brett könnte hinüberreichen. Welches nehmen wir?', 'Beide Bretter fangen am Stock an. Wir brauchen das längere: Welches nehmen wir?'],
  },
  'M2:check': {
    little: ['{who} hat die Bretter in eine Reihe gelegt. Ist das letzte das längste?', '{who} ist fertig. Passt die Reihe?'],
    middle: ['{who} hat die Bretter geordnet. Passt die Reihe?', '{who} sagt: Das letzte Brett ist das längste. Stimmt das?'],
    big: ['{who} hat die Bretter vom kurzen zum langen gelegt. Passt die Reihe?', '{who} ist sich sicher: Das letzte Brett ist das längste. Stimmt das?'],
    school: ['{who} behauptet: Die Bretter liegen vom kürzesten zum längsten. Stimmt das?', '{who} hat die Bretter geordnet. Stimmt die Reihe ganz genau?'],
  },
  'M1:check': {
    little: ['Hat {who} recht mit dem Brett?', '{who} sagt: Das Brett reicht. Stimmt das?'],
    middle: ['{who} sagt: Das Brett reicht hinüber. Stimmt das?', 'Hat {who} recht mit dem Brett?'],
    big: ['{who} ist sich sicher: Das Brett reicht. Stimmt das?', 'Schau dir das Brett und den Graben an. Hat {who} recht?'],
    school: ['{who} sagt, das Brett reicht über den Graben. Stimmt das?', 'Vergleich das Brett mit dem Graben. Hat {who} recht?'],
  },
  'M5:apply': {
    little: ['Wie viele Schritte braucht {who} in den Fußspuren?', 'Schau dir die Fußspuren an. Wie viele Schritte braucht {who}?'],
    middle: ['{who} will genau in die Fußspuren treten. Wie viele Schritte sind das?', 'Schau dir die Fußspuren an. Wie viele Schritte braucht {who} hinüber?'],
    big: ['{who} will genau in die nassen Spuren treten. Wie viele Schritte werden das?', 'Schau dir die Fußspuren auf dem Brett an. Wie viele Schritte braucht {who}?'],
    school: ['{who} tritt genau in die Fußspuren. Wie viele Schritte braucht es bis hinüber?', 'Die Fußspuren zeigen die Schritte. Wie viele Schritte braucht {who} hinüber?'],
  },
  'N6:check': {
    little: ['{who} hat {n} Fußspuren gezählt. Stimmt das?', '{who} sagt: Das sind {n} Fußspuren. Stimmt das?'],
    middle: ['{who} hat {n} Fußspuren gezählt. Stimmt das?', '{who} sagt: Das sind {n} Fußspuren. Stimmt das?'],
    big: ['{who} hat die Fußspuren gezählt und sagt: {n}. Stimmt das?', '{who} hat fertig gezählt: {n} Fußspuren. Stimmt das?'],
    school: ['{who} hat die Fußspuren gezählt und kommt auf {n}. Stimmt das?', '{who} behauptet: Das sind genau {n} Fußspuren. Stimmt das?'],
  },
};
