// Phrasings in German: how a question sounds for each age group (content/model/phrasings.js has the English
// ones). They are not translated from English: they come from Eulentour (inhalt/modell/formulierungen/) where
// it has a fitting one, and are otherwise written directly in German (docs/languages.md). Changed is what
// PikoPlay does differently: no words on how to operate the game ("tipp an"), and PikoPlay's scenes (the
// ducks spread out instead of somebody emptying baskets).
//
// Per age group at least two equally hard phrasings with the same terms (content/lang/de/terms.js) as the
// English ones. Placeholders as in English, and only those the English phrasings of the question have.
// German has cases: {who} is who does something ("der Bär"), {figure.dat} to whom ("den Enten"),
// {figure.acc} whom; {hideout} is a place ("im Schilf").
export default {
  // N1 compare amounts roughly
  'N1-more:recognize': {
    little: ['Wo sind mehr {things}?', 'Auf welcher Seite sind mehr {things}?'],
    middle: ['Wo sind mehr {things}, hier oder dort?', 'Schau mal: Wo sind mehr {things}?'],
    big: ['Hier sind {things} und dort auch. Wo sind mehr?', 'Schau dir beide Seiten an. Wo sind mehr {things}?'],
    school: ['Vergleich die beiden Seiten. Wo sind mehr {things}?', 'Auf beiden Seiten sind {things}. Auf welcher Seite sind es mehr?'],
  },
  'N1-fewer:recognize': {
    little: ['Wo sind weniger {things}?', 'Auf welcher Seite sind weniger {things}?'],
    middle: ['Wo sind weniger {things}, hier oder dort?', 'Schau mal: Wo sind weniger {things}?'],
    big: ['Hier sind {things} und dort auch. Wo sind weniger?', 'Schau dir beide Seiten an. Wo sind weniger {things}?'],
    school: ['Vergleich die beiden Seiten. Wo sind weniger {things}?', 'Auf beiden Seiten sind {things}. Auf welcher Seite sind es weniger?'],
  },
  'N1-more:predict': {
    little: ['Gleich verteilen sie sich. Wo sind dann mehr?', 'Gleich landen sie. Wo sind dann mehr?'],
    middle: ['Gleich verteilen sich die {things}. Wo werden mehr sein?', 'Gleich landen die {things}. Wo werden dann mehr sein?'],
    big: ['Gleich verteilen sich die {things}. Was meinst du, wo werden mehr sein?', 'Schau dir die {things} an. Wo werden nachher mehr sein?'],
    school: ['Gleich verteilen sich die {things} auf beide Seiten. Wo werden mehr sein?', 'Bevor die {things} landen: Auf welcher Seite werden mehr sein?'],
  },
  'N1-fewer:predict': {
    little: ['Gleich verteilen sie sich. Wo sind dann weniger?', 'Gleich landen sie. Wo sind dann weniger?'],
    middle: ['Gleich verteilen sich die {things}. Wo werden weniger sein?', 'Gleich landen die {things}. Wo werden dann weniger sein?'],
    big: ['Gleich verteilen sich die {things}. Was meinst du, wo werden weniger sein?', 'Schau dir die {things} an. Wo werden nachher weniger sein?'],
    school: ['Gleich verteilen sich die {things} auf beide Seiten. Wo werden weniger sein?', 'Bevor die {things} landen: Auf welcher Seite werden weniger sein?'],
  },
  // N2 small amounts at a glance
  'N2:recognize': {
    little: ['Schau genau! Welche sind genauso viele?', 'Schau schnell! Welche sind genauso viele?'],
    middle: ['Schau genau hin! Wo sind genauso viele?', 'Gleich ist es wieder weg. Wo sind genauso viele?'],
    big: ['Schau ganz genau, es geht schnell! Wo sind genauso viele?', 'Das war nur kurz zu sehen. Wo sind genauso viele?'],
    school: ['Die {things} sind nur einen Augenblick zu sehen. Wo sind genauso viele?', 'Merk dir das Bild, es verschwindet gleich. Wo sind genauso viele?'],
  },
  // N3 number word sequence
  'N3:do': {
    little: ['Wir zählen zusammen. Zu jeder Zahl gehört eins.', 'Zähl mit! Zu jeder Zahl gehört eins.'],
    middle: ['Wir zählen die {things} zusammen. Bei jeder Zahl eins.', 'Zähl die {things} mit mir. Bei jeder Zahl eins.'],
    big: ['Wir zählen die {things} gemeinsam, bei jeder Zahl eins.', 'Ich sage die Zahlen, und du zählst mit: bei jeder Zahl eins.'],
    school: ['Wir zählen die {things} gemeinsam. Bei jeder Zahl genau eins.', 'Ich sage die Zahlen, und du zählst mit, bei jeder Zahl genau eins.'],
  },
  // N4 one-to-one counting
  'N4:do': {
    little: ['Zähl sie, jedes nur einmal.', 'Zähl alle, und jedes nur einmal.'],
    middle: ['Zähl die {things}, jedes nur einmal. Ich zähle mit.', 'Zähl die {things} mit mir, jedes einmal.'],
    big: ['Zähl die {things}, jedes nur einmal, und ich zähle mit.', 'Du zählst die {things}, jedes nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die {things} der Reihe nach, jedes genau einmal. Ich zähle mit.', 'Zähl alle {things}, jedes genau einmal. Ich zähle dabei mit.'],
  },
  // N5 give an amount
  'N5:apply': {
    little: ['{n} Freunde kommen. Leg für jeden eins hin.', 'Gleich kommen {n} Freunde. Jeder braucht eins.'],
    middle: ['{n} Freunde kommen gleich. Leg für jeden eins hin.', 'Gleich sind {n} Freunde da. Leg für jeden eins bereit.'],
    big: ['Gleich kommen {n} Freunde, und jeder braucht eins. Leg sie hin.', '{n} Freunde sind gleich da. Leg für jeden eins bereit.'],
    school: ['Gleich kommen {n} Freunde. Leg für jeden genau eins bereit.', 'Es kommen {n} Freunde, und jeder bekommt eins. Leg für alle genau eins hin.'],
  },
  'N5:check': {
    little: ['{who} gibt {figure.dat} {n} {things}. Stimmt das?', '{who} sagt, es sind {n} {things}. Stimmt das?'],
    middle: ['{who} hat {figure.dat} {n} {things} gegeben. Stimmt das?', '{who} sagt: Für {figure.acc} sind es {n} {things}. Stimmt das?'],
    big: ['{who} hat {figure.dat} {things} gegeben und sagt: Es sind {n}. Stimmt das?', '{who} meint, für {figure.acc} sind es jetzt {n} {things}. Stimmt das?'],
    school: ['{who} hat {figure.dat} {things} hingelegt und sagt: Genau {n}. Stimmt das?', '{who} behauptet, für {figure.acc} sind es genau {n} {things}. Stimmt das?'],
  },
  // N6 find how many
  'N6:recognize': {
    little: ['Wie viele {things} sind da?', 'Wie viele {things} siehst du?'],
    middle: ['Wie viele {things} sind {place}?', 'Schau genau hin. Wie viele {things} sind {place}?'],
    big: ['Schau mal genau hin. Wie viele {things} sind das {place}?', 'Wie viele {things} sind da {place}?'],
    school: ['Wie viele {things} sind {place}?', 'Schau dir die {things} {place} an. Wie viele sind es?'],
  },
  'N6:apply': {
    little: ['Welche Karte passt zu den {things}?', 'Welche Karte passt hier?'],
    middle: ['Hier sind die {things}. Welche Karte passt zu ihnen?', 'Welche Karte passt zu diesen {things}?'],
    big: ['Schau dir die {things} an. Welche Karte passt zu ihnen?', 'Hier sind {things}. Welche der Karten passt zu ihnen?'],
    school: ['Welche Karte passt genau zu den {things} hier?', 'Hier sind {things}. Welche Karte passt genau zu ihnen?'],
  },
  // N7 amount stays the same
  'N7:recognize': {
    little: ['Jetzt sind sie weit auseinander. Sind es mehr, weniger oder gleich viele?', 'Sie sind jetzt weit verteilt. Sind es mehr, weniger oder gleich viele?'],
    middle: ['Die {things} sind jetzt weit auseinander. Sind es mehr, weniger oder gleich viele?', 'Jetzt ist die Reihe lang. Sind es mehr, weniger oder gleich viele {things}?'],
    big: ['Die Reihe ist jetzt lang. Sind es mehr, weniger oder gleich viele {things}?', 'Die {things} haben sich weit verteilt. Sind es jetzt mehr, weniger oder gleich viele?'],
    school: ['Die {things} sind jetzt weit auseinander. Sind es dadurch mehr, weniger oder gleich viele?', 'Die {things} sind jetzt anders verteilt. Sind es mehr, weniger oder gleich viele wie vorher?'],
  },
  'N7:predict': {
    little: ['Gleich liegen sie ganz eng. Wie viele sind es dann?', 'Gleich sind sie ganz nah beisammen. Wie viele sind es dann?'],
    middle: ['Gleich sind die {things} ganz nah beisammen. Wie viele sind es dann?', 'Gleich sind die {things} ganz eng zusammen. Wie viele sind es dann?'],
    big: ['Gleich rücken die {things} ganz eng zusammen. Wie viele sind es dann?', 'Was meinst du? Wenn die {things} eng beisammen sind, wie viele sind es?'],
    school: ['Die {things} rücken gleich ganz eng aneinander. Wie viele sind es danach?', 'Stell dir vor, die {things} sind ganz eng beisammen. Wie viele sind es dann?'],
  },
  // N8 compare amounts exactly
  'N8-same:apply': {
    little: ['Für jeden gibt es ein Stück. Wie viele Stücke brauchen wir?', 'Jeder bekommt ein Stück. Wie viele Stücke sind das?'],
    middle: ['Jeder bekommt ein Stück. Wie viele Stücke brauchen wir?', 'Für jeden ein Stück. Wie viele Stücke sind das?'],
    big: ['Jeder von ihnen bekommt ein Stück. Wie viele Stücke brauchen wir?', 'Wir wollen für jeden ein Stück. Wie viele Stücke sind das?'],
    school: ['Jeder soll genau ein Stück bekommen. Wie viele Stücke brauchen wir?', 'Genau ein Stück für jeden. Wie viele Stücke sind das?'],
  },
  'N8-same:recognize': {
    little: ['Reichen die {things} für alle?', 'Reichen die {things} für uns?'],
    middle: ['Reichen die {things} für alle?', 'Schau die {things} an. Reichen sie für uns alle?'],
    big: ['Schau dir die {things} genau an. Reichen sie für alle?', 'Reichen die {things} für uns alle?'],
    school: ['Vergleiche die {things} mit uns allen. Reichen sie für alle?', 'Reichen die {things} für uns alle, für alle eine?'],
  },
  // N11 ordinal numbers
  'N11:recognize': {
    little: ['Wer ist der Erste?', 'Wer schwimmt als Erster?'],
    middle: ['Wer ist der Erste in der Reihe?', 'Schau dir die Reihe an. Wer ist der Erste?'],
    big: ['Schau dir die Reihe an. Wer schwimmt als Erster?', 'Alle schwimmen hintereinander. Wer ist der Erste?'],
    school: ['Alle schwimmen in einer Reihe. Wer ist der Erste?', 'Schau genau, wo die Reihe anfängt. Wer ist der Erste?'],
  },
  // N12 share fairly
  'N12:do': {
    little: ['Verteil sie so, dass alle gleich viele haben.', 'Alle sollen gleich viele haben.'],
    middle: ['Verteilst du die {things}? Alle sollen gleich viele bekommen.', 'Teil die {things} aus, alle bekommen gleich viele.'],
    big: ['Verteilst du die {things}? Wir sollen alle gleich viele bekommen.', 'Teil die {things} so aus, dass alle gleich viele haben.'],
    school: ['Verteil die {things} gerecht, sodass alle gleich viele bekommen.', 'Teilst du die {things} so aus, dass wir alle gleich viele haben?'],
  },
  'N12:check': {
    little: ['{who} sagt: Jetzt haben alle gleich viele. Stimmt das?', '{who} meint, alle haben gleich viele. Stimmt das?'],
    middle: ['{who} hat verteilt und sagt: Alle haben gleich viele. Stimmt das?', '{who} sagt, alle haben gleich viele bekommen. Stimmt das?'],
    big: ['{who} schaut die Häufchen an und sagt: Alle haben gleich viele. Stimmt das?', '{who} ist sicher, alle haben gleich viele {things}. Stimmt das?'],
    school: ['{who} behauptet, die {things} sind so verteilt, dass alle gleich viele haben. Stimmt das?', '{who} sagt, auf allen Häufchen liegen gleich viele {things}. Stimmt das?'],
  },
  'N12:apply': {
    little: ['Zwei Freunde wollen gerecht teilen. Welcher Haufen geht?', 'Welchen Haufen können zwei gerecht teilen?'],
    middle: ['Zwei Freunde wollen gerecht teilen. Welchen Haufen können sie teilen?', 'Welchen Haufen können zwei Freunde gerecht teilen?'],
    big: ['Zwei Freunde möchten gerecht teilen. Welcher Haufen geht gerecht auf?', 'Welchen Haufen können sich zwei Freunde gerecht teilen?'],
    school: ['Zwei Freunde wollen gerecht teilen. Bei welchem Haufen geht das genau auf?', 'Welchen Haufen können sich zwei Freunde gerecht teilen, ohne Rest?'],
  },
  // N14 split into parts
  'N14:apply': {
    little: ['Es gibt {n} {things} und zwei Plätze. Wie geht das?', 'Verteil {n} {things} auf zwei Plätze.'],
    middle: ['Es gibt {n} {things} und zwei Plätze. Wie können sie sich verteilen?', 'Verteil {n} {things} auf zwei Plätze. Geht es noch anders?'],
    big: ['{n} {things} sind an zwei Plätzen. Wie können sie sich verteilen?', 'Verteil {n} {things} auf zwei Plätze. Zeig noch eine andere Art.'],
    school: ['{n} {things} verteilen sich auf zwei Plätze. Welche Möglichkeiten gibt es?', 'Verteil {n} {things} auf zwei Plätze und zeig danach eine andere Art.'],
  },
  'N14:predict': {
    little: ['{n} sind es zusammen. {m} sind hier. Wie viele sind am anderen Platz?', 'Es sind {n}, und {m} sind hier. Wie viele sind am anderen Platz?'],
    middle: ['{n} {things} sind es zusammen, {m} sind hier. Wie viele sind am anderen Platz?', 'Es sind {n} {things}. {m} sind hier. Wie viele sind am anderen Platz?'],
    big: ['{n} {things} sind es zusammen. {m} sind hier. Wie viele sind am anderen Platz?', 'Von {n} {things} sind {m} hier. Wie viele sind am anderen Platz?'],
    school: ['{n} {things} sind es zusammen, und {m} davon sind hier. Wie viele sind am anderen Platz?', 'Von {n} {things} sind {m} hier. Wie viele sind am anderen Platz?'],
  },
  'N14:check': {
    little: ['{who} sagt, wie viele am anderen Platz sind. Stimmt das?', 'Wie viele sind am anderen Platz? Hat {who} recht?'],
    middle: ['{who} sagt, wie viele am anderen Platz sind. Stimmt das?', '{n} zusammen, {m} hier. Weiß {who}, wie viele am anderen Platz sind?'],
    big: ['{n} {things} zusammen, {m} hier. Weiß {who}, wie viele am anderen Platz sind?', 'Hat {who} recht damit, wie viele am anderen Platz sind?'],
    school: ['{n} {things} zusammen, und {m} hier. Hat {who} recht damit, wie viele am anderen Platz sind?', 'Hat {who} recht damit, wie viele am anderen Platz sind?'],
  },
  // N15 missing part
  'N15:predict': {
    little: ['Es sind {n}. Du siehst {m}. Wie viele sind versteckt?', 'Es sind {n}, und hier sind {m}. Wie viele sind versteckt?'],
    middle: ['Es sind {n} {things}. Du siehst {m}. Wie viele sind versteckt?', 'Insgesamt sind es {n} {things}. {m} siehst du. Wie viele sind versteckt?'],
    big: ['Es sind {n} {things}, aber du siehst nur {m}. Wie viele sind versteckt?', 'Insgesamt sind es {n}. Du siehst {m}. Wie viele sind versteckt?'],
    school: ['Insgesamt sind es {n} {things}, sichtbar sind {m}. Wie viele sind versteckt?', 'Es sind {n} {things}, und {m} siehst du. Wie viele sind versteckt?'],
  },
  'N15:apply': {
    little: ['Es gibt {n} Plätze, und {m} sind besetzt. Wie viele kommen noch?', '{m} sind schon da. Wie viele kommen noch?'],
    middle: ['Es gibt {n} Plätze, {m} sind besetzt. Wie viele kommen noch?', '{n} Plätze sind bereit. {m} sind besetzt. Wie viele kommen noch?'],
    big: ['Für {n} ist Platz, {m} sind schon da. Wie viele kommen noch?', 'Es sind {n} Plätze bereit, und {m} sind besetzt. Wie viele kommen noch?'],
    school: ['Es ist Platz für {n}, und {m} sind schon da. Wie viele kommen noch?', 'Es gibt {n} Plätze, und {m} sind besetzt. Wie viele kommen noch?'],
  },
  'N15:check': {
    little: ['{who} sagt: {k} sind versteckt. Stimmt das?', '{who} meint: {k} sind versteckt. Stimmt das?'],
    middle: ['{who} sagt: Dort sind {k} versteckt. Stimmt das?', '{who} meint: {k} sind versteckt. Stimmt das?'],
    big: ['{who} schaut genau und sagt: {k} sind versteckt. Stimmt das?', '{who} ist sich sicher: Dort sind {k} versteckt. Stimmt das?'],
    school: ['{who} behauptet: Genau {k} sind versteckt. Stimmt das?', '{who} überlegt und sagt: {k} sind versteckt. Stimmt das?'],
  },
  // N16 add to
  'N16:predict': {
    little: ['{m} sind versteckt. {k} kommen dazu. Wie viele sind es jetzt?', 'Da drin sind {m}. {k} kommen noch dazu. Wie viele sind es jetzt?'],
    middle: ['{m} sind {hideout} versteckt. {k} kommen dazu. Wie viele sind es jetzt?', 'Versteckt sind {m}. {k} kommen dazu. Wie viele sind es jetzt?'],
    big: ['{m} sind {hideout}, und {k} kommen dazu. Wie viele sind es jetzt?', 'Du siehst sie gerade kaum: {m} und {k} dazu. Wie viele sind es jetzt?'],
    school: ['{m} sind {hideout}. {k} kommen noch dazu. Wie viele sind es jetzt dort?', 'Ohne nachzuschauen: {m} {things} und {k} dazu. Wie viele sind es jetzt?'],
  },
  // Eulentour Z16·Ma.
  'N16:do': {
    little: ['Hier sind {m}. Leg dazu, bis es {n} sind.', 'Leg dazu. Es sollen {n} sein.'],
    middle: ['Hier sind {m}. Leg dazu, bis es {n} sind.', 'Es sind {m} {things}. Leg dazu, bis es {n} sind.'],
    big: ['Hier liegen {m} {things}. Leg dazu, bis es {n} werden.', 'Es sollen {n} {things} sein. Leg dazu, was noch gebraucht wird.'],
    school: ['Hier liegen {m} {things}. Leg genau so lange dazu, bis es {n} sind.', 'Es sollen genau {n} {things} werden. Leg dazu, bis es passt.'],
  },
  'N16:check': {
    little: ['{m} sind da, und {k} kommen dazu. {who} sagt: {n}. Stimmt das?', '{k} kommen dazu. {who} sagt: {n}. Stimmt das?'],
    middle: ['{m} sind da, und {k} kommen dazu. {who} sagt: {n}. Stimmt das?', '{who} rechnet: {m} und {k} dazu sind {n}. Stimmt das?'],
    big: ['Es waren {m}, und {k} kamen dazu. {who} sagt: {n}. Stimmt das?', '{who} rechnet laut: {m} und {k} dazu sind {n}. Stimmt das?'],
    school: ['Zu {m} {things} kommen {k} dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} behauptet: {m} und {k} dazu ergeben {n}. Stimmt das?'],
  },
  'N16:apply': {
    little: ['{m} sind da. {k} kommen dazu. Wie viele sind es jetzt?', 'Es sind {m}, und {k} kommen dazu. Wie viele sind es jetzt?'],
    middle: ['{m} {things} sind da, und {k} kommen dazu. Wie viele sind es jetzt?', 'Auf dem Wasser sind {m} {things}. {k} kommen dazu. Wie viele sind es jetzt?'],
    big: ['Es sind {m} {things}, dann kommen {k} dazu. Wie viele sind es jetzt?', 'Es sind schon {m} {things} da, und {k} kommen dazu. Wie viele sind es jetzt?'],
    school: ['Es sind {m} {things}. Dann kommen {k} dazu. Wie viele sind es jetzt?', 'Zu den {m} {things} kommen {k} dazu. Wie viele sind es jetzt?'],
  },
  // N17 take away
  'N17:check': {
    little: ['Es sind {n}, und {k} gehen weg. {who} sagt, {m} sind übrig. Stimmt das?', '{k} gehen weg. {who} sagt, {m} sind übrig. Stimmt das?'],
    middle: ['Es sind {n}, und {k} gehen weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} rechnet: {n}, {k} gehen weg, dann sind {m} übrig. Stimmt das?'],
    big: ['Es waren {n}, und {k} sind weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} rechnet laut: {n}, {k} gehen weg, dann sind {m} übrig. Stimmt das?'],
    school: ['Von {n} {things} gehen {k} weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} behauptet: {n}, {k} gehen weg, dann sind {m} übrig. Stimmt das?'],
  },
  'N17:apply': {
    little: ['Es sind {n} {things}. {k} fliegen weg. Wie viele sind übrig?', '{k} fliegen weg. Wie viele sind übrig?'],
    middle: ['{n} {things} sind da, und {k} fliegen weg. Wie viele sind übrig?', 'Es sind {n} {things}. {k} fliegen weg. Wie viele sind übrig?'],
    big: ['Es sind {n} {things}, dann fliegen {k} weg. Wie viele sind übrig?', '{n} {things} sind da, und {k} davon fliegen weg. Wie viele sind übrig?'],
    school: ['Es sind {n} {things}. Dann fliegen {k} weg. Wie viele sind übrig?', 'Von den {n} {things} fliegen {k} weg. Wie viele sind übrig?'],
  },
  // N19 difference
  'N19:apply': {
    little: ['Es sind {n} {things} und {m} Stücke. Wie viele fehlen?', 'Es sind zu wenig Stücke da. Wie viele fehlen?'],
    middle: ['Es sind {n} {things}, aber nur {m} Stücke. Wie viele Stücke fehlen?', 'Es sind {n} {things} und {m} Stücke. Wie viele fehlen?'],
    big: ['Es sind {n} {things} da, und es gibt {m} Stücke. Wie viele Stücke fehlen?', 'Für {n} {things} gibt es nur {m} Stücke. Wie viele fehlen?'],
    school: ['{n} {things} warten, aber es sind nur {m} Stücke da. Wie viele fehlen?', 'Für {n} {things} liegen {m} Stücke bereit. Wie viele Stücke fehlen?'],
  },
  'N19:check': {
    little: ['Es sind {n} {things} und {m} Stücke. {who} sagt, {k} fehlen. Stimmt das?', '{who} sagt, es fehlen {k} Stücke. Stimmt das?'],
    middle: ['Es sind {n} {things}, aber nur {m} Stücke. {who} sagt: {k} fehlen. Stimmt das?', '{who} rechnet: {n} {things}, {m} Stücke, dann fehlen {k}. Stimmt das?'],
    big: ['Für {n} {things} gibt es {m} Stücke. {who} sagt: {k} fehlen. Stimmt das?', '{who} rechnet laut: {n} und {m}, dann fehlen {k}. Stimmt das?'],
    school: ['{n} {things} warten, und {m} Stücke sind da. {who} sagt: {k} fehlen. Stimmt das?', '{who} behauptet: {n} {things}, {m} Stücke, dann fehlen {k}. Stimmt das?'],
  },
  'N19:recognize': {
    little: ['Wie viele {things} hast du mehr als {who}?', 'Wie viele hast du mehr als {who}?'],
    middle: ['Wie viele {things} hast du mehr als {who}?', 'Schau deine und die von {who.dat} an. Wie viele {things} hast du mehr?'],
    big: ['Vergleiche deine {things} mit denen von {who.dat}. Wie viele hast du mehr?', 'Wie viele {things} hast du mehr, als {who} hat?'],
    school: ['Vergleiche deine {things} mit denen von {who.dat}. Wie viele hast du mehr?', 'Du und {who} habt beide {things}. Wie viele hast du mehr?'],
  },
  // Am Froschteich gefragt: Ziffern, der Zahlenstrahl, mitzählen, der fehlende Teil
  'N20:do': {
    little: ['Wo ist die {n}?', 'Finde die {n}.'],
    middle: ['Wo ist die {n}?', 'Schau genau. Wo ist die {n}?'],
    big: ['Schau dir die Zahlen an. Wo ist die {n}?', 'Findest du die {n} bei den Zahlen?'],
    school: ['Schau dir alle Zahlen an. Wo ist die {n}?', 'Welche von diesen Zahlen ist die {n}?'],
  },
  'N20:recognize': {
    little: ['Welche Zahl ist das?', 'Was für eine Zahl ist das?'],
    middle: ['Welche Zahl ist das?', 'Schau genau. Welche Zahl ist es?'],
    big: ['Schau genau hin. Welche Zahl ist das?', 'Welche Zahl siehst du da?'],
    school: ['Schau dir das Schild genau an. Welche Zahl ist das?', 'Welche Zahl steht da, was meinst du?'],
  },
  'N10:do': {
    little: ['Welche Zahl ist größer als {n}?', 'Wo ist eine größere Zahl?'],
    middle: ['Wo ist eine Zahl, die größer ist als {n}?', 'Such eine Zahl, die größer ist als {n}.'],
    big: ['Schau die Reihe entlang. Wo ist eine Zahl, die größer ist als {n}?', 'Welche Zahl in der Reihe ist größer als {n}?'],
    school: ['Schau die Reihe entlang. Such eine Zahl, die größer ist als {n}.', 'Wo in der Reihe steht eine Zahl, die größer ist als {n}?'],
  },
  'N10:recognize': {
    little: ['Welche Zahl ist versteckt?', 'Welche Zahl ist darunter?'],
    middle: ['Welche Zahl ist da versteckt?', 'Etwas deckt eine Zahl zu. Welche?'],
    big: ['Schau die Zahlen daneben an. Welche ist versteckt?', 'Etwas deckt eine Zahl in der Reihe zu. Welche?'],
    school: ['Schau dir die Zahlen auf beiden Seiten an. Welche ist versteckt?', 'Welche Zahl in der Reihe ist zugedeckt?'],
  },
  'N10:predict': {
    little: ['Es geht einen Schritt weiter. Wohin geht es dann?', 'Wohin geht der nächste Schritt?'],
    middle: ['Einen Schritt weiter. Wohin geht es dann?', 'Wohin geht der nächste Schritt?'],
    big: ['Es geht immer einen Schritt weiter. Wohin geht es jetzt?', 'Denk an den nächsten Schritt. Wohin geht es?'],
    school: ['Es geht immer einen Schritt weiter die Reihe entlang. Wohin jetzt?', 'Denk einen Schritt voraus. Wohin geht es als Nächstes?'],
  },
  'N3:check': {
    little: ['{who} hat gezählt. Stimmt das?', '{who} hat mitgezählt. Stimmt das?'],
    middle: ['{who} hat mitgezählt. Stimmt das?', '{who} hat die Zahlen gesagt. Stimmt das?'],
    big: ['{who} hat die ganze Zeit mitgezählt. Stimmt das?', '{who} hat beim Zählen die Zahlen gesagt. Stimmt das?'],
    school: ['{who} hat Zahl für Zahl mitgezählt. Stimmt das?', '{who} hat die Zahlen der Reihe nach gesagt. Stimmt das?'],
  },
  'N15:recognize': {
    little: ['Wie viele fehlen bis {n}?', 'Es soll bis {n} gehen. Wie viele fehlen?'],
    middle: ['Wie viele fehlen noch bis {n}?', 'Es geht bis {n}. Wie viele fehlen noch?'],
    big: ['Schau, wie weit es bis {n} ist. Wie viele fehlen?', 'Bis {n}: Wie viele fehlen noch?'],
    school: ['Schau dir die Lücke bis {n} an. Wie viele fehlen noch?', 'Es soll bis {n} reichen. Wie viele fehlen noch?'],
  },
  // N21 count to 20
  'N21:do': {
    little: ['Zähl sie, jedes nur einmal.', 'Zähl alle, und jedes nur einmal.'],
    middle: ['Zähl die {things}, jedes nur einmal. Ich zähle mit.', 'Zähl die {things} mit mir, jedes einmal.'],
    big: ['Das sind viele. Zähl die {things}, jedes einmal, ich zähle mit.', 'Du zählst die {things}, jedes nur einmal. Ich zähle dabei mit.'],
    school: ['Das sind viele {things}. Zähl jedes genau einmal, ich zähle mit.', 'Zähl die {things} der Reihe nach, jedes genau einmal. Ich zähle mit.'],
  },
  // N22 estimate roughly
  'N22:recognize': {
    little: ['Wie viele {things} sind das ungefähr?', 'Ungefähr wie viele {things} sind es?'],
    middle: ['Wie viele {things} sind das ungefähr? Fünf, zehn oder zwanzig?', 'Nur schauen, ohne zählen: Wie viele sind das ungefähr?'],
    big: ['Ohne zu zählen: Wie viele {things} sind das ungefähr?', 'Schau nur kurz hin. Wie viele {things} sind das ungefähr?'],
    school: ['Schätz einmal, ohne zu zählen. Wie viele {things} sind das ungefähr?', 'Ohne zu zählen: Wie viele {things} sind das wohl ungefähr?'],
  },
  'N22:predict': {
    little: ['Es kommen noch mal so viele. Wie viele sind es dann ungefähr?', 'Gleich kommen noch mal so viele. Wie viele sind es dann ungefähr?'],
    middle: ['Gleich kommen noch einmal so viele. Wie viele sind es dann ungefähr?', 'Noch einmal so viele kommen. Wie viele sind es dann ungefähr?'],
    big: ['Gleich kommen noch einmal so viele {things}. Wie viele sind es dann ungefähr?', 'Noch einmal so viele {things} kommen. Wie viele sind es dann ungefähr?'],
    school: ['Gleich landen noch einmal so viele {things}. Wie viele sind es dann ungefähr?', 'Stell dir vor, es kommen noch einmal so viele {things}. Wie viele sind es dann ungefähr?'],
  },
  'N22:check': {
    little: ['{who} sagt, es sind ungefähr {n}. Stimmt das?', '{who} meint, es sind so etwa {n}. Stimmt das?'],
    middle: ['{who} sagt: Das sind ungefähr {n}. Stimmt das?', '{who} schaut kurz hin und sagt: ungefähr {n}. Stimmt das?'],
    big: ['{who} schaut nur kurz hin und sagt: ungefähr {n}. Stimmt das?', '{who} schätzt, ohne zu zählen: ungefähr {n}. Stimmt das?'],
    school: ['{who} schätzt, ohne zu zählen, und sagt: ungefähr {n}. Stimmt das?', '{who} behauptet: Das sind ungefähr {n} {things}. Stimmt das?'],
  },
  // Asked at the pond (diving, bread)
  'N8-same:check': {
    little: ['{who} sagt: Das reicht. Stimmt das?', '{who} meint, die Stücke reichen. Stimmt das?'],
    middle: ['{who} sagt: Die Stücke reichen für alle. Stimmt das?', '{who} meint, die Stücke reichen für alle. Stimmt das?'],
    big: ['{who} schaut die Stücke an und sagt: Das reicht für alle. Stimmt das?', '{who} ist sicher, die Stücke reichen für alle. Stimmt das?'],
    school: ['{who} behauptet, die Stücke reichen für alle. Stimmt das?', '{who} sagt, die Stücke werden für alle reichen. Stimmt das?'],
  },
  'N7:check': {
    little: ['{who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} meint, jetzt sind es {n}. Stimmt das?'],
    middle: ['{who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} meint, jetzt sind es {n} {things}. Stimmt das?'],
    big: ['{who} schaut hin und sagt: Jetzt sind es {n} {things}. Stimmt das?', '{who} ist sicher, jetzt sind es {n} {things}. Stimmt das?'],
    school: ['{who} behauptet, jetzt sind es nur noch {n} {things}. Stimmt das?', '{who} sagt, jetzt sind es insgesamt {n} {things}. Stimmt das?'],
  },
  'N8-fewer:recognize': {
    little: ['Wo sind weniger {things}?', 'Wo gibt es weniger {things}?'],
    middle: ['Wo sind weniger {things}, hier oder dort?', 'Schau dir beide an. Wo sind weniger {things}?'],
    big: ['Schau dir beide genau an. Wo sind weniger {things}?', 'Hier und dort sind {things}. Wo sind weniger?'],
    school: ['Vergleiche beide Mengen. Wo sind weniger {things}?', 'Du kannst auch zählen. Wo sind weniger {things}?'],
  },
  'N8-fewer:check': {
    little: ['{who} sagt, wo weniger sind. Stimmt das?', 'Dort weniger? Hat {who} recht?'],
    middle: ['{who} sagt, dort sind weniger {things}. Stimmt das?', 'Sind dort weniger, wie {who} sagt?'],
    big: ['{who} glaubt, dort sind weniger {things}. Stimmt das?', 'Sind dort wirklich weniger, wie {who} sagt?'],
    school: ['{who} glaubt, auf dieser Seite sind weniger {things}. Stimmt das?', 'Hat {who} recht, dass dort weniger sind?'],
  },
  'N8-more:recognize': {
    little: ['Wo sind mehr {things}?', 'Wo gibt es mehr {things}?'],
    middle: ['Wo sind mehr {things}, hier oder dort?', 'Schau dir beide an. Wo sind mehr {things}?'],
    big: ['Schau dir beide genau an. Wo sind mehr {things}?', 'Hier und dort sind {things}. Wo sind mehr?'],
    school: ['Vergleiche beide Mengen. Wo sind mehr {things}?', 'Du kannst auch zählen. Wo sind mehr {things}?'],
  },
  'N2:check': {
    little: ['{who} sagt: {n}. Stimmt das?', '{who} meint, es waren {n}. Stimmt das?'],
    middle: ['{who} hat kurz hingeschaut und sagt: {n}. Stimmt das?', '{who} sagt, es waren {n}. Stimmt das?'],
    big: ['{who} hat nur einen Moment hingeschaut und sagt: {n}. Stimmt das?', '{who} ist sicher, es waren {n}. Stimmt das?'],
    school: ['{who} hat sie nur kurz gesehen und sagt: {n}. Stimmt das?', '{who} behauptet, es waren genau {n}. Stimmt das?'],
  },
  // Zuerst an der Kreuzung gefragt (1b, gestrichen am 10. Dezember 2026). Eulentour inhalt/modell/formulierungen: Z4·Pr,
  // Z9-mehr·Er, Z9-weniger·Er, Z17·Vo, R3·An; die Kreuzung hat ihre eigene Fassung.
  'N4:check': {
    little: ['{who} zählt. Zählt {who} jedes einmal?', '{who} hat gezählt. Hat {who} jedes nur einmal gezählt?'],
    middle: ['{who} zählt. Hat {who} jedes einmal gezählt?', 'Schau, wie {who} zählt. Hat {who} jedes einmal gezählt?'],
    big: ['Schau genau, wie {who} zählt. Hat {who} jedes einmal gezählt?', '{who} zeigt beim Zählen auf sie. Hat {who} jedes einmal gezählt?'],
    school: ['Schau {who} beim Zählen genau zu. Hat {who} jedes genau einmal gezählt?', '{who} zählt und zeigt dabei auf sie. Hat {who} jedes genau einmal gezählt?'],
  },
  'N9-more:recognize': {
    little: ['Es sind {n} {things}. Einer kommt dazu. Wie viele sind es jetzt?', 'Noch einer kommt dazu. Wie viele sind es jetzt?'],
    middle: ['Es sind {n} {things}. Einer kommt dazu. Wie viele sind es jetzt?', 'Hier sind {n} {things}, einer kommt dazu. Wie viele sind es jetzt?'],
    big: ['Hier sind {n} {things}, und einer kommt dazu. Wie viele sind es jetzt?', 'Zu den {n} {things} kommt einer dazu. Wie viele sind es jetzt?'],
    school: ['Es waren {n} {things}. Dann kam einer dazu. Wie viele sind es jetzt?', 'Zu {n} {things} kommt einer dazu. Wie viele sind es jetzt?'],
  },
  'N9-more:predict': {
    little: ['Es sind {n}, und einer kommt dazu. Wie viele sind es dann?', 'Gleich kommt einer dazu. Wie viele sind es dann?'],
    middle: ['Es sind {n}. Gleich kommt einer dazu. Wie viele sind es dann?', 'Kommt noch einer dazu, wie viele {things} sind es dann?'],
    big: ['Es sind {n} {things}. Gleich kommt einer dazu. Wie viele sind es dann?', 'Zu den {n} kommt gleich einer dazu. Wie viele sind es dann?'],
    school: ['Es sind {n} {things}. Gleich kommt noch einer dazu. Wie viele sind es dann?', 'Denk voraus: {n} {things} und einer dazu. Wie viele sind das?'],
  },
  'N9-fewer:predict': {
    little: ['Es sind {n}, und einer geht weg. Wie viele sind es dann?', 'Gleich geht einer weg. Wie viele sind es dann?'],
    middle: ['Es sind {n}. Gleich geht einer weg. Wie viele sind es dann?', 'Geht einer weg, wie viele {things} sind es dann?'],
    big: ['Es sind {n} {things}. Gleich geht einer weg. Wie viele sind es dann?', 'Von den {n} geht gleich einer weg. Wie viele sind es dann?'],
    school: ['Es sind {n} {things}. Gleich geht einer weg. Wie viele sind es dann noch?', 'Denk voraus: {n} {things}, und einer geht. Wie viele sind das dann?'],
  },
  'N9-fewer:recognize': {
    little: ['Es sind {n} {things}. Einer geht weg. Wie viele sind es jetzt?', 'Einer ist weg. Wie viele sind es jetzt?'],
    middle: ['Es sind {n} {things}. Einer geht weg. Wie viele sind es jetzt?', 'Hier sind {n} {things}, einer geht weg. Wie viele sind es jetzt?'],
    big: ['Hier sind {n} {things}, und einer geht weg. Wie viele sind es jetzt?', 'Von den {n} {things} geht einer weg. Wie viele sind es jetzt?'],
    school: ['Es waren {n} {things}. Dann ging einer weg. Wie viele sind es jetzt?', 'Von {n} {things} geht einer weg. Wie viele sind es jetzt?'],
  },
  // Eulentour Z9-mehr·Pr, Z9-mehr·Ma, Z9-weniger·Pr; Z9-weniger·Vo ohne das Zudecken.
  'N9-more:check': {
    little: ['Es sind {n}, und einer kommt dazu. {who} sagt: {m}. Stimmt das?', 'Einer kommt dazu. {who} sagt: {m}. Stimmt das?'],
    middle: ['Es sind {n}, und einer kommt dazu. {who} sagt: {m}. Stimmt das?', 'Zu {n} kommt einer dazu. {who} sagt: {m}. Stimmt das?'],
    big: ['Es waren {n}, und einer kam dazu. {who} sagt: Jetzt sind es {m}. Stimmt das?', '{who} rechnet: {n} und einer dazu sind {m}. Stimmt das?'],
    school: ['Zu {n} {things} kommt einer dazu. {who} sagt: Jetzt sind es {m}. Stimmt das?', '{who} behauptet: {n} und einer dazu sind {m}. Stimmt das?'],
  },
  'N9-more:do': {
    little: ['Hier sind {n}. Mach einen mehr.', 'Mach einen mehr.'],
    middle: ['Hier sind {n} {things}. Mach, dass es einer mehr ist.', 'Hier sind {n} {things}. Leg so hin, dass es einer mehr ist.'],
    big: ['Hier liegen {n} {things}. Mach, dass es genau einer mehr ist.', 'Es sind {n} {things}. Es soll einer mehr sein. Mach das.'],
    school: ['Hier liegen {n} {things}. Sorg dafür, dass es genau einer mehr ist.', 'Aus {n} {things} soll einer mehr werden. Mach das.'],
  },
  'N9-fewer:predict': {
    little: ['Es sind {n} {things}. Gleich geht einer weg. Wie viele sind es dann?', 'Gleich geht einer weg. Was meinst du, wie viele sind es dann?'],
    middle: ['Es sind {n}. Gleich geht einer weg. Wie viele sind es dann?', 'Geht einer weg, wie viele {things} sind es dann?'],
    big: ['Es sind {n} {things}. Gleich geht einer weg. Wie viele sind es dann?', 'Von den {n} geht gleich einer weg. Wie viele sind es dann?'],
    school: ['Es sind {n} {things}. Gleich geht einer davon weg. Wie viele sind es dann?', 'Ohne nachzuschauen: {n} {things}, und einer geht weg. Wie viele sind das?'],
  },
  'N9-fewer:check': {
    little: ['Es sind {n}, und einer geht weg. {who} sagt: {m}. Stimmt das?', 'Einer geht weg. {who} sagt: {m}. Stimmt das?'],
    middle: ['Es sind {n}, und einer geht weg. {who} sagt: {m}. Stimmt das?', 'Von {n} geht einer weg. {who} sagt: {m}. Stimmt das?'],
    big: ['Es waren {n}, und einer ging weg. {who} sagt: Jetzt sind es {m}. Stimmt das?', '{who} rechnet: {n}, einer geht weg, das sind {m}. Stimmt das?'],
    school: ['Von {n} {things} geht einer weg. {who} sagt: Jetzt sind es {m}. Stimmt das?', '{who} behauptet: {n}, einer geht weg, das sind {m}. Stimmt das?'],
  },
  'N17:predict': {
    little: ['Es sind {n} {things}. Gleich gehen {k} weg. Wie viele sind dann übrig?', 'Gleich gehen {k}. Wie viele sind dann übrig?'],
    middle: ['Es sind {n} {things}. Gleich gehen {k} weg. Wie viele sind dann übrig?', '{n} {things} sind da, und {k} gehen gleich. Wie viele sind dann übrig?'],
    big: ['Es sind {n} {things}, und gleich gehen {k} weg. Wie viele sind dann übrig?', 'Bevor sie gehen: {n} {things}, und {k} gehen weg. Wie viele sind dann übrig?'],
    school: ['Es sind {n} {things}. Gleich gehen {k} davon weg. Wie viele sind dann übrig?', 'Ohne nachzuschauen: {n} {things}, und {k} gehen gleich. Wie viele sind dann übrig?'],
  },
  'S3:apply': {
    little: ['Wo ist {place}?', 'Welcher Weg führt nach {place}?'],
    middle: ['Hier teilt sich der Weg. Wo ist {place}?', 'Der Weg teilt sich. Welcher Weg führt nach {place}?'],
    big: ['Hier teilt sich der Weg. Wo ist {place}, wenn wir weitergehen?', 'Der Weg teilt sich hier in zwei. Wo ist {place}?'],
    school: ['Hier teilt sich der Weg. In Laufrichtung gesehen: Wo ist {place}?', 'Der Weg teilt sich hier in zwei. Welcher Weg führt nach {place}?'],
  },
  // M4 Fassungsvermögen vergleichen: zwei Gefäße, in die man hineinsehen kann (das Picknick hat eigene Sätze
  // für Becher und Flasche). Höher heißt nicht immer mehr.
  'M4:recognize': {
    little: ['Wo ist mehr drin?', 'In welchem ist mehr drin?'],
    middle: ['Schau beide an. Wo ist mehr drin?', 'In welchem von beiden ist mehr drin?'],
    big: ['Schau dir beide genau an. Wo ist mehr drin?', 'In welchem von beiden ist gerade mehr drin?'],
    school: ['Vergleiche die beiden genau. In welchem ist mehr drin?', 'Schau beide gut an. Wo ist mehr drin?'],
  },
  'M4:predict': {
    little: ['Wir gießen es um. Wie hoch steht es dann?', 'Wir gießen es in den anderen. Wie hoch steht es dann?'],
    middle: ['Wir gießen es in den anderen. Wie hoch steht es dann?', 'Wenn wir es umgießen, wie hoch steht es dann?'],
    big: ['Wir gießen alles in den anderen. Wie hoch steht es dort?', 'Bevor wir umgießen: Wie hoch wird es stehen?'],
    school: ['Denk voraus: Wir gießen alles in den anderen. Wie hoch steht es dann?', 'Wenn wir alles umgießen, wie hoch wird es dann stehen?'],
  },
  'M4:check': {
    little: ['{who} sagt: Da ist mehr drin. Stimmt das?', '{who} meint, hier ist mehr drin. Stimmt das?'],
    middle: ['{who} meint, in diesem ist mehr drin. Stimmt das?', '{who} sagt, hier ist mehr drin. Stimmt das?'],
    big: ['{who} schaut hin und sagt: In diesem ist mehr drin. Stimmt das?', '{who} ist sicher, hier ist mehr drin. Stimmt das?'],
    school: ['{who} sagt, im höheren ist mehr drin. Stimmt das?', '{who} behauptet, hier ist mehr drin, weil es höher steht. Stimmt das?'],
  },
  'M4:apply': {
    little: ['Wir brauchen viel für später. Welches nehmen wir?', 'Welches nehmen wir für später?'],
    middle: ['Wir brauchen viel für später. Welches nehmen wir?', 'Welches nehmen wir, damit wir reichlich haben?'],
    big: ['Wir wollen reichlich für später. Welches nehmen wir mit?', 'Welches sollen wir füllen, damit es später reicht?'],
    school: ['Wir wollen reichlich für später. Welches von beiden nehmen wir mit?', 'Denk an später: Mit welchem haben wir reichlich dabei?'],
  },
  // P1 bis P7 Muster (zuerst die Brücke am Bach, später die Kette am Eiswagen): {things} ist, woraus das Muster
  // besteht (Latten, Ringe). Aus Eulentour (bach/saetze.js) wo es den Satz gibt.
  'P1:do': {
    little: ['Leg die gleichen Farben zusammen, bitte.', 'Legst du gleiche Farben zusammen?'],
    middle: ['Legst du gleiche Farben zusammen?', 'Leg die {things} nach Farben zusammen, bitte.'],
    big: ['Alles liegt durcheinander. Legst du gleiche Farben zusammen?', 'Sortierst du die {things} nach Farben?'],
    school: ['Alles liegt durcheinander. Sortierst du die {things} nach ihrer Farbe?', 'Sortier die {things} bitte: gleiche Farben zusammen.'],
  },
  'P1:check': {
    little: ['{who} sagt, alles ist sortiert. Stimmt das?', '{who} meint, alles ist sortiert. Stimmt das?'],
    middle: ['{who} sagt, die Farben sind jetzt sortiert. Stimmt das?', '{who} meint, alle Farben liegen zusammen. Stimmt das?'],
    big: ['{who} schaut auf die Tücher und sagt: alles sortiert. Stimmt das?', '{who} ist sicher, die Farben sind jetzt sortiert. Stimmt das?'],
    school: ['{who} behauptet, die {things} sind nach Farben sortiert. Stimmt das?', '{who} sagt, die Farben liegen jetzt zusammen. Stimmt das?'],
  },
  'P2:do': {
    little: ['Was kommt in die Lücke?', 'Schau auf den Plan. Welche kommt hierhin?'],
    middle: ['Schau auf den Plan. Was kommt in die Lücke?', 'Machst du es wie auf dem Plan?'],
    big: ['Schau auf den Plan. Welche {things} kommen in die Lücken?', 'Setzt du es wieder zusammen wie auf dem Plan?'],
    school: ['Vergleich mit dem Plan. Welche {things} gehören in die Lücken?', 'Reparierst du es so, dass es aussieht wie auf dem Plan?'],
  },
  'P2:check': {
    little: ['{who} sagt, es sieht aus wie auf dem Plan. Stimmt das?', '{who} meint, es ist jetzt wie auf dem Plan. Stimmt das?'],
    middle: ['{who} sagt, jetzt sieht es aus wie auf dem Plan. Stimmt das?', '{who} meint, es ist wieder wie der Plan. Stimmt das?'],
    big: ['{who} vergleicht und sagt: genau wie der Plan. Stimmt das?', '{who} ist sicher, es sieht aus wie auf dem Plan. Stimmt das?'],
    school: ['{who} behauptet, es sieht genau aus wie auf dem Plan. Stimmt das?', '{who} sagt, es passt wieder zum Plan. Stimmt das?'],
  },
  'P3:do': {
    little: ['Wie geht es weiter?', 'Was kommt jetzt?'],
    middle: ['Hier hört es auf. Wie geht es weiter?', 'Machst du genauso weiter?'],
    big: ['Der Plan hört hier auf. Machst du genauso weiter?', 'Wie geht es weiter? Setz die nächsten ein.'],
    school: ['Der Plan zeigt nur den Anfang. Machst du genauso weiter?', 'Mach bitte genauso weiter. Wie geht es weiter?'],
  },
  'P3:recognize': {
    little: ['Welche kommt als Nächste?', 'Was kommt jetzt?'],
    middle: ['Schau dir die Reihe an. Welche kommt als Nächste?', 'Welche kommt jetzt?'],
    big: ['Schau dir die Reihe genau an. Welche kommt als Nächste?', 'Es geht immer gleich. Welche kommt als Nächste?'],
    school: ['Schau, wie die Reihe geht. Welche kommt als Nächste?', 'Die Reihe geht gleich weiter. Welche kommt als Nächste?'],
  },
  'P3:predict': {
    little: ['Welche kommt ganz ans Ende?', 'Und welche kommt ans Ende?'],
    middle: ['Welche kommt ganz ans Ende?', 'Denk voraus. Welche kommt ans Ende?'],
    big: ['Denk voraus: Welche kommt ganz ans Ende?', 'Dazwischen sind Lücken. Welche kommt ans Ende?'],
    school: ['Denk voraus, ohne die Lücken zu füllen. Welche kommt ans Ende?', 'Welche kommt ganz ans Ende, wenn es gleich weitergeht?'],
  },
  'P3:check': {
    little: ['{who} sagt, was als Nächstes kommt. Stimmt das?', '{who} meint, die kommt jetzt. Stimmt das?'],
    middle: ['{who} sagt, welche als Nächste kommt. Stimmt das?', '{who} meint, die kommt als Nächste. Stimmt das?'],
    big: ['{who} schaut auf die Reihe und sagt, was kommt. Stimmt das?', '{who} ist sicher, welche als Nächste kommt. Stimmt das?'],
    school: ['{who} behauptet zu wissen, welche als Nächste kommt. Stimmt das?', '{who} sagt, die Reihe geht mit {@it}der da weiter. Stimmt das?'],
  },
  'P4:do': {
    little: ['Da ist eine Lücke. Welche kommt hinein?', 'Was kommt in die Lücke?'],
    middle: ['Da ist eine Lücke. Welche kommt hinein?', 'Welche passt in die Lücke?'],
    big: ['In der Reihe ist eine Lücke. Welche kommt hinein?', 'Schau dir die Reihe an. Welche passt in die Lücke?'],
    school: ['In der Reihe ist eine Lücke. Welche gehört dorthin?', 'Schau, wie die Reihe geht. Welche passt in die Lücke?'],
  },
  'P4:recognize': {
    little: ['Eine ist falsch. Welche ist es?', 'Welche ist falsch?'],
    middle: ['Eine davon ist falsch. Welche ist es?', 'Hier ist eine verkehrt. Welche ist es?'],
    big: ['Eine der {things} sitzt falsch. Welche?', 'Schau dir die Reihe an. Welche ist falsch?'],
    school: ['Eine der {things} ist am falschen Platz. Welche tauschen wir aus?', 'Schau, wie die Reihe geht. Welche ist falsch?'],
  },
  'P4:check': {
    little: ['{who} sagt, {@it}die da ist falsch. Stimmt das?', '{who} meint, {@it}die da ist falsch. Stimmt das?'],
    middle: ['{who} sagt, {@it}die da ist falsch. Stimmt das?', '{who} meint, {@it}die da ist am falschen Platz. Stimmt das?'],
    big: ['{who} zeigt auf eine und sagt: die ist falsch. Stimmt das?', '{who} ist sicher, {@it}die da ist am falschen Platz. Stimmt das?'],
    school: ['{who} behauptet, {@it}die da sitzt an der falschen Stelle. Stimmt das?', '{who} sagt, {@it}die da ist am falschen Platz. Stimmt das?'],
  },
  'P5:do': {
    little: ['Wie geht es weiter?', 'Was kommt jetzt?'],
    middle: ['Hier hört es auf. Wie geht es weiter?', 'Machst du genauso weiter?'],
    big: ['Der Plan hört hier auf. Machst du genauso weiter?', 'Wie geht es weiter? Setz die nächsten ein.'],
    school: ['Der Plan zeigt nur den Anfang. Machst du genauso weiter?', 'Mach bitte genauso weiter. Wie geht es weiter?'],
  },
  'P5:recognize': {
    little: ['Welche kommt als Nächste?', 'Was kommt jetzt?'],
    middle: ['Schau dir die Reihe an. Welche kommt als Nächste?', 'Welche kommt jetzt?'],
    big: ['Schau dir die Reihe genau an. Welche kommt als Nächste?', 'Es geht immer gleich. Welche kommt als Nächste?'],
    school: ['Schau, wie die Reihe geht. Welche kommt als Nächste?', 'Die Reihe geht gleich weiter. Welche kommt als Nächste?'],
  },
  'P5:predict': {
    little: ['Welche kommt ganz ans Ende?', 'Und welche kommt ans Ende?'],
    middle: ['Welche kommt ganz ans Ende?', 'Denk voraus. Welche kommt ans Ende?'],
    big: ['Denk voraus: Welche kommt ganz ans Ende?', 'Dazwischen sind Lücken. Welche kommt ans Ende?'],
    school: ['Denk voraus, ohne die Lücken zu füllen. Welche kommt ans Ende?', 'Welche kommt ganz ans Ende, wenn es gleich weitergeht?'],
  },
  'P5:check': {
    little: ['{who} sagt, was als Nächstes kommt. Stimmt das?', '{who} meint, die kommt jetzt. Stimmt das?'],
    middle: ['{who} sagt, welche als Nächste kommt. Stimmt das?', '{who} meint, die kommt als Nächste. Stimmt das?'],
    big: ['{who} schaut auf die Reihe und sagt, was kommt. Stimmt das?', '{who} ist sicher, welche als Nächste kommt. Stimmt das?'],
    school: ['{who} behauptet zu wissen, welche als Nächste kommt. Stimmt das?', '{who} sagt, die Reihe geht mit {@it}der da weiter. Stimmt das?'],
  },
  'P6:do': {
    little: ['Jetzt nehmen wir andere Farben. Machst du es genauso?', 'Machst du es genauso?'],
    middle: ['Wir nehmen andere Farben. Machst du es genauso?', 'Das Muster bleibt gleich, nur die Farben sind anders. Schaffst du das?'],
    big: ['Jetzt nehmen wir andere Farben. Legst du das gleiche Muster?', 'Die Farben ändern sich, das Muster bleibt. Schaffst du das?'],
    school: ['Leg bitte das gleiche Muster mit anderen Farben.', 'Die Farben sind jetzt anders. Legst du das gleiche Muster?'],
  },
  'P6:check': {
    little: ['{who} sagt, es ist das gleiche Muster. Stimmt das?', '{who} meint, das Muster ist gleich. Stimmt das?'],
    middle: ['{who} sagt, es ist das gleiche Muster. Stimmt das?', '{who} meint, das Muster ist gleich. Stimmt das?'],
    big: ['{who} sagt: andere Farben, aber gleiches Muster. Stimmt das?', '{who} ist sicher, es ist das gleiche Muster. Stimmt das?'],
    school: ['{who} behauptet, es ist das gleiche Muster, nur in anderen Farben. Stimmt das?', '{who} sagt, das Muster ist gleich geblieben. Stimmt das?'],
  },
  'P7:recognize': {
    little: ['Was kommt immer wieder?', 'Welches Stück kommt wieder?'],
    middle: ['Welches Stück kommt immer wieder?', 'Schau dir die Reihe an. Was kommt immer wieder?'],
    big: ['Schau dir die ganze Reihe an. Welches Stück kommt immer wieder?', 'Welches Stück der Reihe kommt immer wieder?'],
    school: ['Schau dir die ganze Reihe an. Welches Stück wiederholt sich?', 'Die Reihe besteht immer wieder aus einem Stück. Aus welchem?'],
  },
  'P7:check': {
    little: ['{who} sagt, das Stück kommt wieder. Stimmt das?', '{who} meint, das Stück kommt immer wieder. Stimmt das?'],
    middle: ['{who} sagt, das Stück kommt immer wieder. Stimmt das?', '{who} meint, das Stück wiederholt sich. Stimmt das?'],
    big: ['{who} zeigt auf ein Stück und sagt: das kommt immer wieder. Stimmt das?', '{who} ist sicher, das Stück wiederholt sich. Stimmt das?'],
    school: ['{who} behauptet, die Reihe besteht immer wieder aus dem Stück. Stimmt das?', '{who} sagt, das Stück kommt immer wieder. Stimmt das?'],
  },
  // Der Boden der Brücke: M1 Längen vergleichen, M5 messen, N18 weiterzählen, N11 Ordnungszahlen.
  'M1:predict': {
    little: ['Welches ist lang genug?', 'Welches reicht hinüber?'],
    middle: ['Welches ist lang genug, dass es hinüberreicht?', 'Schau beide an. Welches reicht hinüber?'],
    big: ['Schau dir beide genau an. Welches reicht ganz hinüber?', 'Welches von beiden ist lang genug?'],
    school: ['Bevor wir es probieren: Welches von beiden reicht ganz hinüber?', 'Vergleich die beiden. Welches ist lang genug?'],
  },
  'M5:predict': {
    little: ['Wie viele passen hinein?', 'Wie viele passen da rein?'],
    middle: ['Eins ist so breit. Wie viele passen hinein?', 'Wie viele passen in die Lücke?'],
    big: ['Eins ist so breit. Wie viele passen in die Lücke?', 'Bevor wir sie legen: Wie viele passen hinein?'],
    school: ['Eins davon ist so breit. Wie viele passen in die Lücke?', 'Überleg, bevor wir sie legen. Wie viele passen hinein?'],
  },
  // An Wippe und Sandkasten gefragt: M3 Gewichte vergleichen, M1 Längen vergleichen, M5 messen.
  'M3:predict': {
    little: ['Welche Seite geht hinunter?', 'Welche Seite geht runter?'],
    middle: ['Welche Seite geht hinunter?', 'Schau beide an. Welche Seite geht hinunter?'],
    big: ['Bevor sich jemand hinsetzt: Welche Seite geht hinunter?', 'Schau dir beide an. Welche Seite geht hinunter?'],
    school: ['Überleg, bevor sich jemand hinsetzt. Welche Seite geht hinunter?', 'Vergleiche die beiden. Welche Seite geht hinunter?'],
  },
  'M3:recognize': {
    little: ['Wer ist schwerer?', 'Wer von beiden ist schwerer?'],
    middle: ['Schau beide an. Wer ist schwerer?', 'Wer ist schwerer, was meinst du?'],
    big: ['Schau dir beide Seiten genau an. Wer ist schwerer?', 'Eine Seite ist unten. Wer ist schwerer?'],
    school: ['Schau, wie die beiden Seiten hängen. Wer ist schwerer?', 'Eine Seite ist unten, eine oben. Wer ist schwerer?'],
  },
  'M3:check': {
    little: ['{who} sagt: Ich bin schwerer. Stimmt das?', '{who} fühlt sich schwerer. Stimmt das?'],
    middle: ['{who} meint: Ich bin schwerer. Stimmt das?', '{who} glaubt, schwerer zu sein. Stimmt das?'],
    big: ['{who} schaut beide Seiten an und sagt: Ich bin schwerer. Stimmt das?', '{who} ist sicher, schwerer zu sein. Stimmt das?'],
    school: ['{who} behauptet, von beiden schwerer zu sein. Stimmt das?', '{who} sagt: Ich bin schwerer als du. Stimmt das?'],
  },
  'M1:recognize': {
    little: ['Reicht es bis an den Strich?', 'Geht es bis zum Strich?'],
    middle: ['Reicht es bis an den Strich?', 'Schau auf den Strich. Reicht es bis dahin?'],
    big: ['Schau dir den Strich genau an. Reicht es bis dahin?', 'Reicht es ganz bis an den Strich?'],
    school: ['Schau genau auf die Spitze und den Strich. Reicht es bis dahin?', 'Reicht es ganz bis an den Strich, was meinst du?'],
  },
  'M5:apply': {
    little: ['Wie oft muss er noch schütten?', 'Wie oft müssen wir noch schütten?'],
    middle: ['Ein Teil ist voll. Wie oft muss er noch schütten?', 'Wie oft muss der kleine noch schütten?'],
    big: ['Ein Teil ist schon voll. Wie oft muss der kleine noch schütten?', 'Wie oft muss der kleine noch schütten, bis alles voll ist?'],
    school: ['Ein Teil ist schon voll. Wie oft muss der kleine noch schütten, bis alles voll ist?', 'Wie oft muss der kleine noch schütten, damit es voll wird?'],
  },
  'M5:recognize': {
    little: ['Wie oft passt der kleine hinein?', 'Wie oft passt er hinein?'],
    middle: ['Wie oft passt der kleine in den großen?', 'Wie oft passt er in den großen?'],
    big: ['Schau beide an. Wie oft passt der kleine in den großen?', 'Wie oft geht der kleine in den großen?'],
    school: ['Vergleiche beide. Wie oft passt der kleine in den großen?', 'Wie oft muss der kleine schütten, bis der große voll ist?'],
  },
  'N18:apply': {
    little: ['Die Figur steht auf Feld {k}. Sie geht {m} weiter. Wo landet sie?', 'Von Feld {k} aus {m} Felder weiter. Wo ist das?'],
    middle: ['Die Figur steht auf Feld {k}. Sie geht {m} weiter. Wo landet sie?', 'Von Feld {k} aus {m} Felder weiter. Wo ist das?'],
    big: ['Die Figur steht auf Feld {k} und geht {m} Felder weiter. Wo landet sie?', 'Zähl von Feld {k} aus weiter: {m} Felder. Wo ist das?'],
    school: ['Die Figur steht auf Feld {k} und geht {m} Felder weiter. Wo landet sie?', 'Fang bei Feld {k} an und zähl {m} weiter. Welches Feld ist das?'],
  },
  'N18:predict': {
    little: ['{n} sind da, und {k} kommen. Wie viele sind es dann?', 'Es sind schon {n}. Dann kommen {k}. Wie viele sind es dann?'],
    middle: ['{n} sind schon da. {k} kommen. Wie viele sind es dann?', 'Es sind {n}, und {k} kommen. Wie viele sind es dann?'],
    big: ['{n} sind schon da, und {k} kommen. Wie viele sind es dann?', 'Zähl ab {n} weiter: {k} kommen. Wie viele sind es dann?'],
    school: ['Es sind schon {n}. Zähl weiter: {k} kommen. Wie viele sind es dann?', 'Fang bei {n} an und zähl {k} weiter. Wie viele sind das?'],
  },
  'N11:apply': {
    little: ['Geh bitte auf {place}.', 'Gehst du auf {place}?'],
    middle: ['Stellst du dich auf {place}?', 'Wo ist {place}? Gehst du dorthin?'],
    big: ['Zähl vom Anfang. Gehst du auf {place}?', 'Findest du {place}? Geh dorthin.'],
    school: ['Vom Anfang gezählt: Stellst du dich auf {place}?', 'Such {place}, vom Anfang gezählt, und geh dorthin.'],
  },
  // N11 Ordnungszahlen: machen und prüfen (die Reihe an der Rutsche, Eulentour r.stell, r.ichStelle)
  'N11:do': {
    little: ['Stell dich bitte {place}.', 'Stellst du dich {place}?'],
    middle: ['Da ist Platz. Stellst du dich {place}?', 'Gehst du {place}?'],
    big: ['Zähl von vorne. Stellst du dich {place}?', 'Da ist Platz. Gehst du {place}?'],
    school: ['Von vorne gezählt: Stellst du dich {place}?', 'Zähl von vorne und stell dich {place}.'],
  },
  'N11:check': {
    little: ['{who} sagt, welche Stelle es ist. Stimmt das?', '{who} hat die Stelle gezählt. Stimmt das?'],
    middle: ['{who} sagt, welche Stelle das ist. Stimmt das?', '{who} hat die Stelle in der Reihe gezählt. Stimmt das?'],
    big: ['{who} hat von vorne gezählt und nennt die Stelle. Stimmt das?', '{who} ist sich bei der Stelle in der Reihe sicher. Stimmt das?'],
    school: ['{who} hat von vorne gezählt. Stimmt die Stelle?', '{who} behauptet, die Stelle in der Reihe zu kennen. Stimmt das?'],
  },
  // S2 vor, hinter, zwischen (Eulentour r.zwischen, r.vor, r.werVor, r.stehtVor)
  'S2:do': {
    little: ['Stellst du dich {place}?', 'Stell dich bitte {place}.'],
    middle: ['Da ist Platz. Stellst du dich {place}?', 'Gehst du {place}?'],
    big: ['Schau dir die Reihe an. Stellst du dich {place}?', 'Da ist Platz für dich. Stellst du dich {place}?'],
    school: ['Schau, wer wo steht. Stellst du dich {place}?', 'In der Reihe ist Platz. Gehst du {place}?'],
  },
  'S2:recognize': {
    little: ['Wer steht {place}?', 'Wer ist {place}?'],
    middle: ['Wer steht {place}?', 'Schau dich um. Wer steht {place}?'],
    big: ['Schau dir die Reihe an. Wer steht {place}?', 'Wer steht direkt {place}?'],
    school: ['Schau die Reihe entlang. Wer steht direkt {place}?', 'Du stehst in der Reihe. Wer steht {place}?'],
  },
  'S2:check': {
    little: ['{who} sagt, wer da steht. Stimmt das?', '{who} weiß, wer da steht. Stimmt das?'],
    middle: ['{who} sagt, wer da steht. Stimmt das?', '{who} hat gesagt, wer da steht. Stimmt das?'],
    big: ['{who} hat sich die Reihe angeschaut und gesagt, wer da steht. Stimmt das?', '{who} ist sich sicher, wer da steht. Stimmt das?'],
    school: ['{who} behauptet zu wissen, wer da steht. Stimmt das?', '{who} hat die Reihe entlanggeschaut und es gesagt. Stimmt das?'],
  },
  // Dazugekommen mit dem Zuhause, Backen (docs/station-plans.md): N5 do, N13 recognize, N14 do, N20 apply, M6.
  // M6 aus Eulentour (inhalt/modell/formulierungen/groessen.js, G6), die anderen auf Deutsch geschrieben.
  'N5:do': {
    little: ['Holst du {n} {things}?', 'Hol bitte {n} {things}.'],
    middle: ['Holst du {n} {things} für uns?', 'Wir brauchen {n} {things}. Holst du sie?'],
    big: ['Wir brauchen genau {n} {things}. Holst du sie?', 'Legst du {n} {things} für uns hin?'],
    school: ['Wir brauchen genau {n} {things}. Holst du sie heraus?', 'Holst du genau {n} {things} für uns heraus?'],
  },
  'N13:recognize': {
    little: ['Wie viele sind das?', 'Schau schnell. Wie viele sind das?'],
    middle: ['Schau auf die Reihen. Wie viele {things} sind das?', 'Wie viele {things} siehst du in den Reihen?'],
    big: ['Schau dir die Reihen genau an. Wie viele {things} sind das?', 'Die {things} stehen in Reihen. Wie viele sind das?'],
    school: ['Schau auf die Reihen, ohne zu zählen. Wie viele {things} sind das?', 'Die {things} stehen in Reihen. Wie viele sind es zusammen?'],
  },
  'N13:check': {
    little: ['{who} sagt, es sind {n}. Stimmt das?', '{who} meint, es sind {n}. Stimmt das?'],
    middle: ['{who} schaut auf die Reihen und sagt: {n}. Stimmt das?', '{who} sagt, es sind {n} {things}. Stimmt das?'],
    big: ['{who} schaut kurz auf die Reihen und sagt: {n}. Stimmt das?', '{who} ist sich sicher: Es sind {n} {things}. Stimmt das?'],
    school: ['{who} sieht die Reihen nur kurz und sagt: {n}. Stimmt das?', '{who} behauptet, es sind genau {n} {things}. Stimmt das?'],
  },
  'N14:do': {
    little: ['Teilst du die {n} anders auf?', 'Leg die {n} anders in zwei Gruppen.'],
    middle: ['Teilst du die {n} {things} anders auf?', 'Leg die {n} {things} anders in zwei Gruppen.'],
    big: ['Teilst du die {n} {things} anders in zwei Teile?', 'Finde eine andere Art, die {n} {things} zu teilen.'],
    school: ['Teilst du die {n} {things} auf eine andere Art in zwei Teile?', 'Finde eine andere Art, die {n} {things} in zwei Teile zu teilen.'],
  },
  'N20:apply': {
    little: ['Schau auf die Zahl. Wie viele sind das?', 'Wie viele brauchen wir?'],
    middle: ['Schau auf die Zahl. Wie viele {things} sind das?', 'Da steht eine Zahl. Wie viele {things} brauchen wir?'],
    big: ['Schau dir die Zahl genau an. Wie viele {things} brauchen wir?', 'Da steht eine Zahl drauf. Wie viele {things} sind das?'],
    school: ['Schau dir die Zahl darauf genau an. Wie viele {things} brauchen wir?', 'Die Zahl sagt uns etwas. Wie viele {things} brauchen wir?'],
  },
  'M6:recognize': {
    little: ['Was machen wir zuerst?', 'Was kommt zuerst?'],
    middle: ['Was machen wir zuerst?', 'Schau dir die Sachen an. Was kommt zuerst?'],
    big: ['Hier liegt alles durcheinander. Was machen wir zuerst?', 'Schau dir die drei Sachen an. Was kommt zuerst?'],
    school: ['Alles liegt durcheinander. Was kommt zuerst?', 'Überleg dir die Reihenfolge. Was machen wir ganz zuerst?'],
  },
  'M6:predict': {
    little: ['Das ist fertig. Was kommt als Nächstes?', 'Und was kommt als Nächstes?'],
    middle: ['Das haben wir schon gemacht. Was kommt als Nächstes?', 'Das ist fertig. Was machen wir als Nächstes?'],
    big: ['Das haben wir schon gemacht. Was kommt jetzt als Nächstes?', 'Der Anfang ist geschafft. Was machen wir als Nächstes?'],
    school: ['Den Anfang haben wir geschafft. Was kommt jetzt als Nächstes?', 'Das ist erledigt. Welcher Schritt kommt als Nächstes dran?'],
  },
  'M6:check': {
    little: ['{who} sagt das. Stimmt das?', 'Hat {who} recht?'],
    middle: ['{who} sagt, das ist die richtige Reihenfolge. Stimmt das?', 'Stimmt die Reihenfolge, die {who} sagt?'],
    big: ['{who} ist sich bei der Reihenfolge sicher. Stimmt das?', '{who} erklärt die Reihenfolge so. Stimmt das?'],
    school: ['{who} erklärt die Reihenfolge genau so. Stimmt das?', 'Stimmt die Reihenfolge so, wie {who} sie sagt?'],
  },
  // Tischdecken zu Hause (N6 vorhersagen, N9 anwenden, S3 machen und prüfen, S4 erkennen).
  'N6:predict': {
    little: ['Wie viele {things} brauchen wir?', 'Wie viele {things} brauchen wir wohl?'],
    middle: ['Überleg erst. Wie viele {things} brauchen wir?', 'Bevor wir sie holen: Wie viele {things} brauchen wir?'],
    big: ['Bevor wir sie holen, überleg mal: Wie viele {things} brauchen wir?', 'Was meinst du, wie viele {things} brauchen wir?'],
    school: ['Überleg, bevor wir sie holen: Wie viele {things} werden wir brauchen?', 'Bevor sie jemand holt: Wie viele {things} brauchen wir?'],
  },
  'N9-more:apply': {
    little: ['Einer mehr ist da. Wie viele brauchen wir jetzt?', 'Es ist einer mehr da. Wie viele {things} brauchen wir jetzt?'],
    middle: ['Jetzt ist einer mehr da. Wie viele {things} brauchen wir jetzt?', 'Einer mehr ist gekommen. Wie viele {things} brauchen wir?'],
    big: ['Da ist einer mehr mitgekommen. Wie viele {things} brauchen wir jetzt?', 'Jetzt sind wir einer mehr. Wie viele {things} brauchen wir?'],
    school: ['Da ist noch einer mehr mitgekommen. Wie viele {things} brauchen wir jetzt?', 'Jetzt sind wir einer mehr als vorher. Wie viele {things} brauchen wir?'],
  },
  'S3:do': {
    little: ['Leg die {things} rechts hin.', 'Die {things} kommen nach rechts.'],
    middle: ['Legst du die {things} rechts hin?', 'Die {things} kommen nach rechts. Legst du sie hin?'],
    big: ['Die {things} gehören auf die rechte Seite. Legst du sie hin?', 'Legst du die {things} auf die rechte Seite?'],
    school: ['Die {things} gehören auf die rechte Seite. Legst du sie dorthin?', 'Legst du die {things} rechts hin, so wie du es siehst?'],
  },
  'S3:check': {
    little: ['{who} sagt, alle liegen rechts. Stimmt das?', '{who} meint, alle liegen rechts. Stimmt das?'],
    middle: ['{who} sagt, alle {things} liegen rechts. Stimmt das?', '{who} meint, alle {things} liegen rechts. Stimmt das?'],
    big: ['{who} hat die {things} hingelegt und sagt, alle liegen rechts. Stimmt das?', '{who} ist sicher, dass alle {things} rechts liegen. Stimmt das?'],
    school: ['{who} hat die {things} hingelegt und sagt, alle liegen rechts. Stimmt das?', '{who} ist sicher, dass alle {things} auf der rechten Seite liegen. Stimmt das?'],
  },
  'S4:recognize': {
    little: ['Was ist {place}?', 'Zeig mir etwas, das {place} ist.'],
    middle: ['Was ist hier {place}?', 'Findest du etwas, das {place} ist?'],
    big: ['Schau genau hin. Welches Ding ist {place}?', 'Findest du hier etwas, das {place} ist?'],
    school: ['Schau dir die Formen genau an. Welches Ding ist {place}?', 'Welches von den Dingen ist {place}? Achte auf die Form.'],
  },
  // Formen und Körper im Hüpfzimmer (S4 prüfen, G8 erkennen, vorhersagen und prüfen).
  'S4:check': {
    little: ['{who} sagt das. Stimmt das?', 'Hat {who} recht?'],
    middle: ['{who} sagt, welche Form das ist. Stimmt das?', 'Hat {who} mit der Form recht?'],
    big: ['{who} ist sich bei der Form sicher. Stimmt das?', 'Schau dir die Form an. Hat {who} recht?'],
    school: ['{who} ist sich sicher, welche Form das ist. Stimmt das?', 'Schau dir die Form genau an. Hat {who} recht?'],
  },
  'S5:do': {
    little: ['Leg die Teile in die Form.', 'Legst du die Teile hinein?'],
    middle: ['Legst du die Teile so hinein, dass die Form voll ist?', 'Leg die Teile in die Form.'],
    big: ['Legst du die Teile so zusammen, dass die Form ganz voll ist?', 'Leg die Teile so hinein, dass nichts frei bleibt.'],
    school: ['Legst du die Teile so zusammen, dass die Form ganz gefüllt ist?', 'Kannst du die Form mit diesen Teilen füllen?'],
  },
  'S5:check': {
    little: ['{who} sagt das. Stimmt das?', 'Hat {who} recht?'],
    middle: ['{who} sagt, wie die Teile passen. Stimmt das?', 'Hat {who} mit den Teilen recht?'],
    big: ['{who} ist sich bei den Teilen sicher. Stimmt das?', 'Schau dir die Form an. Hat {who} recht?'],
    school: ['{who} ist sich sicher, wie die Teile passen. Stimmt das?', 'Schau dir die Form genau an. Hat {who} recht?'],
  },
  // G4 rückwärts zählen: jemand zählt rückwärts und hält an.
  'G4:do': {
    little: ['Zehn, neun, acht … Wie geht es weiter?', 'Wir zählen rückwärts. Wie geht es weiter?'],
    middle: ['Wir zählen rückwärts. Wie geht es weiter?', 'Rückwärts: zehn, neun, acht … Und dann?'],
    big: ['Wir zählen rückwärts von {n}. Wie geht es weiter?', 'Rückwärts gezählt: Was kommt danach?'],
    school: ['Wir zählen rückwärts von {n}. Welche Zahl kommt jetzt?', 'Rückwärts gezählt: Welche Zahl kommt jetzt?'],
  },
  // G2 Zehnerpartner: ein Zehnerfeld, zum Teil voll.
  'G2:recognize': {
    little: ['{m} sind drin. Wie viele kommen noch dazu bis zehn?', 'Wie viele kommen noch dazu bis zehn?'],
    middle: ['{m} sind drin. Wie viele kommen noch dazu bis zehn?', 'Zehn passen hinein. {m} sind drin. Wie viele kommen noch dazu?'],
    big: ['{m} {things} sind drin. Wie viele kommen noch dazu bis zehn?', 'Zehn passen hinein, {m} sind drin. Wie viele brauchen wir mehr bis zehn?'],
    school: ['{m} {things} sind drin. Wie viele kommen noch dazu, damit es zehn sind?', 'Zehn passen hinein, und {m} sind drin. Wie viele brauchen wir mehr bis zehn?'],
  },
  // G5, G6, G14 bis G16: Zweiergruppen (der Bootsverleih am Teich), gleich große Gruppen, Paare und der Rest.
  'G15:predict': {
    little: ['{n} {things}, zwei in jede Gruppe. Wie viele Gruppen?', 'Zwei in jede Gruppe. Wie viele Gruppen sind das?'],
    middle: ['{n} {things}, zwei in jede Gruppe. Wie viele Gruppen sind das?', 'Zwei kommen in jede Gruppe. Wie viele Gruppen für {n} {things}?'],
    big: ['Es sind {n} {things}, zwei in jede Gruppe. Wie viele Gruppen sind das?', 'Zwei in jede Gruppe. Wie viele Gruppen ergeben {n} {things}?'],
    school: ['Es sind {n} {things}, und genau zwei kommen in jede Gruppe. Wie viele Gruppen sind das?', 'Zwei in jede Gruppe. Wie viele Gruppen ergeben {n} {things}?'],
  },
  'G15:check': {
    little: ['{who} sagt, wie viele Gruppen, zwei in jede. Stimmt das?', 'Zwei in jede Gruppe. Wie viele Gruppen? Hat {who} recht?'],
    middle: ['{who} sagt, wie viele Gruppen es sind, zwei in jede. Stimmt das?', 'Zwei in jede Gruppe. Hat {who} recht, wie viele Gruppen es sind?'],
    big: ['Zwei kommen in jede Gruppe. Hat {who} recht, wie viele Gruppen es sind?', '{who} sagt, wie viele Gruppen {n} {things} ergeben, zwei in jede. Stimmt das?'],
    school: ['Genau zwei kommen in jede Gruppe. Hat {who} recht, wie viele Gruppen es sind?', '{who} sagt, wie viele Gruppen es sind, zwei in jede. Stimmt das?'],
  },
  'G14:recognize': {
    little: ['Sind in jeder Gruppe genauso viele?', 'In jeder Gruppe genauso viele?'],
    middle: ['Sind in jeder Gruppe genauso viele {things}?', 'Schau dir die Gruppen an. Sind in jeder genauso viele?'],
    big: ['Schau dir die Gruppen an. Sind in jeder genauso viele {things}?', 'Sind in jeder Gruppe genauso viele {things}?'],
    school: ['Schau genau hin. Sind in jeder Gruppe genauso viele {things}?', 'Sind in jeder Gruppe genauso viele {things}?'],
  },
  'G5:recognize': {
    little: ['Sie sind zu zweit. Wie viele Paare?', 'Wie viele Paare sind das?'],
    middle: ['Sie sind zu zweit. Wie viele Paare sind das?', 'Wie viele Paare sind es jetzt?'],
    big: ['Die {things} sind zu zweit. Wie viele Paare sind das?', 'Schau dir die Zweier an. Wie viele Paare sind das?'],
    school: ['Die {n} {things} sind zu zweit. Wie viele Paare sind das?', 'Schau dir die Zweier an. Wie viele Paare sind es?'],
  },
  'G6:predict': {
    little: ['Hat jedes einen Partner?', 'Für jedes ein Partner?'],
    middle: ['Hat jedes einen Partner?', 'Findet jedes einen Partner?'],
    big: ['Es sind {n} {things}. Hat jedes einen Partner?', 'Findet jedes einen Partner?'],
    school: ['Es sind {n} {things}. Findet jedes einen Partner?', 'Hat jedes der {n} {things} einen Partner?'],
  },
  'G16:predict': {
    little: ['Zwei in jede Gruppe. Wie viele bleiben übrig?', 'Wie viele bleiben übrig, zwei in jeder Gruppe?'],
    middle: ['Zwei in jede Gruppe. Wie viele {things} bleiben übrig?', '{n} {things}, zwei in jede Gruppe. Wie viele bleiben übrig?'],
    big: ['{n} {things}, zwei in jede Gruppe. Wie viele bleiben übrig?', 'Zwei in jede Gruppe. Wie viele {things} bleiben übrig?'],
    school: ['Es sind {n} {things}, zwei in jede Gruppe. Wie viele bleiben übrig?', 'Zwei in jede Gruppe. Wie viele der {n} {things} bleiben übrig?'],
  },
  // G10 Geld: kleine Häufchen Münzen bis zehn.
  'G10:predict': {
    little: ['Wir brauchen {n} Euro. Welches Geld passt?', 'Welches Geld sind {n} Euro?'],
    middle: ['Wir brauchen {n} Euro. Welches Geld passt?', 'Welches Häufchen sind genau {n} Euro?'],
    big: ['Es kostet {n} Euro. Welches Häufchen passt genau?', 'Welches Geld sind genau {n} Euro?'],
    school: ['Es kostet {n} Euro. Welches Häufchen sind genau {n} Euro?', 'Welches Geld geben wir für {n} Euro?'],
  },
  'G10:recognize': {
    little: ['Wie viel Geld ist das?', 'Wie viel Geld liegt hier?'],
    middle: ['Wie viel Geld ist das?', 'Schau dir die Münzen an. Wie viel Geld ist es?'],
    big: ['Schau dir die Münzen an. Wie viel Geld ist es?', 'Wie viel Geld liegt in diesem Häufchen?'],
    school: ['Schau dir Münzen und Scheine an. Wie viel Geld ist es?', 'Wie viel Geld liegt in diesem Häufchen?'],
  },
  // G12 Strichliste: Striche in Fünferbündeln.
  'G12:recognize': {
    little: ['Schau dir die Striche an. Wie viele sind das?', 'Wie viele Striche sind das?'],
    middle: ['Schau dir die Striche an. Wie viele sind das?', 'Wie viele Striche stehen da?'],
    big: ['Lies die Striche. Wie viele {things} sind das?', 'Wie viele Striche sind das?'],
    school: ['Lies die Striche in Fünferbündeln. Wie viele {things} sind das?', 'Wie viele Striche stehen da?'],
  },
  'G12:check': {
    little: ['{who} liest die Striche. Stimmt das?', 'Hat {who} die Striche richtig gelesen?'],
    middle: ['{who} liest die Striche. Stimmt das?', 'Hat {who} die Striche richtig gelesen?'],
    big: ['{who} hat die Striche gelesen. Stimmt das?', 'Hat {who} die Striche richtig gelesen?'],
    school: ['{who} hat die Strichliste gelesen. Stimmt das?', 'Hat {who} die Fünferbündel richtig gelesen?'],
  },
  'G8:predict': {
    little: ['Rollt er hinunter?', 'Rollt der Block?'],
    middle: ['Rollt dieser Block die Schräge hinunter?', 'Schau dir den Block an. Rollt er?'],
    big: ['Schau dir seine Form an. Rollt dieser Block die Schräge hinunter?', 'Was meinst du: Rollt dieser Block hinunter?'],
    school: ['Schau dir die Form vom Block an. Rollt er die Schräge hinunter?', 'Rollt dieser Block die Schräge hinunter, oder bleibt er liegen?'],
  },
  'G8:recognize': {
    little: ['Auf welchem bleibt ein Block oben liegen?', 'Auf welchen passt ein Block?'],
    middle: ['Auf welchen Block können wir noch einen stellen?', 'Auf welchem Block bleibt ein Block oben liegen?'],
    big: ['Schau dir die Formen an. Auf welchen Block können wir einen stellen?', 'Auf welchem Block bleibt ein zweiter Block oben liegen?'],
    school: ['Schau dir die Formen genau an. Auf welchen Block können wir noch einen stellen?', 'Auf welchem von diesen Blöcken bleibt ein zweiter Block oben liegen?'],
  },
  'G8:check': {
    little: ['{who} sagt das. Stimmt das?', 'Hat {who} recht?'],
    middle: ['{who} sagt, da bleibt ein Block oben. Stimmt das?', 'Hat {who} mit dem Turm recht?'],
    big: ['{who} ist sich sicher, dass dort ein Block oben bleibt. Stimmt das?', 'Schau dir die Form an. Hat {who} recht?'],
    school: ['{who} ist sich sicher, dass dort noch ein Block oben bleibt. Stimmt das?', 'Schau dir die Form vom Block an. Hat {who} recht?'],
  },
  // Kinderzimmer aufräumen (P1 erkennen, S1 machen und erkennen, S6 vorhersagen).
  'P1:recognize': {
    little: ['Wohin gehört das?', 'Wozu gehört das?'],
    middle: ['Wohin gehört {@it}das hier?', 'Zu welchen {things} gehört das?'],
    big: ['Schau genau hin. Zu welchen {things} gehört das?', 'Was meinst du, wohin gehört {@it}das hier?'],
    school: ['Schau, was es ist. Zu welchen {things} gehört es?', 'Zu welchen {things} gehört {@it}das hier?'],
  },
  'P1:apply': {
    little: ['In welche Kiste kommt das?', 'Wohin kommt das?'],
    middle: ['In welche Kiste gehört das?', 'Hier ist noch eins. In welche Kiste kommt es?'],
    big: ['Schau, was es ist. In welche Kiste gehört es?', 'In welche Kiste gehört {@it}das hier?'],
    school: ['Schau, was es ist. In welche von den Kisten gehört es?', 'Was meinst du, in welche Kiste gehört {@it}das hier?'],
  },
  'S1:do': {
    little: ['Leg es {place}.', 'Legst du es {place}?'],
    middle: ['Legst du es bitte {place}?', 'Leg es bitte {place}.'],
    big: ['Es gehört {place}. Legst du es dorthin?', 'Legst du es für uns {place}?'],
    school: ['Es gehört {place}. Legst du es genau dorthin?', 'Legst du es genau {place}?'],
  },
  'S1:recognize': {
    little: ['Wo ist {figure}?', 'Findest du {figure}?'],
    middle: ['Wo versteckt sich {figure}?', 'Weißt du, wo {figure} ist? Zeig es mir.'],
    big: ['Wo könnte sich {figure} versteckt haben? Zeig es mir.', 'Weißt du, wo sich {figure} versteckt?'],
    school: ['Schau genau hin. Wo versteckt sich {figure}?', 'Wo könnte sich {figure} versteckt haben? Zeig es mir.'],
  },
  'S6:predict': {
    little: ['Passt er, wenn wir ihn drehen?', 'Wir drehen ihn. Passt er dann?'],
    middle: ['Passt der Klotz, wenn wir ihn drehen?', 'Und wenn wir ihn drehen? Passt er dann?'],
    big: ['Schau dir die Form an. Passt er, wenn wir ihn drehen?', 'Wenn wir ihn drehen, passt er dann?'],
    school: ['Schau dir die Form genau an. Passt er, wenn wir ihn drehen?', 'Wenn wir ihn drehen, passt er dann ins Loch?'],
  },
  // Die Treppe zur Plattform im Hüpfzimmer (M2 machen und erkennen, M1 prüfen). Nach Eulentour G2 und G1·Pr.
  'M2:do': {
    little: ['Stell sie in eine Reihe, erst klein, dann groß.', 'Stell sie der Größe nach auf.'],
    middle: ['Stell die {things} der Größe nach auf.', 'Ordne die {things}: vom kleinsten zum größten.'],
    big: ['Ordne die {things} der Größe nach, vom kleinsten zum größten.', 'Stell die {things} in eine Reihe, vom kleinsten bis zum größten.'],
    school: ['Ordne alle {things} der Größe nach, angefangen beim kleinsten.', 'Bring die {things} in eine Reihe, vom kleinsten bis zum größten.'],
  },
  'M2:recognize': {
    little: ['Was kommt als Nächstes?', 'Was kommt hierhin?'],
    middle: ['Was kommt als Nächstes in die Reihe?', 'Schau dir die Reihe an. Was kommt hierhin?'],
    big: ['Schau dir die Reihe genau an. Was kommt als Nächstes?', 'Von klein nach groß: Was kommt hierhin?'],
    school: ['Die Reihe geht von klein nach groß. Was kommt als Nächstes?', 'Schau dir die Reihe an. Was gehört an diese Stelle?'],
  },
  'M1:check': {
    little: ['{who} sagt das. Stimmt das?', 'Hat {who} recht?'],
    middle: ['{who} sagt: Der ist länger. Stimmt das?', 'Hat {who} recht, welcher länger ist?'],
    big: ['{who} schaut beide an und sagt: Der ist länger. Stimmt das?', '{who} ist sich sicher: Der ist länger. Stimmt das?'],
    school: ['{who} vergleicht beide und sagt: Der ist länger. Stimmt das?', '{who} behauptet: {@it}Der hier ist länger. Stimmt das?'],
  },
  // Über die Wiese (N1 weniger prüfen).
  'N1-fewer:check': {
    little: ['{who} sagt: Hier sind weniger. Stimmt das?', '{who} meint: Hier sind weniger. Stimmt das?'],
    middle: ['{who} sagt: Hier sind weniger. Stimmt das?', '{who} zeigt hierhin und sagt: Hier sind weniger. Stimmt das?'],
    big: ['{who} zeigt auf eine Seite und sagt: Hier sind weniger. Stimmt das?', '{who} ist sich sicher: Hier sind weniger. Stimmt das?'],
    school: ['{who} behauptet: Auf dieser Seite sind weniger. Stimmt das?', '{who} zeigt auf eine Seite und sagt, dort sind weniger. Stimmt das?'],
  },
  // Über den Graben (N1 mehr prüfen, M1 machen, M2 prüfen, N6 prüfen). Nach Eulentour Z1-mehr·Pr, G1·Ma, G2·Pr, Z6·Pr.
  'N1-more:check': {
    little: ['{who} sagt: Hier sind mehr. Stimmt das?', '{who} meint: Hier sind mehr. Stimmt das?'],
    middle: ['{who} sagt: Hier sind mehr. Stimmt das?', '{who} zeigt hierhin und sagt: Hier sind mehr. Stimmt das?'],
    big: ['{who} zeigt auf eine Seite und sagt: Hier sind mehr. Stimmt das?', '{who} ist sich sicher: Hier sind mehr. Stimmt das?'],
    school: ['{who} behauptet: Auf dieser Seite sind mehr. Stimmt das?', '{who} zeigt auf eine Seite und sagt, dort sind mehr. Stimmt das?'],
  },
  'M1:do': {
    little: ['Schieb sie an ein Ende.', 'Schieb sie so, dass sie an einem Ende gleich anfangen.'],
    middle: ['Schieb sie an ein Ende. Dann sieht man den Unterschied.', 'Leg sie so hin, dass sie an einem Ende gleich anfangen.'],
    big: ['Schieb die {things} an ein Ende, damit man den Unterschied sieht.', 'Leg die {things} an einem Ende gleich. Dann sieht man den Unterschied.'],
    school: ['Schieb die {things} an einem Ende bündig, damit man den Unterschied sieht.', 'Leg die {things} an einer Seite bündig. Dann sieht man den Unterschied.'],
  },
  'M2:check': {
    little: ['{who} hat die Reihe geordnet. Passt das?', '{who} ist fertig. Passt die Reihe?'],
    middle: ['{who} hat die {things} geordnet. Passt die Reihe?', '{who} sagt: Meine Reihe ist geordnet. Stimmt das?'],
    big: ['{who} hat die {things} der Länge nach geordnet. Passt die Reihe?', '{who} ist sich sicher: Die Reihe ist geordnet. Stimmt das?'],
    school: ['{who} behauptet: Die {things} liegen vom kürzesten zum längsten. Stimmt das?', '{who} hat die {things} geordnet. Ist die Reihe ohne Fehler?'],
  },
  'N6:check': {
    little: ['{who} sagt: {n}. Stimmt das?', '{who} hat gezählt: {n}. Stimmt das?'],
    middle: ['{who} hat gezählt: {n}. Stimmt das?', '{who} sagt: Das sind {n} {things}. Stimmt das?'],
    big: ['{who} hat die {things} gezählt und sagt: {n}. Stimmt das?', '{who} ist fertig mit Zählen: {n} {things}. Stimmt das?'],
    school: ['{who} hat die {things} gezählt und kommt auf {n}. Stimmt das?', '{who} behauptet: Das sind genau {n} {things}. Stimmt das?'],
  },
  'G13:predict': {
    little: ['Können {things} herauskommen?', 'Können vielleicht {things} herauskommen?'],
    middle: ['Schau hinein. Können {things} herauskommen?', 'Können jetzt {things} herauskommen?'],
    big: ['Schau, was drin ist. Können {things} herauskommen?', 'Ist es möglich, dass {things} herauskommen?'],
    school: ['Schau dir alles an, was drin ist. Ist es möglich, dass {things} herauskommen?', 'Können überhaupt {things} herauskommen?'],
  },
};
