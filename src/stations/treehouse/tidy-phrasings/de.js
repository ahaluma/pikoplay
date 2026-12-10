// Die eigenen Fragen beim Wegräumen im Baumhaus, auf Deutsch: Sind es noch alle Kugeln (die Menge bleibt gleich,
// N7; Eulentour „Immer noch fünf. Sie lagen nur weiter auseinander.“), und wie viele Kugeln fehlen (Eulentour k.fehlen).
export default {
  'N7:predict': {
    little: ['{n} Kugeln waren im Brett. Wenn sie wieder drin sind, wie viele sind es dann?', 'Die sind überallhin gerollt. Wieder im Brett, wie viele sind es dann?'],
    middle: ['{n} Kugeln waren im Brett. Jetzt liegen sie überall auf dem Teppich. Wieder im Brett, wie viele sind es dann?', 'Wenn die Kugeln wieder im Brett sind, wie viele sind es dann?'],
    big: ['Im Brett waren {n} Kugeln, jetzt liegen sie verstreut auf dem Teppich. Wenn sie wieder drin sind, wie viele sind es dann?', 'Denk voraus: Wenn alle Kugeln wieder im Brett sind, wie viele sind es dann?'],
    school: ['{n} Kugeln waren im Brett, und jetzt liegen sie weit auseinander. Wenn sie wieder drin sind, wie viele sind es dann?', 'Stell dir vor, alle sind wieder im Brett. Wie viele Kugeln sind es dann?'],
  },
  'N7:check': {
    little: ['{who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} meint, jetzt sind es {n}. Stimmt das?'],
    middle: ['{who} sagt: Jetzt sind es {n} Kugeln. Stimmt das?', '{who} meint, jetzt sind es {n} Kugeln. Stimmt das?'],
    big: ['{who} schaut auf den Teppich und sagt: Jetzt sind es {n} Kugeln. Stimmt das?', '{who} ist sich sicher: Jetzt sind es {n} Kugeln. Stimmt das?'],
    school: ['{who} behauptet, jetzt sind es {n} Kugeln. Stimmt das?', '{who} sagt, jetzt sind es insgesamt {n} Kugeln. Stimmt das?'],
  },
  // Eine Stufe tiefer: die Kugeln auf dem Teppich anschauen.
  'N6:recognize': {
    little: ['Wie viele Kugeln sind da?', 'Wie viele Kugeln siehst du?'],
    middle: ['Wie viele Kugeln liegen auf dem Teppich?', 'Schau genau hin. Wie viele Kugeln sind da?'],
    big: ['Die Kugeln liegen überall auf dem Teppich. Wie viele sind es?', 'Schau über den Teppich. Wie viele Kugeln sind da?'],
    school: ['Schau über den ganzen Teppich. Wie viele Kugeln sind da?', 'Manche liegen nah, manche weit weg. Wie viele Kugeln sind auf dem Teppich?'],
  },
  'N4:do': {
    little: ['Zählen wir die Kugeln zusammen, jede einmal? Ich zähle mit.', 'Zähl die Kugeln, jede nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die Kugeln zusammen, jede einmal? Ich zähle mit.', 'Zähl die Kugeln, jede nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die Kugeln zusammen, jede einmal? Du zählst, ich zähle mit.', 'Zähl die Kugeln auf dem Teppich, jede nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Kugeln der Reihe nach, jede genau einmal. Ich zähle mit.', 'Zählen wir die Kugeln zusammen? Jede genau einmal, ich zähle mit.'],
  },
  'N15:apply': {
    little: ['{n} Mulden, {m} Kugeln. Wie viele fehlen?', 'Im Tablett sind {n} Mulden. Wir haben {m} Kugeln. Wie viele fehlen?'],
    middle: ['{n} Mulden, aber nur {m} Kugeln. Wie viele Kugeln fehlen?', 'Das Tablett hat {n} Mulden, und {m} Kugeln sind da. Wie viele fehlen?'],
    big: ['Das Tablett hat {n} Mulden, im Korb waren nur {m} Kugeln. Wie viele Kugeln fehlen?', '{n} Mulden, {m} Kugeln. Wie viele Kugeln fehlen noch?'],
    school: ['Für {n} Mulden haben wir nur {m} Kugeln. Wie viele Kugeln fehlen, damit das Spiel vollständig ist?', 'Das Tablett hat {n} Mulden, und {m} Kugeln sind da. Wie viele fehlen noch?'],
  },
};
