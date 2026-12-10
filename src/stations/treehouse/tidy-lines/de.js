// Was im Baumhaus beim Wegräumen gesagt wird, auf Deutsch (docs/languages.md). Aus Eulentours Baumhaus
// (js/stationen/baumhaus/saetze.js und saetze-alter.js: an.*, k.*, ab.*), wo es einen Satz gibt; die Eule heißt hier
// Piko. Neue Sätze sind auf Deutsch geschrieben. Dieselben Schlüssel wie tidy-lines/en.js. Gespräche sind Listen von
// Zügen [wer, Satz]: 'a' Piko, 'p' die Figur des Spielers (sie fragt nur). Beim Wegräumen ist der Gast dabei.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const kugeln = (n) => (n === 1 ? 'eine Kugel' : `${ZAHL[n]} Kugeln`);

export default {
  words: { things: 'Kugeln', place: 'im Spiel', singular: { Mulden: '1 Mulde', Kugeln: '1 Kugel' } },
  things: { hollows: 'Mulden', balls: 'Kugeln' },

  // ---------- Hinaufklettern (Eulentour an.*)
    arrive: [
    [['p', 'Wohnst du hier oben?'], ['a', 'Ja. Hier wohne ich.'], ['a', 'Hier oben sieht uns keiner.']],
    [['p', 'Ist das dein Baumhaus?'], ['a', 'Ja. Hier bin ich am liebsten.'], ['a', 'Hier oben sieht uns keiner.']],
  ],

  // ---------- Sind es noch alle Kugeln? (17a, die Menge bleibt gleich, seit 10. Dezember 2026, N7)
  gameOut: {
    little: ['Hier liegt noch das Kugelspiel von gestern.'],
    middle: ['Das Kugelspiel von gestern liegt noch auf dem Teppich. Die Kugeln sind im Brett.'],
    big: ['Das Kugelspiel von gestern liegt noch auf dem Teppich, alle Kugeln im Brett.'],
    school: ['Das Kugelspiel von gestern liegt noch auf dem Teppich. Jede Kugel liegt noch in ihrer Mulde.'],
  },
  inBoard: (n) => `${gross(kugeln(n))} im Brett.`,
  bump: ['Hoppla! Ich bin ans Brett gestoßen.', 'Oje, ich hab das Brett angestoßen!'],
  rolledAll: ['Jetzt liegen sie überall auf dem Teppich.', 'Die sind ja überallhin gerollt.'],
  backIn: ['Die kommen zurück ins Brett. Dann ist das Spiel vollständig.', 'Wir legen sie zurück, und das Spiel kommt in die Schachtel.'],
  claimBalls: (c, n) => (c > n ? `Jetzt sind es aber viel mehr! ${gross(ZAHL[c])}. Da sind fremde dabei.` : c < n ? `Jetzt sind es nur noch ${ZAHL[c]}.` : `Ich glaube, es sind immer noch ${ZAHL[c]}.`),
  thenN: (n) => (n === 1 ? 'Dann ist es eine.' : `Dann sind es ${ZAHL[n]}.`),
  onRugN: (n) => (n === 1 ? 'Da liegt eine Kugel.' : `Da liegen ${kugeln(n)}.`),
  rightSay: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  putBack: ['Ich lege sie zurück.', 'Ich lege sie wieder ins Brett.'],
  notOurs: (k) => (k === 1 ? 'Dann gehört eine nicht zu uns. Die kommt in den Korb.' : `Dann gehören ${ZAHL[k]} nicht zu uns. Die kommen in den Korb.`),
  stillOnRug: (k) => (k === 1 ? 'Da liegt ja noch eine auf dem Teppich!' : 'Da liegen ja noch welche auf dem Teppich!'),
  hollowEmpty: (k) => (k === 1 ? 'Oh, eine Mulde ist leer. Die gehört ja doch dazu.' : 'Oh, da sind Mulden leer. Die gehören ja doch dazu.'),
  outOfBasket: (k) => (k === 1 ? ['Ich hole sie wieder aus dem Korb.', 'Die hole ich wieder aus dem Korb.'] : ['Ich hole sie wieder aus dem Korb.', 'Die hole ich wieder aus dem Korb.']),
  mistake: ['Ach, da habe ich mich verzählt.', 'Oh, die sahen nur nach mehr aus.'],
  hintHowMany: ['Wie viele liegen denn da?', 'Wie viele Kugeln liegen auf dem Teppich?'],
  hintCount: ['Jetzt weiß ich nicht mehr, wie viele.', 'Jetzt bin ich ganz durcheinander. Wie viele sind es denn?'],
  ballsN: (n) => `${gross(kugeln(n))}.`,
  stillN: (n) => `Immer noch ${kugeln(n)}. Sie lagen nur weiter auseinander.`,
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
