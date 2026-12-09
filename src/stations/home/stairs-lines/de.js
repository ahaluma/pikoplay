// Was die Freunde beim Bauen der Treppe zum Hochbett sagen, auf Deutsch (docs/languages.md). Eulentour hat keine
// Treppe: Die Sätze sind direkt auf Deutsch geschrieben, nicht übersetzt. Dieselben Schlüssel wie
// stairs-lines/en.js. Es ist das Zimmer und das Bett der Spielfigur.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const kloetze = (n) => (n === 1 ? 'einen Klotz' : `${ZAHL[n]} Klötze`);

export default {
  words: { things: 'Stufen', figure: 'Piko', place: 'hier', singular: { 'Klötze': '1 Klotz', Stufen: '1 Stufe' } },
  things: { steps: 'Stufen', blocks: 'Klötze' },

  // ---------- Ankommen
  arrive: [
    [['a', 'Oh! Deine Treppe ist auseinandergefallen.'], ['p', '{Hilfst du|Helft ihr} mir, sie wieder aufzubauen?'], ['b?', 'Na klar.'], ['a', 'Dann können wir zu deinem Bett hinaufklettern.']],
    [['a', 'Schau mal, die Stufen liegen überall auf dem Boden.'], ['p', '{Hilfst du|Helft ihr} mir, die Treppe wieder aufzubauen?'], ['a', 'Ja. Dann kommen wir wieder in dein Bett.']],
  ],

  // ---------- Die Stufen der Größe nach
  eachStep: ['Jede Stufe ist ein Turm aus weichen Klötzen.', 'Die Stufen sind Türme aus weichen Klötzen.'],
  smallestFirst: ['Die kleinste kommt nach unten.', 'Wir fangen mit der kleinsten an.'],
  colourSay: ['Die rote.', 'Die gelbe.', 'Die blaue.', 'Die grüne.', 'Die rosa Stufe.'],
  together: ['Wir stellen sie zusammen auf.', 'Alle helfen mit. Jeder stellt eine auf.'],
  restSteps: ['Die anderen stellen wir zusammen auf.', 'Und jetzt die anderen.'],
  looksLikeStairs: ['Von klein nach groß. Das ist eine Treppe.', 'Jetzt sieht es wieder wie eine Treppe aus.'],
  tryIt: ['Ich probiere es aus.', 'Ich steige mal hinauf.'],
  tooHigh: 'Die ist zu hoch. Da komme ich nicht hinauf.',
  smallerForward: 'Die hier ist kleiner. Die kommt weiter nach vorn.',
  nowStairs: ['Jetzt ist jede Stufe einen Klotz höher.', 'Jetzt komme ich Stufe für Stufe hinauf.'],

  // ---------- Zwei Stufen verglichen
  lookSteps: ['Schau dir die Stufen an.', 'Manche Stufen sind hoch, manche niedrig.'],
  higherClaim: ['Diese Stufe ist höher als die da.', 'Die hier ist höher als die da.'],
  higherSay: (yes) => (yes ? 'Ja, die ist höher.' : 'Nein, die ist niedriger.'),
  thisHigher: 'Die hier ist höher.',
  thatHigher: 'Die da ist höher.',
  blocksMore: (d, mine = null) => `${mine === null ? 'Sie' : mine ? 'Die hier' : 'Die da'} hat ${kloetze(d)} mehr.`,

  // ---------- Die oberste Stufe wackelt
  tryTop: ['Ich probiere die oberste Stufe.', 'Ich klettere mal ganz nach oben.'],
  wobbles: ['Hoppla! Die wackelt.', 'Huch! Die fällt auseinander.'],
  rolled: (d) => (d === 1 ? 'Ein Klotz ist unters Bett gerollt.' : `${gross(ZAHL[d])} Klötze sind unters Bett gerollt.`),
  needSay: (x) => `Sie braucht ${kloetze(x)}.`,
  missingSay: (x) => (x === 1 ? 'Einer fehlt.' : `Es fehlen ${ZAHL[x]}.`),
  getBlocks: ['Ich hole die Klötze unter dem Bett hervor.', 'Ich hole sie.'],
  getBlocksMine: [
    [['p', 'Soll ich die Klötze holen?'], ['a', 'Ja, bitte. Sie liegen unter dem Bett.']],
    [['p', 'Darf ich sie unter dem Bett hervorholen?'], ['a', 'Ja. Du bist dran.']],
  ],
  oneMore: (k) => `Die Stufe davor hat ${ZAHL[k - 1]}. Diese braucht ${ZAHL[k]}.`,
  tooManyBlocks: (x) => (x === 1 ? 'Ein Klotz zu viel. Der kommt wieder runter.' : `${gross(ZAHL[x])} Klötze zu viel. Die kommen wieder runter.`),
  tooFewBlocks: (x) => (x === 1 ? 'Ein Klotz fehlt noch.' : `Es fehlen noch ${ZAHL[x]} Klötze.`),
  fitsNow: ['Jetzt ist sie einen Klotz höher als die davor.', 'Das passt. Einer mehr als die Stufe davor.'],

  // ---------- Hinauf ins Bett
  standsNow: ['Die Treppe steht.', 'Jetzt ist die Treppe fertig.'],
  stepsSay: (x) => (x === 1 ? 'Eine Stufe.' : `${gross(ZAHL[x])} Stufen.`),
  upWeGo: ['Hinauf!', 'Hoch ins Bett!'],
  upInBed: ['Hier oben ist es gemütlich.', 'Jetzt sind wir alle oben im Bett.'],

  // ---------- Weitergehen
  moveOn: [
    [['a', 'Von hier oben sieht man das ganze Zimmer.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Die Treppe hinunter und zur Kreuzung.']],
    [['a', 'Das hat Spaß gemacht.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir klettern hinunter und gehen zur Kreuzung.']],
  ],
};
