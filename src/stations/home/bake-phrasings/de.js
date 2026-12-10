// Die eigenen Fragen beim Backen, auf Deutsch. Aus Eulentour (saetze.js: b.holst, b.nochKarton, b.reichen,
// b.fehlen, b.zusammen, b.liegenNoch, ze.anders, b.wasSchwerer; vorschule-saetze.js: vs.h3.erster,
// vs.naechstes), wo sie zu den Regeln passen; sonst auf Deutsch geschrieben.
export default {
  'N8-same:apply': {
    little: ['Für jeden Punkt im Rezept ein Ei. Hol die Eier aus dem Karton.', 'Jeder Punkt im Rezept ist ein Ei. Hol sie aus dem Karton.'],
    middle: ['Für jeden Punkt im Rezept ein Ei. Hol die Eier aus dem Karton.', 'Jeder Punkt im Rezept ist ein Ei. Holst du die Eier aus dem Karton?'],
    big: ['Hol Eier aus dem Karton, für jeden Punkt im Rezept eins.', 'Für jeden Punkt im Rezept kommt genau ein Ei in den Teig. Holst du die Eier?'],
    school: ['Hol die Eier aus dem Karton: Für jeden Punkt im Rezept genau eins.', 'Der Kuchen wird nur, wenn für jeden Punkt genau ein Ei drin ist. Holst du die Eier aus dem Karton?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Die Eier reichen. Stimmt das?', '{who} meint, das sind genug Eier. Stimmt das?'],
    middle: ['{who} sagt: Die Eier reichen für das Rezept. Stimmt das?', '{who} meint, das sind genug Eier. Stimmt das?'],
    big: ['{who} schaut aufs Rezept und sagt: Die Eier reichen. Stimmt das?', '{who} ist sicher, die Eier reichen für das Rezept. Stimmt das?'],
    school: ['{who} behauptet, die Eier auf dem Tisch reichen genau für das Rezept. Stimmt das?', '{who} sagt, da liegen genug Eier für das Rezept. Stimmt das?'],
  },
  'N4:do': {
    little: ['Zählen wir die Punkte zusammen, jeden einmal? Ich zähle mit.', 'Zähl die Punkte im Rezept, jeden nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die Punkte zusammen, jeden einmal? Ich zähle mit.', 'Zähl die Punkte im Rezept, jeden nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die Punkte zusammen, jeden einmal? Du zählst, ich zähle mit.', 'Zähl die Punkte im Rezept, jeden nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Punkte im Rezept der Reihe nach, jeden genau einmal. Ich zähle mit.', 'Zählen wir die Punkte zusammen? Jeden genau einmal, ich zähle mit.'],
  },
  'N6:recognize': {
    little: ['Wie viele Punkte sind im Rezept?', 'Wie viele Punkte siehst du?'],
    middle: ['Wie viele Punkte sind im Rezept?', 'Schau aufs Rezept. Wie viele Punkte sind da?'],
    big: ['Schau dir das Rezept genau an. Wie viele Punkte sind da?', 'Wie viele Punkte hat das Rezept?'],
    school: ['Schau dir das Rezept genau an. Wie viele Punkte sind aufgemalt?', 'Im Rezept sind die Eier als Punkte gemalt. Wie viele Punkte sind es?'],
  },
  'M6:check': {
    little: ['{who} sagt die Reihenfolge. Stimmt das?', 'Stimmt die Reihenfolge von {who}?'],
    middle: ['{who} sagt diese Reihenfolge. Stimmt das?', 'Stimmt die Reihenfolge, die {who} sagt?'],
    big: ['{who} ist sich bei der Reihenfolge sicher. Stimmt das?', '{who} erklärt die Reihenfolge so. Stimmt das?'],
    school: ['{who} erklärt die Reihenfolge genau so. Stimmt das?', 'Stimmt die Reihenfolge so, wie {who} sie sagt?'],
  },
  'N20:apply': {
    little: ['Schau auf die Zahl. Wie viele {things} sind das?', 'Wie viele {things} brauchen wir?'],
    middle: ['Schau auf die Zahl. Wie viele {things} sind das?', 'Da steht eine Zahl. Wie viele {things} brauchen wir?'],
    big: ['Schau dir die Zahl genau an. Wie viele {things} brauchen wir?', 'Da steht eine Zahl drauf. Wie viele {things} sind das?'],
    school: ['Schau dir die Zahl darauf genau an. Wie viele {things} brauchen wir?', 'Die Zahl sagt uns etwas. Wie viele {things} brauchen wir?'],
  },
  'M6:predict': {
    little: ['Die Eier kommen zuerst. Was kommt dann?', 'Zuerst holen wir die Eier. Und was dann?'],
    middle: ['Die Eier holen wir zuerst. Was kommt als Nächstes?', 'Zuerst die Eier. Was machen wir als Nächstes?'],
    big: ['Die Eier holen wir zuerst. Was machen wir als Nächstes?', 'Zuerst kommen die Eier. Welcher Schritt kommt dann?'],
    school: ['Zuerst holen wir die Eier. Welcher Schritt kommt danach?', 'Die Eier holen wir zuerst. Was machen wir als Nächstes?'],
  },
  'N8-same:recognize': {
    little: ['Wir brauchen {n} {things}. Reichen die, die wir haben?', 'Reichen die {things}?'],
    middle: ['Das Rezept braucht {n}. Reichen die {things}?', 'Wir haben {m}, das Rezept braucht {n}. Reicht das?'],
    big: ['Das Rezept braucht {n}, und wir haben {m}. Reichen die {things}?', 'Wir haben {m} {things}. Das Rezept braucht {n}. Reicht das?'],
    school: ['Das Rezept braucht {n} {things}, und wir haben {m}. Reichen sie?', 'Wir haben {m} {things}, und das Rezept braucht {n}. Reicht das?'],
  },
  'N15:apply': {
    little: ['Wie viele {things} fehlen?', 'Wie viele {things} fehlen noch?'],
    middle: ['Das Rezept braucht {n}. Wie viele {things} fehlen?', 'Wir haben {m}. Wie viele {things} fehlen noch?'],
    big: ['Wir haben {m}, und das Rezept braucht {n}. Wie viele fehlen?', 'Das Rezept braucht {n} {things}. Wie viele fehlen noch?'],
    school: ['Wir haben {m} {things}, und das Rezept braucht {n}. Wie viele fehlen?', 'Das Rezept braucht {n} {things}, wir haben {m}. Wie viele fehlen noch?'],
  },
  // Ein Ei mehr aus dem neuen Karton, ein Ei aufgeschlagen: erst eins, später mehr (N16, N17 oben).
};
