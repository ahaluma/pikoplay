// Die eigenen Fragen am Eiswagen, auf Deutsch (Ablauf vom 10. Dezember 2026): wie viele Waffeln wir brauchen
// (9a) und wie viele Kugeln der Gast mehr hat (9b). Auf Deutsch geschrieben, nicht übersetzt.
export default {
  // Der Gast bestellt und fragt das Kind (9a).
  'N8-same:apply': {
    little: ['Jeder kriegt eine Waffel. Hol für jeden eine.', 'Für jeden eine Waffel. Hol die Waffeln.'],
    middle: ['Jeder von uns kriegt eine Waffel. Hol für jeden eine.', 'Für jeden von uns eine Waffel. Holst du die Waffeln?'],
    big: ['Hol für jeden von uns eine Waffel.', 'Jeder von uns soll genau eine Waffel bekommen. Holst du die Waffeln?'],
    school: ['Hol für jeden von uns genau eine Waffel.', 'Jeder von uns soll genau eine Waffel mit Eis bekommen. Holst du die Waffeln?'],
  },
  // Uns zusammen zählen, wenn die Waffeln nicht gepasst haben (Stufe 2), und wie viele wir sind (Stufe 1).
  'N4:do': {
    little: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns, jeden nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns, jeden nur einmal. Ich zähle mit.'],
    big: ['Zählen wir uns zusammen, jeden einmal? Du zählst, ich zähle mit.', 'Zähl uns der Reihe nach, jeden nur einmal. Ich zähle mit.'],
    school: ['Zähl uns der Reihe nach, jeden genau einmal. Ich zähle mit.', 'Zählen wir uns zusammen? Jeden genau einmal, ich zähle mit.'],
  },
  'N6:recognize': {
    little: ['Wie viele sind wir?', 'Wie viele von uns wollen ein Eis?'],
    middle: ['Wie viele sind wir?', 'Schau uns alle an. Wie viele wollen ein Eis?'],
    big: ['Wir stehen am Eiswagen. Wie viele sind wir?', 'Wie viele von uns wollen ein Eis?'],
    school: ['Schau uns am Eiswagen an. Wie viele sind wir?', 'Wie viele von uns möchten ein Eis?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Die Waffeln reichen. Stimmt das?', '{who} meint, das reicht. Stimmt das?'],
    middle: ['{who} sagt: Die Waffeln reichen für alle. Stimmt das?', '{who} meint, das reicht für alle. Stimmt das?'],
    big: ['{who} ist sicher, die Waffeln reichen für alle. Stimmt das?', '{who} sagt, das reicht für uns alle. Stimmt das?'],
    school: ['{who} behauptet, die Waffeln reichen für alle. Stimmt das?', '{who} sagt, es gibt genug Waffeln für alle. Stimmt das?'],
  },
  // Der Gast hat mehr Kugeln als das Kind (9b, ab 6).
  'N19:recognize': {
    little: ['Wie viele {things} hat {who} mehr als du?', 'Schau die {things} an. Wie viele hat {who} mehr als du?'],
    middle: ['Wie viele {things} hat {who} mehr als du?', 'Schau deine {things} und die von {who.dat} an. Wie viele hat {who} mehr?'],
    big: ['Vergleiche deine {things} mit denen von {who.dat}. Wie viele hat {who} mehr?', 'Wie viele {things} hat {who} mehr, als du hast?'],
    school: ['Vergleiche deine {things} mit denen von {who.dat}. Wie viele hat {who} mehr?', 'Ihr habt beide {things}. Wie viele hat {who} mehr als du?'],
  },
};
