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
  // Nur wir drei (bis 3): es klingelt keiner.
  arriveAlone: [
    [['a', 'Ich habe Hunger.'], ['p', 'Was gibt es heute?'], ['a', 'Suppe. Heute sind wir nur zu dritt.'], ['b?', 'Dann decken wir den Tisch.']],
    [['a', 'Hier riecht es aber gut.'], ['p', 'Was gibt es heute?'], ['a', 'Suppe. Heute essen nur wir drei.'], ['b?', 'Wir decken den Tisch.']],
  ],
  hands: ['Die Hände sind gewaschen. Es kann losgehen.', 'Die Hände sind sauber. Dann los.'],
  // ---------- Reichen die Stühle? (die Leiter): Die Teller kommen vorher ohne Frage an die Plätze.
  getPlates: ['Ich hole die Teller.', 'Ich hole die Teller aus dem Schrank.'],
  getPlatesMine: [
    [['p', 'Soll ich die Teller holen?'], ['a', 'Ja, bitte. Jeder nimmt sich einen an seinen Platz.']],
    [['p', 'Darf ich die Teller holen?'], ['a', 'Ja. Sie stehen im Schrank.']],
  ],
  sitDown: ['Setzt euch bitte alle hin.', 'Komm, wir setzen uns alle.'],
  guessChairs: ['Ich schaue mir mal die Stühle an.', 'Ich schau mal auf die Stühle.'],
  guessedChairs: ['Oh, ich habe nur geraten.', 'Hoppla, da habe ich zu schnell geschaut.'],
  hintCountChairs: ['Jetzt weiß ich nicht mehr, wie viele Stühle fehlen.', 'Jetzt bin ich ganz durcheinander.'],
  rightOrNot: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  placesWithout: (n) => (n === 1 ? 'Ein Platz hat keinen Stuhl.' : `${gross(ZAHL[n])} Plätze haben keinen Stuhl.`),
  hadNoChair: (n) => (n === 1 ? 'Ein Platz hatte keinen Stuhl.' : `${gross(ZAHL[n])} Plätze hatten keinen Stuhl.`),
  // ---------- Die Stühle (Eulentour t.fehltWas, t.ohneStuhl, t.stuehleJa, t.fehlenStuehle, t.fehltStuhl, t.holeStuehle)
  lookChairs: ['{Schau|Schaut} einmal auf die Stühle am Tisch.', '{Schau|Schaut} mal, die Stühle am Tisch.'],
  chairsMissingSay: (n) => (n === 1 ? 'Es fehlt ein Stuhl.' : `Es fehlen ${ZAHL[n]} Stühle.`),
  getChairs: ['Ich hole sie von der Wand.', 'An der Wand stehen noch Stühle. Ich hole sie.'],
  getChairsMine: [
    [['p', 'Soll ich die Stühle von der Wand holen?'], ['a', 'Ja, bitte.']],
    [['p', 'Darf ich die Stühle holen?'], ['a', 'Ja. Sie stehen an der Wand.']],
  ],
  chairLeft: (k) => (k === 1 ? ['Der Stuhl war einer zu viel. Er kommt zurück an die Wand.', 'Ein Stuhl ist übrig. Er kommt zurück an die Wand.'] : [`${gross(ZAHL[k])} Stühle sind übrig. Sie kommen zurück an die Wand.`, `Das waren ${ZAHL[k]} Stühle zu viel. Sie kommen zurück an die Wand.`]),
  takeBack: ['Dann kommen erst mal alle zurück, und wir schauen noch mal.', 'Die stellen wir erst mal wieder an die Wand. Wir schauen uns die Plätze noch mal an.'],
  stillNoChair: (k) => (k === 1 ? ['Dieser Teller hat immer noch keinen Stuhl.', 'Ein Teller hat noch keinen Stuhl.'] : ['Diese Teller haben immer noch keinen Stuhl.', 'Bei ein paar Tellern fehlt noch ein Stuhl.']),
  moreChairs: (k) => (k === 1 ? ['Ich hole noch einen Stuhl.', 'Wir brauchen noch einen Stuhl. Ich hole ihn.'] : [`Ich hole noch ${ZAHL[k]} Stühle.`, `Wir brauchen noch ${ZAHL[k]} Stühle. Ich hole sie.`]),
  anotherChair: ['Ich hole noch einen Stuhl.', 'Wir brauchen noch einen Stuhl. Ich hole ihn.'],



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

  // Wie viele Stühle gefehlt haben (ab 6): was am Tisch war, und was dazukam.
  chairsResult: (n, m, k) => `${gross(ZAHL[n])} Teller, ${ZAHL[m]} Stühle waren da. ${k === 1 ? 'Einer hat gefehlt' : `${gross(ZAHL[k])} haben gefehlt`}. Jetzt sitzt jeder.`,
};
