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
  stepWord: (k) => TEN[k - 1],
  placeWord: (i) => TER[i],
  meSay: 'Ich.',
  nameSay: (n) => `${cap(n.nom)}.`,
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Ankommen (Eulentour r.ankommen.*)
  arrive: [
    [['a', '{Schau|Schaut}, die Rutsche hat eine neue Treppe aus Blöcken.'], ['b?', 'Da warten schon welche.'], ['p', 'Dürfen wir auch rutschen?'], ['a', 'Ja. Dann stellen wir uns an.']],
    [['a', 'Ich möchte rutschen.'], ['b?', 'Die Stufen sind jetzt aus weichen Blöcken.'], ['p', 'Müssen wir warten?'], ['a', 'Ja. Wir stellen uns hinten an.']],
  ],

  // ---------- Wer ist vorne (Eulentour r.vorne, r.vorneIst)
  lineThere: ['{Schau|Schaut} mal, wie viele rutschen wollen.', 'Auf der Treppe steht schon eine Reihe.'],
  frontIsTop: 'Wer ganz oben steht, ist der Erste.',
  frontIs: (n) => `${cap(n.nom)} steht vorne.`,

  // ---------- Die Treppe aus Blöcken (neu in PikoPlay, direkt auf Deutsch)
  stepsLook: ['{Schau|Schaut}, die Stufen sind aus Blöcken.', 'Die Treppe ist aus weichen Blöcken gebaut.'],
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
  roomBetween: (a, b) => `Hier ist Platz, zwischen ${a.dat} und ${b.dat}.`,
  roomInFront: (n) => `Hier ist Platz, vor ${n.dat}.`,
  isInPlace: (n, i) => `${cap(n.nom)} steht an ${TER[i]} Stelle.`,

  // ---------- Warten (Eulentour r.werVor, r.stehtVor, r.ichVor)
  waiting: ['Warten ist gar nicht so leicht.', 'Bald sind wir dran.'],
  relPlace: (dir) => seite[dir],
  iAm: (dir) => `Ich stehe ${seite[dir]}.`,
  isRel: (n, dir) => `${cap(n.nom)} steht ${seite[dir]}.`,

  // ---------- Vorrücken (Eulentour r.wievielte, r.duJetzt)
  movesUp: ['{Schau|Schaut}, es geht voran.', 'Jetzt geht es schneller.'],
  youAreIn: (i) => `Du stehst jetzt an ${TER[i]} Stelle.`,

  // ---------- Rutschen und weitergehen (Eulentour r.ichDran, r.duDran, r.weiter.*)
  yourTurn: 'Jetzt bist du an der Reihe.',
  myTurn: 'Jetzt bin ich dran.',
  moveOn: [
    [['a', 'Das war schnell.'], ['b?', 'Noch einmal!'], ['p', 'Kommen wir morgen wieder?'], ['a', 'Ja. {Komm|Kommt}, wir gehen zurück zur Brücke.']],
    [['a', 'Jetzt war jeder einmal dran.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. Zurück über die Brücke.']],
  ],

  // ---------- Piko als Lehrerin, der erste Teil der Rutsche (plans/playground-teacher-report.md, A1 bis A6), direkt
  // auf Deutsch geschrieben
  matsWhy: ['{Schau|Schaut}, in der Kiste sind Matten. Auf einer Matte rutscht man viel schneller.', 'Heute rutschen alle auf einer Matte. Die liegen in der Kiste an der Leiter.'],
  callFirst: ['Wer darf zuerst? Den rufe ich.', 'Wer ist zuerst dran? Den rufe ich.'],
  yourTurnName: (n) => `Du bist dran, ${n.name ?? n.nom}!`,
  stillAbove: (n) => `Oh, über ${n.dat} steht ja noch jemand.`,
  firstWas: (n) => `Ganz oben stand ${n.nom}. ${cap(n.nom)} war zuerst dran.`,
  shoeFell: (k) => `{Schau|Schaut}, ein Schuh. Der ist von der ${TEN[k - 1]} Stufe gefallen.`,
  takeItUp: ['Ich bringe ihn hoch.', 'Den bringe ich hinauf.'],
  notMyShoe: ['Das ist nicht mein Schuh.', 'Der gehört mir nicht.'],
  thanks: ['Danke!', 'Danke schön!'],
  notTheirs: (n) => `Hm, ${n.dat} gehört er nicht.`,
  shoeResult: (n, k) => `${cap(n.nom)} steht auf der ${TEN[k - 1]} Stufe. Der Schuh gehört ${n.dat}.`,
  towerIntro: (n) => `Ich will so hoch stehen wie ${n.nom}. Ich baue mir einen Turm, genau wie die Stufe unter ${n.dat}.`,
  buildN: (k) => (k === 1 ? 'Dann nehme ich einen Block.' : `Dann nehme ich ${ZAHL[k]} Blöcke.`),
  iAmLower: (n) => `Ich bin tiefer als ${n.nom}.`,
  iAmHigher: (n) => `Ich bin höher als ${n.nom}.`,
  iAmLevel: (n) => `Jetzt bin ich so hoch wie ${n.nom}.`,
  putOn: (d) => (d === 1 ? 'Ich lege noch einen drauf.' : `Ich lege noch ${ZAHL[d]} drauf.`),
  takeOff: (d) => (d === 1 ? 'Ich nehme einen weg.' : `Ich nehme ${ZAHL[d]} weg.`),
  towerResult: (n, k) => (k === 1 ? `Die Stufe unter ${n.dat} hat einen Block. Der Turm hat auch einen.` : `Die Stufe unter ${n.dat} hat ${ZAHL[k]} Blöcke. Der Turm hat auch ${ZAHL[k]}.`),
  likeStep: (n) => `Ich mache meinen Turm genau wie die Stufe unter ${n.dat}.`,
  climbIntro: (n) => `Wenn der Erste rutscht, steigen alle eine Stufe höher. Dann will ich wieder so hoch sein wie ${n.nom}.`,
  towerTo: (k) => `Dann bekommt mein Turm ${ZAHL[k]}.`,
  climbUp: ['Der Erste rutscht, und alle steigen eine Stufe höher.', 'Wusch! Jetzt steigen alle eine Stufe höher.'],
  nextResult: (k) => `${cap(ZAHL[k])} Blöcke und einer mehr. Die nächste Stufe hat ${ZAHL[k + 1]}.`,
  getMats: ['Ich hole die Matten. Für jeden, der wartet, eine.', 'Jeder, der wartet, braucht eine Matte. Ich hole sie.'],
  matsN: (k) => (k === 1 ? 'Dann hole ich eine.' : `Dann hole ich ${ZAHL[k]}.`),
  noMat: (n) => `${cap(n.nom)} hat noch keine Matte.`,
  matsLeft: (d) => (d === 1 ? 'Eine Matte ist übrig.' : `${cap(ZAHL[d])} Matten sind übrig.`),
  countOnFrom: (m) => (m === 1 ? 'Zählen wir zusammen? Eins hat schon gewartet.' : `Zählen wir zusammen? ${cap(ZAHL[m])} haben schon gewartet.`),
  fetchMat: (d) => (d === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${ZAHL[d]}.`),
  matsBack: (d) => (d === 1 ? 'Die lege ich zurück.' : 'Die lege ich zurück in die Kiste.'),
  matsResult: (n) => (n === 1 ? 'Ein Kind, eine Matte.' : `${cap(ZAHL[n])} Kinder, ${ZAHL[n]} Matten.`),
  everyStep: ['Jede Stufe hat einen Block mehr als die darunter.', 'Jede Stufe ist einen Block höher als die davor.'],
  oneTooManyHere: ['Hier ist ja einer zu viel!', 'Diese Stufe hat einen zu viel!'],
  moveIt: ['Du kannst ihn umsetzen.', 'Setzt du ihn dahin, wo er fehlt?'],
  guestPuts: ['Ich setze ihn hin.', 'Den lege ich drauf.'],
  fallenResult: (m) => `Die ${TE[m - 1]} Stufe hat wieder ${m === 1 ? 'einen' : ZAHL[m]}. Jetzt stimmt jede Stufe wieder.`,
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
  hatFell: (hi, lo) => `Der Hut von ${hi.dat} ist zu ${lo.dat} hinuntergefallen. ${cap(lo.nom)} reicht ihn hinauf, Stufe für Stufe.`,
  hatNotYet: (n) => `Der Hut ist noch nicht bei ${n.dat}.`,
  hatTooFar: ['Der Hut ist zu weit gewandert.', 'Hoppla, der Hut ist zu weit hinauf.'],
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
};
