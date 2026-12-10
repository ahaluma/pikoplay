// Die eigenen Fragen beim Wegräumen im Baumhaus, auf Deutsch: eine Kugel in jede Mulde (die Leiter aus
// src/stations/one-each.js), und wie viele Kugeln fehlen (Eulentour k.fehlen).
export default {
  'N8-same:apply': {
    little: ['In jede Mulde gehört eine Kugel. Hol für jede Mulde eine aus dem Korb.', 'Jede Mulde bekommt eine Kugel. Hol sie aus dem Korb.'],
    middle: ['In jede Mulde gehört eine Kugel. Hol für jede Mulde eine aus dem Korb.', 'Jede Mulde bekommt eine Kugel. Holst du die Kugeln aus dem Korb?'],
    big: ['Hol Kugeln aus dem Korb, für jede Mulde eine.', 'Jede Mulde bekommt genau eine Kugel. Holst du die Kugeln für die Mulden aus dem Korb?'],
    school: ['Hol die Kugeln aus dem Korb: Jede Mulde soll genau eine bekommen.', 'Das Spiel ist vollständig, wenn jede Mulde genau eine Kugel hat. Holst du die Kugeln aus dem Korb?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Die Kugeln reichen. Stimmt das?', '{who} meint, die Kugeln reichen für die Mulden. Stimmt das?'],
    middle: ['{who} sagt: Die Kugeln reichen für alle Mulden. Stimmt das?', '{who} meint, das sind genug Kugeln. Stimmt das?'],
    big: ['{who} schaut auf die Kugeln und sagt: Die reichen. Stimmt das?', '{who} ist sicher, die Kugeln reichen für alle Mulden. Stimmt das?'],
    school: ['{who} behauptet, die Kugeln auf dem Teppich reichen für alle Mulden. Stimmt das?', '{who} sagt, da liegen genug Kugeln für alle Mulden. Stimmt das?'],
  },
  'N4:do': {
    little: ['Zählen wir die Mulden zusammen, jede einmal? Ich zähle mit.', 'Zähl die Mulden, jede nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die Mulden zusammen, jede einmal? Ich zähle mit.', 'Zähl die Mulden, jede nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die Mulden zusammen, jede einmal? Du zählst, ich zähle mit.', 'Zähl die Mulden im Spiel, jede nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Mulden der Reihe nach, jede genau einmal. Ich zähle mit.', 'Zählen wir die Mulden zusammen? Jede genau einmal, ich zähle mit.'],
  },
  'N6:recognize': {
    little: ['Wie viele Mulden hat das Spiel?', 'Wie viele Mulden siehst du?'],
    middle: ['Wie viele Mulden hat das Spiel?', 'Schau genau hin. Wie viele Mulden sind da?'],
    big: ['Schau dir das Spiel an. Wie viele Mulden hat es?', 'Wie viele Mulden hat das Spiel? Schau genau hin.'],
    school: ['Schau dir das ganze Spiel an. Wie viele Mulden hat es?', 'Schau das Spiel entlang, von einem Ende zum anderen. Wie viele Mulden hat es?'],
  },
  'N15:apply': {
    little: ['{n} Mulden, {m} Kugeln. Wie viele fehlen?', 'Im Tablett sind {n} Mulden. Wir haben {m} Kugeln. Wie viele fehlen?'],
    middle: ['{n} Mulden, aber nur {m} Kugeln. Wie viele Kugeln fehlen?', 'Das Tablett hat {n} Mulden, und {m} Kugeln sind da. Wie viele fehlen?'],
    big: ['Das Tablett hat {n} Mulden, im Korb waren nur {m} Kugeln. Wie viele Kugeln fehlen?', '{n} Mulden, {m} Kugeln. Wie viele Kugeln fehlen noch?'],
    school: ['Für {n} Mulden haben wir nur {m} Kugeln. Wie viele Kugeln fehlen, damit das Spiel vollständig ist?', 'Das Tablett hat {n} Mulden, und {m} Kugeln sind da. Wie viele fehlen noch?'],
  },
};
