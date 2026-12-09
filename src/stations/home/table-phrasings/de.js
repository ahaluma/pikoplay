// Die eigenen Fragen am Tisch, auf Deutsch: Teller, Stühle, die Türklingel, das Hinsetzen, der Kuchen. Eulentours
// Fragen (saetze.js: t.holstTeller, t.stuehle, t.wieVieleStuehle, t.tellerJetzt, t.kommenNoch, t.gleich,
// t.wieVieleJeder), wo sie zu den Regeln passen.
export default {
  'N9-more:apply': {
    little: ['Einer mehr ist da. Wie viele {things} brauchen wir jetzt?', 'Jetzt sitzt einer mehr am Tisch. Wie viele {things} brauchen wir?'],
    middle: ['Jetzt ist einer mehr da. Wie viele {things} brauchen wir jetzt?', 'Einer mehr ist gekommen. Wie viele {things} brauchen wir?'],
    big: ['Da ist einer mehr mitgekommen. Wie viele {things} brauchen wir jetzt?', 'Jetzt sind wir einer mehr. Wie viele {things} brauchen wir?'],
    school: ['Da ist noch einer mehr mitgekommen. Wie viele {things} brauchen wir jetzt?', 'Jetzt sind wir einer mehr als vorher. Wie viele {things} brauchen wir?'],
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
  'N5:do': {
    little: ['Für jeden einen Teller, bitte.', 'Hol für jeden einen Teller.'],
    middle: ['Holst du für jeden einen Teller?', 'Jeder braucht einen Teller. Holst du sie?'],
    big: ['Holst du für jeden am Tisch einen Teller?', 'Jeder am Tisch braucht einen Teller. Holst du die Teller?'],
    school: ['Holst du für jeden, der mitisst, genau einen Teller?', 'Jeder, der mit uns isst, braucht einen Teller. Holst du sie?'],
  },
  'N8-same:recognize': {
    little: ['Reichen die Stühle am Tisch?', 'Gibt es genug Stühle am Tisch?'],
    middle: ['Reichen die Stühle am Tisch für alle?', 'Reichen die Stühle für alle hier am Tisch?'],
    big: ['Reichen die Stühle am Tisch für alle Teller?', 'Reichen die Stühle für alle am Tisch?'],
    school: ['Vergleich die Stühle am Tisch mit den Tellern. Reichen die Stühle?', 'Reichen die Stühle für alle, die am Tisch essen?'],
  },
  'N19:apply': {
    little: ['Es sind {n} Teller und {m} Stühle. Wie viele Stühle fehlen?', 'Wie viele Stühle fehlen am Tisch?'],
    middle: ['{n} Teller, aber nur {m} Stühle am Tisch. Wie viele Stühle fehlen?', 'Wie viele Stühle fehlen am Tisch?'],
    big: ['Es sind {n} Teller und {m} Stühle am Tisch. Wie viele Stühle fehlen?', '{n} Teller, aber nur {m} Stühle am Tisch. Wie viele fehlen?'],
    school: ['Auf dem Tisch stehen {n} Teller, aber am Tisch nur {m} Stühle. Wie viele fehlen?', 'Für {n} Teller stehen {m} Stühle am Tisch. Wie viele Stühle fehlen?'],
  },
  'N16:apply': {
    little: ['Wir sind {m}, und {k} kommen dazu. Wie viele Teller brauchen wir?', 'Wir waren {m}. {k} kamen dazu. Wie viele Teller brauchen wir jetzt?'],
    middle: ['Wir sind {m}, und {k} kamen dazu. Wie viele Teller brauchen wir jetzt?', 'Wir sind {m}, {k} kamen dazu. Wie viele Teller brauchen wir?'],
    big: ['Wir sind {m}, und {k} sind dazu gekommen. Wie viele Teller brauchen wir jetzt?', 'Zu uns {m} kamen {k} dazu. Wie viele Teller brauchen wir jetzt?'],
    school: ['Zu Hause sind wir {m}, und {k} kamen noch dazu. Wie viele Teller brauchen wir jetzt?', 'Erst waren wir {m}, dann kamen {k} dazu. Wie viele Teller brauchen wir jetzt?'],
  },
  'N15:apply': {
    little: ['{m} sitzen schon. Wie viele kommen noch?', 'Schon {m} sitzen am Tisch. Wie viele kommen noch?'],
    middle: ['{m} sitzen schon. Wie viele kommen noch an den Tisch?', 'Am Tisch sitzen schon {m}. Wie viele kommen noch?'],
    big: ['Am Tisch sitzen schon {m}. Wie viele kommen noch an den Tisch?', 'Schau, {m} sitzen schon. Wie viele kommen noch an den Tisch?'],
    school: ['Es gibt {n} Plätze, und {m} sitzen schon. Wie viele kommen noch an den Tisch?', 'Am Tisch sitzen schon {m}. Wie viele von uns kommen noch an den Tisch?'],
  },
  'N12:do': {
    little: ['Gib jedem gleich viele Stücke.', 'Jeder bekommt gleich viele Stücke, bitte.'],
    middle: ['Gibst du jedem gleich viele Stücke?', 'Verteil die Stücke: Jeder bekommt gleich viele.'],
    big: ['Verteilst du die Stücke so, dass jeder gleich viele bekommt?', 'Gib bitte jedem gleich viele Stücke.'],
    school: ['Verteil die Stücke gerecht, sodass jeder gleich viele bekommt.', 'Verteilst du die Stücke so, dass jeder von uns gleich viele hat?'],
  },
  'N12:apply': {
    little: ['Es gibt {n} Stücke für {m} von uns. Wie viele bekommt jeder?', 'Wie viele Stücke bekommt jeder?'],
    middle: ['{n} Stücke für {m} von uns. Wie viele bekommt jeder?', 'Wir sind {m} und haben {n} Stücke. Wie viele bekommt jeder?'],
    big: ['{n} Stücke für {m} von uns. Wie viele bekommt jeder?', 'Wir teilen {n} Stücke unter {m} auf. Wie viele bekommt jeder?'],
    school: ['Wir teilen {n} Stücke gerecht unter {m} auf. Wie viele bekommt jeder?', 'Es gibt {n} Stücke für {m} von uns. Wie viele bekommt jeder?'],
  },
};
