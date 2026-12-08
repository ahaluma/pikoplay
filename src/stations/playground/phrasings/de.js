// Die eigenen Fragen des Spielplatzes, auf Deutsch (content/lang/de/phrasings.js hat die gemeinsamen, die von
// Enten und einer Reihe Schwimmender sprechen): die Reihe an der Rutsche, die Kinder darin. Aus Eulentour
// (js/stationen/spielplatz/saetze.js: r.vorne, r.gleich, r.wieJetzt, r.wieNoch, r.wievielte), wo es passt.
export default {
  'N11:recognize': {
    little: ['Wer ist der Erste?', 'Wer steht als Erster an?'],
    middle: ['Wer ist der Erste in der Reihe?', 'Schau zur Leiter. Wer ist der Erste?'],
    big: ['Alle warten in einer Reihe. Wer ist der Erste?', 'Schau, wo die Reihe anfängt. Wer ist der Erste?'],
    school: ['Alle warten in einer Reihe bis zur Leiter. Wer ist der Erste?', 'Schau, wo die Reihe an der Leiter anfängt. Wer ist der Erste?'],
  },
  'N7:recognize': {
    little: ['Jetzt eng beisammen. Mehr, weniger oder gleich viele?', 'Sie sind näher gerückt. Mehr, weniger oder gleich viele?'],
    middle: ['Sie sind zusammengerückt. Sind es mehr, weniger oder gleich viele?', 'Die Reihe ist jetzt kurz. Sind es mehr, weniger oder gleich viele?'],
    big: ['Alle sind näher zusammengerückt. Sind es jetzt mehr, weniger oder gleich viele?', 'Die Lücken sind weg. Sind es mehr, weniger oder gleich viele {things}?'],
    school: ['Die {things} sind eng zusammengerückt. Sind es dadurch mehr, weniger oder gleich viele?', 'Die Reihe ist jetzt kürzer. Sind es mehr, weniger oder gleich viele wie vorher?'],
  },
  'N16:apply': {
    little: ['{m} warten. {k} kommen dazu. Wie viele jetzt?', '{m} warten, {k} dazu. Wie viele jetzt?'],
    middle: ['{m} warten, und {k} kommen dazu. Wie viele warten jetzt?', '{m} {things} stehen in der Reihe. {k} kommen dazu. Wie viele jetzt?'],
    big: ['{m} {things} warten, dann kommen {k} dazu. Wie viele warten jetzt?', 'In der Reihe waren {m}, und {k} kommen dazu. Wie viele jetzt?'],
    school: ['{m} {things} warten an der Rutsche. Dann kommen {k} dazu. Wie viele warten jetzt?', 'In der Reihe stehen {m} {things}. Dann kommen {k} dazu. Wie viele warten jetzt?'],
  },
  'N17:apply': {
    little: ['{n} warten. {k} gehen heim. Wie viele noch?', '{k} gehen nach Hause. Wie viele warten noch?'],
    middle: ['{n} haben gewartet, und {k} gehen nach Hause. Wie viele warten noch?', '{n} {things} waren in der Reihe. {k} gehen heim. Wie viele warten noch?'],
    big: ['Es warteten {n} {things}, dann gehen {k} nach Hause. Wie viele warten noch?', '{n} standen in der Reihe, und {k} gehen heim. Wie viele warten noch?'],
    school: ['{n} {things} haben an der Rutsche gewartet. Dann gehen {k} nach Hause. Wie viele warten noch?', 'In der Reihe standen {n} {things}. {k} gehen heim. Wie viele warten noch?'],
  },
};

export const MOVE_UP = {
  'N11:recognize': {
    little: ['An welcher Stelle stehst du jetzt?', 'Wo stehst du in der Reihe?'],
    middle: ['Die Reihe ist weitergerückt. An welcher Stelle stehst du jetzt?', 'Zähl von der Leiter. An welcher Stelle stehst du jetzt?'],
    big: ['Ein paar sind schon gerutscht. An welcher Stelle stehst du jetzt?', 'Zähl von der Leiter her. An welcher Stelle stehst du jetzt?'],
    school: ['Die Reihe ist vorgerückt. Von der Leiter gezählt: An welcher Stelle stehst du?', 'Ein paar Kinder sind schon gerutscht. An welcher Stelle stehst du jetzt?'],
  },
};
