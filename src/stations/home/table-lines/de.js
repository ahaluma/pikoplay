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
  arriveAlone: [
    [['a', 'Ich habe Hunger.'], ['p', 'Was gibt es heute?'], ['a', 'Heute gibt es Suppe.'], ['b?', 'Dann decken wir den Tisch.']],
    [['a', 'Hier riecht es aber gut.'], ['p', 'Was gibt es heute?'], ['a', 'Suppe. Die riecht gut.'], ['b?', 'Wir decken den Tisch.']],
  ],
  hands: ['Die Hände sind gewaschen. Es kann losgehen.', 'Die Hände sind sauber. Dann los.'],
  weAre: (people, visitors) => (visitors
    ? `Wir sind ${ZAHL[people]}, und ${visitors === 1 ? 'einer kommt' : `${ZAHL[visitors]} kommen`} noch.`
    : `Wir sind ${ZAHL[people]}.`),

  // ---------- Die Teller (Eulentour t.schrank, t.ichHoleTeller, t.brauchenTeller, t.platzLeer, t.zuViel, t.jederTeller)
  cupboard: ['Die Teller stehen im Schrank.', 'Die Teller sind dort im Schrank.'],
  getPlates: ['Ich hole die Teller.', 'Ich hole sie.'],
  getPlatesMine: [
    [['p', 'Soll ich die Teller holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Teller holen?'], ['a', 'Ja. Du bist dran.']],
  ],
  needPlates: (n) => `Wir brauchen ${teller(n)}.`,
  everyPlace: ['Jeder Platz hat einen Teller.', 'An jedem Platz steht ein Teller.'],
  needBecause: (people, visitors, n) => (visitors
    ? `Wir sind ${ZAHL[people]}, und ${visitors === 1 ? 'einer kommt' : `${ZAHL[visitors]} kommen`} noch. Wir brauchen ${teller(n)}.`
    : `Wir sind ${ZAHL[people]}. Wir brauchen ${teller(n)}.`),
  missingPlates: (k) => (k === 1 ? 'Hier fehlt noch ein Teller. Ich hole ihn.' : `Es fehlen noch ${ZAHL[k]} Teller. Ich hole sie.`),
  tooManyPlates: (k) => (k === 1 ? 'Ein Teller ist übrig. Er kommt zurück.' : `${gross(ZAHL[k])} Teller sind übrig. Sie kommen zurück.`),

  // ---------- Die Stühle (Eulentour t.fehltWas, t.ohneStuhl, t.stuehleJa, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
  lookChairs: ['{Schau|Schaut} einmal auf die Stühle am Tisch.', '{Schau|Schaut} mal, die Stühle am Tisch.'],
  enoughSay: (yes) => (yes ? 'Ja, die Stühle reichen.' : 'Nein, die Stühle reichen nicht.'),
  noChair: 'Dieser Teller hat keinen Stuhl.',
  chairsMissingSay: (n) => (n === 1 ? 'Es fehlt ein Stuhl.' : `Es fehlen ${ZAHL[n]} Stühle.`),
  getChairs: ['Ich hole sie von der Wand.', 'An der Wand stehen noch Stühle. Ich hole sie.'],
  getChairsMine: [
    [['p', 'Soll ich die Stühle von der Wand holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Stühle holen?'], ['a', 'Ja. Sie stehen an der Wand.']],
  ],
  chairLeft: ['Der Stuhl war einer zu viel. Er kommt zurück an die Wand.', 'Ein Stuhl ist übrig. Er kommt zurück an die Wand.'],
  stillNoChair: ['Dieser Teller hat immer noch keinen Stuhl.', 'Ein Teller hat noch keinen Stuhl.'],
  everyChair: ['Jeder Teller hat einen Stuhl.', 'Jetzt steht an jedem Teller ein Stuhl.'],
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

  // ---------- Die Servietten (Eulentour t.ohne2, t.eckig, t.tellerRund)
  getNapkins: ['Die Servietten lege ich hin.', 'Ich hole die Servietten.'],
  getNapkinsMine: [
    [['p', 'Soll ich die Servietten hinlegen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Servietten holen?'], ['a', 'Ja. Du bist dran.']],
  ],
  napkinsSquare: ['Die Servietten sind eckig.', 'Schau, die Servietten haben vier Ecken.'],
  shapes: { round: 'rund', three: 'dreieckig' },
  thingSay: { dish: 'Der Teller.', napkin: 'Die Serviette.', sandwiches: 'Die Brote.' },
  shapeIs: { dish: 'Der Teller ist rund.', napkin: 'Die Serviette hat vier Ecken.', sandwiches: 'Die Brote haben drei Ecken.' },
  laidQuietly: ['Jetzt ist der Tisch gedeckt.', 'So. Der Tisch ist gedeckt.'],

  // ---------- Es klingelt (Eulentour t.klingelt, t.komm, t.kommt, t.nochJemand, t.jetztTeller, t.setzt)
  ring: ['Es klingelt. Ich mache auf.', 'Ding dong! Ich mache auf.'],
  hello: ['{hello}'],
  welcome: ['Schön, dass du da bist. Komm herein.', '{hello} Komm herein.'],
  welcomeAll: ['Schön, dass ihr da seid. Kommt herein.', '{hello} Kommt herein.'],
  cameAlong: ['Da ist noch jemand mitgekommen.', 'Ich habe noch jemanden mitgebracht. Ist das in Ordnung?'],
  surprise: ['{hello} Ich kam gerade vorbei.', '{hello} Hier riecht es aber gut.'],
  ofCourse: ['Komm herein. Iss mit uns.', '{hello} Komm herein, die Suppe reicht für alle.'],
  needPlatesNow: (n) => `Jetzt brauchen wir ${teller(n)}.`,
  platesBack: (k) => (k === 1 ? 'Dann kommt ein Teller zurück.' : `Dann kommen ${ZAHL[k]} Teller zurück.`),
  cameIn: (m, k, n) => `${gross(ZAHL[m])} wohnen hier, und ${k === 1 ? 'einer ist' : `${ZAHL[k]} sind`} hereingekommen. Das sind ${ZAHL[n]}.`,
  sitDown: ['Setzt euch. Für jeden ist ein Platz da.', 'Setzt euch.'],

  // ---------- Hinsetzen (Eulentour t.sitzen, t.kommenNochSind, t.kommtNoch1)
  sittingAlready: (k) => (k === 1 ? 'Ich sitze schon.' : `Wir ${ZAHL[k]} sitzen schon.`),
  comingSay: (n) => (n === 1 ? 'Einer kommt noch.' : `Es kommen noch ${ZAHL[n]}.`),
  emptyChairs: 'Diese Stühle sind noch leer.',
  comeSit: ['Kommt, setzt euch zu uns.', 'Setzt euch doch auch.'],

  // ---------- Das Essen (Eulentour t.appetit, t.warm.Suppe, t.schmeckt)
  appetite: ['Guten Appetit.', 'Lasst es euch schmecken.'],
  warm: ['Die Suppe ist schön warm.', 'Mmm, warme Suppe.'],
  tastes: ['Danke schön. Das schmeckt gut.', 'Die Suppe ist lecker.'],

  // ---------- Der Kuchen (Eulentour t.geschnitten, t.fuerDich, t.jederHat, t.jederEins, t.ohneKuchen, t.kuchenGut)
  cakeToo: ['Und jetzt gibt es Kuchen.', 'Zum Nachtisch gibt es Kuchen.'],
  cut: (n) => `Ich habe ${ZAHL[n]} Stücke geschnitten.`,
  eachGetsSay: (k) => (k === 1 ? 'Jeder bekommt ein Stück.' : `Jeder bekommt ${ZAHL[k]} Stücke.`),
  eachHasSay: (k) => (k === 1 ? 'Jeder hat ein Stück.' : `Jeder hat ${ZAHL[k]} Stücke.`),
  notSame: 'Nicht jeder hat gleich viele.',
  stillOnCake: 'Auf der Kuchenplatte liegen noch Stücke.',
  oneForYou: 'Eins für dich.',
  cakeGood: ['Der Kuchen schmeckt gut.', 'Mmm, leckerer Kuchen.'],
  cakeQuiet: ['Für jeden ein Stück Kuchen.', 'Und für jeden ein Stück Kuchen.'],

  // ---------- Nach Hause (Eulentour t.ab.*, z.bisMorgenGast, z.raus, z.rausJa)
  thanks: ['Danke für das Essen.', 'Das war schön bei euch.'],
  goodbye: ['Tschüss! Bis bald.', 'Bis zum nächsten Mal!'],
  moveOn: [
    [['a', 'Ich bin satt.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Dann gehen wir wieder zur Kreuzung.']],
    [['a', 'Das war ein schönes Essen.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Noch einmal raus, zur Kreuzung.']],
  ],
};
