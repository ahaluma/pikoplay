// Die eigenen Fragen beim Backen, auf Deutsch. Aus Eulentour (saetze.js: b.holst, b.nochKarton, b.reichen,
// b.fehlen, b.zusammen, b.liegenNoch, ze.anders, b.wasSchwerer; vorschule-saetze.js: vs.h3.erster,
// vs.naechstes), wo sie zu den Regeln passen; sonst auf Deutsch geschrieben.
export default {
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
  'N13:recognize': {
    little: ['Wie viele {things} sind das?', 'Schau schnell. Wie viele {things} siehst du?'],
    middle: ['Schau auf die Reihen. Wie viele {things} sind das?', 'Wie viele {things} siehst du in den Reihen?'],
    big: ['Schau dir die Reihen genau an. Wie viele {things} sind das?', 'Die {things} stehen in Reihen. Wie viele sind das?'],
    school: ['Schau auf die Reihen, ohne zu zählen. Wie viele {things} sind das?', 'Die {things} stehen in Reihen. Wie viele sind es zusammen?'],
  },
  'M6:predict': {
    little: ['Die Eier kommen zuerst. Was kommt dann?', 'Zuerst holen wir die Eier. Und was dann?'],
    middle: ['Die Eier holen wir zuerst. Was kommt als Nächstes?', 'Zuerst die Eier. Was machen wir als Nächstes?'],
    big: ['Die Eier holen wir zuerst. Was machen wir als Nächstes?', 'Zuerst kommen die Eier. Welcher Schritt kommt dann?'],
    school: ['Zuerst holen wir die Eier. Welcher Schritt kommt danach?', 'Die Eier holen wir zuerst. Was machen wir als Nächstes?'],
  },
  'N5:do': {
    little: ['Holst du {n} {things} raus?', 'Hol bitte {n} {things} raus.'],
    middle: ['Holst du {n} {things} aus dem Karton?', 'Wir brauchen {n} {things}. Holst du sie raus?'],
    big: ['Das Rezept braucht {n} {things}. Holst du sie aus dem Karton?', 'Holst du für uns {n} {things} aus dem Karton?'],
    school: ['Das Rezept braucht {n} {things}. Holst du sie heraus?', 'Holst du genau {n} {things} aus dem Karton?'],
  },
  'N6:recognize': {
    little: ['Wie viele {things} sind noch drin?', 'Wie viele {things} sind noch da?'],
    middle: ['Wie viele {things} sind noch im Karton?', 'Schau in den Karton. Wie viele {things} sind noch drin?'],
    big: ['Schau dir den Karton genau an. Wie viele {things} sind noch drin?', 'Wie viele {things} sind jetzt noch im Karton?'],
    school: ['Schau genau in den Karton. Wie viele {things} sind noch drin?', 'Ein paar {things} sind weg. Wie viele sind noch im Karton?'],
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
  'N16:apply': {
    little: ['Wir haben {m} {things}, und {k} kommen dazu. Wie viele sind es zusammen?', 'Da kommen {k} {things} dazu. Wie viele sind es jetzt?'],
    middle: ['{m} {things} und {k} dazu. Wie viele sind es zusammen?', 'Wir hatten {m}, und {k} kommen dazu. Wie viele sind es jetzt?'],
    big: ['Wir hatten {m} {things}, und {k} kommen aus dem Kühlschrank dazu. Wie viele sind es jetzt?', 'Hier sind {m} {things} und {k} dazu. Wie viele sind es zusammen?'],
    school: ['Wir hatten {m} {things}, dann kamen {k} dazu. Wie viele sind es zusammen?', 'Aus dem neuen Karton kommen {k} {things} dazu. Wie viele sind es jetzt zusammen?'],
  },
  'N17:apply': {
    little: ['{k} {things} sind in der Schüssel. Wie viele liegen noch da?', '{k} sind aufgeschlagen. Wie viele {things} liegen noch da?'],
    middle: ['{k} sind in der Schüssel. Wie viele {things} liegen noch da?', '{n} {things} waren da. {k} sind in der Schüssel. Wie viele liegen noch da?'],
    big: ['Es waren {n} {things}, und {k} sind in der Schüssel. Wie viele liegen noch da?', '{who} hat {k} von den {n} {things} aufgeschlagen. Wie viele liegen noch da?'],
    school: ['Von den {n} {things} sind schon {k} in der Schüssel. Wie viele liegen noch da?', 'Es waren {n} {things}. {k} sind aufgeschlagen. Wie viele liegen noch auf dem Tisch?'],
  },
  'N14:do': {
    little: ['Hol die {n} {things} auf eine andere Art heraus.', 'Wir brauchen {n} {things} aus zwei Kartons. Geht es auch anders?'],
    middle: ['Holst du {n} {things} anders aus den Kartons?', 'Nimm die {n} {things} anders aus den zwei Kartons.'],
    big: ['Holst du die {n} {things} anders aus den zwei Kartons?', 'Finde eine andere Art, {n} {things} aus den zwei Kartons zu holen.'],
    school: ['Holst du die {n} {things} auf eine andere Art aus den zwei Kartons?', 'Finde eine andere Art, {n} {things} aus den beiden Kartons zu holen.'],
  },
  'M3:recognize': {
    little: ['Was ist schwerer, der Karton oder das Rezept?', 'Eierkarton oder Rezept? Was ist schwerer zu tragen?'],
    middle: ['Was ist schwerer zu tragen, der Karton oder das Rezept?', 'Schau Karton und Rezept an. Was ist schwerer zu tragen?'],
    big: ['Der Eierkarton oder das Rezept: Was ist schwerer zu tragen?', 'Schau dir Karton und Rezept an. Was ist schwerer zu tragen?'],
    school: ['Denk an den Eierkarton und das Rezept. Was ist schwerer zu tragen?', 'Was von beiden ist schwerer zu tragen, der Eierkarton oder das Rezept?'],
  },
  // Ein Ei mehr aus dem neuen Karton, ein Ei aufgeschlagen: erst eins, später mehr (N16, N17 oben).
  'N9-more:recognize': {
    little: ['Wir haben {m} {things}, und eins kommt dazu. Wie viele sind es zusammen?', 'Da kommt noch ein Ei dazu. Wie viele sind es jetzt?'],
    middle: ['{m} {things} und eins dazu. Wie viele sind es zusammen?', 'Wir hatten {m}, und eins kommt dazu. Wie viele sind es jetzt?'],
    big: ['Wir hatten {m} {things}, und eins kommt aus dem Kühlschrank dazu. Wie viele sind es jetzt?', 'Hier sind {m} {things} und eins dazu. Wie viele sind es zusammen?'],
    school: ['Wir hatten {m} {things}, dann kam eins dazu. Wie viele sind es zusammen?', 'Aus dem neuen Karton kommt ein Ei dazu. Wie viele sind es jetzt zusammen?'],
  },
  'N9-fewer:recognize': {
    little: ['Ein Ei ist in der Schüssel. Wie viele {things} liegen noch da?', 'Ein Ei ist aufgeschlagen. Wie viele {things} liegen noch da?'],
    middle: ['Eins ist in der Schüssel. Wie viele {things} liegen noch da?', '{n} {things} waren da. Eins ist in der Schüssel. Wie viele liegen noch da?'],
    big: ['Es waren {n} {things}, und eins ist in der Schüssel. Wie viele liegen noch da?', '{who} hat eins von den {n} {things} aufgeschlagen. Wie viele liegen noch da?'],
    school: ['Von den {n} {things} ist schon eins in der Schüssel. Wie viele liegen noch da?', 'Es waren {n} {things}. Eins ist aufgeschlagen. Wie viele liegen noch auf dem Tisch?'],
  },
};
