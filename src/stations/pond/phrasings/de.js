// The pond's own wording of its questions, in German: written in German, with Eulentour's pond sentences
// where it has one, not translated from the English (see ../phrasings.js for the rules).
export default {
  // Counting and the number card: the shared wording says "them" and "here"; the pond names the ducks.
  'N4:do': {
    little: ['Zähl die Enten, jede nur einmal.', 'Zähl alle Enten, jede einmal.'],
    middle: ['Zähl die Enten, jede nur einmal. Ich zähle mit.', 'Zähl die Enten mit mir, jede einmal.'],
    big: ['Zähl die Enten, jede nur einmal, und ich zähle mit.', 'Du zählst die Enten, jede nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die Enten der Reihe nach, jede genau einmal. Ich zähle mit.', 'Zähl alle Enten, jede genau einmal. Ich zähle dabei mit.'],
  },
  // Welche von Pikos drei kleinen Brottüten passt zu den Enten?
  'N6:apply': {
    little: ['Welche Tüte passt zu den Enten?', 'Schau die Enten an. Welche Tüte passt?'],
    middle: ['Welche Brottüte passt zu den Enten?', 'Schau dir die Enten an. Welche Tüte reicht genau?'],
    big: ['Schau dir die Enten und die Tüten an. Welche Tüte passt?', 'In welcher Tüte ist genau genug Brot für die Enten?'],
    school: ['Welche Tüte hat genau die richtige Menge Brot für diese Enten?', 'Schau dir die Enten an. Welche Brottüte passt genau zu ihnen?'],
  },
  // Eulentour erste.C1: „Wie viele Enten sind auf dem Teich?“ Der Gast holt gleich das Brot.
  'N6:recognize': {
    little: ['Wie viele Enten sind auf dem Teich?', 'Wie viele Enten wollen Brot?'],
    middle: ['Wie viele Enten sind auf dem Teich?', 'Wie viele Enten warten auf Brot?'],
    big: ['Wie viele Enten warten auf Brot?', 'Wie viele Enten schwimmen auf dem Teich?'],
    school: ['Wie viele Enten warten auf dem Teich auf Brot?', 'Wie viele Enten sind es? Dann wissen wir, wie viel Brot wir holen.'],
  },
  // Eulentour brot.jede: "Jede Ente soll ein Brotstück bekommen." (gross: "…, sonst gibt es Streit.",
  // schule: "Ein Stück pro Ente, das ist die Regel.")
  'N5:apply': {
    little: ['Jede Ente soll ein Brotstück bekommen. Leg das Brot hin.', 'Da sind {n} Enten. Leg für jede ein Stück Brot hin.'],
    middle: ['Jede Ente soll ein Brotstück bekommen. Leg für jede eins hin.', 'Da sind {n} Enten. Leg für jede Ente ein Brotstück hin.'],
    big: ['Jede Ente soll ein Brotstück bekommen, sonst gibt es Streit. Leg das Brot hin.', '{n} Enten warten schon. Leg für jede genau ein Brotstück hin.'],
    school: ['Jede Ente soll ein Brotstück bekommen. Ein Stück pro Ente, das ist die Regel. Leg das Brot hin.', '{n} Enten haben Hunger. Leg für jede genau ein Brotstück hin.'],
  },
  // Eulentour brot.genau: "Liegen da {n} Brotstücke?"
  'N5:check': {
    little: ['{who} sagt: Da liegen {n} {things}. Stimmt das?', '{who} hat {n} {things} hingelegt. Stimmt das?'],
    middle: ['{who} sagt: Für {figure.acc} liegen {n} {things} da. Stimmt das?', '{who} hat {n} {things} hingelegt. Stimmt das?'],
    big: ['{who} hat Brot hingelegt und sagt: Das sind {n} {things}. Stimmt das?', '{who} meint, für {figure.acc} liegen jetzt {n} {things} da. Stimmt das?'],
    school: ['{who} hat das Brot hingelegt und sagt: Genau {n} {things}. Stimmt das?', '{who} behauptet, für {figure.acc} liegen genau {n} {things} bereit. Stimmt das?'],
  },
  'N8-same:apply': {
    little: ['Jede Ente bekommt ein Stück. Wie viele Stücke brauchen wir?', 'Jede Ente kriegt ein Stück. Wie viele Stücke sind das?'],
    middle: ['Jede Ente soll genau ein Stück bekommen. Wie viele brauchen wir?', 'Für jede Ente ein Brotstück. Wie viele Stücke sind das?'],
    big: ['Jede Ente soll ein Brotstück bekommen. Wie viele Brotstücke brauchen wir?', 'Ein Stück Brot für jede Ente. Wie viele Stücke sind das?'],
    school: ['Jede Ente soll genau ein Brotstück bekommen. Wie viele Brotstücke brauchen wir?', 'Genau ein Stück für jede Ente auf dem Teich. Wie viele sind das?'],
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
