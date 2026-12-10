// Was die Freunde, der Fahrer und die Kinder vom Spielplatz an der kleinen Bahn sagen, auf Deutsch
// (docs/languages.md). Die kleine Bahn ist neu (10. Dezember 2026); es gibt keinen Eulentour-Satz dafür, darum
// direkt auf Deutsch geschrieben. Dieselben Schlüssel wie train-lines/en.js.
const NOM = ['', 'erste', 'zweite', 'dritte', 'vierte', 'fünfte'];
const DAT = ['', 'ersten', 'zweiten', 'dritten', 'vierten', 'fünften'];
const SAY = ['', 'Erster', 'Zweiter', 'Dritter', 'Vierter', 'Fünfter'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  // Die Wörter für die gemeinsamen Fragen (src/play/visit.js, fill); {place} ist ein Wagen, von der Lok aus
  // gezählt, so wie er nach „im“ und „in den“ steht.
  words: { things: 'Wagen', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'ersten Wagen', singular: { Wagen: 'ein Wagen' } },
  things: { cars: 'Wagen' },
  place: (k) => `${DAT[k]} Wagen`,
  ordinalSay: (i) => `${SAY[i]}.`,

  // ---------- Ankommen: Der Fahrer zeigt, wo man anfängt zu zählen
  arriveTrain: ['Schaut mal, eine kleine Bahn!', 'Da drüben steht eine kleine Bahn!'],
  canWeRide: ['Dürfen wir mitfahren?', 'Können wir auch mitfahren?'],
  driverHello: ['Na klar, steigt ein! In jeden Wagen passt einer.', 'Einsteigen bitte! Einer pro Wagen.'],
  driverRule: ['Gezählt wird von der Lok aus. Das hier ist der erste Wagen.', 'Der erste Wagen ist der direkt hinter der Lok.'],

  // ---------- Die Plätze (N11): Jemand möchte in einem bestimmten Wagen sitzen
  wish: (k) => [`Ich möchte im ${DAT[k]} Wagen sitzen!`, `Oh, ich will in den ${DAT[k]} Wagen!`],
  inHere: ['Hier hinein!', 'In den hier!'],
  getIn: ['Ich steige selbst ein.', 'Ich klettere selbst rein.'],
  claimSit: (k) => [`So, jetzt sitze ich im ${DAT[k]} Wagen.`, `Hier bin ich, im ${DAT[k]} Wagen.`],
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  noticeChild: (k) => [`Hm, ist das wirklich der ${NOM[k]} Wagen?`, `Moment, sitze ich jetzt im ${DAT[k]} Wagen?`],
  noticeLoco: ['Oh, ich habe die Lok mitgezählt.', 'Ups, die Lok ist ja gar kein Wagen.'],
  noticeBack: ['Oh, ich habe von hinten gezählt.', 'Ups, ich habe am falschen Ende angefangen.'],
  hintStart: ['Wo fängt man denn an zu zählen?', 'Welcher ist denn der erste?'],
  pikoCounts: ['Ich zähle von der Lok aus.', 'Ich zähle mal vor, von der Lok aus.'],
  thatsCar: (k) => `Das ist der ${NOM[k]} Wagen.`,
  moveOver: ['Dann steige ich um.', 'Ich rutsche rüber.'],
  result: (name, k) => `${cap(name.nom ?? name)} sitzt im ${DAT[k]} Wagen.`,
  weGetIn: ['Und wir steigen auch ein.', 'Jetzt steigen wir auch ein.'],

  // ---------- Dazwischen (S2, ab 5): Ein Kind vom Spielplatz möchte zwischen zwei von uns sitzen
  kidCome: ['Darf ich auch mitfahren?', 'Ist noch Platz für mich?'],
  kidYes: ['Klar, es ist noch Platz.', 'Na klar.'],
  kidWish: (place) => `Ich möchte ${place} sitzen.`,
  between: (a, b) => `zwischen ${a ? a.dat ?? a : 'dir'} und ${b ? b.dat ?? b : 'dir'}`,
  kidNotice: ['Hm, ich sitze ja gar nicht dazwischen.', 'Moment, das ist nicht dazwischen.'],
  pikoBetween: ['Dieser Wagen ist zwischen den beiden.', 'Zwischen den beiden ist dieser Wagen frei.'],
  kidResult: (kid, place) => `${cap(kid.nom ?? kid)} sitzt ${place}.`,

  // ---------- Die Runde
  allAboard: ['Alle eingestiegen? Dann geht es los!', 'Alle drin? Abfahrt!'],
  toot: ['Tut tut!', 'Tuuut!'],
  wave: ['Juhu!', 'Das macht Spaß!'],
  backAgain: ['Wieder da. Alle aussteigen, bitte!', 'Endstation. Alle aussteigen!'],
  thanks: ['Danke!', 'Danke fürs Mitnehmen!'],
  bye: ['Tschüss! Bis bald!', 'Tschüss!'],
};
