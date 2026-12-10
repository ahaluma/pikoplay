// Die eigenen Fragen am Eiswagen, auf Deutsch (Ablauf vom 10. Dezember 2026): wie viele Waffeln wir brauchen
// (9a) und wie viele Kugeln der Gast mehr hat (9b). Auf Deutsch geschrieben, nicht übersetzt.
export default {
  // Der Gast bestellt und fragt das Kind (9a).
  'N8-same:apply': {
    little: ['Jeder kriegt eine Waffel. Wie viele Waffeln brauchen wir?', 'Für jeden eine Waffel. Wie viele sind das?'],
    middle: ['Jeder von uns kriegt eine Waffel. Wie viele Waffeln brauchen wir?', 'Für jeden eine Waffel. Wie viele Waffeln sind das?'],
    big: ['Jeder von uns soll eine Waffel bekommen. Wie viele Waffeln brauchen wir?', 'Eine Waffel für jeden von uns. Wie viele bestellen wir?'],
    school: ['Jeder von uns soll genau eine Waffel bekommen. Wie viele Waffeln brauchen wir?', 'Genau eine Waffel für jeden von uns. Wie viele bestellen wir?'],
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
