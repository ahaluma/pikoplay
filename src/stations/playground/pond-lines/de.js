// Was die Freunde am Froschteich sagen, auf Deutsch. Aus Eulentours Froschteich (js/stationen/spielplatz/
// saetze.js: f.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen
// übersetzt. Dieselben Schlüssel wie pond-lines/en.js. Eine Seerose heißt nach ihrer Zahl: „die Fünf“.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const NAME = ['Null', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const blaetter = (n) => (n === 1 ? 'ein Blatt' : `${ZAHL[n]} Blätter`);

export default {
  words: { things: 'Seerosen', figure: 'Pip', place: 'auf dem Teich', singular: { Seerosen: 'eine Seerose', Blätter: 'ein Blatt', Sprünge: 'ein Sprung' } },
  things: { pads: 'Seerosen', hops: 'Sprünge' },
  numberSay: (n) => `${cap(ZAHL[n])}.`,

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

  // ---------- Immer ein Blatt weiter (Eulentour f.zaehlenMit, f.dann, f.ichAuf)
  weCountAlong: ['{baby} hüpft immer ein Blatt weiter. Wir zählen mit.', '{baby} hüpft Blatt für Blatt. Wir zählen mit.'],
  hopsOnto: (n) => `Er hüpft auf die ${NAME[n]}.`,
  after: (a, b) => `Nach der ${NAME[a]} kommt die ${NAME[b]}.`,

  // ---------- Wo ist die Vier (Eulentour f.wohin, f.hier, f.ichDa)
  whereTo: ['{baby} weiß nicht, wohin er hüpfen soll.', '{baby} schaut sich um. Wohin soll er hüpfen?'],
  thereIs: (n) => `Da ist die ${NAME[n]}.`,

  // ---------- Nach vorne (Eulentour f.blaetterVor)
  padsForward: (n) => `{baby}, hüpf ${blaetter(n)} nach vorne!`,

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
  notNext: 'Das war nicht die nächste Seerose.',
  // Pips Blümchen (einer mehr, einer weniger bis 10).
  flowerBehind: ['Oh, {baby} hat sein Blümchen verloren. Es liegt auf dem Blatt hinter ihm.', 'Schau, sein Blümchen ist runtergefallen. Jetzt liegt es auf dem Blatt hinter ihm, und er will es wiederhaben.'],
  flowerAhead: ['Schau, da schwimmt ein Blümchen auf das Blatt vor {baby}.', 'Ein Blümchen treibt zum Blatt vor {baby}. Das will er haben.'],
  noFlower: ['Hier ist das Blümchen aber nicht.', 'Wo ist denn das Blümchen? Hier nicht.'],
  gotFlower: ['{baby} hat sein Blümchen.', 'Geschafft! {baby} hält sein Blümchen.'],
  oneBack: (a, b) => `Eins zurück von der ${NAME[a]} ist die ${NAME[b]}.`,
  oneFurther: (a, b) => `Eins weiter von der ${NAME[a]} ist die ${NAME[b]}.`,
  isThis: (n) => `Ist das die ${NAME[n]}?`,
  foundResult: (n) => `Hier ist die ${NAME[n]}. {baby} sitzt auf der ${NAME[n]}.`,
  // Die Hilfe, wenn Pip noch nicht zu Hause ist: wie weit noch, dann Seerose für Seerose.
  howFar: ['Wie weit ist das noch?', 'Wie weit ist es denn noch bis nach Hause?'],
  padByPad: ['Zählen wir Seerose für Seerose? Du tippst, und ich zähle mit.', 'Komm, wir zählen Seerose für Seerose bis nach Hause.'],
  notHomeYet: 'Er ist ja noch nicht zu Hause.',
  intoWater: 'Platsch! {baby} ist ins Wasser gehüpft. Er klettert zurück auf seine Seerose.',
  hoppedPast: 'Hoppla, er ist vorbeigehüpft.',
  hoppedAlready: (m) => (m === 1 ? 'Einen Sprung hat er schon gemacht. Wir zählen weiter.' : `${cap(ZAHL[m])} Sprünge hat er schon gemacht. Wir zählen weiter.`),
  homeResult: (k) => (k === 1 ? 'Noch ein Sprung. {baby} ist zu Hause.' : `Noch ${ZAHL[k]} Sprünge. {baby} ist zu Hause.`),
};
