// The pond's own wording of its questions, in German: written in German, with Eulentour's pond sentences
// where it has one, not translated from the English (see ../phrasings.js for the rules).
export default {
  // Eulentour erste.C1: „Wie viele Enten sind auf dem Teich?“ Der Gast holt gleich das Brot.
  'N6:recognize': {
    little: ['Wie viele Enten sind auf dem Teich?', 'Wie viele Enten wollen Brot?'],
    middle: ['Wie viele Enten sind auf dem Teich?', 'Wie viele Enten warten auf Brot?'],
    big: ['Wie viele Enten warten auf Brot?', 'Wie viele Enten schwimmen auf dem Teich?'],
    school: ['Wie viele Enten warten auf dem Teich auf Brot?', 'Wie viele Enten sind es? Dann wissen wir, wie viel Brot wir holen.'],
  },
  'N8-same:apply': {
    little: ['Jede Ente soll ein Brotstück bekommen. Leg für jede eins hin.', 'Für jede Ente ein Stück Brot. Leg das Brot aufs Brett.'],
    middle: ['Jede Ente soll ein Brotstück bekommen. Leg für jede eins hin.', 'Wir füttern die Enten, jede kriegt ein Stück. Legst du schon mal das Brot aufs Brett?'],
    big: ['Leg für jede Ente ein Stück aufs Brett.', 'Wir füttern die Enten, jede kriegt genau ein Stück. Legst du das Brot aufs Brett?'],
    school: ['Leg für jede Ente genau ein Brotstück aufs Brett.', 'Jede Ente soll genau ein Brotstück bekommen, sonst gibt es Streit. Legst du das Brot aufs Brett?'],
  },
  // Die Enten zusammen zählen, wenn das Brot nicht gepasst hat (Stufe 2).
  'N4:do': {
    little: ['Zählen wir die Enten zusammen, jede einmal? Ich zähle mit.', 'Zähl die Enten, jede nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die Enten zusammen, jede einmal? Ich zähle mit.', 'Zähl die Enten, jede nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die Enten zusammen, jede einmal? Du zählst, ich zähle mit.', 'Zähl die Enten, jede nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Enten der Reihe nach, jede genau einmal. Ich zähle mit.', 'Zählen wir die Enten zusammen? Jede genau einmal, ich zähle mit.'],
  },
  // Somebody put bread out and says it is enough.
  'N8-same:check': {
    little: ['{who} sagt: Das Brot reicht. Stimmt das?', '{who} meint, das Brot reicht. Stimmt das?'],
    middle: ['{who} sagt: Das Brot reicht für alle Enten. Stimmt das?', '{who} meint, das Brot reicht für alle. Stimmt das?'],
    big: ['{who} schaut aufs Brett und sagt: Das Brot reicht. Stimmt das?', '{who} ist sicher, das Brot reicht für alle Enten. Stimmt das?'],
    school: ['{who} behauptet, das Brot auf dem Brett reicht für alle Enten. Stimmt das?', '{who} sagt, es ist genug Brot für alle Enten da. Stimmt das?'],
  },
  // A claim about all the ducks while some are under the water.
  'N7:check': {
    little: ['{who} sagt: Es sind nur noch {n} Enten. Stimmt das?', '{who} meint, jetzt sind es {n} Enten. Stimmt das?'],
    middle: ['{who} sagt: Jetzt sind es nur noch {n} Enten. Stimmt das?', '{who} meint, es sind jetzt {n} Enten insgesamt. Stimmt das?'],
    big: ['{who} schaut aufs Wasser und sagt: Jetzt sind es {n} Enten. Stimmt das?', '{who} ist sicher, es sind jetzt {n} Enten insgesamt. Stimmt das?'],
    school: ['{who} behauptet, auf dem Teich sind jetzt {n} Enten. Stimmt das?', '{who} sagt, mit denen unter Wasser sind es {n} Enten. Stimmt das?'],
  },
  // Auch die unter Wasser zählen mit: Wie viele Enten kriegen Brot, wenn alle oben sind?
  'N7:predict': {
    little: ['Gleich kommen alle wieder hoch und kriegen Brot. Wie viele Enten sind es dann?', 'Bald sind alle Enten wieder oben. Wie viele sind das dann?'],
    middle: ['Wenn alle wieder oben sind, gibt es Brot. Wie viele Enten sind es dann?', 'Gleich kommen die Enten zum Brot hoch. Wie viele sind es dann?'],
    big: ['Gleich tauchen sie wieder auf, und dann gibt es Brot. Wie viele Enten sind es dann?', 'Denk auch an die Enten unter Wasser. Wie viele Enten wollen Brot?'],
    school: ['Ein paar sind unter Wasser. Wenn alle wieder oben sind, gibt es Brot. Wie viele Enten sind es dann?', 'Zähl die Enten unter Wasser mit. Wie viele Enten wollen insgesamt Brot?'],
  },
  // Zwei Enten teilen die Krümel. Eulentour buchten.gerecht: „Gibst du jeder Bucht gleich viele?“
  'N12:do': {
    little: ['Verteil die Krümel so, dass beide Enten gleich viele haben.', 'Gib beiden Enten gleich viele Krümel.'],
    middle: ['Verteilst du die Krümel? Beide Enten sollen gleich viele bekommen.', 'Teil die Krümel aus, beide Enten bekommen gleich viele.'],
    big: ['Teil die Krümel so aus, dass beide Enten gleich viele haben.', 'Verteilst du die Krümel? Die zwei Enten sollen gleich viele bekommen.'],
    school: ['Verteil die Krümel gerecht, sodass beide Enten gleich viele bekommen.', 'Teilst du die Krümel so auf, dass die zwei Enten gleich viele haben?'],
  },
  'N12:check': {
    little: ['{who} sagt: Beide Enten haben gleich viele. Stimmt das?', '{who} meint, beide Häufchen sind gleich viele. Stimmt das?'],
    middle: ['{who} sagt: Beide Enten haben gleich viele gekriegt. Stimmt das?', '{who} meint, auf beiden Häufchen sind gleich viele. Stimmt das?'],
    big: ['{who} schaut die Häufchen an und sagt: Beide haben gleich viele. Stimmt das?', '{who} ist sicher, beide Enten haben gleich viele. Stimmt das?'],
    school: ['{who} behauptet, auf beiden Häufchen liegen gleich viele Krümel. Stimmt das?', '{who} sagt, beide Enten haben gleich viele Krümel bekommen. Stimmt das?'],
  },
};
