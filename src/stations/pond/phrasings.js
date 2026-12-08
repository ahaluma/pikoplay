// The pond's own wording of its questions, where the shared wording (content/model/phrasings.js) would speak of
// another scene. Here the question says what the child sees at the pond: ducks, one piece of bread for each,
// ducks diving for crumbs. Every other question keeps the shared wording.
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question. The German is written in German, with Eulentour's pond
// sentences where it has one (js/stationen/teich/saetze.js: brot.jede, brot.genau, brot.frage,
// tauchen.kruemel), not translated from the English.
//
// The values each question gets come from feed-ducks.js (vars): N5:apply and N8-same:apply {n} ducks;
// N5:check {who} who put the bread out, {n} {things} pieces of bread, {figure}; N8-same:check {who};
// N15:predict {n} ducks in all, {m} on top; N7:check {who}, {n} the claim.
//
// Other terms than the shared wording, where the pond asks more simply (TERMS): the divers are out of sight,
// so "Which card shows as many?" would compare with something the child no longer sees. The pond asks
// "How many dived?" instead (decided 8 December 2026). All its phrasings of that question use the same terms.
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
    // One piece for each duck: how many pieces do we need? The number that is said goes on the board.
    'N8-same:apply': {
      little: ['One piece for each duck. How many pieces?', 'Every duck gets a piece. How many pieces?'],
      middle: ['Each duck gets exactly one piece. How many pieces do we need?', 'One piece for every duck. How many pieces is that?'],
      big: ['Each duck on the pond should get one piece. How many pieces do we need?', 'One piece of bread for every duck. How many pieces is that?'],
      school: ['Every duck should get exactly one piece of bread. How many pieces do we need?', 'Exactly one piece for each duck on the pond. How many pieces is that?'],
    },
    // Somebody put bread out and says it is enough.
    'N8-same:check': {
      little: ['{who} says: that is enough bread. Is that right?', '{who} thinks the bread is enough. Is that right?'],
      middle: ['{who} says the bread is enough for the ducks. Is that right?', '{who} thinks there is enough bread for all. Is that right?'],
      big: ['{who} looks at the board and says: that is enough bread. Is that right?', '{who} is sure the bread is enough for all the ducks. Is that right?'],
      school: ['{who} claims the bread on the board is enough for all ducks. Is that right?', '{who} says there is enough bread for all the ducks. Is that right?'],
    },
    // Some ducks just dived (one or two for the youngest): how many dived? Asked straight out, with dot cards.
    'N2:recognize': {
      little: ['Splash! How many dived?', 'Some are under water. How many?', 'Look, they dived! How many?'],
      middle: ['Some ducks dived. How many?', 'Splash! How many ducks are under the water?', 'How many ducks dived just now?'],
      big: ['Some ducks dived for crumbs. How many dived?', 'Splash, they are gone! How many ducks are under the water?', 'Did you see them dive? How many were there?'],
      school: ['Some ducks are under the water now. How many dived?', 'Splash, a few ducks went down for crumbs. How many?', 'You saw them dive just now. How many ducks was that?'],
    },
    // Somebody says how many dived.
    'N2:check': {
      little: ['{who} says: {n} dived. Is that right?', '{who} thinks {n} dived. Is that right?'],
      middle: ['{who} says: {n} ducks dived. Is that right?', '{who} thinks {n} are under the water. Is that right?'],
      big: ['{who} watched them dive and says: {n}. Is that right?', '{who} is sure {n} ducks dived for crumbs. Is that right?'],
      school: ['{who} saw them dive and says: exactly {n} ducks. Is that right?', '{who} claims {n} dived for crumbs. Is that right?'],
    },
    // The ones on top are visible; how many are under the water?
    'N15:predict': {
      little: ['{n} ducks, {m} on top. How many under water?', 'There were {n}. {m} are here. How many dived?'],
      middle: ['There are {n} ducks, and you see {m}. How many are under the water?', '{n} ducks in all, {m} on top. How many dived?'],
      big: ['There were {n} ducks, and {m} are still on top. How many are under the water?', '{n} ducks in all, but you only see {m}. How many dived?'],
      school: ['{n} ducks were there, and {m} stayed on top. How many are under the water now?', 'Of {n} ducks, you can see {m}. How many dived for crumbs?'],
    },
    // The ones under the water still count: how many are there in all?
    'N7:predict': {
      little: ['They come up soon. How many in all?', 'Soon they come up. How many then?'],
      middle: ['When all come up again, how many ducks are there?', 'Soon the ducks come up. How many will there be in all?'],
      big: ['In a moment they come up again. How many ducks will there be?', 'Think of the ones under the water too. How many ducks are there in all?'],
      school: ['Some are under the water. When all are back up, how many ducks will there be?', 'Count the ones under the water too. How many ducks are there in all?'],
    },
    // A claim about all the ducks while some are under the water.
    'N7:check': {
      little: ['{who} says: only {n} ducks now. Is that right?', '{who} thinks there are {n} now. Is that right?'],
      middle: ['{who} says: now there are only {n} ducks. Is that right?', '{who} thinks there are {n} ducks in all now. Is that right?'],
      big: ['{who} looks at the water and says: now there are {n} ducks. Is that right?', '{who} is sure there are {n} ducks in all now. Is that right?'],
      school: ['{who} claims the pond has {n} ducks now. Is that right?', '{who} says there are {n} ducks in all, with the ones under the water. Is that right?'],
    },
    // More on top, or more under the water?
    'N8-more:recognize': {
      little: ['More on top or under water?', 'Some dived. Where are more?'],
      middle: ['Are more ducks on top or under the water?', 'Where are more ducks, on top or under the water?'],
      big: ['Some are on top, some under the water. Where are more ducks?', 'Think of the ones that dived. Are more on top or under the water?'],
      school: ['Compare the ducks on top with those under the water. Where are more?', 'Some stayed on top and some dived. Which group has more ducks?'],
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
    // One piece for each duck: how many pieces do we need? The number that is said goes on the board.
    'N8-same:apply': {
      little: ['Jede Ente bekommt ein Stück. Wie viele Stücke?', 'Ein Stück für jede Ente. Wie viele?'],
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
      little: ['Platsch! Wie viele sind getaucht?', 'Weg sind sie! Wie viele?', 'Ein paar sind unter Wasser. Wie viele?'],
      middle: ['Ein paar Enten sind getaucht. Wie viele?', 'Platsch! Wie viele Enten sind unter Wasser?', 'Wie viele Enten sind gerade abgetaucht?'],
      big: ['Ein paar Enten tauchen nach Krümeln. Wie viele sind getaucht?', 'Platsch, schon sind sie weg! Wie viele Enten sind unter Wasser?', 'Hast du sie tauchen sehen? Wie viele waren es?'],
      school: ['Ein paar Enten sind jetzt unter Wasser. Wie viele sind getaucht?', 'Platsch, ein paar Enten suchen unten nach Krümeln. Wie viele?', 'Du hast sie eben abtauchen sehen. Wie viele Enten waren es?'],
    },
    // Somebody says how many dived.
    'N2:check': {
      little: ['{who} sagt: {n} sind getaucht. Stimmt das?', '{who} meint, {n} sind getaucht. Stimmt das?'],
      middle: ['{who} sagt: {n} sind getaucht. Stimmt das?', '{who} meint, {n} sind unter Wasser. Stimmt das?'],
      big: ['{who} hat sie tauchen sehen und sagt: {n}. Stimmt das?', '{who} ist sicher, {n} sind nach Krümeln getaucht. Stimmt das?'],
      school: ['{who} hat genau hingeschaut und sagt: {n}. Stimmt das?', '{who} behauptet, {n} sind jetzt unter Wasser. Stimmt das?'],
    },
    // The ones on top are visible; how many are under the water?
    'N15:predict': {
      little: ['{n} Enten, {m} oben. Wie viele sind unter Wasser?', 'Es waren {n}. {m} sind hier. Wie viele sind getaucht?'],
      middle: ['Es sind {n} Enten, du siehst {m}. Wie viele sind unter Wasser?', '{n} Enten insgesamt, {m} sind oben. Wie viele sind getaucht?'],
      big: ['Es waren {n} Enten, {m} sind noch oben. Wie viele sind unter Wasser?', '{n} Enten sind es, aber du siehst nur {m}. Wie viele sind getaucht?'],
      school: ['{n} Enten waren da, und {m} sind oben geblieben. Wie viele sind jetzt unter Wasser?', 'Von {n} Enten siehst du {m}. Wie viele tauchen gerade nach Krümeln?'],
    },
    // The ones under the water still count: how many are there in all?
    'N7:predict': {
      little: ['Alle kommen hoch. Wie viele dann?', 'Gleich kommen sie hoch. Wie viele dann?'],
      middle: ['Wenn alle wieder oben sind, wie viele Enten sind es?', 'Gleich kommen die Enten hoch. Wie viele sind es dann?'],
      big: ['Gleich tauchen sie wieder auf. Wie viele Enten sind es dann?', 'Denk an die unter Wasser auch. Wie viele Enten sind es insgesamt?'],
      school: ['Ein paar sind unter Wasser. Wenn alle wieder oben sind, wie viele Enten sind es?', 'Zähl die unter Wasser mit. Wie viele Enten sind es insgesamt?'],
    },
    // A claim about all the ducks while some are under the water.
    'N7:check': {
      little: ['{who} sagt: Nur noch {n} Enten. Stimmt das?', '{who} meint, jetzt sind es {n}. Stimmt das?'],
      middle: ['{who} sagt: Jetzt sind es nur noch {n} Enten. Stimmt das?', '{who} meint, es sind jetzt {n} Enten insgesamt. Stimmt das?'],
      big: ['{who} schaut aufs Wasser und sagt: Jetzt sind es {n} Enten. Stimmt das?', '{who} ist sicher, es sind jetzt {n} Enten insgesamt. Stimmt das?'],
      school: ['{who} behauptet, auf dem Teich sind jetzt {n} Enten. Stimmt das?', '{who} sagt, mit denen unter Wasser sind es {n} Enten. Stimmt das?'],
    },
    // More on top, or more under the water?
    'N8-more:recognize': {
      little: ['Mehr oben oder unter Wasser?', 'Wo sind mehr, oben oder unten?'],
      middle: ['Sind mehr Enten oben oder unter Wasser?', 'Wo sind mehr Enten, oben oder unter Wasser?'],
      big: ['Ein paar sind oben, ein paar unter Wasser. Wo sind mehr Enten?', 'Denk an die getauchten. Sind mehr oben oder unter Wasser?'],
      school: ['Vergleiche die Enten oben mit denen unter Wasser. Wo sind mehr?', 'Ein paar sind oben geblieben, ein paar getaucht. Welche Gruppe hat mehr Enten?'],
    },
  },
};

// Questions whose pond wording uses other terms than the shared wording (checked by checkOwnPhrasings).
export const TERMS = { 'N2:recognize': ['how many'] };
