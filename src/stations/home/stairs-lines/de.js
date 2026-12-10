// Was die Freunde beim Bauen der Treppe zur Plattform im Hüpfzimmer sagen, auf Deutsch (docs/languages.md). Eulentour hat keine
// Treppe: Die Sätze sind direkt auf Deutsch geschrieben, nicht übersetzt. Dieselben Schlüssel wie
// stairs-lines/en.js. Das Hüpfzimmer ist im Haus der Spielfigur.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const gross = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const kloetze = (n) => (n === 1 ? 'einen Klotz' : `${ZAHL[n]} Klötze`);

export default {
  words: { things: 'Stufen', figure: 'Piko', place: 'hier', singular: { 'Klötze': '1 Klotz', Stufen: '1 Stufe' } },
  things: { steps: 'Stufen', blocks: 'Klötze' },

  // ---------- Ankommen
  arrive: [
    [['a', 'Oh! Die Treppe zur Plattform ist umgefallen.'], ['p', '{Hilfst du|Helft ihr} mir, sie wieder aufzubauen?'], ['b?', 'Na klar.'], ['a', 'Dann klettern wir hinauf und springen auf die Matte.']],
    [['a', 'Schau mal, die Stufen liegen im ganzen Hüpfzimmer herum.'], ['p', '{Hilfst du|Helft ihr} mir, die Treppe wieder aufzubauen?'], ['a', 'Ja. Und dann wird gesprungen!']],
  ],

  // ---------- Die Stufen der Größe nach
  eachStep: ['Jede Stufe ist ein Turm aus weichen Klötzen.', 'Die Stufen sind Türme aus weichen Klötzen.'],
  smallestFirst: ['Die kleinste kommt nach unten.', 'Wir fangen mit der kleinsten an.'],
  colourSay: ['Die rote.', 'Die gelbe.', 'Die blaue.', 'Die grüne.', 'Die rosa Stufe.'],
  together: ['Wir stellen sie zusammen auf.', 'Alle helfen mit. Jeder stellt eine auf.'],
  restSteps: ['Die anderen stellen wir zusammen auf.', 'Und jetzt die anderen.'],
  looksLikeStairs: ['Von klein nach groß. Das ist eine Treppe.', 'Jetzt sieht es wieder wie eine Treppe aus.'],
  // ---------- The levels down and the guest's staircase (15)
  blocksTotal: (n) => (n === 1 ? 'Ein Klotz.' : `${gross(ZAHL[n])} Klötze.`),
  crooked: ['Die ist ja schief.', 'Hier ist es ja ganz schief.'],
  whichHere: ['Welche Stufe kommt hierhin?', 'Welche Stufe gehört hierher?'],
  guestBuilds: ['Ich stelle die Stufen auf.', 'Ich baue die Treppe.'],
  stairsClaim: ['Fertig. Jede Stufe ist höher als die davor.', 'Fertig. Von klein nach groß.'],
  stairsSay: (yes) => (yes ? 'Ja, die Treppe passt.' : 'Nein, da stimmt etwas nicht.'),
  stairsMistake: ['Oh, die zwei hab ich vertauscht.', 'Huch, die zwei standen falsch herum.'],
  tryIt: ['Ich steige mal hinauf.', 'Ich klettere mal hoch.'],
  tooHigh: 'Die ist zu hoch. Da komme ich nicht hinauf.',
  smallerForward: '{@it}Die hier ist kleiner. Die kommt weiter nach vorn.',
  nowStairs: ['Jetzt ist jede Stufe einen Klotz höher.', 'Jetzt komme ich Stufe für Stufe hinauf.'],

  // ---------- Zwei Stufen verglichen
  lookSteps: ['Schau dir die Stufen an.', 'Manche Stufen sind hoch, manche niedrig.'],
  thisStep: 'Hier, {@it}diese Stufe.',
  thatStep: 'Und dort, {@it}die da.',
  higherClaim: ['{@a}Diese Stufe ist höher als {@b}die da.', '{@a}Die hier ist höher als {@b}die da.'],
  higherSay: (yes) => (yes ? 'Ja, die ist höher.' : 'Nein, die ist niedriger.'),
  thisHigher: '{@it}Die hier ist höher.',
  thatHigher: '{@it}Die da ist höher.',
  blocksMore: (d, mine = null) => `${mine === null ? 'Sie' : mine ? '{@it}Die hier' : '{@it}Die da'} hat ${kloetze(d)} mehr.`,

  // ---------- Die oberste Stufe wackelt
  tryTop: ['Ich gehe mal die Treppe hoch.', 'Ich klettere mal hinauf.'],
  wobbles: ['Hoppla! Die wackelt.', 'Huch! Die fällt auseinander.'],
  rolled: (d) => (d === 1 ? 'Ein Klotz ist unter die Plattform gerollt.' : `${gross(ZAHL[d])} Klötze sind unter die Plattform gerollt.`),
  needSay: (x) => `Sie braucht ${kloetze(x)}.`,
  missingSay: (x) => (x === 1 ? 'Einer fehlt.' : `Es fehlen ${ZAHL[x]}.`),
  getBlocks: ['Ich hole die Klötze unter der Plattform hervor.', 'Ich hole sie.'],
  getBlocksMine: [
    [['p', 'Soll ich die Klötze holen?'], ['a', 'Ja, bitte. Sie liegen unter der Plattform.']],
    [['p', 'Darf ich sie unter der Plattform hervorholen?'], ['a', 'Ja. Du bist dran.']],
  ],
  oneMore: (k) => `{@before}Die Stufe davor hat ${ZAHL[k - 1]}. {@it}Diese braucht ${ZAHL[k]}.`,
  tooManyBlocks: (x) => (x === 1 ? 'Das ist ein Klotz zu viel. Der kommt wieder runter.' : `Das sind ${ZAHL[x]} Klötze zu viel. Die kommen wieder runter.`),
  tooFewBlocks: (x) => (x === 1 ? 'Ein Klotz fehlt noch.' : `Es fehlen noch ${ZAHL[x]} Klötze.`),
  fitsNow: ['Jetzt ist sie einen Klotz höher als die davor.', 'Das passt. Einer mehr als die Stufe davor.'],

  // ---------- Hinauf auf die Plattform und hinunter auf die Matte
  standsNow: ['Die Treppe steht.', 'Jetzt ist die Treppe fertig.'],
  stepsSay: (x) => (x === 1 ? 'Eine Stufe.' : `${gross(ZAHL[x])} Stufen.`),
  upWeGo: ['Hinauf!', 'Hoch auf die Plattform!'],
  upTop: ['Hier oben ist es schön hoch.', 'Jetzt sind wir alle oben.'],
  jumpNow: ['Und jetzt springen wir auf die Matte!', 'Achtung, fertig, los!'],
  landed: ['Juhu! Das war toll!', 'Hui! Die Matte ist ganz weich.'],

  // ---------- Weitergehen
  moveOn: [
    [['a', 'Hui, das ging aber tief runter.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Auf zur Kreuzung.']],
    [['a', 'Das hat Spaß gemacht.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir gehen zur Kreuzung.']],
  ],
};
