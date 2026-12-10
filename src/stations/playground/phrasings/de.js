// Die eigenen Fragen des Spielplatzes, auf Deutsch (content/lang/de/phrasings.js hat die gemeinsamen, die von
// Enten und einer Reihe Schwimmender sprechen): die Reihe an der Rutsche, die Kinder darin. Aus Eulentour
// (js/stationen/spielplatz/saetze.js: r.vorne, r.gleich, r.wieJetzt, r.wieNoch, r.wievielte), wo es passt.
export default {
  'S2:check': {
    little: ['{who} sagt, wer wo steht. Stimmt das?', 'Wer steht wo? {who} sagt es. Stimmt das?'],
    middle: ['{who} sagt, wer wo in der Reihe steht. Stimmt das?', '{who} hat gesagt, wer wo in der Reihe steht. Stimmt das?'],
    big: ['{who} hat sich die Reihe angeschaut und gesagt, wer wo steht. Stimmt das?', '{who} ist sich sicher, wer wo in der Reihe steht. Stimmt das?'],
    school: ['{who} behauptet zu wissen, wer wo in der Reihe steht. Stimmt das?', '{who} hat die Reihe entlanggeschaut und gesagt, wer wo steht. Stimmt das?'],
  },
  'N11:check': {
    little: ['{who} nennt die Stelle. Stimmt das?', '{who} sagt, an welcher Stelle das ist. Stimmt das?'],
    middle: ['{who} sagt, welche Stelle das ist. Stimmt das?', '{who} nennt die Stelle in der Reihe. Stimmt das?'],
    big: ['{who} nennt die Stelle in der Reihe. Stimmt das?', '{who} ist sich bei der Stelle in der Reihe sicher. Stimmt das?'],
    school: ['{who} nennt eine Stelle in der Reihe. Stimmt die Stelle?', '{who} behauptet, die Stelle in der Reihe zu kennen. Stimmt das?'],
  },
  'N11:recognize': {
    little: ['Wer ist Erster in der Reihe?', 'Wer steht ganz oben als Erster?'],
    middle: ['Wer ist der Erste in der Reihe?', 'Schau ganz nach oben. Wer ist der Erste?'],
    big: ['Alle warten in einer Reihe. Wer ist der Erste?', 'Schau, wo die Reihe anfängt. Wer ist der Erste?'],
    school: ['Alle warten in einer Reihe die Treppe hinauf. Wer ist der Erste?', 'Schau, wo die Reihe oben auf der Treppe anfängt. Wer ist der Erste?'],
  },
};

export const MOVE_UP = {
  // Alle rutschen der Reihe nach, von oben: Wer rutscht als Zweiter, als Dritter …? ({place}: „Zweiter")
  'N11:recognize': {
    little: ['Zähl von oben. Wer rutscht als {place}?', 'Fang oben an. Wer rutscht als {place}?'],
    middle: ['Wir rutschen der Reihe nach, von oben. Wer rutscht als {place}?', 'Von oben gezählt: Wer rutscht als {place}?'],
    big: ['Alle rutschen nacheinander, von oben her. Wer rutscht als {place}?', 'Zähl von oben in der Reihe. Wer rutscht als {place}?'],
    school: ['Wir rutschen alle der Reihe nach, oben fängt es an. Wer rutscht als {place}?', 'Von oben auf der Treppe gezählt: Wer rutscht als {place}?'],
  },
};




