// Die eigenen Formulierungen am Graben, auf Deutsch. Aus Eulentours Graben (saetze.js: ordnen.frage,
// brett.welches, brett.stimmt, hinueber.schritte) und den Formulierungen G1, G2, G5 und Z6, wo sie passen.
export default {
  // Die zwei Wiesen am Weg, beide auf unserer Seite: das Kind tippt eine an.
  'N1-more:recognize': {
    little: ['Wir wollen einen großen Strauß. Wo sind mehr {things}?', 'Ein großer Strauß! Auf welcher Wiese sind mehr {things}?'],
    middle: ['Wir wollen einen großen Strauß pflücken. Wo sind mehr {things}?', 'Für einen großen Strauß: Auf welcher Wiese sind mehr {things}?'],
    big: ['Wir wollen einen großen Strauß pflücken. Auf welcher Wiese am Weg sind mehr {things}?', 'Ein großer Strauß fürs Nest: Wo sind mehr {things}?'],
    school: ['Wir wollen einen großen Strauß fürs Nest. Auf welcher Wiese am Weg sind mehr {things}?', 'Für einen großen Strauß: Vergleich die beiden Wiesen. Wo sind mehr {things}?'],
  },
  // Jemand zeigt auf ein Ufer und sagt, dort sind mehr: der Satz nennt keine Seite, das Zeigen zeigt sie.
  'N1-more:check': {
    little: ['{who} sagt, wo mehr Blumen sind. Stimmt das?', '{who} zeigt hin und sagt: Dort sind mehr Blumen. Stimmt das?'],
    middle: ['{who} sagt, wo mehr Blumen sind. Stimmt das?', '{who} zeigt auf eine Seite: Dort sind mehr Blumen. Stimmt das?'],
    big: ['{who} zeigt auf eine Seite: Dort sind mehr Blumen. Stimmt das?', '{who} ist sich sicher, wo mehr sind. Stimmt das?'],
    school: ['{who} behauptet: Auf der Seite sind mehr Blumen. Stimmt das?', '{who} zeigt auf eine Seite und sagt, dort sind mehr. Stimmt das?'],
  },
  // Über die Wiese: Der Weg geht über eine der zwei Wiesen, und wir wollen möglichst wenige Blumen zertreten.
  'N1-fewer:recognize': {
    little: ['Wir wollen möglichst wenige Blumen zertreten. Wo sind weniger {things}?', 'Auf welcher Wiese sind weniger {things}? Da gehen wir drüber.'],
    middle: ['Wir wollen so wenig Blumen wie möglich platt treten. Wo sind weniger {things}?', 'Damit wir kaum Blumen zertreten: Auf welcher Wiese sind weniger {things}?'],
    big: ['Wir gehen dort, wo wir am wenigsten Blumen zertreten. Auf welcher Wiese sind weniger {things}?', 'Auf welcher Wiese am Weg sind weniger {things}? Über die gehen wir.'],
    school: ['Vergleich die beiden Wiesen: Wo sind weniger {things}? Da gehen wir hinüber.', 'Damit wir möglichst wenige Blumen zertreten: Auf welcher Wiese sind weniger {things}?'],
  },
  // Jemand zeigt auf eine Wiese und sagt, dort sind weniger: der Satz nennt keine Seite, das Zeigen zeigt sie.
  'N1-fewer:check': {
    little: ['{who} sagt, wo weniger Blumen sind. Stimmt das?', '{who} zeigt hin und sagt: Dort sind weniger Blumen. Stimmt das?'],
    middle: ['{who} sagt, wo weniger Blumen sind. Stimmt das?', '{who} zeigt auf eine Wiese: Dort sind weniger Blumen. Stimmt das?'],
    big: ['{who} zeigt auf eine Wiese: Dort sind weniger Blumen. Stimmt das?', '{who} ist sich sicher, wo weniger sind. Stimmt das?'],
    school: ['{who} behauptet: Auf der Wiese sind weniger Blumen. Stimmt das?', '{who} zeigt auf eine Wiese und sagt, dort sind weniger. Stimmt das?'],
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
  'M1:check': {
    little: ['Hat {who} recht mit dem Brett?', '{who} sagt: Das Brett reicht. Stimmt das?'],
    middle: ['{who} sagt: Das Brett reicht hinüber. Stimmt das?', 'Hat {who} recht mit dem Brett?'],
    big: ['{who} ist sich sicher: Das Brett reicht. Stimmt das?', 'Schau dir das Brett und den Graben an. Hat {who} recht?'],
    school: ['{who} sagt, das Brett reicht über den Graben. Stimmt das?', 'Vergleich das Brett mit dem Graben. Hat {who} recht?'],
  },
};
