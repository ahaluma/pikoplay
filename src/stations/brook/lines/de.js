// Was die Freunde am Bach sagen, auf Deutsch. Aus Eulentours Brücke (js/stationen/bach/saetze.js: ankommen.*,
// schaden.*, kiste.*, sort.*, gel.*, hin.*, weiter.*), wo es dort einen Satz gibt, sonst auf Deutsch
// geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel wie lines/en.js.
const F = ['rot', 'blau', 'gelb', 'lila'];
const FE = ['rote', 'blaue', 'gelbe', 'lila'];
const FEN = ['roten', 'blauen', 'gelben', 'lila'];
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const list = (cs) => (cs.length === 2 ? `${cs[0]} und ${cs[1]}` : `${cs.slice(0, -1).join(', ')} und ${cs.at(-1)}`);

export default {
  words: { things: 'Latten', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'im Geländer', singular: { Latten: 'eine Latte' } },
  floorWords: { things: 'Bretter', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf der Brücke', singular: { Bretter: 'ein Brett' } },
  colour: (c) => F[c],

  // ---------- Ankommen (Eulentour ankommen.*, schaden.*)
  damage: ['Das Hochwasser hat Latten mitgenommen.', 'Oh, im Geländer fehlen Latten.'],
  damageSwapped: ['Das Geländer sieht anders aus als sonst.', 'Das Hochwasser hat am Geländer gerüttelt.'],

  // ---------- Das Geländer (Eulentour gel.*)
  plan: ['Hier ist der Bauplan.', 'Der Bauplan steckt im Deckel.'],
  planStops: 'Der Plan hört hier auf.',
  noPlan: 'Heute ist kein Plan in der Kiste.',
  swapped: 'Eine Latte sitzt an der falschen Stelle.',
  oneGap: 'In der Reihe fehlt eine Latte.',
  noneLeft: (c) => `Es sind keine ${FEN[c]} mehr da.`,
  takeOther: (c) => `Dann nehmen wir ${FE[c]}.`,
  whereWas: (old, c) => `${cap(F[c])} kommt überall hin, wo ${F[old]} war.`,
  planHere: (c) => `Auf dem Plan ist hier eine ${FE[c]}.`,
  then: (c) => `Dann kommt ${F[c]}.`,
  claimNext: (c) => `Als Nächstes kommt ${F[c]}. Die setze ich ein.`,
  claimWrong: '{@it}Die hier ist falsch. Die tausche ich aus.',
  claimLikePlan: 'Jetzt sieht es aus wie auf dem Plan.',
  claimSame: (c) => `Es ist das gleiche Muster, nur mit ${FEN[c]}.`,
  colourSay: (c) => `${cap(F[c])}.`,
  thisOne: '{@it}Die hier.',
  fits: '{@it}Die passt.',
  swapThis: 'Diese Latte tauschen wir aus.',
  rest: 'Die anderen setze ich ein.',
  goes: (cs) => `${cap(cs.map((c) => F[c]).join(', '))}.`,
  likePlan: 'Jetzt sieht es aus wie auf dem Plan.',
  whole: 'Das Geländer ist wieder ganz.',
  iPutIn: 'Ich setze sie ein.',

  // ---------- Piko als Lehrerin: ausprobieren und die Farben zusammen sagen (plans/brook-teacher-report.md)
  fetchNext: ['Ich hole die nächste Latte.', 'Ich hole gleich die nächste Latte.'],
  endFirst: ['Die letzte Latte setzen wir zuerst ein. Die hält das Geländer am Pfosten.', 'Die letzte Latte kommt zuerst hinein. Die hält das Geländer am Pfosten.'],
  iSwap: ['Die tausche ich aus.', 'Die tausche ich gleich aus.'],
  noticePlan: ['Hier ist es anders als auf dem Plan.', 'Oh, hier sieht es nicht aus wie auf dem Plan.'],
  noticeRow: ['Hier stimmt etwas nicht.', 'Hm, hier stimmt etwas nicht.'],
  noticeTwo: ['Jetzt passen ja zwei nicht!', 'Oh, jetzt passen zwei nicht!'],
  sayTogether: ['Sagen wir die Farben zusammen, von links? Du tippst, und ich sage mit.', 'Wir sagen die Farben zusammen, von links. Du tippst, und ich sage mit.'],
  outThis: '{@it}Die hier kommt heraus.',
  outThese: '{@it}Die hier kommen heraus.',
  // Die Hilfe, wenn eine Latte nicht passt: wie war das, die Farben zusammen sagen, Piko setzt die erste ein.
  howWasIt: ['Wie war das noch mal?', 'Hm, wie war das noch mal?'],
  iPutFirst: ['Ich setze die erste Latte ein.', 'Ich fange an, mit der ersten Latte.'],
  yourNext: ['Und du die nächste.', 'Jetzt du, die nächste.'],
  fillAgain: ['Setzt du Latten in die Lücken?', 'Füllst du die Lücken?'],
  iHelp: ['Ich helfe mit.', 'Ich helfe dir.'],
  mistakeMixed: ['Ach, die habe ich verwechselt.', 'Hoppla, die habe ich verwechselt.'],
  // Die Antwort des Kindes auf die Behauptungen des Gastes, von der Spielfigur gesagt.
  likePlanSay: (yes) => (yes ? 'Ja, es sieht aus wie auf dem Plan.' : 'Ich glaube, es sieht nicht aus wie auf dem Plan.'),
  samePatternSay: (yes) => (yes ? 'Ja, es ist das gleiche Muster.' : 'Ich glaube, es ist nicht das gleiche Muster.'),
  nextSay: (yes, c) => (yes ? `Ja, als Nächstes kommt ${F[c]}.` : `Ich glaube, als Nächstes kommt nicht ${F[c]}.`),
  wrongSay: (yes) => (yes ? 'Ja, die ist falsch.' : 'Ich glaube, die ist nicht falsch.'),
  coreClaimSay: (yes) => (yes ? 'Ja, das kommt immer wieder.' : 'Ich glaube, das kommt nicht immer wieder.'),
  holdPlan: ['Ich halte den Plan daneben. Schau!', 'Schau, ich halte den Plan neben das Geländer.'],
  pikoHoldsPlan: 'Ich halte den Plan unter das Geländer.',
  // Die Bündel mit Ersatzlatten für das nächste Hochwasser (P7).
  layAlong: ['Ich lege es am Geländer an.', 'Ich halte es ans Geländer.'],
  noticeBundle: ['Hier passt es nicht.', 'Oh, hier passt es nicht mehr.'],
  layRight: 'Wir legen {@it}das hier an.',
  mistakeBundle: ['Ach, ich habe das falsche gebunden.', 'Hoppla, mein Bündel war das falsche.'],
  // Die Ergebnisse, nach jeder Antwort gesagt.
  rowThen: (cs, c) => `${cap(cs.map((x) => F[x]).join(', '))}. Dann kommt ${F[c]}.`,
  atEnd: (cs, c) => `${cap(cs.map((x) => F[x]).join(', '))}. Ans Ende kommt ${F[c]}.`,
  rowFits: (cs) => `${cap(cs.map((x) => F[x]).join(', '))}. Jetzt passt es.`,
  transferDone: (old, c) => `${cap(F[c])} kommt überall hin, wo ${F[old]} war. Das gleiche Muster.`,

  // ---------- Immer wieder (Eulentour gel.kern2, gel.kern3)
  coreSay: (cs) => `${cap(list(cs.map((c) => F[c])))}.`,
  claimCore: (cs) => `Ich habe schon eins gebunden. ${cap(list(cs.map((c) => F[c])))}, immer wieder.`,

  // ---------- Der Boden (Eulentour boden.*, hin.*)
  twoBoards: ['{@first}Hier sind {@second}zwei Bretter.'],
  boardSay: (long) => (long ? 'Das lange.' : 'Das kurze.'),
  tryIt: 'Ich probiere es aus.',
  takeLong: 'Ich nehme ein langes.',
  oneWide: ['Ein Brett ist so breit.', 'Schau, ein Brett ist so breit.'],
  holeSay: (k) => (k === 1 ? 'Ein Brett.' : `${cap(ZAHL[k] ?? String(k))} Bretter.`),
  getN: (k) => `Ich hole ${k === 1 ? 'ein Brett' : `${ZAHL[k] ?? k} Bretter`}.`,
  layIn: ['Legst du die Bretter hinein?', 'Legst du sie ins Loch?'],
  iLay: 'Ich lege die Bretter hinein.',
  fetchMore: (k) => (k === 1 ? 'Ich hole noch eins.' : `Ich hole noch ${ZAHL[k]}.`),
  leftOverBoards: (k) => (k === 1 ? 'Ein Brett ist übrig. Das kommt zurück in die Kiste.' : `${cap(ZAHL[k])} Bretter sind übrig. Die kommen zurück in die Kiste.`),
  holeFits: (n) => `${cap(ZAHL[n])} Bretter passen hinein.`,
  floorWhole: 'Jetzt ist der Boden wieder ganz.',

  // Piko als Lehrerin (plans/brook-teacher-report.md, Abschnitt B).
  mustLie: ['Ein Brett muss auf beiden Balken liegen, sonst fällt es ins Wasser.', 'Ein Brett muss auf beiden Balken liegen. Sonst fällt es ins Wasser.'],
  fellIn: ['Oh, es ist ins Wasser gefallen. Ich fische es heraus.', 'Hoppla, es ist hineingefallen. Ich fische es heraus.'],
  // Die Hilfe, wenn das kurze Brett gewählt wurde: auf beiden Balken, nebeneinander, das andere probieren.
  bothBeams: ['Das Brett muss doch auf beiden Balken liegen.', 'Oh, es muss ja auf beiden Balken liegen.'],
  sideBySide: ['Ich lege sie nebeneinander. Dann sieht man, welches länger ist.', 'Schau, nebeneinander. Das eine ist länger.'],
  tryOther: ['Dann probieren wir das andere.', 'Jetzt nehmen wir das andere Brett.'],
  reachesLong: 'Das lange reicht über beide Balken.',
  needBoards: ['Ich hole die Bretter. Wie viele brauche ich?', 'Ich hole gleich die Bretter. Wie viele brauche ich?'],
  noticeHole: ['Da ist ja noch ein Loch!', 'Oh, da ist noch Wasser!'],
  noticeLeft: (k) => (k === 1 ? ['Ein Brett ist übrig.', 'Oh, da ist ein Brett übrig.'] : [`${cap(ZAHL[k] ?? String(k))} Bretter sind übrig.`, `Oh, ${ZAHL[k] ?? k} Bretter sind übrig.`]),
  countHole: ['Zählen wir die Plätze im Loch zusammen.', 'Zählen wir die Plätze im Loch zusammen?'],
  placesSay: (n) => `${cap(ZAHL[n])} Plätze.`,


  // ---------- Der kurze Rahmen und Station 7c (der Ablauf vom 10. Dezember 2026)
  arriveFloor: ['Oh, die Brücke hat ein Loch.', 'Schau mal, in der Brücke ist ein Loch.'],
  holdsNow: ['Jetzt hält sie.', 'Jetzt hält die Brücke wieder.'],
  // „Lang genug, und drei Bretter. Das Loch ist zu.“
  floorResult: (n, long) => (long ? `Lang genug, und ${ZAHL[n]} Bretter. Das Loch ist zu.` : `${cap(ZAHL[n])} Bretter. Das Loch ist zu.`),
  holdOn: ['Jetzt können wir uns festhalten.', 'Jetzt kann man sich wieder festhalten.'],
  damageLong: ['Oh, da fehlt ein langes Stück Geländer.', 'Das Hochwasser hat ein langes Stück Geländer mitgenommen.'],
  bundlesLong: ['Latte für Latte dauert zu lange. Wir nehmen immer gleich ein ganzes Bündel aus der Kiste.', 'Jede Latte einzeln, das dauert ewig. Wir nehmen lieber immer ein ganzes Bündel.'],
  outAgain: ['Die nehme ich wieder heraus.', 'Die kommen wieder heraus.'],
  // „Rot, blau, gelb, und noch mal, und noch mal. Das Geländer ist ganz.“
  bundleResult: (cs) => `${cap(list(cs.map((c) => F[c])))}, und noch mal, und noch mal. Das Geländer ist ganz.`,
};
