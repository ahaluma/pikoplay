// Die eigenen Fragen am Bach, auf Deutsch (Eulentour gel.wievielte: „Die wievielte ist das?“), nicht aus dem
// Englischen übersetzt. Jede Frage sagt, worum es geht: die Latten im Geländer, die Bretter und das Loch im
// Boden. Gezählt wird von links.
const next = {
  do: {
    little: ['Welche Latten kommen jetzt?', 'Wie geht das Geländer weiter?'],
    middle: ['Hier hört das Muster auf. Welche Latten kommen jetzt?', 'Setzt du die Latten genauso weiter ein?'],
    big: ['Der Plan hört hier auf. Setzt du die Latten genauso weiter ein?', 'Wie geht das Muster im Geländer weiter? Setz die nächsten Latten ein.'],
    school: ['Der Plan zeigt nur den Anfang. Setzt du die Latten genauso weiter ein?', 'Mach bitte genauso weiter. Welche Latten kommen als Nächste ins Geländer?'],
  },
  recognize: {
    little: ['Welche Latte kommt als Nächste?', 'Welche Latte kommt jetzt?'],
    middle: ['Schau dir das Geländer an. Welche Latte kommt als Nächste?', 'Welche Latte kommt jetzt ins Geländer?'],
    big: ['Schau dir das Geländer genau an. Welche Latte kommt als Nächste?', 'Das Muster geht immer gleich. Welche Latte kommt als Nächste?'],
    school: ['Schau, wie das Muster im Geländer geht. Welche Latte kommt als Nächste?', 'Das Muster geht gleich weiter. Welche Latte kommt als Nächste?'],
  },
  predict: {
    little: ['Welche Latte kommt ganz ans Ende?', 'Welche Latte kommt ganz am Ende?'],
    middle: ['Welche Latte kommt ganz ans Ende vom Geländer?', 'Denk voraus. Welche Latte kommt ans Ende?'],
    big: ['Denk voraus: Welche Latte kommt ganz ans Ende vom Geländer?', 'Dazwischen sind Lücken. Welche Latte kommt ans Ende?'],
    school: ['Denk voraus, ohne die Lücken zu füllen. Welche Latte kommt ans Ende?', 'Welche Latte kommt ganz ans Ende, wenn das Muster gleich weitergeht?'],
  },
  check: {
    little: ['{who} sagt, welche Latte als Nächste kommt. Stimmt das?', '{who} meint, diese Latte kommt jetzt. Stimmt das?'],
    middle: ['{who} sagt, welche Latte als Nächste kommt. Stimmt das?', '{who} meint, diese Latte kommt als Nächste. Stimmt das?'],
    big: ['{who} schaut auf das Geländer und sagt, welche Latte kommt. Stimmt das?', '{who} ist sicher, welche Latte als Nächste kommt. Stimmt das?'],
    school: ['{who} behauptet zu wissen, welche Latte als Nächste kommt. Stimmt das?', '{who} sagt, das Geländer geht mit dieser Latte weiter. Stimmt das?'],
  },
};

