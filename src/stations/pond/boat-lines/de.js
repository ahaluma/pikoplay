// Was die Freunde am Bootsverleih sagen, auf Deutsch. Der Bootsverleih ist neu
// (plans/fehlende-faehigkeiten-bericht.md), darum gibt es keinen Satz aus Eulentour; alles direkt auf Deutsch
// geschrieben. Dieselben Schlüssel wie boat-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const boote = (n) => (n === 1 ? 'ein Boot' : `${ZAHL[n]} Boote`);
const kinder = (n) => (n === 1 ? 'ein Kind' : `${ZAHL[n]} Kinder`);

export default {
  words: { things: 'Kinder', singular: { Kinder: 'ein Kind' } },
  numberSay: (n) => `${cap(ZAHL[n])}.`,

  arrive: [
    [['a', 'Schau, der Bootsverleih hat offen.'], ['p', 'Können wir aufs Wasser?'], ['b?', 'Mit dem Tretboot!']],
    [['a', 'Tretboote! Die liegen beim Verleih in einer Reihe.'], ['p', 'Wer fährt damit?'], ['a', 'Mal sehen.']],
  ],
  kidsCome: ['Da kommen Kinder vom Spielplatz.', 'Schau, Kinder vom Spielplatz kommen her.'],
  wantBoats: (n) => [`${cap(kinder(n))} wollen Tretboot fahren.`, `${cap(kinder(n))} möchten eine Runde Boot fahren.`],
  twoEach: ['In jedes Boot passen genau zwei.', 'Jedes Boot hat Platz für genau zwei.'],
  howManyBoats: ['Wie viele Boote brauchen sie?', 'Reichen die Boote?'],
  boatsSay: (k) => `${cap(boote(k))}.`,
  claimBoats: (n, k) => [`${cap(kinder(n))}, also ${boote(k)}.`, `Ich glaube, sie brauchen ${boote(k)}.`],
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  fetch: (k) => (k === 1 ? 'Ich hole ein Boot.' : `Ich hole ${boote(k)}.`),
  stillStanding: (k) => (k === 1 ? 'Oh, ein Kind steht noch am Ufer.' : `Oh, ${kinder(k)} stehen noch am Ufer.`),
  emptyBoat: (k) => (k === 1 ? 'Oh, das Boot da schaukelt leer herum.' : `Oh, ${boote(k)} schaukeln leer herum.`),
  outAgain: ['Alle wieder aussteigen, bitte.', 'Wir steigen alle noch mal aus.'],
  oopsEach: ['Oh, ich hab jedem Kind ein eigenes Boot gegeben.', 'Hoppla, ich dachte, für jedes Kind ein Boot.'],
  sameSay: (yes) => (yes ? 'Ja, in jedem genauso viele.' : 'Nein.'),
  allStraight: ['Alle Boote fahren schön geradeaus.', 'Jedes Boot gleitet gut dahin.'],
  wobbles: ['Das Boot liegt ganz tief im Wasser, und das da dreht sich im Kreis.', 'Oh, ein Boot wackelt, und eins dreht sich nur im Kreis.'],
  changeBoat: ['Eine von euch steigt um. Zwei in jedes Boot.', 'Komm du hier rüber. Jetzt sind es zwei in jedem.'],
  hintPairs: ['Wie steigen sie am besten ein?', 'Wer fährt mit wem?'],
  standInTwos: ['Sucht euch einen Partner und stellt euch zu zweit auf.', 'Stellt euch bitte zu zweit auf.'],
  pairsSay: (k) => (k === 1 ? 'Ein Paar.' : `${cap(ZAHL[k])} Paare.`),
  pairByPair: ['Ich setze euch Paar für Paar hinein.', 'Paar für Paar in die Boote.'],
  boatCount: (k) => (k === 1 ? 'Ein Boot.' : `${cap(boote(k))}.`),
  offWeGo: ['Los geht’s, eine Runde!', 'Strampelt los, eine Runde über den Teich!'],
  result: (n, k) => `${cap(kinder(n))}, immer zwei, das sind ${boote(k)}.`,
  moreCome: (k) => (k === 1 ? 'Schau, da rennt noch ein Kind her!' : 'Schau, da rennen noch zwei Kinder her!'),
  nowWeAre: (n) => `Jetzt sind es ${kinder(n)}.`,
  partnerSay: (yes) => (yes ? 'Ja, alle haben einen Partner.' : 'Nein.'),
  leftSay: (k) => (k === 0 ? 'Keins.' : k === 1 ? 'Eins.' : 'Zwei.'),
  aloneSay: ['Ein Kind hat keinen Partner.', 'Das hier steht allein da.'],
  withPiko: ['Du kommst mit mir. Wir nehmen zusammen das nächste Boot.', 'Dann fährst du mit mir im nächsten Boot.'],
  everyonePartner: ['Alle haben einen Partner.', 'Jedes Kind hat jemanden.'],
  resultLeft: (n, k) => `${cap(kinder(n))}, immer zwei: ${boote(k)}, und eins bleibt übrig.`,
  goodbye: [
    [['a', 'Tschüss, bis gleich am Spielplatz!'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Komm, wir gehen weiter.']],
    [['a', 'Das war eine schöne Runde.'], ['p', 'Gehen wir weiter?'], ['b?', 'Ja, komm.']],
  ],
};
