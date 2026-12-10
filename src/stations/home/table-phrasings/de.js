// Die eigenen Fragen am Tisch, auf Deutsch: ein Teller für jeden (die Leiter aus src/stations/one-each.js), die
// Stühle, der Löffel. Eulentours Fragen (saetze.js: t.holstTeller, t.stuehle, t.wieVieleStuehle), wo sie zu den
// Regeln passen.
export default {
  'N8-same:apply': {
    little: ['Jeder braucht einen Teller. Stell für jeden einen hin.', 'Für jeden einen Teller. Stell sie auf die Anrichte.'],
    middle: ['Jeder braucht einen Teller. Stell für jeden einen hin.', 'Der Besuch isst mit, jeder braucht einen Teller. Stellst du sie auf die Anrichte?'],
    big: ['Stell Teller auf die Anrichte, für jeden einen.', 'Wir essen alle zusammen, jeder braucht genau einen Teller. Stellst du sie auf die Anrichte?'],
    school: ['Stell die Teller auf die Anrichte: Jeder von uns soll genau einen bekommen.', 'Jeder, der mitisst, braucht genau einen Teller. Stellst du sie auf die Anrichte?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Die Teller reichen. Stimmt das?', '{who} meint, die Teller reichen für alle. Stimmt das?'],
    middle: ['{who} sagt: Die Teller reichen für alle. Stimmt das?', '{who} meint, das sind genug Teller. Stimmt das?'],
    big: ['{who} schaut auf die Anrichte und sagt: Die Teller reichen. Stimmt das?', '{who} ist sicher, die Teller reichen für alle. Stimmt das?'],
    school: ['{who} behauptet, die Teller auf der Anrichte reichen für alle am Tisch. Stimmt das?', '{who} sagt, auf der Anrichte stehen genug Teller für alle. Stimmt das?'],
  },
  'N4:do': {
    little: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns alle, jeden nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir uns zusammen, jeden einmal, auch den Besuch? Ich zähle mit.', 'Zähl uns alle, jeden nur einmal. Ich zähle mit.'],
    big: ['Zählen wir uns zusammen, jeden einmal? Du zählst, ich zähle mit.', 'Zähl alle im Zimmer, jeden nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl alle im Zimmer der Reihe nach, jeden genau einmal. Ich zähle mit.', 'Zählen wir uns zusammen? Jeden genau einmal, den Besuch auch. Ich zähle mit.'],
  },
  'N6:recognize': {
    little: ['Wie viele sind wir?', 'Wie viele sind wir jetzt?'],
    middle: ['Wie viele sind wir jetzt, mit dem Besuch?', 'Schau genau hin. Wie viele sind wir?'],
    big: ['Der Besuch ist da. Wie viele sind wir jetzt?', 'Schau dich im Zimmer um. Wie viele sind wir?'],
    school: ['Schau dich im ganzen Zimmer um. Wie viele sind wir mit dem Besuch?', 'Heute ist Besuch da. Wie viele sind wir?'],
  },
  'N19:apply': {
    little: ['Es sind {n} Teller und {m} Stühle. Wie viele Stühle fehlen?', 'Wie viele Stühle fehlen am Tisch?'],
    middle: ['{n} Teller, aber nur {m} Stühle am Tisch. Wie viele Stühle fehlen?', 'Wie viele Stühle fehlen am Tisch?'],
    big: ['Es sind {n} Teller und {m} Stühle am Tisch. Wie viele Stühle fehlen?', '{n} Teller, aber nur {m} Stühle am Tisch. Wie viele fehlen?'],
    school: ['Auf dem Tisch stehen {n} Teller, aber am Tisch nur {m} Stühle. Wie viele fehlen?', 'Für {n} Teller stehen {m} Stühle am Tisch. Wie viele Stühle fehlen?'],
  },
  'S3:do': {
    little: ['Die {things} kommen rechts neben den Teller.', 'Leg die {things} bitte rechts neben den Teller.'],
    middle: ['Legst du die {things} rechts neben die Teller?', 'Die {things} kommen rechts vom Teller. Legst du sie hin?'],
    big: ['Die {things} gehören auf die rechte Seite vom Teller. Legst du sie hin?', 'Legst du die {things} rechts neben die Teller?'],
    school: ['Die {things} gehören auf die rechte Seite vom Teller. Legst du sie dorthin?', 'Legst du die {things} rechts neben die Teller, so wie du es siehst?'],
  },
  'S3:check': {
    little: ['{who} sagt: Alle {things} liegen rechts vom Teller. Stimmt das?', '{who} meint, alle {things} liegen rechts vom Teller. Stimmt das?'],
    middle: ['{who} sagt, alle {things} liegen rechts vom Teller. Stimmt das?', '{who} meint, alle {things} liegen rechts vom Teller. Stimmt das?'],
    big: ['{who} hat die {things} hingelegt und sagt: Alle liegen rechts vom Teller. Stimmt das?', '{who} ist sicher, dass alle {things} rechts vom Teller liegen. Stimmt das?'],
    school: ['{who} hat die {things} hingelegt und sagt, alle liegen rechts vom Teller. Stimmt das?', '{who} ist sicher, dass alle {things} rechts neben den Tellern liegen. Stimmt das?'],
  },
};
