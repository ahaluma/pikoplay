// Was die Freunde an Wippe und Sandkasten sagen, auf Deutsch. Aus Eulentours Wippe und Sandkasten
// (js/stationen/spielplatz/saetze.js: w.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus
// dem Englischen übersetzt. Dieselben Schlüssel wie seesaw-lines/en.js. Ein Name kommt mit seinen Fällen.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const EIN = ['kein', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const mal = (n) => (n === 1 ? 'einmal' : `${ZAHL[n]}mal`);

export default {
  words: { things: 'Sandkuchen', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'im Sandkasten', singular: { Sandkuchen: 'ein Sandkuchen', Eimer: 'ein Eimer' } },
  things: { sides: 'Seiten', buckets: 'Eimer', cakes: 'Sandkuchen' },
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Ankommen (Eulentour w.ankommen.*)
  arrive: [
    [['a', 'Die Wippe ist frei.'], ['p', 'Wollen wir wippen?'], ['a', 'Ja. Da können zwei drauf.']],
    [['a', '{Schau|Schaut}, eine Wippe.'], ['b?', 'Da sitzt keiner drauf.'], ['p', 'Wollen wir wippen?'], ['a', 'Ja. Auf jede Seite einer.']],
  ],
  canIJoin: 'Darf ich mitwippen?',
  yesJoin: 'Na klar. Setz dich drauf.',

  // ---------- Auf der Wippe (Eulentour w.welche, w.wer, w.unten, w.ichSchwerer, w.istSchwerer, w.soNicht,
  // w.dazu, w.jetzt)
  mySide: 'Meine Seite.',
  sideOf: (n) => `Die Seite ${String(n.dat).replace(/^dem /, 'vom ').replace(/^der /, 'von der ')}.`,
  meHeavier: 'Ich bin schwerer.',
  isHeavier: (n) => `${cap(n.nom)} ist schwerer.`,
  notLikeThis: 'So geht es nicht auf und ab.',
  stuck: (down) => (down ? 'He, ich hänge hier unten fest.' : 'He, ich hänge hier oben fest.'),
  iJoin: ['Ich setze mich dazu.', 'Wartet, ich helfe mit.'],
  nowItGoes: ['Jetzt wippt es!', 'Rauf und runter, rauf und runter!'],

  // ---------- Die Messlatte (Eulentour w.gross, w.reicht, w.reichtNicht)
  bigEnough: 'Bin ich groß genug für die große Rutsche?',
  reachSay: (ja) => (ja ? 'Ja, der reicht.' : 'Nein, noch nicht.'),
  hooray: ['Juhu! Dann darf ich auf die große Rutsche.', 'Ja! Große Rutsche, ich komme.'],
  together: ['Dann rutsch ich mit Piko. Zu zweit darf man.', 'Dann rutschen Piko und ich zusammen.'],
  comeTogether: ['Komm, wir rutschen zusammen.', 'Setz dich vor mich. Und los!'],
  byeKid: 'Danke. Tschüss!',

  // ---------- Im Sand (Eulentour w.backen, w.voll, w.mal, w.einTeil, w.noch, w.einKleiner, w.grossVoll,
  // w.formVoll)
  bake: ['Wir backen einen Sandkuchen.', 'Jetzt backen wir Sandkuchen.'],
  getBuckets: ['Ich hole die Eimer und die Form.', 'Ich hole die Eimer.'],
  getBucketsMine: [
    [['p', 'Soll ich die Eimer holen?'], ['a', 'Ja, bitte. Und die Form auch.']],
    [['p', 'Darf ich die Eimer holen?'], ['a', 'Ja. Du bist dran.']],
  ],
  mustBeFull: ['Die Form muss voll werden.', 'Zuerst muss die Form voll Sand sein.'],
  onePart: 'Ein Eimer. Ein Teil ist voll.',
  oneInBig: 'Ein kleiner Eimer voll ist schon im großen.',
  theBig: 'Der große.',
  theSmall: 'Der kleine.',
  timesMore: (n) => `Noch ${mal(n)}.`,
  timesSay: (n) => `${cap(mal(n))}.`,
  morePours: (n) => `Noch ${EIN[n]} Eimer. Die Form ist voll.`,
  bigNotFull: 'Der große ist noch nicht voll.',
  smallInBig: (n) => `${cap(ZAHL[n])} kleine Eimer. Der große ist voll.`,
  oneBigFull: 'Ein großer Eimer. Die Form ist voll.',

  // ---------- Die Sandkuchen (Eulentour w.jederGleich, w.schiebe, w.fuerDich)
  turnOut: ['Umdrehen, abheben. Ein Sandkuchen nach dem anderen!', 'Form umdrehen und hochheben. Immer wieder.'],
  oneForYou: 'Einer für dich. Einer für mich.',

  // ---------- Piko als Lehrerin (plans/playground-teacher-report.md, Abschnitt D)
  hardGround: 'Der Boden ist hier hart. Ich lege den alten Reifen unter die Seite, die runtergeht. Dann rumpelt es nicht.',
  bump: 'Rums! Hier ist es runtergegangen.',
  lookWhoDown: 'Schauen wir, wer unten ist?',
  downResult: (n) => (n ? `${cap(n.nom)} ist unten. ${cap(n.nom)} ist schwerer.` : 'Du bist unten. Du bist schwerer.'),
  sitWithLighter: 'Ich setze mich zu dem, der leichter ist.',
  heavierThanYou: 'Ich bin schwerer als du. Dann setzt sich Piko zu dir.',
  youHeavierThanMe: 'Du bist schwerer als ich. Dann setzt sich Piko zu mir.',
  iSitWith: (n) => (n ? `Ich setze mich zu ${n.dat}.` : 'Ich setze mich zu dir.'),
  stuckMore: 'Jetzt hängt es ja noch mehr fest.',
  thoughtIWas: 'Oh, ich dachte, ich bin schwerer.',
  thoughtYouWere: 'Oh, ich dachte, du bist schwerer.',
  rideResult: (h, l) => `${h ? `${cap(h.nom)} ist` : 'Du bist'} schwerer. Ich sitze bei ${l ? l.dat : 'dir'}, und jetzt geht es auf und ab.`,
  slideRule: 'Wer bis an den Strich reicht, darf allein auf die große Rutsche. Die anderen gehen mit mir.',
  thenAlone: 'Dann gehe ich allein hoch.',
  thenWithMe: 'Dann komme ich mit dir.',
  wingOn: 'Ich lege meinen Flügel flach auf deinen Kopf, bis hinüber zum Stab.',
  itDoesReach: 'Oh, ich reiche ja doch hin!',
  aGap: 'Oh, bis zum Strich ist noch eine Lücke.',
  reachResult: (n) => `Der Kopf reicht bis an den Strich. ${cap(n.nom)} darf allein rutschen.`,
  missingResult: (n) => `Bis zum Strich fehlt noch ein kleines Stück. Ich rutsche mit ${n.dat}.`,
  iTakeBig: 'Ich nehme den großen Eimer.',
  iTakeSmall: 'Ich nehme den kleinen Eimer.',
  secondMould: 'Zwei Kuchen brauchen wir sowieso. Ich fülle eine zweite Form mit dem anderen Eimer.',
  fasterResult: (small, big) => `${cap(ZAHL[small])} kleine Eimer, oder ${big === 1 ? 'ein großer' : `${ZAHL[big]} große`}. Mit dem großen Eimer geht es schneller.`,
  stillEmpty: 'Ein Teil ist ja noch leer.',
  pourOnTogether: 'Schütten wir weiter und zählen zusammen? Du tippst, und ich zähle mit.',
  alreadyFull: 'Die ist ja schon voll!',
  bigAlreadyFull: 'Der große ist ja schon voll!',
  countPartsTogether: 'Zählen wir die Teile zusammen? Du tippst, und ich zähle mit.',
  gaveMeMore: 'Du hast mir mehr gegeben.',
  notSame: 'He, wir haben nicht alle gleich viele.',
  countPiles: 'Zählen wir jeden Stapel? Du tippst, und ich sage, wie viele es sind.',
  moveOne: 'Schiebst du einen Kuchen hinüber?',
  iHelp: ['Ich helfe mit.', 'Ich helfe dir.'],
  everyHas: (n) => `Jetzt hat jeder ${ZAHL[n]}.`,

  // ---------- Weitergehen (Eulentour w.weiter.*)
  moveOn: [
    [['a', 'Rauf und runter. Mir kribbelt noch der Bauch.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. Zurück zur Brücke.']],
    [['a', 'Das war lustig.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Zurück zur Brücke.']],
  ],
  moveOnSand: [
    [['a', 'Ich habe Sand in den Schuhen.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. {Klopf dich|Klopft euch} ab. Dann gehen wir zurück zur Brücke.']],
    [['a', 'Das war lustig.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Zurück zur Brücke.']],
  ],
  moveOnCakes: [
    [['a', 'Die Kuchen bleiben hier stehen.'], ['b?', 'Vielleicht freut sich jemand darüber.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. Zurück zur Brücke.']],
    [['a', 'Ich habe Sand in den Schuhen.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. {Klopf dich|Klopft euch} ab. Dann gehen wir zurück zur Brücke.']],
  ],
};
