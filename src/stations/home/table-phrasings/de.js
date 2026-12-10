// Die eigenen Formulierungen beim Tischdecken, auf Deutsch: Reichen die Stühle (die Leiter in lay-table.js)?
// Eulentours Fragen (saetze.js: t.stuehle, t.wieVieleStuehle), wo sie zu den Regeln passen.
export default {
  'N19:apply': {
    little: ['Es sind {n} Teller und {m} Stühle. Wie viele Stühle fehlen?', 'Wie viele Stühle fehlen am Tisch?'],
    middle: ['{n} Teller, aber nur {m} Stühle am Tisch. Wie viele Stühle fehlen?', 'Wie viele Stühle fehlen am Tisch?'],
    big: ['Es sind {n} Teller und {m} Stühle am Tisch. Wie viele Stühle fehlen?', '{n} Teller, aber nur {m} Stühle am Tisch. Wie viele fehlen?'],
    school: ['Auf dem Tisch stehen {n} Teller, aber am Tisch nur {m} Stühle. Wie viele fehlen?', 'Für {n} Teller stehen {m} Stühle am Tisch. Wie viele Stühle fehlen?'],
  },
  'N19:check': {
    little: ['{who} sagt, es fehlen {k} Stühle. Stimmt das?', '{who} meint, es fehlen {k} Stühle. Stimmt das?'],
    middle: ['{n} Teller, {m} Stühle. {who} sagt: {k} fehlen. Stimmt das?', '{who} meint, am Tisch fehlen {k} Stühle. Stimmt das?'],
    big: ['Es sind {n} Teller und {m} Stühle. {who} sagt, es fehlen {k} Stühle. Stimmt das?', '{who} ist sich sicher: Am Tisch fehlen {k} Stühle. Stimmt das?'],
    school: ['Für {n} Teller stehen {m} Stühle da. {who} sagt: {k} fehlen. Stimmt das?', '{who} behauptet, am Tisch fehlen {k} Stühle. Stimmt das?'],
  },
  // Eine Stufe tiefer: Man sieht die Plätze ohne Stuhl.
  'N15:recognize': {
    little: ['An ein paar Plätzen fehlt noch ein Stuhl. Wie viele fehlen?', 'Wie viele Stühle fehlen an den Plätzen?'],
    middle: ['Es sind {n} Plätze, und an {m} steht ein Stuhl. Wie viele Stühle fehlen?', 'Schau auf die Plätze ohne Stuhl. Wie viele Stühle fehlen?'],
    big: ['Am Tisch sind {n} Plätze, und an {m} steht ein Stuhl. Wie viele Stühle fehlen?', 'Schau auf die Plätze ohne Stuhl. Wie viele Stühle fehlen?'],
    school: ['{n} Plätze am Tisch, {m} mit Stuhl. Wie viele Stühle fehlen?', 'Schau auf die Plätze ohne Stuhl. Wie viele Stühle fehlen?'],
  },
  'N4:do': {
    little: ['Wie viele Stühle fehlen? Zähl die leeren Plätze. Ich zähle mit.', 'Wie viele Stühle fehlen? Zählen wir die leeren Plätze zusammen? Ich zähle mit.'],
    middle: ['Wie viele Stühle fehlen? Zähl die leeren Plätze. Ich zähle mit.', 'Wie viele Stühle fehlen? Zählen wir die leeren Plätze zusammen? Ich zähle mit.'],
    big: ['Wie viele Stühle fehlen? Zähl die leeren Plätze, einen nach dem anderen. Ich zähle mit.', 'Wie viele Stühle fehlen? Du zählst die leeren Plätze, ich zähle mit.'],
    school: ['Wie viele Stühle fehlen? Zähl die Plätze ohne Stuhl, einen nach dem anderen. Ich zähle mit.', 'Wie viele Stühle fehlen? Du zählst die leeren Plätze, ich zähle mit.'],
  },
};
