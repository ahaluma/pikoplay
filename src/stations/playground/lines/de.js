// Was die Freunde auf dem Spielplatz sagen, auf Deutsch. Aus Eulentours Rutsche (js/stationen/spielplatz/
// saetze.js: r.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen
// übersetzt. Dieselben Schlüssel wie lines/en.js. Ein Name kommt mit seinen Fällen: nom, acc, dat.
const TE = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte'];
const TER = ['erster', 'zweiter', 'dritter', 'vierter', 'fünfter', 'sechster', 'siebter', 'achter', 'neunter'];
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const seite = { front: 'vor dir', back: 'hinter dir' };

export default {
  words: { things: 'Kinder', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'in der Reihe', singular: { Kinder: 'ein Kind' } },
  ordinalSay: (i) => `${cap(TER[i])}.`,
  ordinalLabel: (i) => TE[i],
  nameSay: (n) => `${cap(n.nom)}.`,
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Hm, ich glaube nicht.'),

  // ---------- Ankommen (Eulentour r.ankommen.*)
  arrive: [
    [['a', '{Schau|Schaut}, da ist die Rutsche.'], ['b?', 'Da warten schon welche.'], ['p', 'Dürfen wir auch rutschen?'], ['a', 'Ja. Dann stellen wir uns an.']],
    [['a', 'Ich möchte rutschen.'], ['b?', 'Alle wollen rutschen.'], ['p', 'Müssen wir warten?'], ['a', 'Ja. Wir stellen uns hinten an.']],
  ],

  // ---------- Wer ist vorne (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Schau|Schaut} mal, wie viele rutschen wollen.', 'An der Leiter steht schon eine Reihe.'],
  frontIsLadder: 'Vorne steht, wer an der Leiter ist.',
  frontIs: (n) => `${cap(n.nom)} steht vorne.`,

  // ---------- Zusammenrücken (Eulentour r.eng, r.gleich, r.immer)
  farApart: ['Die stehen aber weit auseinander. Ich zähle sie.', 'Da sind große Lücken in der Reihe. Ich zähle mal.'],
  waitingSay: (n) => `${cap(ZAHL[n])} warten.`,
  moveCloser: ['Rückt ruhig näher zusammen!', 'Kommt mal näher, alle.'],
  amountLabel: { more: 'mehr', fewer: 'weniger', same: 'gleich viele' },
  amountSay: { more: 'Mehr.', fewer: 'Weniger.', same: 'Gleich viele.' },
  stillN: (n) => `Es sind immer noch ${ZAHL[n]}.`,

  // ---------- Welche kommen, welche gehen (Eulentour r.kommen*, r.gehen*, r.jetzt, r.noch)
  moreCome: ['{Schau|Schaut}, da kommen noch Kinder.', 'Da kommen noch mehr Kinder.'],
  nowWaiting: (n) => `Jetzt warten ${ZAHL[n]}.`,
  calledHome: ['Da ruft jemand. Ein paar müssen nach Hause.', 'Für ein paar ist jetzt Schluss. Sie gehen nach Hause.'],
  bye: ['Tschüss!', 'Bis morgen!'],
  stillWaiting: (n) => (n === 1 ? 'Jetzt wartet nur noch einer.' : `Jetzt warten noch ${ZAHL[n]}.`),

  // ---------- Anstellen (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.hierStelle)
  weJoin: ['Jetzt stellen wir uns an.', 'Wir stellen uns auch an.'],
  comeHere: ['Komm, hier ist Platz.', 'Du kannst dich hier hinstellen.'],
  standHere: 'Hierhin.',
  placeName: (i) => `an die ${TE[i]} Stelle`,
  inFrontOf: (n) => `vor ${n.acc}`,
  between: (a, b) => `zwischen ${a.acc} und ${b.acc}`,
  claimPlace: (i) => `Ich stehe an ${TER[i]} Stelle.`,
  hereIs: (i) => `Hier ist die ${TE[i]} Stelle.`,
  roomBetween: (a, b) => `Hier ist der Platz, zwischen ${a.dat} und ${b.dat}.`,
  roomInFront: (n) => `Hier ist der Platz, vor ${n.dat}.`,
  isInPlace: (n, i) => `${cap(n.nom)} steht an ${TER[i]} Stelle.`,

  // ---------- Warten (Eulentour r.werVor, r.stehtVor, r.ichVor)
  waiting: ['Warten ist gar nicht so leicht.', 'Bald sind wir dran.'],
  relPlace: (dir) => seite[dir],
  iAm: (dir) => `Ich stehe ${seite[dir]}.`,
  isRel: (n, dir) => `${cap(n.nom)} steht ${seite[dir]}.`,

  // ---------- Vorrücken (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Schau|Schaut}, es geht voran.', 'Jetzt geht es schneller.'],
  placeSay: (i) => `An ${TER[i]} Stelle.`,
  youAreIn: (i) => `Du stehst jetzt an ${TER[i]} Stelle.`,

  // ---------- Rutschen und weitergehen (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: 'Jetzt bist du an der Reihe.',
  myTurn: 'Jetzt bin ich dran.',
  moveOn: [
    [['a', 'Das war schnell.'], ['b?', 'Noch einmal!'], ['p', 'Kommen wir morgen wieder?'], ['a', 'Ja. {Komm|Kommt}, wir gehen zurück zur Brücke.']],
    [['a', 'Jetzt sind die anderen dran.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. Zurück über die Brücke.']],
  ],
};
