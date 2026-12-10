// Was im Baumhaus beim Wegräumen gesagt wird, auf Deutsch (docs/languages.md). Aus Eulentours Baumhaus
// (js/stationen/baumhaus/saetze.js und saetze-alter.js: an.*, k.*, ab.*), wo es einen Satz gibt; die Eule heißt hier
// Piko. Neue Sätze sind auf Deutsch geschrieben. Dieselben Schlüssel wie tidy-lines/en.js. Gespräche sind Listen von
// Zügen [wer, Satz]: 'a' Piko, 'p' die Figur des Spielers (sie fragt nur). Beim Wegräumen ist der Gast dabei.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const kugeln = (n) => (n === 1 ? 'eine Kugel' : `${ZAHL[n]} Kugeln`);

export default {
  words: { things: 'Mulden', place: 'im Spiel', singular: { Mulden: '1 Mulde', Kugeln: '1 Kugel' } },
  things: { hollows: 'Mulden', balls: 'Kugeln' },

  // ---------- Hinaufklettern (Eulentour an.*)
    arrive: [
    [['p', 'Wohnst du hier oben?'], ['a', 'Ja. Hier wohne ich.'], ['a', 'Hier oben sieht uns keiner.']],
    [['p', 'Ist das dein Baumhaus?'], ['a', 'Ja. Hier bin ich am liebsten.'], ['a', 'Hier oben sieht uns keiner.']],
  ],

  // ---------- Das Spiel vollständig wegräumen (17a), als Leiter (src/stations/one-each.js)
  gameOut: {
    little: ['Hier liegt noch das Kugelspiel von gestern.'],
    middle: ['Das Kugelspiel von gestern liegt noch auf dem Teppich. Die Kugeln sind im Korb.'],
    big: ['Das Kugelspiel von gestern liegt noch auf dem Teppich, und die Kugeln sind alle im Korb.'],
    school: ['Das Kugelspiel von gestern liegt noch auf dem Teppich. Die Kugeln haben wir einfach in den Korb geworfen.'],
  },
  ballsLadder: {
    problem: ['In jede Mulde gehört eine Kugel. Dann ist das Spiel vollständig.', 'Das Spiel ist erst vollständig, wenn in jeder Mulde eine Kugel liegt.'],
    askGuest: (g) => [`${g}, legst du die Kugeln ins Spiel?`, `${g}, holst du die Kugeln aus dem Korb?`],
    guestUnsure: ['Wie viele Kugeln denn? Dafür muss ich wissen, wie viele Mulden es sind.', 'Hm, wie viele Mulden hat das Spiel? Sonst weiß ich nicht, wie viele Kugeln.'],
    tryFirst: ['Ich nehme mal Kugeln aus dem Korb.', 'Ich hole ein paar Kugeln.'],
    claimEnough: ['Das reicht für alle Mulden.', 'Ich glaube, das reicht.'],
    right: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
    noticeWaiting: (k) => (k === 1 ? 'Da ist eine Mulde leer.' : 'Da sind Mulden leer.'),
    noticeLeft: (k) => (k === 1 ? 'Da liegt ja noch eine Kugel.' : `Da liegen ja noch ${ZAHL[k]} Kugeln.`),
    fits: ['Jetzt liegt in jeder Mulde eine Kugel.', 'Keine Mulde ist mehr leer.'],
    mistake: { guessed: ['Oh, ich habe nur geraten.', 'Ach, die Mulden habe ich gar nicht gezählt.'], miscounted: ['Ach, da habe ich mich verzählt.', 'Oh, falsch gezählt.'] },
    hintHowMany: ['Ich müsste erst wissen, wie viele Mulden es sind.', 'Wie viele Mulden hat das Spiel eigentlich?'],
    hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele Mulden es sind.', 'Jetzt bin ich ganz durcheinander. Wie viele Mulden sind es denn?'],
    hintEach: ['Wo liegt schon eine Kugel, und wo nicht?', 'Welche Mulde hat schon eine?'],
    eachTogether: ['Komm, wir legen in jede Mulde eine Kugel. {@a}Eine hier, {@b}eine hier.', 'Wir legen die Kugeln einzeln hinein, in jede Mulde eine.'],
    total: (n) => `${gross(ZAHL[n])} Mulden.`,
    needN: (n) => `${gross(ZAHL[n])} Mulden, dann brauchen wir ${kugeln(n)}.`,
    addN: (k) => (k === 1 ? 'Dann hole ich noch eine.' : `Dann hole ich noch ${ZAHL[k]}.`),
    takeN: (k) => (k === 1 ? 'Dann lege ich eine zurück.' : `Dann lege ich ${ZAHL[k]} zurück.`),
    putOutN: (n) => `Dann hole ich ${kugeln(n)}.`,
    putBack: (k) => (k === 1 ? 'Eine ist zu viel. Die kommt zurück in den Korb.' : `${gross(ZAHL[k])} sind zu viel. Die kommen zurück in den Korb.`),
    fetchMore: 'Holst du noch Kugeln aus dem Korb?',
    getMore: (k) => (k === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${ZAHL[k]}.`),
    keepIt: 'Was übrig ist, kommt zurück in den Korb.',
    result: (n) => `${gross(ZAHL[n])} Mulden, ${kugeln(n)}. Das Spiel ist vollständig.`,
  },
  toShelf: ['Dann kommt das Spiel ins Regal.', 'Ich stelle das Spiel ins Regal.'],

  // ---------- Zu wenig Kugeln im Korb (ab 5½; Eulentour k.*)
  trayToo: {
    little: ['Das Tablett gehört auch zum Spiel.'],
    middle: ['Das Tablett gehört auch zum Spiel. In jede Mulde kommt eine Kugel.'],
    big: ['Zum Spiel gehört auch noch das Tablett. Auch da kommt in jede Mulde eine Kugel.'],
    school: ['Zum Spiel gehört auch noch das Tablett. Erst wenn auch da jede Mulde eine Kugel hat, ist das Spiel vollständig.'],
  },
  fewLeft: (m) => `Im Korb sind nur noch ${ZAHL[m]} Kugeln.`,
    missingSay: (n) => (n === 1 ? 'Eine Kugel fehlt.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf'][n] ?? n} Kugeln fehlen.`),
    underNest: {
    little: ['Unter dem Nest liegt etwas.'],
    middle: ['Da liegt noch etwas unter dem Nest.'],
    big: ['Unter dem Nest liegt noch etwas. Dahin rollen gern Kugeln.'],
    school: ['Unter dem Nest liegt noch etwas. Der Boden ist dort etwas schief, darum rollen die Kugeln gern dorthin.'],
  },
  onlyThese: (k) => (k === 1 ? 'Da liegt nur eine.' : `Da liegen nur ${ZAHL[k]}.`),
  fetchN: (k) => (k === 1 ? 'Ich hole eine.' : `Ich hole ${ZAHL[k]}.`),
  stillEmpty: (k) => (k === 1 ? 'Da ist noch eine Mulde leer.' : 'Da sind noch Mulden leer.'),
  emptyNow: (k) => (k === 1 ? 'Eine Mulde ist leer.' : `${gross(ZAHL[k])} Mulden sind leer.`),
  missingResult: (m, k, n) => `${gross(ZAHL[m])} da, ${k === 1 ? 'eine' : ZAHL[k]} hier. ${gross(ZAHL[n])}. Das Spiel ist vollständig.`,

  // ---------- Platz, und der Abschied (Eulentour r.platz, ab.*)
    room: {
    little: ['Jetzt ist Platz.'],
    middle: ['Jetzt ist Platz.'],
    big: ['Jetzt haben wir genug Platz. Aufräumen lohnt sich eben.'],
    school: ['Jetzt haben wir genug Platz. Aufräumen ist langweilig, aber es lohnt sich.'],
  },
    bye: [
    [['a', 'Das war schön. Jetzt bin ich müde.'], ['p', 'Darf ich wiederkommen?'], ['a', 'Gern. Schlaf gut. Bis morgen.']],
    [['a', 'Es wird schon dunkel.'], ['p', 'Schlafen wir jetzt?'], ['a', 'Ja. Dann schlafen wir jetzt. Bis morgen.']],
  ],
};
