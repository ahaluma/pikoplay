// Was die Freunde auf dem Spielplatz sagen, auf Deutsch. Aus Eulentours Rutsche (js/stationen/spielplatz/
// saetze.js: r.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen
// übersetzt. Dieselben Schlüssel wie lines/en.js. Ein Name kommt mit seinen Fällen: nom, acc, dat.
const TE = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte'];
const TER = ['erster', 'zweiter', 'dritter', 'vierter', 'fünfter', 'sechster', 'siebter', 'achter', 'neunter', 'zehnter'];
const TEN = TE.map((t) => `${t}n`);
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
    [['a', '{Schau|Schaut}, die Rutsche hat eine neue Treppe aus Blöcken.'], ['b?', 'Da warten schon welche.'], ['p', 'Dürfen wir auch rutschen?'], ['a', 'Ja. Dann stellen wir uns an.']],
    [['a', 'Ich möchte rutschen.'], ['b?', 'Die Stufen sind jetzt aus weichen Blöcken.'], ['p', 'Müssen wir warten?'], ['a', 'Ja. Wir stellen uns hinten an.']],
  ],

  // ---------- Wer ist vorne (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Schau|Schaut} mal, wie viele rutschen wollen.', 'Auf der Treppe steht schon eine Reihe.'],
  frontIsTop: 'Vorne ist, wer ganz oben steht.',
  frontIs: (n) => `${cap(n.nom)} steht vorne.`,

  // ---------- Die Treppe aus Blöcken (neu in PikoPlay, direkt auf Deutsch)
  stepsLook: ['{Schau|Schaut}, die Stufen sind aus Blöcken.', 'Die Treppe ist aus weichen Blöcken gebaut.'],
  stepSay: (k) => `Auf der ${TEN[k - 1]} Stufe.`,
  onStep: (n, k) => `${cap(n.nom)} steht auf der ${TEN[k - 1]} Stufe.`,
  blocksSay: (v) => (v === 1 ? 'Ein Block.' : `${cap(ZAHL[v])} Blöcke.`),
  stepHas: (k) => (k === 1 ? 'Die erste Stufe hat einen Block.' : `Die ${TE[k - 1]} Stufe hat ${ZAHL[k]} Blöcke.`),
  climbSoon: ['Gleich klettern wir hoch, Stufe für Stufe.', 'Eine Stufe nach der anderen geht es hinauf.'],
  nextHas: (b) => `Die nächste Stufe hat ${ZAHL[b]} Blöcke.`,
  blockFell: ['Hoppla! Da ist ein Block heruntergefallen.', '{Schau|Schaut}, ein Block ist runtergefallen.'],
  belongsTo: (m) => `Der gehört auf die ${TE[m - 1]} Stufe.`,
  tooMany: (k) => `Die ${TE[k - 1]} Stufe hat jetzt einen Block zu viel.`,
  oneMissing: (m) => `Und der ${TEN[m - 1]} Stufe fehlt einer.`,
  allRight: 'Jetzt stimmt jede Stufe wieder.',
  waitingHigh: ['Ein paar stehen schon ganz schön hoch.', 'Von da oben sieht man weit.'],
  stepsSay: (d) => (d === 1 ? 'Eine Stufe.' : `${cap(ZAHL[d])} Stufen.`),
  higherThan: (a, b) => `${a.nom} als ${b.nom}`,
  higherBy: (a, b, d) => `${cap(a.nom)} steht ${d === 1 ? 'eine Stufe' : `${ZAHL[d]} Stufen`} höher als ${b.nom}.`,

  // ---------- Welche kommen, welche gehen (Eulentour r.kommen*, r.gehen*, r.jetzt, r.noch)
  moreCome: ['{Schau|Schaut}, da kommen noch Kinder.', 'Da kommen noch mehr Kinder.'],
  moreComeOne: ['{Schau|Schaut}, da kommt noch ein Kind.', 'Da kommt noch ein Kind dazu.'],
  nowWaiting: (n) => `Jetzt warten ${ZAHL[n]}.`,
  calledHome: ['Da ruft jemand. Ein paar müssen nach Hause.', 'Für ein paar ist jetzt Schluss. Sie gehen nach Hause.'],
  calledHomeOne: ['Da ruft jemand. Ein Kind muss nach Hause.', 'Für ein Kind ist jetzt Schluss. Es geht nach Hause.'],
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
    [['a', 'Jetzt war jeder einmal dran.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. Zurück über die Brücke.']],
  ],
};
