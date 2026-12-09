// Die eigenen Fragen am Eiswagen, auf Deutsch: die Schlange am Wagen, die Kette des Verkäufers, die Kugeln. Aus
// Eulentour (saetze.js: e.letzter, e.vorUns, e.naechste, e.legstDu, e.wo, e.fuer, e.wieViele), wo sie zu den
// Regeln passen; sonst auf Deutsch geschrieben.
export default {
  'N12:do': {
    little: ['Verteil die {things}. Alle gleich viele.', 'Alle sollen gleich viele {things} haben.'],
    middle: ['Verteilst du die {things}? Alle sollen gleich viele bekommen.', 'Teil die {things} aus, alle bekommen gleich viele.'],
    big: ['Verteilst du die {things}? Wir sollen alle gleich viele bekommen.', 'Teil die {things} so aus, dass alle gleich viele haben.'],
    school: ['Verteil die {things} gerecht, sodass alle gleich viele bekommen.', 'Teilst du die {things} so aus, dass wir alle gleich viele haben?'],
  },
  'N19:recognize': {
    little: ['Wie viele {things} hast du mehr als {who}?', 'Du hast mehr {things} als {who}. Wie viele mehr?'],
    middle: ['Wie viele {things} hast du mehr als {who}?', 'Schau deine {things} und die von {who.dat} an. Wie viele hast du mehr?'],
    big: ['Vergleiche deine {things} mit denen von {who.dat}. Wie viele hast du mehr?', 'Wie viele {things} hast du mehr, als {who} hat?'],
    school: ['Vergleiche deine {things} mit denen von {who.dat}. Wie viele hast du mehr?', 'Du und {who} habt beide {things}. Wie viele hast du mehr?'],
  },
  'N11:recognize': {
    little: ['Wer ist der Letzte?', 'Wer steht ganz hinten?'],
    middle: ['Wer ist der Letzte in der Schlange?', 'Schau die Schlange an. Wer steht ganz hinten?'],
    big: ['Wer steht ganz hinten in der Schlange?', 'Die Kinder stehen für ein Eis an. Wer ist der Letzte in der Schlange?'],
    school: ['Am Ende der Schlange, weit weg vom Wagen: Wer steht dort?', 'Alle stehen für ein Eis an. Wer ist der Letzte in der Schlange?'],
  },
  'N6:recognize': {
    little: ['Wie viele stehen vor uns?', 'Wie viele sind vor uns?'],
    middle: ['Wie viele stehen vor uns?', 'Bis zum Wagen: Wie viele stehen vor uns?'],
    big: ['Schau nach vorne zum Wagen. Wie viele stehen vor uns?', 'Wie viele {things} stehen noch vor uns?'],
    school: ['Schau die Schlange entlang bis zum Wagen. Wie viele stehen vor uns?', 'Wie viele {things} warten noch vor uns?'],
  },
  'P3:predict': {
    little: ['Welcher Ring kommt als nächster?', 'Und welcher Ring kommt jetzt?'],
    middle: ['Welcher Ring kommt als nächster?', 'Schau die Kette an. Welcher Ring kommt jetzt?'],
    big: ['Die Kette geht immer gleich weiter. Welcher Ring kommt als nächster?', 'Sieh dir die Farben an. Welcher Ring kommt jetzt?'],
    school: ['Achte darauf, wie die Farben der Kette gehen. Welcher Ring kommt als nächster?', 'Die Kette geht immer gleich weiter. Welcher Ring kommt ans Ende?'],
  },
  'P5:predict': {
    little: ['Welcher Ring kommt als nächster?', 'Und welcher Ring kommt jetzt?'],
    middle: ['Welcher Ring kommt als nächster?', 'Schau die Kette an. Welcher Ring kommt jetzt?'],
    big: ['Die Kette geht immer gleich weiter. Welcher Ring kommt als nächster?', 'Sieh dir die Farben an. Welcher Ring kommt jetzt?'],
    school: ['Achte darauf, wie die Farben der Kette gehen. Welcher Ring kommt als nächster?', 'Die Kette geht immer gleich weiter. Welcher Ring kommt ans Ende?'],
  },
  'P4:do': {
    little: ['Welcher Ring kommt in die Lücke?', 'Da ist eine Lücke. Welcher Ring passt hinein?'],
    middle: ['Legst du den passenden Ring in die Lücke?', 'In der Kette ist eine Lücke. Welcher Ring passt?'],
    big: ['Schau die Kette an. Legst du den passenden Ring in die Lücke?', 'In der Kette ist eine Lücke. Welcher Ring passt hinein?'],
    school: ['Achte darauf, wie die Kette geht. Welcher Ring gehört in die Lücke?', 'In der Kette ist eine Lücke. Legst du den passenden Ring hinein?'],
  },
  'P4:recognize': {
    little: ['Ein Ring ist falsch. Welcher ist es?', 'Welcher Ring ist falsch?'],
    middle: ['Die Kette sieht komisch aus. Welcher Ring ist vertauscht?', 'Ein Ring ist falsch. Welcher ist es?'],
    big: ['Sieh dir die Kette genau an. Welcher Ring ist vertauscht?', 'Ein Ring hängt an der falschen Stelle. Welcher ist es?'],
    school: ['Achte darauf, wie die Kette geht. Welcher Ring hängt an der falschen Stelle?', 'Die Kette sieht komisch aus. Welcher Ring ist vertauscht?'],
  },
  'N12:apply': {
    little: ['Wir sind {k} und haben {n} Kugeln. Wie viele bekommt jeder?', 'Wie viele Kugeln bekommt jeder?'],
    middle: ['{n} Kugeln für {k} von uns. Wie viele bekommt jeder?', 'Wir sind {k} und haben {n} Kugeln. Wie viele Kugeln bekommt jeder?'],
    big: ['{k} von uns teilen sich {n} Kugeln. Wie viele bekommt jeder?', 'Es gibt {n} Kugeln für {k}. Wie viele Kugeln bekommt jeder?'],
    school: ['{k} von uns teilen sich {n} Kugeln gerecht. Wie viele bekommt jeder?', 'Wenn {k} sich {n} Kugeln gerecht teilen, wie viele bekommt jeder?'],
  },
};
