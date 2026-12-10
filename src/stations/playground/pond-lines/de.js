// Was die Freunde am Froschteich sagen, auf Deutsch. Aus Eulentours Froschteich (js/stationen/spielplatz/
// saetze.js: f.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen
// übersetzt. Dieselben Schlüssel wie pond-lines/en.js. Eine Seerose heißt nach ihrer Zahl: „die Fünf“.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const NAME = ['Null', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const spruenge = (n) => (n === 1 ? 'einen Sprung' : `${ZAHL[n]} Sprünge`);
const blaetter = (n) => (n === 1 ? 'ein Blatt' : `${ZAHL[n]} Blätter`);

export default {
  words: { things: 'Seerosen', figure: 'Pip', place: 'auf dem Teich', singular: { Seerosen: 'eine Seerose', Blätter: 'ein Blatt', Sprünge: 'ein Sprung' } },
  things: { pads: 'Seerosen', hops: 'Sprünge' },
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Ankommen (Eulentour f.ankommen.*, f.zuhause, f.zahlen, f.klein, f.helfen)
  arrive: [
    [['a', '{Hörst du|Hört ihr} das? Da quakt jemand.'], ['b?', 'Da sitzt ein ganz kleiner Frosch.'], ['p', 'Warum ist er so traurig?'], ['a', 'Ich glaube, er findet nicht nach Hause.']],
    [['a', '{Schau|Schaut}, ein Teich mit Seerosen.'], ['b?', 'Und da sitzt ein ganz kleiner Frosch.'], ['p', 'Hat er sich verirrt?'], ['a', 'Ich glaube schon. Er findet nicht nach Hause.']],
  ],
  livesThere: ['Er wohnt auf der großen Seerose. Da wartet seine Mama.', 'Auf der großen Seerose wartet seine Mama.'],
  numbers: (h) => `Auf jeder Seerose steht eine Zahl. Sein Zuhause ist die ${NAME[h]}.`,
  small: ['Aber {baby} ist noch klein. Er kennt die Zahlen noch nicht.', '{baby} ist erst seit ein paar Tagen ein Frosch. Er kennt die Zahlen noch nicht.'],
  help: ['Wir helfen dir, {baby}.', 'Wir zeigen dir den Weg, {baby}.'],

  // ---------- Hüpfen (Eulentour f.huepfAuf, f.fliege, f.schnapp)
  hopOnto: (n) => `{baby}, hüpf auf die ${NAME[n]}!`,
  comeBack: (n) => `{baby}, komm zurück auf die ${NAME[n]}!`,
  aFly: ['{Schau|Schaut}, eine Fliege.', 'Da kommt eine Fliege.'],
  snap: ['Schnapp! {baby} hat die Fliege gefangen.', 'Schnapp! Die Fliege schmeckt {baby}.'],

  // ---------- Jemand zählt mit (Eulentour f.ichZaehle, f.nochmalZaehlen)

  // ---------- Immer ein Blatt weiter (Eulentour f.zaehlenMit, f.dann, f.ichAuf)
  weCountAlong: ['{baby} hüpft immer ein Blatt weiter. Wir zählen mit.', '{baby} hüpft Blatt für Blatt. Wir zählen mit.'],
  hopsOnto: (n) => `Er hüpft auf die ${NAME[n]}.`,
  after: (a, b) => `Nach der ${NAME[a]} kommt die ${NAME[b]}.`,

  // ---------- Wo ist die Vier (Eulentour f.wohin, f.hier, f.ichDa)
  whereTo: ['{baby} weiß nicht, wohin er hüpfen soll.', '{baby} schaut sich um. Wohin soll er hüpfen?'],
  thereIs: (n) => `Da ist die ${NAME[n]}.`,

  // ---------- Das Blatt (Eulentour f.wind, f.laub, f.unterIst)
  wind: ['Der Wind weht ein Blatt auf den Teich.', 'Huiii! Ein Blatt fliegt auf den Teich.'],
  onANumber: ['Das Blatt liegt auf einer Zahl.', 'Jetzt deckt das Blatt eine Zahl zu.'],
  underIs: (n) => `Unter dem Blatt ist die ${NAME[n]}.`,

  // ---------- Größer (Eulentour f.vorne, f.istGroesser, f.istKleiner)
  fliesAhead: ['Vorne summt eine Fliege. {baby} will nach vorne.', 'Weiter vorne ist eine Fliege. Da will {baby} hin.'],
  noFlyHere: ['Hier ist keine Fliege.', 'Hier hinten ist keine Fliege.'],
  isBigger: (a, b) => `Die ${NAME[a]} ist größer als die ${NAME[b]}.`,

  // ---------- Nach vorne und zurück (Eulentour f.blaetterVor, f.blaetterZurueck, f.hintenFliege, f.ichLandet)
  padsForward: (n) => `{baby}, hüpf ${blaetter(n)} nach vorne!`,
  padsBack: (n) => `{baby}, hüpf ${blaetter(n)} zurück!`,
  flyBehind: ['Hinter {baby} summt eine Fliege.', 'Hör mal, hinter {baby} summt eine Fliege.'],
  landsOn: (n) => `Er landet auf der ${NAME[n]}.`,

  // ---------- Die Fliege (Eulentour f.fliegeSitzt, f.ichBrauche, f.waren)
  flySits: (n) => `Die Fliege sitzt auf der ${NAME[n]}.`,
  needsHops: (n) => `Er braucht ${spruenge(n)}.`,

  // ---------- Müde (Eulentour f.muede, f.fehlt)
  tired: ['{baby} ist schon ein bisschen müde.', '{baby} ist vom vielen Hüpfen müde.'],
  missingHops: (n) => (n === 1 ? 'Es fehlt noch ein Sprung.' : `Es fehlen noch ${ZAHL[n]} Sprünge.`),
  hopHome: 'Und jetzt hüpf nach Hause, {baby}!',

  // ---------- Zu Hause und platsch (Eulentour f.daheim, f.danke, f.abtauchen, f.dreiZweiEins, f.platsch)
  home: ['{baby} ist zu Hause. Seine Mama freut sich.', '{baby} ist wieder bei seiner Mama.'],
  thanks: ['Er quakt ganz fröhlich. Das heißt bestimmt Danke.', 'Quak, quak! Das heißt bestimmt Danke.'],
  dive: '{baby} und seine Mama springen jetzt ins Wasser.',
  countdown: 'Drei, zwei, eins!',
  splash: 'Platsch! Weg sind sie.',
  moveOn: [
    [['a', 'Tschüss, kleiner Frosch.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. {Komm|Kommt}, wir gehen zurück zur Brücke.']],
    [['a', 'Jetzt ist er wieder bei seiner Mama.'], ['b?', 'Tschüss, {baby}!'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Zurück zur Brücke.']],
  ],

  // ---------- Piko als Lehrerin (plans/playground-teacher-report.md, Abschnitt C)
  readTogether: ['Lesen wir die Zahlen zusammen? Du tippst, und ich lese vor.', 'Wir lesen die Zahlen zusammen. Du tippst, und ich lese vor.'],
  thenTogether: 'Du tippst, und ich sage die Zahlen mit.',
  countHopsTogether: 'Zählen wir die Sprünge zusammen? Du tippst, und ich zähle mit.',
  mumCalls: ['Seine Mama ruft: Wo bist du, {baby}?', 'Seine Mama ruft nach {baby}. Sie will wissen, wo er ist.'],
  iCount: 'Ich zähle mit, wie {baby} hüpft, und rufe es seiner Mama zu.',
  landedOn: (n) => `Mama, er sitzt auf der ${NAME[n]}!`,
  mumLooks: (n) => `Seine Mama schaut zur ${NAME[n]} hinüber.`,
  croakHere: 'Quak! {baby} quakt von seiner Seerose, und seine Mama dreht sich zu ihm um.',
  iSkipped: 'Oh, ich habe eine ausgelassen.',
  pipOn: (n) => `{baby} sitzt auf der ${NAME[n]}.`,
  notNext: 'Das war nicht die nächste Seerose.',
  isThis: (n) => `Ist das die ${NAME[n]}?`,
  foundResult: (n) => `Hier ist die ${NAME[n]}. {baby} sitzt auf der ${NAME[n]}.`,
  mumCantSee: 'Seine Mama sieht ihn nicht. Wir rufen es ihr zu.',
  onThe: (n) => `Auf der ${NAME[n]}!`,
  wrongPad: 'Sie schaut auf die falsche Seerose.',
  onlyIfCalled: '{baby} will auf das Blatt hüpfen. Er hüpft aber nur, wenn wir die Zahl rufen.',
  notOnLeaf: 'Er sitzt ja gar nicht auf dem Blatt.',
  underWas: (n) => `Unter dem Blatt war die ${NAME[n]}.`,
  flyWillSit: ['Die Fliege setzt sich dahin, wo du sagst.', 'Wo du sagst, da setzt sich die Fliege hin.'],
  flyOverThere: 'Die Fliege ist ja da drüben!',
  flyComes: 'Die Fliege summt zu {baby} hinüber.',
  forwardResult: (p, k, q) => `Von der ${NAME[p]} ${blaetter(k)} weiter. {baby} sitzt auf der ${NAME[q]}.`,
  backResult: (p, k, q) => `Von der ${NAME[p]} ${blaetter(k)} zurück. {baby} sitzt auf der ${NAME[q]}.`,
  notThereYet: 'Er ist ja noch nicht da.',
  tooFar: 'Hoppla, zu weit.',
  toFly: (k) => (k === 1 ? 'Bis zur Fliege ist es ein Sprung.' : `Bis zur Fliege sind es ${ZAHL[k]} Sprünge.`),
  notHomeYet: 'Er ist ja noch nicht zu Hause.',
  intoWater: 'Platsch! {baby} ist ins Wasser gehüpft. Er klettert zurück auf seine Seerose.',
  hoppedPast: 'Hoppla, er ist vorbeigehüpft.',
  homeResult: (k) => (k === 1 ? 'Noch ein Sprung. {baby} ist zu Hause.' : `Noch ${ZAHL[k]} Sprünge. {baby} ist zu Hause.`),
  nameClaim: (name) => `Heute heißt er bestimmt ${name}. Ich rufe ihn.`,
  callName: (name) => `${name}!`,
  noTurn: 'Er dreht sich nicht um.',
  mixedUp: 'Er hört mich nicht. Ich habe die Namen verwechselt.',
  callToday: '{baby}!',
  turns: 'Er dreht sich um. Quak!',

  // ---------- Wie heißt er heute? (Eulentour f.name.*; src/core/frog-name.js) Was der Gast sagt, sagt ohne Gast
  // die Figur des Spielers, aber nur als Frage (player*).
  nameIs: ['Das ist {baby}.', 'Er heißt {baby}.'],
  nameHello: ['Hallo, {baby}.', 'Guten Tag, kleiner {baby}.'],
  nameHow: ['Woher weißt du, wie er heißt?', 'Kennst du ihn denn?'],
  nameSees: { little: ['Das sieht man doch.', 'Ich kenne ihn. Das ist {baby}.'], middle: ['Das sieht man doch. Er sieht aus wie {baby}.', 'Ich kenne ihn. Das ist {baby}.'] },
  nameDoubt: ['Heißt er wirklich {baby}? Letztes Mal hieß er {before}.', 'Letztes Mal hieß er {before}. Weißt du wirklich, wie er heißt?'],
  playerDoubt: ['Hieß er letztes Mal nicht {before}?', 'Letztes Mal hieß er doch anders, oder nicht?'],
  nameSure: { little: ['Heute heißt er {baby}.'], middle: ['Heute heißt er {baby}. Ganz bestimmt.', 'Heute ist er {baby}. Das sieht man doch.'] },
  nameAsk: ['Können wir ihn nicht einfach fragen?', 'Warum fragen wir ihn nicht einfach?'],
  nameCroak: {
    little: ['Er sagt nur Quak.'],
    middle: ['Er kann noch nicht sprechen. Er sagt nur Quak.'],
    big: ['Er kann noch nicht sprechen. Er sagt nur Quak, und das heißt alles Mögliche.'],
    school: ['Er kann noch nicht sprechen. Ehrlich gesagt sagen Frösche ihr Leben lang nur Quak.'],
  },
  nameHunch: { little: ['Den Namen kenne ich.'], middle: ['{baby} hieß er doch schon einmal.', 'Den Namen {baby} kenne ich schon.'] },
  playerHunch: ['Hieß er nicht schon einmal {baby}?', 'Den Namen {baby} kennen wir doch schon, oder nicht?'],
  nameAgain: { little: ['Die Namen kommen wieder.'], middle: ['Piko sagt immer wieder dieselben Namen.', 'Seine Namen kommen immer wieder.'] },
  playerAgain: ['Kommen seine Namen nicht immer wieder?', 'Sagst du nicht immer dieselben Namen?'],
  nameLast: { little: ['So hieß er.'], middle: ['So hieß er zuletzt.', 'So habe ich ihn zuletzt genannt.'] },
  nameOne: (name) => `${name}.`,
  nameSuspect: {
    little: ['Das ist ein Muster.'],
    middle: ['Ich glaube, die Namen kommen nach einem Muster.', 'Da steckt bestimmt ein Muster drin.'],
    big: ['Die Namen wiederholen sich. Ich glaube, da steckt ein Muster drin.'],
    school: ['Die Namen wiederholen sich in fester Reihenfolge. Das ist ein Muster.'],
  },
  playerSuspect: ['Kommen die Namen nach einem Muster?', 'Steckt da ein Muster drin?'],
  nameWatch: { little: ['Wir passen gut auf.'], middle: ['Beim nächsten Mal passen wir gut auf.', 'Mal sehen, wie er beim nächsten Mal heißt.'] },
  nameSeeIf: { little: ['Wir hören gut zu.'], middle: ['Mal sehen, ob die Namen wieder nach dem Muster kommen.', 'Mal sehen, wie Piko ihn heute nennt.'] },
  nameToday: ['Heute heißt er {baby}.'],
  namePattern: {
    AB: { little: ['Einmal {a}. Einmal {b}.'], middle: ['Einmal {a}, einmal {b}. So nenne ich ihn.'] },
    AAB: { little: ['Zweimal {a}. Dann {b}.'], middle: ['Zweimal {a}, dann einmal {b}. So nenne ich ihn.'] },
    ABB: { little: ['Einmal {a}. Zweimal {b}.'], middle: ['Einmal {a}, dann zweimal {b}. So nenne ich ihn.'] },
    ABC: { little: ['{a}, {b}, {c}. Immer so.'], middle: ['Erst {a}, dann {b}, dann {c}. Und wieder von vorn.'] },
  },
  nameMany: {
    little: ['Er heißt mal so, mal so.'],
    middle: ['Er heißt eben mal so und mal so.', 'Er hat eben mehrere Namen.'],
    big: ['Er heißt eben mal so und mal so. Das ist bei Fröschen ganz normal.'],
    school: ['Er hat eben mehrere Namen. Bei Fröschen weiß man das nie so genau.'],
  },
  nameCracked: { little: ['Wir kennen dein Muster, Piko.'], middle: ['Jetzt kennen wir dein Namens-Muster, Piko.'] },
  nameNew: {
    little: ['Dann heißt er jetzt anders.'],
    middle: ['Dann heißt er ab jetzt anders.'],
    big: ['Dann heißt er ab jetzt eben anders. Das wird kniffliger.'],
    school: ['Dann heißt er ab jetzt anders. Das wird schwerer herauszufinden.'],
  },
};
