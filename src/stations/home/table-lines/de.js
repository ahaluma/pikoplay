// Was die Freunde am Tisch sagen, auf Deutsch (docs/languages.md). Aus Eulentours Essen übernommen
// (js/stationen/zuhause/saetze.js: t.*, z.*), wo es einen Satz gibt; neue Sätze sind auf Deutsch geschrieben.
// Dieselben Schlüssel wie table-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const ANZAHL = ['keine', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const teller = (n) => (n === 1 ? 'einen Teller' : `${ANZAHL[n]} Teller`);

export default {
  words: { things: 'Teller', figure: 'uns', place: 'rund', singular: { Teller: '1 Teller', Stühle: '1 Stuhl', Stücke: '1 Stück' } },
  things: { plates: 'Teller', chairs: 'Stühle', spoons: 'Löffel', shapes: 'Dinge', places: 'Plätze', pieces: 'Stücke' },

  // ---------- Ankommen (Eulentour t.an.*, t.wirSind*, z.haende)
  arrive: [
    [['a', 'Ich habe Hunger.'], ['p', 'Was gibt es heute?'], ['a', 'Suppe. Und es kommt noch Besuch.'], ['b?', 'Dann decken wir den Tisch.']],
    [['a', 'Hier riecht es aber gut.'], ['p', 'Was gibt es heute?'], ['a', 'Suppe. Gleich kommt noch Besuch.'], ['b?', 'Wir decken den Tisch.']],
  ],
  hands: ['Die Hände sind gewaschen. Es kann losgehen.', 'Die Hände sind sauber. Dann los.'],
  // ---------- Die Stühle (Eulentour t.fehltWas, t.ohneStuhl, t.stuehleJa, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
  lookChairs: ['{Schau|Schaut} einmal auf die Stühle am Tisch.', '{Schau|Schaut} mal, die Stühle am Tisch.'],
  chairsMissingSay: (n) => (n === 1 ? 'Es fehlt ein Stuhl.' : `Es fehlen ${ZAHL[n]} Stühle.`),
  getChairs: ['Ich hole sie von der Wand.', 'An der Wand stehen noch Stühle. Ich hole sie.'],
  getChairsMine: [
    [['p', 'Soll ich die Stühle von der Wand holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Stühle holen?'], ['a', 'Ja. Sie stehen an der Wand.']],
  ],
  chairLeft: ['Der Stuhl war einer zu viel. Er kommt zurück an die Wand.', 'Ein Stuhl ist übrig. Er kommt zurück an die Wand.'],
  stillNoChair: ['Dieser Teller hat immer noch keinen Stuhl.', 'Ein Teller hat noch keinen Stuhl.'],
  anotherChair: ['Ich hole noch einen Stuhl.', 'Wir brauchen noch einen Stuhl. Ich hole ihn.'],

  // ---------- Die Löffel (Eulentour t.loeffelRechts, t.legstLoeffel, t.dasRechts, t.fertig, t.dieserLinks, t.jetztRechts, t.alleRechtsJa)
  spoonRight: ['Der Löffel liegt rechts neben dem Teller.', 'Die Löffel kommen rechts neben die Teller.'],
  getSpoons: ['Ich hole die Löffel.', 'Ich hole die Löffel aus der Kiste.'],
  getSpoonsMine: [
    [['p', 'Soll ich die Löffel holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Löffel holen?'], ['a', 'Ja. Sie sind in der Kiste.']],
  ],
  spoonsOut: ['Die Löffel liegen.', 'So. Die Löffel liegen auf dem Tisch.'],
  allRightClaim: 'Alle Löffel liegen rechts.',
  rightSay: (yes) => (yes ? 'Ja, alle liegen rechts.' : 'Nein, nicht alle.'),
  thatsRight: ['Alle Löffel liegen rechts.', 'Jeder Löffel liegt rechts.'],
  thisLeft: 'Dieser Löffel liegt links.',
  nowRight: 'Jetzt liegen alle rechts.',
  allRight: 'Alle Löffel liegen rechts.',

  // ---------- The spoons, levels down (13b): the guest asks, Piko shows the right side, Piko moves one first
  whereSpoon: ['Wohin kommt der Löffel nochmal?', 'Auf welche Seite kommt der Löffel?'],
  rightIsHere: ['Rechts ist hier, auf dieser Seite vom Teller.', 'Der Löffel kommt rechts neben den Teller. Rechts ist hier.'],
  showOne: ['Schau, diesen lege ich nach rechts.', '{@it}Den hier lege ich rechts neben den Teller.'],
  andThisOne: ['Und {@it}dieser hier?', 'Und wohin kommt dieser?'],
  spoonMistake: ['Oh, den hab ich auf die falsche Seite gelegt.', 'Huch, der lag ja links.'],

  // ---------- Es klingelt (Eulentour t.klingelt, t.komm, t.kommt, t.nochJemand, t.jetztTeller, t.setzt)
  ring: ['Es klingelt. Ich mache auf.', 'Ding dong! Ich mache auf.'],
  hello: ['{hello}'],
  welcome: ['Schön, dass du da bist. Komm herein.', '{hello} Komm herein.'],
  welcomeAll: ['Schön, dass ihr da seid. Kommt herein.', '{hello} Kommt herein.'],
  // ---------- Das Essen (Eulentour t.appetit, t.warm.Suppe, t.schmeckt)
  appetite: ['Guten Appetit.', 'Lasst es euch schmecken.'],
  warm: ['Die Suppe ist schön warm.', 'Mmm, warme Suppe.'],
  tastes: ['Danke schön. Das schmeckt gut.', 'Die Suppe ist lecker.'],

  // ---------- Nach Hause (Eulentour t.ab.*, z.bisMorgenGast, z.raus, z.rausJa)
  thanks: ['Danke für das Essen.', 'Das war schön bei euch.'],
  goodbye: ['Tschüss! Bis bald.', 'Bis zum nächsten Mal!'],
  moveOn: [
    [['a', 'Ich bin satt.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Dann gehen wir wieder zur Kreuzung.']],
    [['a', 'Das war ein schönes Essen.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Noch einmal raus, zur Kreuzung.']],
  ],

  // ---------- Ein Teller für jeden als Leiter (plans/hauptaufgabe-stufen-konzept.md, src/stations/one-each.js): Das
  // Kind stellt Teller auf die Anrichte, dann nimmt sich jeder einen. Nie „du hast …“: der Gast spricht von sich.
  platesLadder: {
    problem: ['Jeder soll mit einem Teller am Tisch sitzen.', 'Jeder braucht einen Teller, auch der Besuch.'],
    askGuest: (g) => [`${g}, holst du die Teller aus dem Schrank?`, `${g}, stellst du die Teller auf die Anrichte?`],
    guestUnsure: ['Wie viele denn? Dafür muss ich wissen, wie viele wir sind.', 'Hm, wie viele sind wir jetzt mit dem Besuch? Sonst weiß ich nicht, wie viele Teller.'],
    tryFirst: ['Ich stelle mal Teller hin.', 'Ich hole ein paar Teller.'],
    claimEnough: ['Das reicht für alle.', 'Ich glaube, das reicht.'],
    right: (ja) => (ja ? 'Ja, die reichen.' : 'Nein, die reichen nicht.'),
    noticeMine: 'Ich habe ja keinen Teller!',
    noticeOther: (n) => `${gross(String(n))} hat noch keinen Teller!`,
    noticeSeveral: (k) => `${gross(ZAHL[k])} haben noch keinen Teller!`,
    noticeLeft: (k) => (k === 1 ? 'Da steht ja noch ein Teller.' : `Da stehen ja noch ${ZAHL[k]} Teller.`),
    fits: ['Jetzt hat jeder einen Teller.', 'An jedem Platz steht ein Teller.'],
    mistake: { guessed: ['Ach, den Besuch habe ich vergessen.', 'Oh, ich habe nur geraten.'], miscounted: ['Ach, da habe ich mich verzählt.', 'Oh, falsch gezählt.'] },
    hintHowMany: ['Ich müsste erst wissen, wie viele wir sind.', 'Wie viele sind wir eigentlich mit dem Besuch?'],
    hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele wir sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind wir denn?'],
    hintEach: ['Wer hat denn schon einen Teller, und wer nicht?', 'Wer hat schon einen?'],
    eachTogether: ['Komm, wir geben jedem seinen Teller. {@a}Einen für dich, {@b}einen für dich.', 'Wir bringen jedem einen Teller. {@a}Einen für den, {@b}einen für den.'],
    total: (n) => `Wir sind ${ZAHL[n]}.`,
    needN: (n) => `Wir sind ${ZAHL[n]}, dann brauchen wir ${teller(n)}.`,
    addN: (k) => (k === 1 ? 'Dann hole ich noch einen.' : `Dann hole ich noch ${ZAHL[k]}.`),
    takeN: (k) => (k === 1 ? 'Dann stelle ich einen zurück.' : `Dann stelle ich ${ZAHL[k]} zurück.`),
    putOutN: (n) => `Dann hole ich ${teller(n)}.`,
    putBack: (k) => (k === 1 ? 'Einer ist zu viel. Den stelle ich zurück.' : `${gross(ZAHL[k])} sind zu viel. Die stelle ich zurück.`),
    fetchMore: 'Holst du noch Teller aus dem Schrank?',
    getMore: (k) => (k === 1 ? 'Ich hole noch einen.' : `Ich hole noch ${ZAHL[k]}.`),
    keepIt: 'Die kommen zurück in den Schrank.',
    result: (n) => `Wir sind ${ZAHL[n]}, ${teller(n).replace(/^einen/, 'ein')}. Jeder hat einen.`,
  },
  // Wie viele Stühle gefehlt haben (ab 6): was am Tisch war, und was dazukam.
  chairsResult: (n, m, k) => `${gross(ZAHL[n])} Teller, ${ZAHL[m]} Stühle waren da. ${k === 1 ? 'Einer hat gefehlt' : `${gross(ZAHL[k])} haben gefehlt`}. Jetzt sitzt jeder.`,
};
