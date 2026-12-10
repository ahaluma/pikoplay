// Die eigenen Fragen beim Spielen im Baumhaus, auf Deutsch. Eulentours Fragen (js/stationen/baumhaus/saetze.js:
// ku.noch, d.legst, d.fehlen), wo sie zu den Regeln passen. Zwei Fragen haben denselben Typ (wie viele fehlen):
// beim Automaten (game) und danach in der Bahn (left).
export const machine = {
  'N2:recognize': {
    little: ['Wie viele Punkte zeigt der Würfel?', 'Wie viele Punkte sind auf dem Würfel?'],
    middle: ['Wie viele Punkte zeigt der Würfel?', 'Schau auf den Würfel. Wie viele Punkte?'],
    big: ['Wie viele Punkte hast du gewürfelt?', 'Schau auf den Würfel. Wie viele Punkte zeigt er?'],
    school: ['Wie viele Punkte hast du gewürfelt?', 'Ein Blick auf den Würfel: Wie viele Punkte?'],
  },
  'N15:recognize': {
    little: ['Wie viele Perlen habe ich versteckt?', 'Wie viele Perlen sind im Beutel?'],
    middle: ['Wie viele Perlen habe ich versteckt?', 'Schau die Kette an. Wie viele Perlen habe ich versteckt?'],
    big: ['An der Kette waren {n} Perlen. Wie viele habe ich versteckt?', 'Schau die leeren Plätze an. Wie viele Perlen habe ich versteckt?'],
    school: ['An der Kette waren genau {n} Perlen. Wie viele habe ich versteckt?', 'Schau die leeren Plätze an der Kette an. Wie viele Perlen sind im Beutel?'],
  },
  'N15:apply': {
    little: ['Wie viele Kugeln brauchst du noch?', 'Wie viele Kugeln noch, bis voll?'],
    middle: ['Wie viele Kugeln brauchst du noch?', 'Du hast {m} Kugeln. Wie viele brauchst du noch?'],
    big: ['Du brauchst {n} Kugeln und hast {m}. Wie viele noch?', 'In deine Dose passen {n} Kugeln. Wie viele brauchst du noch?'],
    school: ['Du brauchst {n} Kugeln und hast schon {m}. Wie viele noch?', 'In deine Dose passen {n}. Wie viele Kugeln brauchst du noch?'],
  },
};
export const left = {
  'N15:apply': {
    little: ['Wie viele Kugeln fehlen noch?', 'Wie viele Kugeln fehlen der Bahn?'],
    middle: ['Wie viele Kugeln fehlen noch?', 'Schau die Bahn an. Wie viele Kugeln fehlen noch?'],
    big: ['In die Bahn passen {n} Kugeln. Wie viele fehlen noch?', 'Schau die leeren Plätze an. Wie viele Kugeln fehlen noch?'],
    school: ['In die Bahn passen genau {n}. Wie viele Kugeln fehlen noch?', 'Es liegen {m} in der Bahn. Wie viele fehlen noch bis {n}?'],
  },
};
export default {
  'N8-more:recognize': {
    little: ['Wer hat mehr Paare?', 'Wer hat mehr Paare gefunden?'],
    middle: ['Wer hat mehr Paare?', 'Schau die Reihen an. Wer hat mehr Paare?'],
    big: ['Schau die beiden Reihen an. Wer hat mehr Paare?', 'Wer hat mehr Paare, du oder {who}?'],
    school: ['Vergleich die beiden Reihen. Wer hat mehr Paare?', 'Wer hat mehr Paare gefunden, du oder {who}?'],
  },
  'N19:recognize': {
    little: ['Wie viele {things} sind es mehr?', 'Wie viele {things} mehr sind das?'],
    middle: ['Wie viele {things} sind es mehr?', 'Schau die Reihen an. Wie viele {things} sind es mehr?'],
    big: ['Schau, wo die kürzere Reihe aufhört. Wie viele {things} sind es mehr?', 'Wie viele {things} sind es in der langen Reihe mehr?'],
    school: ['Schau, wo die kürzere Reihe aufhört. Wie viele {things} sind es mehr?', 'Vergleich die Reihen. Wie viele {things} hat die lange mehr?'],
  },
  'N5:do': {
    little: ['Legst du {n} Kugeln hinein?', 'Leg {n} Kugeln in die Bahn, bitte.'],
    middle: ['Legst du {n} Kugeln hinein?', 'Legst du {n} Kugeln in die Bahn?'],
    big: ['Legst du genau {n} Kugeln in die Bahn?', 'Nimm deine Kugeln. Legst du {n} hinein?'],
    school: ['Legst du genau {n} von deinen Kugeln in die Bahn?', 'Nimm deine Kugeln. Legst du genau {n} hinein?'],
  },
  'N5:check': {
    little: ['{who} hat Kugeln reingelegt. Sind das {n}?', '{who} sagt, jetzt liegen {n} Kugeln drin. Stimmt das?'],
    middle: ['{who} sagt, das sind {n} Kugeln. Stimmt das?', 'Hat {who} {n} Kugeln in die Bahn gelegt?'],
    big: ['{who} sagt, das sind genau {n} Kugeln. Stimmt das?', 'Hat {who} genau {n} Kugeln hineingelegt?'],
    school: ['{who} meint, jetzt liegen genau {n} von deinen Kugeln in der Bahn. Stimmt das?', 'Hat {who} genau {n} hineingelegt?'],
  },
};
// Rate die Farbe: vor dem Raten (colour) und danach in den Reihen (kept).
// Rate die Farbe (ab etwa 6½): vor dem Raten sind die Kugeln in den Beutel gekommen.
export const colour = {
  'G13:predict': {
    little: ['Welche Farbe kommt wohl heraus? Können {things} herauskommen?', 'Können {things} aus dem Beutel kommen?'],
    middle: ['Welche Farbe kommt wohl heraus? Können {things} herauskommen?', 'Denk an den Beutel. Können {things} herauskommen?'],
    big: ['Welche Farbe kommt wohl heraus? Können überhaupt {things} herauskommen?', 'Ist es möglich, dass {things} aus dem Beutel kommen?'],
    school: ['Denk daran, was in den Beutel kam. Ist es möglich, dass {things} herauskommen?', 'Welche Farbe kommt wohl heraus? Können überhaupt {things} herauskommen?'],
  },
};
export const on = {
  'N18:apply': {
    little: ['Du stehst auf Feld {k}. Du hast {m} gewürfelt. Wo landest du?', 'Der Würfel zeigt {m}. Wohin kommt deine Figur?'],
    middle: ['Du stehst auf Feld {k}. Du hast {m} gewürfelt. Wo landest du?', 'Der Würfel zeigt {m}. Wohin kommt deine Figur?'],
    big: ['Du stehst auf Feld {k}. Du hast {m} gewürfelt. Wo landest du?', 'Deine Figur steht auf Feld {k}, der Würfel zeigt {m}. Auf welches Feld kommt sie?'],
    school: ['Du stehst auf Feld {k} und hast {m} gewürfelt. Wo landest du?', 'Deine Figur steht auf Feld {k}, der Würfel zeigt {m}. Welches Feld erreicht sie?'],
  },
};
