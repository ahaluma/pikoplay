// Die eigenen Fragen beim Spielen im Baumhaus, auf Deutsch. Eulentours Fragen (js/stationen/baumhaus/saetze.js:
// ku.noch, d.legst, d.fehlen), wo sie zu den Regeln passen. Zwei Fragen haben denselben Typ (wie viele fehlen):
// beim Automaten (game) und danach in der Bahn (left).
export const machine = {
  'N15:recognize': {
    little: ['Wie viele Perlen habe ich versteckt?', 'Wie viele sind in meinem Beutel?'],
    middle: ['Wie viele Perlen habe ich versteckt?', 'Schau die Kette an. Wie viele habe ich versteckt?'],
    big: ['An der Kette waren {n}. Wie viele habe ich versteckt?', 'Schau die leeren Plätze an. Wie viele Perlen habe ich versteckt?'],
    school: ['An der Kette waren genau {n} Perlen. Wie viele habe ich versteckt?', 'Schau die leeren Plätze an der Kette an. Wie viele sind in meinem Beutel?'],
  },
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
  'N8-more:recognize': {
    little: ['Wer hat mehr Paare?', 'Wer hat mehr gefunden?'],
    middle: ['Wer hat mehr Paare?', 'Schau die Reihen an. Wer hat mehr Paare?'],
    big: ['Schau die beiden Reihen an. Wer hat mehr Paare?', 'Wer hat mehr Paare, du oder ich?'],
    school: ['Vergleich die beiden Reihen. Wer hat mehr Paare?', 'Wer hat mehr Paare gefunden, du oder ich?'],
  },
  'N19:recognize': {
    little: ['Wie viele Paare sind es mehr?', 'Wie viele Paare mehr?'],
    middle: ['Wie viele Paare sind es mehr?', 'Schau die Reihen an. Wie viele Paare mehr?'],
    big: ['Schau, wo die kürzere Reihe aufhört. Wie viele Paare mehr?', 'Wie viele Paare sind es in der langen Reihe mehr?'],
    school: ['Schau, wo die kürzere Reihe aufhört. Wie viele Paare sind es mehr?', 'Vergleich die Reihen. Wie viele Paare hat die lange mehr?'],
  },
  'N5:do': {
    little: ['Legst du {n} Kugeln hinein?', '{n} Kugeln in die Bahn, bitte.'],
    middle: ['Legst du {n} Kugeln hinein?', 'Legst du {n} Kugeln in die Bahn?'],
    big: ['Legst du genau {n} Kugeln in die Bahn?', 'Nimm deine Kugeln. Legst du {n} hinein?'],
    school: ['Legst du genau {n} von deinen Kugeln in die Bahn?', 'Nimm deine Kugeln. Legst du genau {n} hinein?'],
  },
};
