// Die eigenen Fragen an der kleinen Bahn, auf Deutsch: einen Freund in den Wagen setzen, den er sich wünscht, von
// der Lok aus gezählt (N11, die Hauptaufgabe seit 10. Dezember 2026), oder der Gast steigt selbst ein und sagt,
// welcher Wagen es ist; die Wagen von der Lok aus zählen (Stufe 1); und ab 5 ein Kind vom Spielplatz, das zwischen
// zwei von uns sitzen möchte (S2). Auf Deutsch geschrieben, nicht übersetzt. {place} steht nach „im“ oder „in den“.
export default {
  'N11:do': {
    little: ['{who} möchte im {place} sitzen. Setzt du {who.acc} hinein?', 'Bringst du {who.acc} in den {place}?'],
    middle: ['{who} möchte im {place} sitzen. Setzt du {who.acc} hinein?', 'Kannst du {who.acc} in den {place} setzen?'],
    big: ['Zähl von der Lok aus. Setzt du {who.acc} in den {place}?', '{who} will in den {place}. Wo ist der? Setz {who.acc} hinein.'],
    school: ['Von der Lok aus gezählt: Kannst du {who.acc} in den {place} setzen?', '{who} möchte im {place} sitzen, von der Lok aus gezählt. Setzt du {who.acc} hinein?'],
  },
  'N11:check': {
    little: ['{who} sagt: Ich sitze im {place}. Stimmt das?', 'Sitzt {who} wirklich im {place}?'],
    middle: ['{who} sagt: Ich sitze im {place}. Stimmt das?', 'Sitzt {who} jetzt im {place}? Stimmt das?'],
    big: ['{who} hat gezählt: Ich sitze im {place}. Stimmt das?', '{who} ist sich sicher, im {place} zu sitzen. Stimmt das?'],
    school: ['{who} hat von der Lok aus gezählt: Ich sitze im {place}. Stimmt das?', '{who} behauptet, im {place} zu sitzen. Stimmt das?'],
  },
  // Die Wagen von der Lok aus zählen, bis zu dem Wagen, den sich jemand wünscht (Stufe 1).
  'N4:do': {
    little: ['Zählen wir die Wagen von der Lok aus, jeden einmal? Ich zähle mit.', 'Zähl die Wagen von der Lok aus, jeden nur einmal.'],
    middle: ['Zählen wir die Wagen von der Lok aus bis zum {place}, jeden einmal? Ich zähle mit.', 'Zähl jeden Wagen von der Lok aus einmal. Ich zähle mit.'],
    big: ['Zähl die Wagen von der Lok aus bis zum {place}, jeden nur einmal. Ich zähle mit.', 'Fang an der Lok an und zähl jeden Wagen einmal, bis zum {place}. Ich zähle mit.'],
    school: ['Fang an der Lok an und zähl jeden Wagen genau einmal, bis zum {place}. Ich zähle mit.', 'Zähl von der Lok aus, jeden Wagen genau einmal, bis zum {place}. Ich zähle mit.'],
  },
  // Dazwischen (ab 5): {figure} ist das Kind vom Spielplatz, {place} „zwischen dir und dem Bären“.
  'S2:do': {
    little: ['{figure} möchte {place} sitzen. Setzt du {figure.acc} dorthin?', 'Setz {figure.acc} bitte in den Wagen {place}.'],
    middle: ['{figure} möchte {place} sitzen. Wo ist da Platz?', 'Kannst du {figure.acc} in den Wagen {place} setzen?'],
    big: ['Schau, wer wo sitzt. Kannst du {figure.acc} {place} setzen?', '{figure} möchte {place} sitzen. Wo ist da Platz?'],
    school: ['Schau die Bahn entlang. Kannst du {figure.acc} in den Wagen {place} setzen?', '{figure} will genau {place} sitzen. Wo ist Platz für {figure.acc}?'],
  },
};
