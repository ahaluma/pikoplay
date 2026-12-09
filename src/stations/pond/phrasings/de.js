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
  // One piece for each duck: how many pieces do we need? The number that is said goes on the board.
  // Eine Ente landet vor dem Füttern: ein Stück mehr wird gebraucht.
  'N9-more:apply': {
    little: ['Da ist eine Ente mehr. Wie viele Brotstücke brauchen wir jetzt?', 'Jetzt kommt eine Ente mehr. Wie viele Stücke brauchen wir?'],
    middle: ['Jetzt ist eine Ente mehr da. Wie viele Brotstücke brauchen wir?', 'Eine Ente mehr will Brot. Wie viele Stücke brauchen wir jetzt?'],
    big: ['Da ist eine Ente mehr gelandet. Wie viele Brotstücke brauchen wir jetzt?', 'Jetzt ist eine Ente mehr auf dem Teich. Wie viele Stücke brauchen wir?'],
    school: ['Jetzt ist eine Ente mehr da als vorher. Wie viele Brotstücke brauchen wir jetzt?', 'Eine Ente mehr ist auf dem Teich gelandet. Wie viele Brotstücke brauchen wir jetzt?'],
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
  // Ein, zwei oder drei Enten tauchen: wie viele sind getaucht? Direkt gefragt, mit Punktkarten.
  'N2:recognize': {
    little: ['Platsch! Wie viele Enten sind getaucht? Auf die warten wir.', 'Abgetaucht! Wie viele Enten sind abgetaucht?', 'Ein paar Enten sind unter Wasser. Wie viele?'],
    middle: ['Ein paar Enten sind getaucht. Auf wie viele warten wir?', 'Platsch! Wie viele Enten sind unter Wasser?', 'Wie viele Enten sind gerade abgetaucht? Wir warten, bis sie wieder da sind.'],
    big: ['Ein paar Enten tauchen nach Krümeln. Wie viele sind getaucht?', 'Platsch, schon sind sie unten! Wie viele Enten sind unter Wasser?', 'Wir warten, bis alle wieder oben sind. Wie viele sind getaucht?'],
    school: ['Ein paar Enten sind jetzt unter Wasser. Wie viele sind getaucht?', 'Platsch, ein paar Enten suchen unten nach Krümeln. Auf wie viele warten wir?', 'Du hast sie eben abtauchen sehen. Wie viele Enten waren es?'],
  },
  // Somebody says how many dived.
  'N2:check': {
    little: ['{who} sagt: {n} Enten sind getaucht. Stimmt das?', '{who} meint, {n} sind getaucht. Stimmt das?'],
    middle: ['{who} sagt: {n} Enten sind getaucht. Stimmt das?', '{who} meint, {n} sind unter Wasser. Stimmt das?'],
    big: ['{who} hat sie tauchen sehen und sagt: {n}. Stimmt das?', '{who} ist sicher, {n} sind nach Krümeln getaucht. Stimmt das?'],
    school: ['{who} hat genau hingeschaut und sagt: {n}. Stimmt das?', '{who} behauptet, {n} sind jetzt unter Wasser. Stimmt das?'],
  },
  // The ones on top are visible; how many are under the water?
  'N15:predict': {
    little: ['Es sind {n} Enten. {m} sind oben. Auf wie viele warten wir?', 'Es waren {n} Enten. {m} sind noch oben. Wie viele sind getaucht?'],
    middle: ['Es sind {n} Enten, {m} schwimmen oben. Auf wie viele warten wir noch?', '{n} Enten insgesamt, {m} sind oben. Wie viele sind unter Wasser?'],
    big: ['Es waren {n} Enten, {m} sind noch oben. Auf wie viele warten wir noch?', '{n} Enten sind es, aber nur {m} schwimmen oben. Wie viele sind getaucht?'],
    school: ['{n} Enten waren da, und {m} sind oben geblieben. Auf wie viele warten wir noch?', 'Von {n} Enten schwimmen {m} oben. Wie viele sind gerade unter Wasser?'],
  },
  // The ones under the water still count: how many are there in all?
  'N7:predict': {
    little: ['Gleich kommen alle wieder hoch und kriegen Krümel. Wie viele Enten sind es dann?', 'Bald sind alle Enten wieder oben. Wie viele sind das dann?'],
    middle: ['Wenn alle wieder oben sind, gibt es Krümel. Wie viele Enten sind es dann?', 'Gleich kommen die Enten zum Krümelessen hoch. Wie viele sind es dann?'],
    big: ['Gleich tauchen sie wieder auf, und dann gibt es Krümel. Wie viele Enten sind es dann?', 'Denk auch an die Enten unter Wasser. Wie viele Enten wollen Krümel?'],
    school: ['Ein paar sind unter Wasser. Wenn alle wieder oben sind, gibt es Krümel. Wie viele Enten sind es dann?', 'Zähl die Enten unter Wasser mit. Wie viele Enten wollen insgesamt Krümel?'],
  },
  // A claim about all the ducks while some are under the water.
  'N7:check': {
    little: ['{who} sagt: Es sind nur noch {n} Enten. Stimmt das?', '{who} meint, jetzt sind es {n} Enten. Stimmt das?'],
    middle: ['{who} sagt: Jetzt sind es nur noch {n} Enten. Stimmt das?', '{who} meint, es sind jetzt {n} Enten insgesamt. Stimmt das?'],
    big: ['{who} schaut aufs Wasser und sagt: Jetzt sind es {n} Enten. Stimmt das?', '{who} ist sicher, es sind jetzt {n} Enten insgesamt. Stimmt das?'],
    school: ['{who} behauptet, auf dem Teich sind jetzt {n} Enten. Stimmt das?', '{who} sagt, mit denen unter Wasser sind es {n} Enten. Stimmt das?'],
  },
  // Enten landen oder fliegen weg (ab fünf), erzählt wie am Teich, nicht als Rechnung. Eulentour: landen.*.
  'N16:apply': {
    little: ['Da kommen noch {k} Enten dazu! Wie viele sind es jetzt?', 'Es waren {m} Enten. {k} landen dazu. Wie viele sind es jetzt?', 'Platsch, {k} Enten landen dazu. Wie viele sind es jetzt?'],
    middle: ['Da landen noch {k} dazu. Wie viele Enten sind es jetzt?', '{m} Enten waren da, {k} kamen dazu. Wie viele sind es jetzt?', 'Zu den {m} Enten kommen {k} dazu. Wie viele sind es jetzt?'],
    big: ['{m} Enten waren schon da, und {k} kamen dazu. Wie viele sind es jetzt?', 'Die haben das Brot gerochen. Jetzt kommen noch {k} dazu. Wie viele Enten sind es?', 'Es waren {m} Enten. Jetzt kamen noch {k} dazu. Wie viele sind es?'],
    school: ['Erst waren {m} Enten auf dem Teich, dann kamen {k} dazu. Wie viele sind es jetzt?', 'Zu unseren {m} Enten kommen noch {k} dazu. Wie viele Enten sind es jetzt?', 'Das Brot lockt noch mehr an: {k} kommen dazu. Wie viele sind es jetzt?'],
  },
  'N16:check': {
    little: ['{k} Enten kamen dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?', 'Da kamen noch {k} Enten dazu. {who} meint, es sind {n}. Stimmt das?'],
    middle: ['{k} kamen dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} zählt die neuen Enten dazu und sagt: {n}. Stimmt das?'],
    big: ['{m} waren da, {k} kamen dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} nimmt die neuen Enten dazu und sagt: {n}. Stimmt das?'],
    school: ['Erst {m} Enten, dann kamen {k} dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} rechnet die neuen Enten dazu und kommt auf {n}. Stimmt das?'],
  },
  'N17:apply': {
    little: ['{k} Enten fliegen weg. Wie viele sind übrig?', 'Tschüss! Wie viele Enten sind noch übrig?', 'Es waren {n} Enten. {k} fliegen weg. Wie viele sind übrig?'],
    middle: ['Da fliegen {k} weg. Wie viele Enten sind noch übrig?', '{n} Enten waren da, {k} sind weggeflogen. Wie viele sind übrig?', 'Da fliegen {k} weg, die haben genug. Wie viele Enten sind übrig?'],
    big: ['Es waren {n} Enten, und {k} sind weggeflogen. Wie viele sind übrig?', 'Da fliegen {k} davon. Wie viele Enten sind noch übrig?', 'Von unseren {n} Enten fliegen {k} weg. Wie viele sind übrig?'],
    school: ['Erst waren {n} Enten da, dann sind {k} weggeflogen. Wie viele sind noch übrig?', 'Da fliegen {k} satt davon. Wie viele Enten bleiben übrig?', 'Von unseren {n} Enten sind {k} weggeflogen. Wie viele sind übrig?'],
  },
  'N17:check': {
    little: ['{k} Enten sind weggeflogen. {who} sagt: {m} sind übrig. Stimmt das?', '{who} meint, {m} Enten sind übrig. Stimmt das?'],
    middle: ['{k} sind weggeflogen. {who} sagt: {m} sind übrig. Stimmt das?', '{who} schaut hin und sagt: {m} sind übrig. Stimmt das?'],
    big: ['Es waren {n}, und {k} sind weggeflogen. {who} sagt: {m} sind übrig. Stimmt das?', '{who} ist sicher, dass {m} Enten übrig sind. Stimmt das?'],
    school: ['Von {n} Enten sind {k} weggeflogen. {who} sagt: {m} sind übrig. Stimmt das?', '{who} schaut auf den Teich und sagt: {m} sind übrig. Stimmt das?'],
  },
  // Eine Ente landet oder fliegt weg (eins mehr, eins weniger); zwei und mehr sind N16 und N17 oben.
  'N9-more:recognize': {
    little: ['Platsch, da ist eine mehr! Wie viele Enten sind es jetzt?', 'Es waren {n} Enten. Jetzt landet eine mehr. Wie viele sind es jetzt?'],
    middle: ['{n} Enten waren da, eine mehr kam dazu. Wie viele sind es jetzt?', 'Da landet noch eine mehr. Wie viele Enten sind es jetzt?'],
    big: ['{n} Enten waren schon da, und eine mehr kam dazu. Wie viele sind es jetzt?', 'Die hat das Brot gerochen: eine Ente mehr. Wie viele Enten sind es jetzt?'],
    school: ['Erst waren {n} Enten auf dem Teich, dann kam eine mehr dazu. Wie viele sind es jetzt?', 'Zu unseren {n} Enten kommt eine mehr dazu. Wie viele Enten sind es jetzt?'],
  },
  'N9-fewer:recognize': {
    little: ['Es waren {n} Enten. Eine fliegt weg. Wie viele sind es jetzt?', 'Tschüss, Ente! Wie viele sind es jetzt?'],
    middle: ['{n} Enten waren da, eine ist weggeflogen. Wie viele sind es jetzt?', 'Da fliegt eine weg, die hat genug. Wie viele Enten sind es jetzt?'],
    big: ['Es waren {n} Enten, und eine ist weggeflogen. Wie viele sind es jetzt?', 'Eine Ente hat genug Brot und fliegt davon. Wie viele sind es jetzt?'],
    school: ['Erst waren {n} Enten da, dann ist eine weggeflogen. Wie viele sind es jetzt?', 'Von unseren {n} Enten ist eine satt davongeflogen. Wie viele sind es jetzt?'],
  },
};
