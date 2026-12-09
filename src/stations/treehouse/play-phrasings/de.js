// Die eigenen Fragen beim Spielen im Baumhaus, auf Deutsch. Eulentours Fragen (js/stationen/baumhaus/saetze.js:
// ku.noch, d.legst, d.fehlen), wo sie zu den Regeln passen. Zwei Fragen haben denselben Typ (wie viele fehlen):
// beim Automaten (machine) und danach in der Bahn (left).
export const machine = {
  'N15:apply': {
    little: ['Wie viele Kugeln brauchst du noch?', 'Wie viele brauchst du noch?'],
    middle: ['Wie viele Kugeln brauchst du noch?', 'Du hast {m}. Wie viele brauchst du noch?'],
    big: ['Du brauchst {n} und hast {m}. Wie viele noch?', 'In deine Dose passen {n}. Wie viele brauchst du noch?'],
    school: ['Du brauchst {n} Kugeln und hast schon {m}. Wie viele noch?', 'In deine Dose passen {n}. Wie viele Kugeln brauchst du noch?'],
  },
};
export const left = {
  'N15:apply': {
    little: ['Wie viele Kugeln fehlen noch?', 'Wie viele fehlen noch?'],
    middle: ['Wie viele Kugeln fehlen noch?', 'Schau die Bahn an. Wie viele fehlen noch?'],
    big: ['In die Bahn passen {n}. Wie viele fehlen noch?', 'Schau die leeren Plätze an. Wie viele fehlen noch?'],
    school: ['In die Bahn passen genau {n}. Wie viele Kugeln fehlen noch?', 'Es liegen {m} in der Bahn. Wie viele fehlen noch bis {n}?'],
  },
};
export default {
  'N5:do': {
    little: ['Legst du {n} Kugeln hinein?', '{n} Kugeln in die Bahn, bitte.'],
    middle: ['Legst du {n} Kugeln hinein?', 'Legst du {n} Kugeln in die Bahn?'],
    big: ['Legst du genau {n} Kugeln in die Bahn?', 'Nimm deine Kugeln. Legst du {n} hinein?'],
    school: ['Legst du genau {n} von deinen Kugeln in die Bahn?', 'Nimm deine Kugeln. Legst du genau {n} hinein?'],
  },
};
