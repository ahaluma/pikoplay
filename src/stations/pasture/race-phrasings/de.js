// Die eigenen Fragen des Wettrennens, auf Deutsch: Der Gast zählt bis zum letzten Stein und bleibt hängen, oder er
// zählt die ganze Reihe und fragt, ob es stimmt.
export default {
  'N3:do': {
    little: ['Wie geht es weiter?', 'Und dann? Welche Zahl kommt jetzt?'],
    middle: ['Wie geht es weiter? Welche Zahl kommt jetzt?', 'Das Zählen ist stecken geblieben. Wie geht es weiter?'],
    big: ['Wir zählen bis {n}. Welche Zahl kommt jetzt?', 'Bis {n} soll es gehen. Welche Zahl kommt als Nächstes?'],
    school: ['Wir zählen bis {n}, und beim letzten Stein heißt es los. Welche Zahl kommt jetzt?', 'Vor der {n} ist das Zählen stecken geblieben. Welche Zahl kommt als Nächstes?'],
  },
  'N3:check': {
    little: ['{who} hat gezählt. Stimmt das?', 'Hat {who} richtig gezählt?'],
    middle: ['{who} hat bis {n} gezählt. Stimmt das?', 'Hat {who} richtig gezählt?'],
    big: ['{who} hat bis {n} gezählt. Waren die Zahlen in der richtigen Reihe?', 'Hat {who} bis {n} richtig gezählt?'],
    school: ['{who} hat bis {n} gezählt. Waren alle Zahlen da, in der richtigen Reihe?', 'Hat {who} die Zahlen bis {n} in der richtigen Reihe gesagt?'],
  },
};
