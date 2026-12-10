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
  relPlace: (dir) => seite[dir],

  // ---------- Vorrücken (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Schau|Schaut}, es geht voran.', 'Jetzt geht es schneller.'],

  // ---------- Rutschen und weitergehen (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: 'Jetzt bist du an der Reihe.',
  myTurn: 'Jetzt bin ich dran.',

  // ---------- Piko als Lehrerin, der erste Teil der Rutsche (plans/playground-teacher-report.md, A1 bis A6), direkt
  // auf Deutsch geschrieben
  matsWhy: ['{Schau|Schaut}, in der Kiste sind Matten. Auf einer Matte rutscht man viel schneller.', 'Heute rutschen alle auf einer Matte. Die liegen in der Kiste an der Leiter.'],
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
  myHat: ['Mein Hut!', 'Das ist mein Hut!'],
  hatBlew: (dir) => `{Schau|Schaut}, der Wind hat einen Hut heruntergeweht. Der gehört dem, der ${seite[dir]} steht.`,
  hatClaim: (n, dir) => `Das ist der Hut von ${n.dat}. ${cap(n.nom)} steht ${seite[dir]}.`,
  thenLook: ['Dann schauen wir mal.', 'Dann schauen wir, wer das ist.'],
  guestHands: ['Ich gebe ihn hin.', 'Hier, ich reiche ihn weiter.'],
  mixedUp: ['Ach, die habe ich verwechselt.', 'Hoppla, die habe ich verwechselt.'],
  hatIs: (n) => `Oh, das ist der Hut von ${n.dat}.`,
  hatResult: (n, dir) => `${cap(n.nom)} steht ${seite[dir]}. Das ist der Hut von ${n.dat}.`,
  slideAs: (i) => cap(TER[i]),
  redMat: (i) => `Ich habe die rote Matte. Die ist für den, der an ${TER[i]} Stelle rutscht.`,
  claimSlide: (i) => `Ich stehe an ${TER[i]} Stelle. Dann rutsche ich an ${TER[i]} Stelle.`,
  thenCount: ['Dann zählen wir von oben.', 'Dann zählen wir zusammen von oben.'],
  notYet: ['Oh, ich bin ja noch gar nicht dran. Da habe ich mich verzählt.', 'Oh, da steht ja noch jemand vor mir. Ich habe mich verzählt.'],
  already: ['Oh, ich bin ja schon dran! Da habe ich mich verzählt.', 'Oh, ich schon? Ich habe mich verzählt.'],
  guestSlid: (n, i) => `${cap(n.nom)} stand an ${TER[i]} Stelle und ist an ${TER[i]} Stelle gerutscht.`,
  redIsWith: (c, t) => `Oh, jetzt ${c === 'self' ? 'bin ich' : c === 'you' ? 'bist du' : `ist ${c.nom}`} dran, und die rote Matte hat ${t === 'self' ? 'ja ich' : t === 'you' ? 'du' : t.nom}.`,
  youSlid: (i) => `Du bist an ${TER[i]} Stelle gerutscht.`,
  slidAs: (n, i) => `${cap(n.nom)} ist an ${TER[i]} Stelle gerutscht.`,

  // ---------- Der kurze Rahmen (der Ablauf vom 10. Dezember 2026)
  arriveSlide: ['Da ist die Rutsche.', '{Schau|Schaut}, da ist die Rutsche.'],
  goOn: ['Lass uns gehen.', 'Komm, wir gehen weiter.'],

  // ---------- Matten für die Reihe als Leiter (plans/hauptaufgabe-stufen-konzept.md, src/stations/one-each.js): Das
  // Kind legt die Matten neben die Kiste, dann nimmt sich jedes Kind eine. Nie „du hast …“: der Gast spricht von sich.
  matsLadder: {
    problem: ['Jedes Kind in der Reihe braucht eine Matte.', 'Alle in der Reihe sollen eine Matte haben, jedes Kind eine.'],
    askGuest: (g) => [`${g}, holst du die Matten aus der Kiste?`, `${g}, legst du die Matten neben die Kiste?`],
    guestUnsure: ['Wie viele denn? Dafür muss ich wissen, wie viele Kinder in der Reihe stehen.', 'Hm, wie viele Kinder sind das eigentlich? Sonst weiß ich nicht, wie viele Matten.'],
    tryFirst: ['Ich lege mal ein paar Matten hin.', 'Ich hole Matten aus der Kiste.'],
    claimEnough: ['Ich glaube, das reicht.', 'Das reicht bestimmt für alle.'],
    right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
    noticeSeveral: (k) => `${cap(ZAHL[k])} haben noch keine Matte.`,
    noticeLeft: (k) => (k === 1 ? 'Da liegt ja noch eine Matte.' : `Da liegen ja noch ${ZAHL[k]} Matten.`),
    fits: ['Jetzt hat jedes Kind eine Matte.', 'Alle halten ihre Matte fest.'],
    mistake: { guessed: ['Oh, das hat doch nicht gereicht.', 'Ach, ich habe nur geraten.'], miscounted: ['Ach, da habe ich mich verzählt.', 'Oh, falsch gezählt.'] },
    hintHowMany: ['Ich müsste erst wissen, wie viele Kinder es sind.', 'Wie viele Kinder stehen da eigentlich?'],
    hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele es sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind es denn?'],
    hintEach: ['Wer hat denn schon eine Matte, und wer nicht?', 'Welches Kind hat schon eine?'],
    eachTogether: ['Komm, wir bringen jedem Kind seine Matte. Eine für das hier, eine für das da.', 'Wir geben jedem Kind seine Matte. Eine für das, eine für das.'],
    total: (n) => (n === 1 ? 'Ein Kind.' : `${cap(ZAHL[n])} Kinder.`),
    needN: (n) => (n === 1 ? 'Ein Kind, dann brauchen wir eine Matte.' : `${cap(ZAHL[n])} Kinder, dann brauchen wir ${ZAHL[n]} Matten.`),
    addN: (k) => (k === 1 ? 'Dann lege ich noch eine dazu.' : `Dann lege ich noch ${ZAHL[k]} dazu.`),
    takeN: (k) => (k === 1 ? 'Dann bringe ich eine zurück.' : `Dann bringe ich ${ZAHL[k]} zurück.`),
    putOutN: (n) => (n === 1 ? 'Dann hole ich eine.' : `Dann hole ich ${ZAHL[n]}.`),
    putBack: (k) => (k === 1 ? 'Eine ist zu viel. Die bringe ich zurück.' : `${cap(ZAHL[k])} sind zu viel. Die bringe ich zurück.`),
    fetchMore: 'Holst du noch Matten aus der Kiste?',
    getMore: (k) => (k === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${ZAHL[k]}.`),
    keepIt: 'Die heben wir für später auf.',
  },
};