// Erst kommt eins dazu oder geht eins weg, später mehrere (N16:apply, N17:apply oben).
export const COME_ONE = {
  'N9-more:recognize': {
    little: ['{m} {things} warten. Da kommt eins mehr. Wie viele sind es jetzt?', '{m} {things} warten, und eins kommt dazu. Wie viele sind es jetzt?'],
    middle: ['{m} {things} warten, und eins mehr kommt dazu. Wie viele warten jetzt?', '{m} {things} stehen in der Reihe. Eins mehr kommt. Wie viele sind es jetzt?'],
    big: ['{m} {things} warten, dann kommt eins mehr dazu. Wie viele warten jetzt?', 'In der Reihe waren {m} {things}, und eins mehr kommt. Wie viele sind es jetzt?'],
    school: ['{m} {things} warten an der Rutsche. Dann kommt eins mehr dazu. Wie viele warten jetzt?', 'In der Reihe stehen {m} {things}. Dann kommt noch eins mehr dazu. Wie viele warten jetzt?'],
  },
};
export const GO_ONE = {
  'N9-fewer:recognize': {
    little: ['{n} {things} warten. Eins geht heim. Wie viele warten noch?', 'Ein Kind geht nach Hause. Wie viele warten noch?'],
    middle: ['{n} {things} haben gewartet, und eins geht nach Hause. Wie viele warten noch?', '{n} {things} waren in der Reihe. Eins geht heim. Wie viele warten noch?'],
    big: ['Es warteten {n} {things}, dann geht eins nach Hause. Wie viele warten noch?', '{n} {things} standen in der Reihe, und eins geht heim. Wie viele warten noch?'],
    school: ['{n} {things} haben an der Rutsche gewartet. Dann geht eins nach Hause. Wie viele warten noch?', 'In der Reihe standen {n} {things}. Eins geht heim. Wie viele warten noch?'],
  },
};

// Station 8c: Jeder in der Reihe braucht eine Matte.
export const COUNT = {
  'N6:recognize': {
    little: ['Alle in der Reihe brauchen eine Matte. Wie viele Kinder stehen da?', 'Wie viele Kinder stehen in der Reihe? Alle brauchen eine Matte.'],
    middle: ['Alle in der Reihe brauchen eine Matte. Wie viele Kinder stehen in der Reihe?', 'Schau die Reihe an. Wie viele Kinder warten da?'],
    big: ['Die ganze Reihe braucht Matten. Wie viele Kinder warten?', 'Zähl die Reihe, alle zusammen. Wie viele Kinder sind es?'],
    school: ['Für die ganze Reihe müssen Matten bereitliegen. Wie viele Kinder warten?', 'Alle zusammen: Wie viele Kinder stehen in der Reihe?'],
  },
};

// Matten für die Reihe als Leiter (8c): das Kind legt die Matten neben die Kiste; der Gast fragt, ob es reicht;
// die Kinder zusammen zählen, wenn es nicht gepasst hat.
export const MATS = {
  'N8-same:apply': {
    little: ['Jedes Kind in der Reihe braucht eine Matte. Leg für jedes eine hin.', 'Für jedes Kind eine Matte. Leg die Matten neben die Kiste.'],
    middle: ['Jedes Kind in der Reihe braucht eine Matte. Leg für jedes eine hin.', 'Alle rutschen auf einer Matte, jedes Kind auf einer. Legst du die Matten neben die Kiste?'],
    big: ['Leg Matten neben die Kiste, für jedes Kind in der Reihe eine.', 'Jedes Kind in der Reihe bekommt genau eine Matte. Legst du die Matten neben die Kiste?'],
    school: ['Leg die Matten neben die Kiste: Jedes Kind in der Reihe soll genau eine bekommen.', 'Jedes Kind soll genau eine Matte haben, sonst gibt es Streit. Legst du die Matten neben die Kiste?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Das reicht. Stimmt das?', '{who} meint, die Matten reichen. Stimmt das?'],
    middle: ['{who} sagt: Die Matten reichen für die ganze Reihe. Stimmt das?', '{who} meint, das reicht für alle. Stimmt das?'],
    big: ['{who} schaut die Matten an und sagt: Das reicht. Stimmt das?', '{who} ist sicher, die Matten reichen für alle Kinder. Stimmt das?'],
    school: ['{who} behauptet, die Matten neben der Kiste reichen für die ganze Reihe. Stimmt das?', '{who} sagt, es liegen genug Matten für alle Kinder da. Stimmt das?'],
  },
  'N4:do': {
    little: ['Zählen wir die Kinder zusammen, jedes einmal? Ich zähle mit.', 'Zähl die Kinder, jedes nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die Kinder zusammen, jedes einmal? Ich zähle mit.', 'Zähl die Kinder, jedes nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die Kinder zusammen, jedes einmal? Du zählst, ich zähle mit.', 'Zähl die Kinder, jedes nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Kinder der Reihe nach, jedes genau einmal. Ich zähle mit.', 'Zählen wir die Kinder zusammen? Jedes genau einmal, ich zähle mit.'],
  },
};
