// Die eigenen Formulierungen der Treppe, auf Deutsch: die Stufen, die Klötze, die Plattform. Eulentour hat keine
// Treppe; die Sätze sind direkt auf Deutsch geschrieben (docs/languages.md), das Ordnen nach Eulentour G2.
export default {
  'M2:do': {
    little: ['Erst klein, dann groß. Stell die Stufen auf.', 'Stellst du die Stufen von klein nach groß auf?'],
    middle: ['Stellst du die Stufen auf, von klein nach groß?', 'Stell die Stufen der Größe nach auf.'],
    big: ['Stellst du die Stufen der Größe nach auf?', 'Stell die Stufen in eine Reihe, von der kleinsten bis zur größten.'],
    school: ['Stellst du die Stufen der Größe nach auf, von der kleinsten bis zur größten?', 'Bau die Treppe wieder auf: die Stufen der Größe nach, die kleinste vorne.'],
  },
  'M2:recognize': {
    little: ['Welche Stufe kommt hierhin?', 'Welche Stufe passt an diese Stelle?'],
    middle: ['Welche Stufe kommt als nächste?', 'Schau dir die Stufen an. Welche kommt hierhin?'],
    big: ['Schau dir die Stufen genau an. Welche kommt als nächste?', 'Von klein nach groß: Welche Stufe kommt hierhin?'],
    school: ['Die Stufen gehen von klein nach groß. Welche kommt als nächste?', 'Schau dir die Treppe an. Welche Stufe gehört an diese Stelle?'],
  },
  'M1:check': {
    little: ['{who} sagt: Die Stufe ist höher. Stimmt das?', '{who} meint, diese Stufe ist höher. Stimmt das?'],
    middle: ['{who} sagt: Die ist höher. Stimmt das?', 'Hat {who} recht mit den Stufen?'],
    big: ['{who} ist sich sicher: Die ist höher. Stimmt das?', 'Schau dir beide Stufen an. Hat {who} recht?'],
    school: ['{who} sagt: {@a}Diese Stufe ist höher als {@b}die da. Stimmt das?', 'Schau dir beide Stufen genau an. Hat {who} recht?'],
  },
  'N9-more:predict': {
    little: ['{@it}Die hier hat {n} Klötze. Die nächste hat einen mehr. Wie viele Klötze hat sie?', 'Hier sind {n} Klötze. Die nächste Stufe hat einen mehr. Wie viele sind das?'],
    middle: ['Diese Stufe hat {n} Klötze. Die nächste hat einen mehr. Wie viele braucht sie?', 'Die nächste Stufe hat einen Klotz mehr als {@it}die hier. Wie viele Klötze sind das?'],
    big: ['Diese Stufe hat {n} Klötze. Die nächste hat einen mehr. Wie viele Klötze braucht sie?', 'Hier sind {n} Klötze. Die Stufe danach hat einen mehr. Wie viele braucht sie?'],
    school: ['Diese Stufe hat {n} Klötze, die nächste hat einen mehr. Wie viele Klötze braucht sie?', 'Denk voraus: hier {n} Klötze, auf der nächsten Stufe einer mehr. Wie viele sind das?'],
  },
  'N15:recognize': {
    little: ['Sie braucht {n} Klötze. Sie hat {m}. Wie viele fehlen?', 'Die Stufe braucht {n}. Sie hat {m}. Wie viele fehlen?'],
    middle: ['Die Stufe braucht {n} Klötze. Sie hat {m}. Wie viele fehlen?', 'Die Stufe braucht {n} Klötze und hat {m}. Wie viele fehlen noch?'],
    big: ['Die Stufe braucht {n} Klötze, hat aber nur {m}. Wie viele fehlen?', 'Schau dir die Stufe an: Sie braucht {n} und hat {m}. Wie viele fehlen?'],
    school: ['Die Stufe braucht {n} Klötze, hat aber nur {m}. Wie viele Klötze fehlen noch?', 'Die oberste Stufe soll {n} Klötze haben. Sie hat {m}. Wie viele fehlen?'],
  },
  'N6:recognize': {
    little: ['Wie viele Stufen hat die Treppe?', 'Wie viele Stufen sind es bis nach oben?'],
    middle: ['Wie viele Stufen sind es bis zur Plattform?', 'Schau dir die Treppe an. Wie viele Stufen hat sie?'],
    big: ['Schau dir die Treppe an. Wie viele Stufen sind es bis zur Plattform?', 'Wie viele Stufen steigen wir bis zur Plattform hinauf?'],
    school: ['Schau dir die ganze Treppe an. Wie viele Stufen führen zur Plattform hinauf?', 'Wie viele Stufen müssen wir bis zur Plattform hinaufsteigen?'],
  },
  'M2:check': {
    little: ['{who} hat die Treppe gebaut. Passt das?', '{who} ist fertig. Passt die Treppe?'],
    middle: ['{who} hat die {things} geordnet. Passt die Treppe?', '{who} sagt: Meine Treppe ist geordnet. Stimmt das?'],
    big: ['{who} hat die {things} der Höhe nach geordnet. Passt die Treppe?', '{who} ist sich sicher: Die Treppe ist geordnet. Stimmt das?'],
    school: ['{who} behauptet: Die {things} stehen von der kleinsten zur größten. Stimmt das?', '{who} hat die {things} geordnet. Ist die Treppe ohne Fehler?'],
  },
};
