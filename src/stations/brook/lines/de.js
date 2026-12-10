// Was die Freunde am Bach sagen, auf Deutsch. Aus Eulentours Brücke (js/stationen/bach/saetze.js: ankommen.*,
// schaden.*, kiste.*, sort.*, gel.*, hin.*, weiter.*), wo es dort einen Satz gibt, sonst auf Deutsch
// geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel wie lines/en.js.
const F = ['rot', 'blau', 'gelb', 'lila'];
const FE = ['rote', 'blaue', 'gelbe', 'lila'];
const FEN = ['roten', 'blauen', 'gelben', 'lila'];
const TE = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte'];
const TEN = ['ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten', 'siebten', 'achten'];
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const list = (cs) => (cs.length === 2 ? `${cs[0]} und ${cs[1]}` : `${cs.slice(0, -1).join(', ')} und ${cs.at(-1)}`);

export default {
  words: { things: 'Latten', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'im Geländer', singular: { Latten: 'eine Latte' } },
  floorWords: { things: 'Bretter', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf der Brücke', singular: { Bretter: 'ein Brett' } },
  colour: (c) => F[c],
  ordinal: (i) => TE[i],

  // ---------- Ankommen (Eulentour ankommen.*, schaden.*)
  arrive: [
    [['a', '{Schau|Schaut}, die Brücke ist kaputt.'], ['b?', 'Das Hochwasser war in der Nacht hier.'], ['p', 'Wie kommen wir jetzt hinüber?'], ['a', 'Wir reparieren sie. Dort steht die Brückenkiste.']],
    [['a', 'Mit der Brücke stimmt etwas nicht.'], ['b?', 'Das Wasser hat ein Stück davon mitgenommen.'], ['p', 'Können wir das reparieren?'], ['a', 'Ja. In der Kiste ist alles, was wir brauchen.']],
  ],
  damage: ['Im Geländer fehlen Latten.', 'Im Geländer sind Lücken.'],
  damageSwapped: ['Das Geländer sieht anders aus als sonst.', 'Das Hochwasser hat am Geländer gerüttelt.'],
  get: ['Ich hole die Latten heraus.', 'Ich mache die Kiste auf.'],
  getMine: [[['p', 'Soll ich die Latten herausholen?'], ['a', 'Ja, bitte. Mach die Kiste auf.']]],

  // ---------- Sortieren (Eulentour sort.*)
  muddled: ['Die Latten liegen alle durcheinander. So finden wir nie die richtige.', 'So ein Durcheinander. So finden wir keine.'],
  iSort: ['Ich lege gleiche Farben zusammen.', 'Ich sortiere sie.'],
  ownCloth: ['Jede Farbe kommt auf ihr Tuch.', 'Jede Farbe hat ihr eigenes Tuch.'],
  // Das Ergebnis nach dem Sortieren (Eulentour sort.gut, für alle Farben).
  sorted: (cs) => `Jetzt liegt ${list(cs.map((c) => `${cap(F[c])} bei ${cap(F[c])}`))}.`,
  claimSorted: ['Ich glaube, jetzt ist alles sortiert.', 'Ich glaube, jetzt liegt alles auf dem richtigen Tuch.'],
  sortedSay: (yes) => (yes ? 'Ja, die sind sortiert.' : 'Ich glaube, die sind nicht sortiert.'),
  iSortRest: 'Die übrigen lege ich auf ihre Tücher.',
  takeCloths: ['Ich trage die Tücher zum Geländer.', 'Ich bringe die Tücher zum Geländer.'],
  noticeCloth: (c, m) => [`Da liegt ja eine ${FE[c]} bei den ${FEN[m]}!`, `Oh, eine ${FE[c]} liegt bei den ${FEN[m]}!`],
  lookCloths: ['Schauen wir die Tücher zusammen an.', 'Schauen wir uns die Tücher zusammen an?'],
  toItsOwn: (c) => `Die ${FE[c]} zu den ${FEN[c]}.`,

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
  claimWrong: 'Die hier ist falsch. Die tausche ich aus.',
  claimLikePlan: 'Jetzt sieht es aus wie auf dem Plan.',
  claimSame: (c) => `Es ist das gleiche Muster, nur mit ${FEN[c]}.`,
  colourSay: (c) => `${cap(F[c])}.`,
  thisOne: 'Die hier.',
  fits: 'Die passt.',
  takeAnother: 'Ich nehme eine andere.',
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
  outThis: 'Die hier kommt heraus.',
  outThese: 'Die hier kommen heraus.',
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
  bundles: ['Für das nächste Hochwasser legen wir Ersatzlatten in die Kiste, in Bündeln. Ein Bündel soll das Stück sein, das immer wiederkommt.', 'Wir binden Ersatzlatten zu Bündeln, für das nächste Hochwasser. Ein Bündel soll das Stück sein, das immer wiederkommt.'],
  layAlong: ['Ich lege es am Geländer an.', 'Ich halte es ans Geländer.'],
  noticeBundle: ['Hier passt es nicht.', 'Oh, hier passt es nicht mehr.'],
  layRight: 'Wir legen das hier an.',
  mistakeBundle: ['Ach, ich habe das falsche gebunden.', 'Hoppla, mein Bündel war das falsche.'],
  // Die wackelnde Latte (N11).
  knockTight: 'Die klopfe ich fest.',
  countFromLeft: 'Zählen wir zusammen, von links? Du tippst, und ich zähle mit.',
  // Die Ergebnisse, nach jeder Antwort gesagt.
  rowThen: (cs, c) => `${cap(cs.map((x) => F[x]).join(', '))}. Dann kommt ${F[c]}.`,
  atEnd: (cs, c) => `${cap(cs.map((x) => F[x]).join(', '))}. Ans Ende kommt ${F[c]}.`,
  rowFits: (cs) => `${cap(cs.map((x) => F[x]).join(', '))}. Jetzt passt es.`,
  transferDone: (old, c) => `${cap(F[c])} kommt überall hin, wo ${F[old]} war. Das gleiche Muster.`,

  // ---------- Immer wieder (Eulentour gel.kern2, gel.kern3)
  coreSay: (cs) => `${cap(list(cs.map((c) => F[c])))}.`,
  claimCore: (cs) => `Ich habe schon eins gebunden. ${cap(list(cs.map((c) => F[c])))}, immer wieder.`,
  core: (cs) => (cs.length === 2
    ? `${cap(F[cs[0]])} und ${F[cs[1]]}. Dann wieder ${F[cs[0]]} und ${F[cs[1]]}.`
    : `${cap(list(cs.map((c) => F[c])))}. Dann wieder von vorn.`),

  // ---------- Die Latte wackelt (Eulentour gel.wackelt, gel.ichTe, gel.te, gel.locker)
  feelsLoose: (i) => `Da wackelt eine, wenn ich mich anlehne. Die ${TE[i]} von links wackelt.`,
  thisOne: 'Die hier.',
  thisHolds: ['Die wackelt ja gar nicht.', 'Die hier hält.'],
  countOrdinal: (i) => `Die ${TE[i]}.`,
  wasLoose: (i) => `Die ${TE[i]} war locker. Jetzt hält sie.`,

  // ---------- Der Boden (Eulentour boden.*, hin.*)
  damageFloor: ['Im Boden ist ein Loch.', 'Im Boden fehlen Bretter.'],
  getBoards: ['Ich hole die Bretter heraus.', 'Ich mache die Kiste auf.'],
  getBoardsMine: [[['p', 'Soll ich die Bretter herausholen?'], ['a', 'Ja, bitte. Mach die Kiste auf.']]],
  twoBoards: ['Das hier ist lang, und das hier ist kurz.', 'Hier sind zwei Bretter.'],
  boardSay: (long) => (long ? 'Das lange.' : 'Das kurze.'),
  tryIt: 'Ich probiere es aus.',
  tooShort: 'Es ist zu kurz. Es fällt zwischen den Balken hindurch.',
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
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  standOn: (i) => `Ich stehe auf dem ${TEN[i]} Brett.`,
  placeBoard: (i) => `das ${TE[i]} Brett`,
  thisBoard: 'Das hier.',
  countBoard: (i) => `Das ${TE[i]}.`,

  // Piko als Lehrerin (plans/brook-teacher-report.md, Abschnitt B).
  mustLie: ['Ein Brett muss auf beiden Balken liegen, sonst fällt es ins Wasser.', 'Ein Brett muss auf beiden Balken liegen. Sonst fällt es ins Wasser.'],
  fellIn: ['Oh, es ist ins Wasser gefallen. Ich fische es heraus.', 'Hoppla, es ist hineingefallen. Ich fische es heraus.'],
  reachesLong: 'Das lange reicht über beide Balken.',
  needBoards: ['Ich hole die Bretter. Wie viele brauche ich?', 'Ich hole gleich die Bretter. Wie viele brauche ich?'],
  noticeHole: ['Da ist ja noch ein Loch!', 'Oh, da ist noch Wasser!'],
  noticeLeft: (k) => (k === 1 ? ['Ein Brett ist übrig.', 'Oh, da ist ein Brett übrig.'] : [`${cap(ZAHL[k] ?? String(k))} Bretter sind übrig.`, `Oh, ${ZAHL[k] ?? k} Bretter sind übrig.`]),
  countHole: ['Zählen wir die Plätze im Loch zusammen.', 'Zählen wir die Plätze im Loch zusammen?'],
  placesSay: (n) => `${cap(ZAHL[n])} Plätze.`,
  hopIntro: ['Ich will die neuen Bretter ausprobieren. Ich hüpfe bis zum letzten neuen, auf jedes Brett einmal.', 'Ich probiere die neuen Bretter aus! Ich hüpfe bis zum letzten neuen, auf jedes Brett einmal.'],
  hopN: (k) => (k === 1 ? 'Dann hüpfe ich einmal.' : `Dann hüpfe ich ${ZAHL[k] ?? k}mal.`),
  notEnd: ['Ich bin ja noch gar nicht am Ende.', 'Hm, ich bin noch nicht beim letzten neuen.'],
  tooFar: ['Hoppla, jetzt bin ich zu weit.', 'Hoppla, ich bin über das letzte neue hinausgehüpft.'],
  countOn: 'Zählen wir zusammen weiter, ab den alten Brettern? Du tippst, und ich zähle mit.',
  hopsResult: (n, k, t) => `${cap(ZAHL[n])} und ${ZAHL[k]} dazu. ${cap(ZAHL[t])} Bretter, ${ZAHL[t]} Hüpfer.`,
  mustHold: ['Jedes neue Brett muss halten, bevor wir alle hinübergehen.', 'Bevor wir alle hinübergehen, muss jedes neue Brett halten.'],
  notTried: (i) => [`Und das ${TE[i]}? Da war noch keiner drauf.`, `Auf dem ${TEN[i]} stand noch keiner.`],
  countBoardsLeft: 'Zählen wir die Bretter zusammen, von links? Du tippst, und ich zähle mit.',
  boardHolds: (i) => `Das ${TE[i]} Brett. Es hält.`,

  // ---------- Hinüber (Eulentour hin.*, weiter.*)
  holds: ['Die Brücke hält.', 'Die Brücke wackelt gar nicht mehr.'],
  moveOn: [
    [['a', 'Das haben wir zusammen geschafft.'], ['b?', 'Ja. Die Brücke ist wieder heil.'], ['p', 'Probieren wir sie aus?'], ['a', 'Dann los.']],
    [['a', 'Die Kiste bleibt hier. Für das nächste Mal.'], ['p', 'Können wir jetzt drauf?'], ['a', 'Ja, komm.']],
  ],
  // Der Spielplatz liegt hinter der Brücke. Heute gehen sie zurück zum Wegweiser.
  goBack: [
    [['p', 'Gehen wir jetzt weiter zum Spielplatz?'], ['a', 'Das Reparieren hat lange gedauert. Erst mal zurück zum Wegweiser.'], ['b?', 'Der Weg zum Spielplatz ist jetzt wieder frei.']],
    [['a', 'Jetzt können alle wieder zum Spielplatz.'], ['p', 'Und wohin gehen wir?'], ['a', 'Zurück zum Wegweiser. Dann sehen wir weiter.']],
  ],

};