export default {
  'P1:do': {
    little: ['Legst du gleiche Latten zusammen?', 'Leg die Latten mit gleicher Farbe zusammen, bitte.'],
    middle: ['Legst du die Latten nach Farben zusammen?', 'Leg die Latten nach Farben zusammen, bitte.'],
    big: ['Die Latten liegen durcheinander. Legst du gleiche Farben zusammen?', 'Sortierst du die Latten nach Farben?'],
    school: ['Die Latten liegen durcheinander. Sortierst du sie nach ihrer Farbe?', 'Sortier die Latten bitte: gleiche Farben zusammen.'],
  },
  'P1:check': {
    little: ['{who} sagt: Die Latten sind sortiert. Stimmt das?', '{who} meint, alle Latten sind sortiert. Stimmt das?'],
    middle: ['{who} sagt, die Latten sind nach Farben sortiert. Stimmt das?', '{who} meint, gleiche Latten liegen jetzt zusammen. Stimmt das?'],
    big: ['{who} schaut auf die Latten und sagt: Alles ist sortiert. Stimmt das?', '{who} ist sicher, die Latten sind nach Farben sortiert. Stimmt das?'],
    school: ['{who} behauptet, die Latten sind nach Farben sortiert. Stimmt das?', '{who} sagt, Latten mit gleicher Farbe liegen jetzt zusammen. Stimmt das?'],
  },
  'P2:do': {
    little: ['Welche Latten kommen in die Lücken?', 'Schau auf den Plan. Welche Latte kommt wohin?'],
    middle: ['Schau auf den Plan. Welche Latten kommen in die Lücken?', 'Setzt du die Latten ein wie auf dem Plan?'],
    big: ['Schau auf den Plan. Welche Latten kommen in die Lücken im Geländer?', 'Setzt du die Latten wieder ein wie auf dem Plan?'],
    school: ['Vergleich mit dem Plan. Welche Latten gehören in die Lücken?', 'Reparierst du das Geländer so, dass es aussieht wie auf dem Plan?'],
  },
  'P2:check': {
    little: ['{who} sagt: Das Geländer passt. Stimmt das?', '{who} meint, das Geländer sieht aus wie auf dem Plan. Stimmt das?'],
    middle: ['{who} sagt, das Geländer sieht aus wie auf dem Plan. Stimmt das?', '{who} meint, das Geländer ist wieder wie der Plan. Stimmt das?'],
    big: ['{who} vergleicht und sagt: Das Geländer ist wie der Plan. Stimmt das?', '{who} ist sicher, das Geländer sieht aus wie auf dem Plan. Stimmt das?'],
    school: ['{who} behauptet, das Geländer sieht genau aus wie auf dem Plan. Stimmt das?', '{who} sagt, das Geländer passt wieder zum Plan. Stimmt das?'],
  },
  'P3:do': next.do, 'P3:recognize': next.recognize, 'P3:predict': next.predict, 'P3:check': next.check,
  'P5:do': next.do, 'P5:recognize': next.recognize, 'P5:predict': next.predict, 'P5:check': next.check,
  'P4:do': {
    little: ['Welche Latte kommt in die Lücke?', 'Da ist eine Lücke. Welche Latte kommt hinein?'],
    middle: ['Im Geländer ist eine Lücke. Welche Latte kommt hinein?', 'Welche Latte passt in die Lücke?'],
    big: ['Im Geländer ist eine Lücke. Welche Latte kommt hinein?', 'Schau dir das Muster an. Welche Latte passt in die Lücke?'],
    school: ['Im Geländer ist eine Lücke. Welche Latte gehört dorthin?', 'Schau, wie das Muster geht. Welche Latte passt in die Lücke?'],
  },
  'P4:recognize': {
    little: ['Eine Latte ist falsch. Welche ist es?', 'Welche Latte ist falsch?'],
    middle: ['Eine Latte im Geländer ist falsch. Welche?', 'Hier ist eine Latte verkehrt. Welche ist es?'],
    big: ['Eine der Latten sitzt falsch. Welche?', 'Schau dir das Muster an. Welche Latte ist falsch?'],
    school: ['Eine der Latten ist vertauscht. Welche tauschen wir aus?', 'Schau, wie das Muster geht. Welche Latte ist falsch?'],
  },
  'P4:check': {
    little: ['{who} sagt: Die Latte ist falsch. Stimmt das?', '{who} meint, diese Latte sitzt an der falschen Stelle. Stimmt das?'],
    middle: ['{who} sagt, diese Latte ist falsch. Stimmt das?', '{who} meint, diese Latte ist vertauscht. Stimmt das?'],
    big: ['{who} zeigt auf eine Latte: Die ist falsch. Stimmt das?', '{who} ist sicher, diese Latte ist vertauscht. Stimmt das?'],
    school: ['{who} behauptet, diese Latte sitzt an der falschen Stelle. Stimmt das?', '{who} sagt, diese Latte ist vertauscht. Stimmt das?'],
  },
  'P6:do': {
    little: ['Mach bitte das gleiche Muster mit den anderen Latten.', 'Die Latten haben andere Farben. Machst du das gleiche Muster?'],
    middle: ['Wir nehmen andere Farben. Setzt du die Latten im gleichen Muster ein?', 'Gleiches Muster, andere Farben. Schaffst du das mit diesen Latten?'],
    big: ['Jetzt nehmen wir Latten in anderen Farben. Setzt du das gleiche Muster ein?', 'Die Farben ändern sich, das Muster im Geländer bleibt. Schaffst du das?'],
    school: ['Setz bitte das gleiche Muster mit Latten in anderen Farben ein.', 'Die Latten haben jetzt andere Farben. Setzt du das gleiche Muster ein?'],
  },
  'P6:check': {
    little: ['{who} sagt: Die Latten haben das gleiche Muster. Stimmt das?', '{who} meint, das Muster ist gleich geblieben. Stimmt das?'],
    middle: ['{who} sagt, die Latten haben das gleiche Muster. Stimmt das?', '{who} meint, das Muster im Geländer ist gleich. Stimmt das?'],
    big: ['{who} sagt: andere Farben, aber das gleiche Muster im Geländer. Stimmt das?', '{who} ist sicher, die Latten haben das gleiche Muster. Stimmt das?'],
    school: ['{who} behauptet, die Latten haben das gleiche Muster, nur in anderen Farben. Stimmt das?', '{who} sagt, das Muster im Geländer ist gleich geblieben. Stimmt das?'],
  },
  'P7:recognize': {
    little: ['Welche Latten kommen immer wieder?', 'Welches Stück vom Geländer kommt wieder?'],
    middle: ['Welches Stück vom Geländer kommt immer wieder?', 'Schau dir das Geländer an. Welche Latten kommen immer wieder?'],
    big: ['Schau dir das ganze Geländer an. Welches Stück kommt immer wieder?', 'Welche Latten im Geländer kommen immer wieder?'],
    school: ['Schau dir das ganze Geländer an. Welches Stück wiederholt sich?', 'Das Geländer besteht immer wieder aus einem Stück. Aus welchem?'],
  },
  'P7:check': {
    little: ['{who} sagt: Die Latten kommen wieder. Stimmt das?', '{who} meint, diese Latten kommen immer wieder. Stimmt das?'],
    middle: ['{who} sagt, dieses Stück vom Geländer kommt immer wieder. Stimmt das?', '{who} meint, diese Latten wiederholen sich. Stimmt das?'],
    big: ['{who} zeigt auf ein paar Latten: Die kommen immer wieder. Stimmt das?', '{who} ist sicher, dieses Stück vom Geländer wiederholt sich. Stimmt das?'],
    school: ['{who} behauptet, das Geländer besteht immer wieder aus diesem Stück. Stimmt das?', '{who} sagt, diese Latten kommen immer wieder. Stimmt das?'],
  },
  'N11:recognize': {
    little: ['Fang links bei der ersten an. Welche ist die {place}?', 'Links ist die erste Latte. Wo ist die {place}?'],
    middle: ['Wir zählen von links, mit der ersten Latte. Wo ist die {place}?', 'Zähl von links, ab der ersten Latte. Wo ist die {place}?'],
    big: ['Die erste Latte ist ganz links. Welche ist dann die {place}?', 'Fang links bei der ersten Latte an. Welche ist die {place}?'],
    school: ['Wir zählen von links, ab der ersten Latte. Welche Latte im Geländer ist die {place}?', 'Zähl die Latten von links, ab der ersten. Welche ist die {place}?'],
  },
  'M1:predict': {
    little: ['Welches Brett ist lang genug?', 'Welches Brett reicht über das Loch?'],
    middle: ['Welches Brett ist lang genug für das Loch?', 'Schau beide an. Welches Brett reicht über das Loch?'],
    big: ['Schau dir beide Bretter genau an. Welches reicht ganz über das Loch?', 'Welches der beiden Bretter ist lang genug für das Loch?'],
    school: ['Bevor wir es probieren: Welches der beiden Bretter reicht ganz über das Loch?', 'Vergleich die beiden Bretter. Welches ist lang genug für das Loch?'],
  },
  'M5:predict': {
    little: ['Wie viele Bretter passen ins Loch?', 'Wie viele Bretter passen da rein?'],
    middle: ['Ein Brett ist so breit. Wie viele passen in das Loch?', 'Wie viele Bretter passen in das Loch?'],
    big: ['Ein Brett ist so breit. Wie viele Bretter passen in das Loch?', 'Bevor wir sie legen: Wie viele Bretter passen in das Loch?'],
    school: ['Ein Brett ist so breit. Wie viele davon passen in das Loch?', 'Überleg, bevor wir sie legen. Wie viele Bretter passen in das Loch?'],
  },
  'N18:predict': {
    little: ['Da sind {n} alte Bretter und {k} neue. Wie viele sind es zusammen?', '{n} Bretter lagen schon da. Dann kamen {k} neue. Wie viele sind es zusammen?'],
    middle: ['{n} alte Bretter lagen schon da. {k} neue sind dazugekommen. Wie viele Bretter sind es zusammen?', 'Es waren {n} Bretter, und {k} neue sind dazugekommen. Wie viele sind es jetzt?'],
    big: ['{n} alte Bretter lagen schon da, und {k} neue sind dazugekommen. Wie viele Bretter sind es zusammen?', 'Zähl ab {n} weiter: {k} neue Bretter sind dazugekommen. Wie viele sind es zusammen?'],
    school: ['Es lagen schon {n} alte Bretter da. Zähl weiter: {k} neue sind dazugekommen. Wie viele Bretter sind es zusammen?', 'Fang bei {n} an und zähl {k} weiter. Wie viele Bretter sind das zusammen?'],
  },
  'N11:apply': {
    little: ['Zähl von links und geh bitte auf {place}.', 'Zähl von links. Gehst du auf {place}?'],
    middle: ['Zähl von links. Stellst du dich auf {place}?', 'Wo ist {place}, von links gezählt? Gehst du dorthin?'],
    big: ['Zähl die Bretter von links. Gehst du auf {place}?', 'Findest du {place}, von links gezählt? Geh dorthin.'],
    school: ['Von links gezählt: Stellst du dich auf {place}?', 'Such {place}, von links gezählt, und geh dorthin.'],
  },
};
