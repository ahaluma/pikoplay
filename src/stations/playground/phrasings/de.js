// Die eigenen Fragen des Spielplatzes, auf Deutsch (content/lang/de/phrasings.js hat die gemeinsamen, die von
// Enten und einer Reihe Schwimmender sprechen): die Reihe an der Rutsche, die Kinder darin. Aus Eulentour
// (js/stationen/spielplatz/saetze.js: r.vorne, r.gleich, r.wieJetzt, r.wieNoch, r.wievielte), wo es passt.
export default {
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

// Noch ein Kind kommt (8c, die Hauptaufgabe seit 10. Dezember 2026): Wie viele Matten brauchen wir dann? Oder der
// Gast sagt, wie viele. Darunter: Wie viele warten jetzt (COUNT), und die Kinder zusammen zählen.
export const ONE_MORE = {
  'N9-more:predict': {
    little: ['{n} Kinder warten. Gleich kommt noch eins dazu. Wie viele Matten brauchen wir dann?', 'Gleich kommt noch ein Kind dazu. Wie viele Matten brauchen wir dann?'],
    middle: ['{n} Kinder haben eine Matte. Gleich kommt eins dazu. Wie viele Matten brauchen wir dann?', '{n} Kinder warten, und eins kommt noch dazu. Wie viele Matten brauchen wir?'],
    big: ['{n} Kinder warten mit ihren Matten, und eins kommt noch dazu. Wie viele Matten brauchen wir dann?', 'Zu den {n} Kindern kommt gleich eins dazu. Wie viele Matten brauchen wir dann?'],
    school: ['{n} Kinder warten an der Rutsche, und gleich kommt noch eins dazu. Wie viele Matten brauchen wir insgesamt?', 'Denk voraus: {n} Kinder und eins dazu. Wie viele Matten sind das?'],
  },
  'N9-more:check': {
    little: ['{n} warten, und eins kommt dazu. {who} sagt: {m} Matten. Stimmt das?', 'Eins kommt dazu. {who} sagt: {m} Matten. Stimmt das?'],
    middle: ['{n} warten, und eins kommt dazu. {who} sagt: {m} Matten. Stimmt das?', 'Zu den {n} kommt eins dazu. {who} sagt: {m} Matten. Stimmt das?'],
    big: ['{n} Kinder warten, und eins kommt dazu. {who} sagt: Wir brauchen {m} Matten. Stimmt das?', '{who} rechnet: {n} Kinder und eins dazu brauchen {m} Matten. Stimmt das?'],
    school: ['Zu den {n} Kindern kommt eins dazu. {who} sagt: Wir brauchen {m} Matten. Stimmt das?', '{who} behauptet: {n} Kinder und eins dazu brauchen {m} Matten. Stimmt das?'],
  },
  'N4:do': {
    little: ['Zählen wir die Kinder zusammen, jedes einmal? Ich zähle mit.', 'Zähl die Kinder, jedes nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die Kinder zusammen, jedes einmal? Ich zähle mit.', 'Zähl die Kinder, jedes nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die Kinder zusammen, jedes einmal? Du zählst, ich zähle mit.', 'Zähl die Kinder, jedes nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Kinder der Reihe nach, jedes genau einmal. Ich zähle mit.', 'Zählen wir die Kinder zusammen? Jedes genau einmal, ich zähle mit.'],
  },
};
