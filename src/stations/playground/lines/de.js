// Was die Freunde auf dem Spielplatz sagen, auf Deutsch. Aus Eulentours Rutsche (js/stationen/spielplatz/
// saetze.js: r.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen
// übersetzt. Dieselben Schlüssel wie lines/en.js. Ein Name kommt mit seinen Fällen: nom, acc, dat.
const TE = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte'];
const TER = ['erster', 'zweiter', 'dritter', 'vierter', 'fünfter', 'sechster', 'siebter', 'achter', 'neunter', 'zehnter'];
const TEN = TE.map((t) => `${t}n`);
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);

export default {
  words: { things: 'Kinder', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'in der Reihe', singular: { Kinder: 'ein Kind' } },
  ordinalSay: (i) => `${cap(TER[i])}.`,
  meSay: 'Ich.',
  nameSay: (n) => `${cap(n.nom)}.`,
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Wer ist vorne (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Schau|Schaut} mal, wie viele rutschen wollen.', 'Auf der Treppe steht schon eine Reihe.'],

  // ---------- Welche kommen, welche gehen (Eulentour r.kommen*, r.gehen*, r.jetzt, r.noch)
  moreCome: ['{Schau|Schaut}, da kommen noch Kinder.', 'Da kommen noch mehr Kinder.'],
  moreComeOne: ['{Schau|Schaut}, da kommt noch ein Kind.', 'Da kommt noch ein Kind dazu.'],
  nowWaiting: (n) => `Jetzt warten ${ZAHL[n]}.`,
  calledHome: ['Da ruft jemand. Ein paar müssen nach Hause.', 'Für ein paar ist jetzt Schluss. Sie gehen nach Hause.'],
  calledHomeOne: ['Da ruft jemand. Ein Kind muss nach Hause.', 'Für ein Kind ist jetzt Schluss. Es geht nach Hause.'],
  bye: ['Tschüss!', 'Bis morgen!'],

  // ---------- Anstellen (Eulentour r.komm, r.stell, r.zwischen, r.vor, r.ichStelle, r.hierStelle)
  weJoin: ['Jetzt stellen wir uns an.', 'Wir stellen uns auch an.'],
  comeHere: ['Komm, hier ist Platz.', 'Du kannst dich hier hinstellen.'],
  standHere: 'Hierhin.',
  placeName: (i) => `an die ${TE[i]} Stelle`,
  inFrontOf: (n) => `vor ${n.acc}`,
  between: (a, b) => `zwischen ${a.acc} und ${b.acc}`,
  hereIs: (i) => `Hier ist die ${TE[i]} Stelle.`,
  roomBetween: (a, b) => `Hier ist Platz, zwischen ${a.dat} und ${b.dat}.`,
  roomInFront: (n) => `Hier ist Platz, vor ${n.dat}.`,
  isInPlace: (n, i) => `${cap(n.nom)} steht an ${TER[i]} Stelle.`,

  // ---------- Warten (Eulentour r.werVor, r.stehtVor, r.ichVor)
  waiting: ['Warten ist gar nicht so leicht.', 'Bald sind wir dran.'],

  // ---------- Vorrücken (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Schau|Schaut}, es geht voran.', 'Jetzt geht es schneller.'],

  // ---------- Rutschen und weitergehen (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: 'Jetzt bist du an der Reihe.',
  myTurn: 'Jetzt bin ich dran.',

  // ---------- Piko als Lehrerin, der erste Teil der Rutsche (plans/playground-teacher-report.md, A1 bis A6), direkt
  // auf Deutsch geschrieben
  matsWhy: ['{Schau|Schaut}, in der Kiste sind Matten. Auf einer Matte rutscht man viel schneller. Wer eine Matte hat, darf hochklettern.', 'Heute rutschen alle auf einer Matte. Die liegen in der Kiste an der Leiter. Ohne Matte geht keiner hoch.'],
  callFirst: ['Wer darf zuerst? Den rufe ich.', 'Wer ist zuerst dran? Den rufe ich.'],
  yourTurnName: (n) => `Du bist dran, ${n.name ?? n.nom}!`,
  stillAbove: (n) => `Oh, über ${n.dat} steht ja noch jemand.`,
  firstWas: (n) => `Ganz oben stand ${n.nom}. ${cap(n.nom)} war zuerst dran.`,
  getMats: ['Ich hole die Matten. Wie viele brauche ich denn?', 'Ich hole die Matten. Aber wie viele?'],
  matsAll: (k) => (k === 0 ? 'Dann brauchen wir keine Matte.' : k === 1 ? 'Dann brauchen wir eine Matte.' : `Dann brauchen wir ${ZAHL[k]} Matten.`),
  takeBack: (d) => (d === 1 ? 'Dann ist eine zu viel. Die bringe ich zurück.' : `Dann sind ${ZAHL[d]} zu viel. Die bringe ich zurück.`),
  needsMatToo: ['Das neue Kind braucht auch eine Matte.', 'Für das neue Kind brauchen wir auch eine Matte.'],
  matsN: (k) => (k === 1 ? 'Dann hole ich eine.' : `Dann hole ich ${ZAHL[k]}.`),
  noMat: (n) => `${cap(n.nom)} hat noch keine Matte.`,
  matsLeft: (d) => (d === 1 ? 'Eine Matte ist übrig.' : `${cap(ZAHL[d])} Matten sind übrig.`),
  countOnFrom: (m) => (m === 1 ? 'Zählen wir zusammen? Eins hat schon gewartet.' : `Zählen wir zusammen? ${cap(ZAHL[m])} haben schon gewartet.`),
  fetchMat: (d) => (d === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${ZAHL[d]}.`),
  matsBack: (d) => (d === 1 ? 'Die lege ich zurück.' : 'Die lege ich zurück in die Kiste.'),
  matsResult: (n) => (n === 1 ? 'Ein Kind, eine Matte.' : `${cap(ZAHL[n])} Kinder, ${ZAHL[n]} Matten.`),
  again: ['Noch mal!', 'Gleich noch einmal!'],

  // ---------- Piko als Lehrerin, der zweite Teil der Rutsche (plans/playground-teacher-report.md, A7 bis A10), direkt
  // auf Deutsch geschrieben
  noRoom: ['Da ist doch kein Platz.', 'Oh, da ist gar kein Platz.'],
  nowInPlace: (i) => `Jetzt stehst du an ${TER[i]} Stelle.`,
  nowInFront: (n) => `Jetzt stehst du vor ${n.dat}.`,
  nowBetween: (a, b) => `Jetzt stehst du zwischen ${a.dat} und ${b.dat}.`,
  // Die Hilfe, wenn jemand anderes die rote Matte hat: wer ist ganz vorn, dann zählt das Kind von dort weiter.
  whoFront: ['Wer ist denn ganz vorn?', 'Wer steht denn ganz oben?'],
  hereFirst: (n) => `${cap(n.nom)} steht ganz vorn. Von da zählen wir weiter.`,
  youAre: (i) => `Du stehst an ${TER[i]} Stelle.`,
  slideAs: (i) => cap(TER[i]),
  getReady: (i) => `Wer an ${TER[i]} Stelle rutscht, kann sich schon bereitmachen.`,
  imReady: ['Ich? Gut, dann mach ich mich bereit.', 'Ich? Na klar, ich bin bereit.'],
  claimSlide: (i) => `Ich stehe an ${TER[i]} Stelle. Dann rutsche ich an ${TER[i]} Stelle.`,
  thenCount: ['Dann zählen wir von oben.', 'Dann zählen wir zusammen von oben.'],
  notYet: ['Oh, ich bin ja noch gar nicht dran. Da habe ich mich verzählt.', 'Oh, da steht ja noch jemand vor mir. Ich habe mich verzählt.'],
  already: ['Oh, ich bin ja schon dran! Da habe ich mich verzählt.', 'Oh, ich schon? Ich habe mich verzählt.'],
  guestSlid: (n, i) => `${cap(n.nom)} stand an ${TER[i]} Stelle und ist an ${TER[i]} Stelle gerutscht.`,
  youSlid: (i) => `Du bist an ${TER[i]} Stelle gerutscht.`,
  slidAs: (n, i) => `${cap(n.nom)} ist an ${TER[i]} Stelle gerutscht.`,

  // ---------- Der kurze Rahmen (der Ablauf vom 10. Dezember 2026)
  arriveSlide: ['Da ist die Rutsche.', '{Schau|Schaut}, da ist die Rutsche.'],
  goOn: ['Wir gehen weiter.', 'Komm, wir gehen weiter.'],

  // ---------- Noch ein Kind kommt (8c, die Hauptaufgabe seit 10. Dezember 2026): Wie viele Matten dann? Nie „du
  // hast …“: Der Gast spricht von sich.
  oneMore: {
    takeYours: ['Jeder nimmt sich eine Matte aus der Kiste.', 'Hier sind die Matten. Für jeden eine.'],
    kidCalls: ['Wartet! Ich will auch rutschen!', 'Ich komme auch!'],
    arrives: ['Da bin ich!', 'Geschafft!'],
    claimNeed: (k) => [`Dann brauchen wir ${ZAHL[k]} Matten.`, `${cap(ZAHL[k])} Matten, glaube ich.`],
    right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
    hintNow: ['Wie viele warten denn jetzt?', 'Wie viele Kinder sind es jetzt eigentlich?'],
    hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele es sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind es denn?'],
    noticeSeveral: (k) => `${cap(ZAHL[k])} haben noch keine Matte.`,
    mistake: { forgot: ['Oh, das neue Kind habe ich vergessen.', 'Ups, das neue Kind fehlt ja.'], tooMany: ['Oh, ich habe zwei dazugezählt.', 'Ups, eine zu viel.'] },
    total: (n) => (n === 1 ? 'Ein Kind.' : `${cap(ZAHL[n])} Kinder.`),
    result: (m, n) => `${cap(ZAHL[m])}, und eins kommt dazu. ${cap(ZAHL[n])} Kinder, ${ZAHL[n]} Matten.`,
  },
};
