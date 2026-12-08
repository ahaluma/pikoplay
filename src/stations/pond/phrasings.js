// The pond's own wording of the questions whose shared wording describes another scene (content/model/
// phrasings.js speaks of friends arriving, things pushed under a cloth, a row whose first one is the leader).
// Here the question says what the child sees at the pond. Every other question keeps the shared wording.
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question. The German is written in German, with Eulentour's pond
// sentences where it has one (js/stationen/teich/saetze.js: brot.jede, brot.genau, tauchen.kruemel,
// kueken.welches, kueken.hinter, kueken.dann, buchten.schaut), not translated from the English.
//
// The values each question gets come from feed-ducks.js (vars): N5:apply {n} ducks; N5:check {who} who put the
// bread out, {n} {things} pieces of bread, {figure}; N16:predict {m} {k} {hideout}; N14:apply {n}.
export default {
  en: {
    // Bread for the ducks on the water (not friends who are coming).
    'N5:apply': {
      little: ['{n} ducks. Put out a piece for each.', 'Every duck wants a piece. Put out enough.'],
      middle: ['There are {n} ducks. Put out one piece of bread for each.', 'Every duck should get one piece. Put out the bread for them.'],
      big: ['{n} ducks are waiting, and each wants one piece. Put out the bread.', 'Every duck on the pond should get one piece. Put out just enough.'],
      school: ['{n} ducks are hungry. Put out exactly one piece of bread for each.', 'Every duck should get exactly one piece. Put out just enough bread.'],
    },
    // The bread lies on the board; nobody has given it to the ducks yet.
    'N5:check': {
      little: ['{who} says: {n} {things}. Is that right?', '{who} put out {n} {things}. Is that right?'],
      middle: ['{who} says there are {n} {things} for {figure}. Is that right?', '{who} has put out {n} {things}. Is that right?'],
      big: ['{who} has put out some bread and says: {n} {things}. Is that right?', '{who} thinks there are {n} {things} for {figure} now. Is that right?'],
      school: ['{who} put the bread out and says: exactly {n} {things}. Is that right?', '{who} claims there are exactly {n} {things} for {figure}. Is that right?'],
    },
    // The ducks come up for a moment, then dive (not a card that closes).
    'N2:recognize': {
      little: ['Look quickly, they dive soon! Which has as many?', 'Watch the ducks before they dive. Which has as many?'],
      middle: ['Watch closely, the ducks dive soon. Where are just as many?', 'The ducks are only up for a moment. Where are just as many?'],
      big: ['Look closely, the ducks will dive in a moment. Where are just as many?', 'The ducks only stay up for a moment. Which picture shows just as many?'],
      school: ['The {things} will dive in a moment, so look closely. Where are just as many?', 'Remember the ducks well, they dive soon. Where are just as many?'],
    },
    // The ducks are behind the reeds and more fly in by themselves (nobody pushes them under anything).
    'N16:predict': {
      little: ['{m} are behind {hideout}. {k} more come. How many?', '{m} are hidden there. {k} more come. How many now?'],
      middle: ['{m} ducks are behind {hideout}. {k} more come. How many are there now?', 'Behind {hideout} are {m} ducks, and {k} more come. How many now?'],
      big: ['{m} ducks are hiding behind {hideout}, and {k} more come. How many are there now?', 'You can hardly see them: {m} behind {hideout}, {k} more come. How many now?'],
      school: ['Behind {hideout} are {m} ducks. Then {k} more come. How many are there now?', 'Without looking: {m} ducks behind {hideout}, and {k} more come. How many are there now?'],
    },
    // The bread is for two bays (not two friends).
    'N12:apply': {
      little: ['Both bays get a fair share. Which heap?', 'Which heap splits fairly in two?'],
      middle: ['The two bays should get a fair share. Which heap works?', 'Which heap can be shared fairly between the two bays?'],
      big: ['The bread should go fairly to both bays. Which heap works out fairly?', 'Which heap can we share fairly between the two bays?'],
      school: ['Both bays should get exactly the same share. Which heap shares out exactly?', 'Which heap can be split fairly between the two bays, with none remaining?'],
    },
    // One way into the two bays (only one way is taken and shown, so no "another way").
    'N14:apply': {
      little: ['{n} ducks, two bays. Show a way.', 'Share {n} ducks between both bays.'],
      middle: ['{n} ducks want to swim in both bays. Show a way.', 'Share the {n} ducks between the two bays.'],
      big: ['{n} ducks want to swim in the two bays. How can they split up?', 'Share the {n} ducks between both bays, so both bays have ducks.'],
      school: ['{n} ducks split up between the two bays. Show one way they can do it.', 'Share the {n} ducks between the two bays. Some swim here, some there.'],
    },
    // The mother leads the row; the question is about the ducklings behind her.
    'N11:recognize': {
      little: ['Which duckling is first?', 'Which duckling swims first?'],
      middle: ['Look at the ducklings. Which one is first?', 'Which duckling swims first behind the mother?'],
      big: ['The ducklings follow their mother. Which duckling is first?', 'Look at the ducklings behind the mother. Which one swims first?'],
      school: ['The ducklings swim in a row behind their mother. Which duckling is first?', 'Look where the row of ducklings begins, right behind the mother. Who is first?'],
    },
    // The ducks have already swum apart when the question comes (nobody pushes them, there is no row).
    'N7:recognize': {
      little: ['Now far apart. More, fewer, or the same number?', 'They swam apart. More, fewer, or the same number?'],
      middle: ['The ducks swam far apart. Are there more, fewer or the same number?', 'Now the ducks are far apart. More, fewer or the same number?'],
      big: ['The ducks have swum far apart. Are there more, fewer or the same number now?', 'The ducks are spread over the pond now. More, fewer or the same number?'],
      school: ['The ducks have spread out over the whole pond. Are there more, fewer or the same number?', 'The ducks swim differently now, far apart. Does that make more, fewer or the same number?'],
    },
    // The ducks will swim close together by themselves.
    'N7:predict': {
      little: ['Soon they swim close. How many then?', 'Soon close together. How many then?'],
      middle: ['Soon the ducks swim close together. How many are there then?', 'The ducks will swim close together. How many will there be?'],
      big: ['In a moment the ducks swim close together. How many will there be?', 'What do you think? Once the ducks are close, how many are there?'],
      school: ['The ducks are about to swim close together. How many will there be then?', 'Imagine the ducks swimming close together. How many are there then?'],
    },
  },

  de: {
    // Eulentour brot.jede: "Jede Ente soll ein Brotstück bekommen." (gross: "…, sonst gibt es Streit.",
    // schule: "Ein Stück pro Ente, das ist die Regel.")
    'N5:apply': {
      little: ['Jede Ente soll ein Brotstück bekommen. Leg Brot hin.', '{n} Enten. Leg für jede ein Stück hin.'],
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
    // Eulentour tauchen.kruemel: "Sie tauchen nach den Krümeln."
    'N2:recognize': {
      little: ['Schnell schauen, gleich tauchen sie! Wo sind genauso viele?', 'Schau genau, gleich tauchen sie. Welche sind genauso viele?'],
      middle: ['Schau genau hin, gleich tauchen die Enten. Wo sind genauso viele?', 'Die Enten sind nur kurz zu sehen. Wo sind genauso viele?'],
      big: ['Schau ganz genau, gleich tauchen die Enten nach Krümeln. Wo sind genauso viele?', 'Die Enten bleiben nur einen Moment oben. Welches Bild zeigt genauso viele?'],
      school: ['Gleich tauchen die {things} nach den Krümeln, also schau genau. Wo sind genauso viele?', 'Merk dir die Enten gut, gleich tauchen sie ab. Wo sind genauso viele?'],
    },
    // {hideout} is "im Schilf".
    'N16:predict': {
      little: ['{m} sind {hideout}. {k} kommen dazu. Wie viele?', 'Da drin sind {m}. {k} kommen dazu. Wie viele?'],
      middle: ['{m} Enten sind {hideout}. {k} kommen dazu. Wie viele sind es jetzt?', '{hideout} sind {m} Enten versteckt. {k} kommen dazu. Wie viele sind es jetzt?'],
      big: ['{m} Enten verstecken sich {hideout}, und {k} kommen dazu. Wie viele sind es jetzt?', 'Man sieht sie kaum: {m} {hideout}, und {k} kommen dazu. Wie viele jetzt?'],
      school: ['{hideout} sind {m} Enten. {k} kommen noch dazu. Wie viele sind jetzt dort?', 'Ohne hinzuschauen: {m} Enten {hideout}, {k} kommen dazu. Wie viele sind es jetzt?'],
    },
    // The pond's line before it: "Das Brot soll gerecht für beide Buchten reichen."
    'N12:apply': {
      little: ['Gerecht für beide Buchten. Welcher Haufen?', 'Welchen Haufen kann man gerecht teilen?'],
      middle: ['Beide Buchten sollen gerecht etwas bekommen. Welcher Haufen geht?', 'Welchen Haufen kann man gerecht auf zwei Buchten verteilen?'],
      big: ['Beide Buchten sollen gerecht etwas abbekommen. Welcher Haufen geht genau auf?', 'Welchen Haufen können wir gerecht auf beide Buchten verteilen?'],
      school: ['Beide Buchten sollen genau gleich viel bekommen. Welcher Haufen geht ohne Rest auf?', 'Welchen Haufen kann man ohne Rest auf beide Buchten verteilen?'],
    },
    // Eulentour buchten.schaut: "Die einen schwimmen hierhin, die anderen dorthin."
    'N14:apply': {
      little: ['{n} Enten, zwei Buchten. Zeig einen Weg.', 'Verteil {n} Enten auf beide Buchten.'],
      middle: ['{n} Enten wollen in beiden Buchten schwimmen. Wie geht das?', 'Verteil die {n} Enten auf die zwei Buchten.'],
      big: ['Die einen schwimmen hierhin, die anderen dorthin. Wie können sich {n} Enten verteilen?', 'Verteil die {n} Enten so, dass in beiden Buchten welche schwimmen.'],
      school: ['{n} Enten teilen sich auf zwei Buchten auf. Zeig, wie das gehen kann.', 'Verteil die {n} Enten auf beide Buchten. Ein paar hierhin, ein paar dorthin.'],
    },
    // Eulentour kueken.welches: "Welches Küken ist das erste?"; kueken.hinter: "Sie schwimmen alle hintereinander."
    // (gross: "…, wie an einer Schnur."; schule: "Küken folgen der Ersten, wie bei einem Zug.")
    'N11:recognize': {
      little: ['Welches Küken ist das erste?', 'Welches Küken schwimmt als erstes?'],
      middle: ['Sie schwimmen alle hintereinander. Welches Küken ist das erste?', 'Schau dir die Küken an. Welches schwimmt als erstes?'],
      big: ['Sie schwimmen alle hintereinander, wie an einer Schnur. Welches Küken ist das erste?', 'Die Küken folgen ihrer Mutter. Welches schwimmt direkt hinter ihr als erstes?'],
      school: ['Die Küken folgen ihrer Mutter wie bei einem Zug. Welches Küken ist das erste?', 'Schau, wo die Reihe der Küken hinter der Mutter beginnt. Welches ist das erste?'],
    },
    'N7:recognize': {
      little: ['Jetzt sind sie weit auseinander. Mehr, weniger oder gleich viele?', 'Sie sind weit weggeschwommen. Mehr, weniger oder gleich viele?'],
      middle: ['Die Enten sind weit auseinandergeschwommen. Sind es mehr, weniger oder gleich viele?', 'Jetzt sind die Enten weit verteilt. Mehr, weniger oder gleich viele?'],
      big: ['Die Enten sind über den ganzen Teich geschwommen. Sind es jetzt mehr, weniger oder gleich viele?', 'Jetzt schwimmen die Enten weit verteilt. Sind es mehr, weniger oder gleich viele?'],
      school: ['Die Enten haben sich über den ganzen Teich verteilt. Sind es jetzt mehr, weniger oder gleich viele?', 'Nur die Anordnung der Enten ist anders. Sind es mehr, weniger oder gleich viele?'],
    },
    // Eulentour kueken.dann: "Wie viele Küken sind es dann?"
    'N7:predict': {
      little: ['Gleich schwimmen sie eng zusammen. Wie viele dann?', 'Gleich ganz nah beisammen. Wie viele sind es dann?'],
      middle: ['Gleich schwimmen die Enten eng zusammen. Wie viele sind es dann?', 'Gleich sind die Enten ganz nah beisammen. Wie viele sind es dann?'],
      big: ['Gleich schwimmen die Enten wieder eng zusammen. Wie viele sind es dann?', 'Was meinst du? Wenn die Enten eng beisammen sind, wie viele sind es dann?'],
      school: ['Die Enten schwimmen gleich eng zusammen. Wie viele werden es dann sein?', 'Stell dir die Enten eng beisammen vor. Wie viele sind es dann?'],
    },
  },
};
