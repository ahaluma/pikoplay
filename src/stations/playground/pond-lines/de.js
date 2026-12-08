// Was die Freunde am Froschteich sagen, auf Deutsch. Aus Eulentours Froschteich (js/stationen/spielplatz/
// saetze.js: f.*), wo es dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen
// übersetzt. Dieselben Schlüssel wie pond-lines/en.js. Eine Seerose heißt nach ihrer Zahl: „die Fünf“.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const NAME = ['Null', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const spruenge = (n) => (n === 1 ? 'einen Sprung' : `${ZAHL[n]} Sprünge`);
const blaetter = (n) => (n === 1 ? 'ein Blatt' : `${ZAHL[n]} Blätter`);

export default {
  words: { things: 'Seerosen', figure: { nom: 'Pip', acc: 'Pip', dat: 'Pip' }, place: 'auf dem Teich', singular: { Seerosen: 'eine Seerose', Blätter: 'ein Blatt', Sprünge: 'ein Sprung' } },
  things: { pads: 'Seerosen', hops: 'Sprünge' },
  numberSay: (n) => `${cap(ZAHL[n])}.`,
  right: (ja) => (ja ? 'Ja, das stimmt.' : 'Hm, ich glaube nicht.'),

  // ---------- Ankommen (Eulentour f.ankommen.*, f.zuhause, f.zahlen, f.klein, f.helfen)
  arrive: [
    [['a', '{Hörst du|Hört ihr} das? Da quakt jemand.'], ['b?', 'Da sitzt ein ganz kleiner Frosch.'], ['p', 'Warum ist er so traurig?'], ['a', 'Ich glaube, er findet nicht nach Hause.']],
    [['a', '{Schau|Schaut}, ein Teich mit Seerosen.'], ['b?', 'Und da sitzt ein ganz kleiner Frosch.'], ['p', 'Hat er sich verirrt?'], ['a', 'Ich glaube schon. Er findet nicht nach Hause.']],
  ],
  livesThere: ['Das ist Pip. Er wohnt auf der großen Seerose. Da wartet seine Mama.', 'Er heißt Pip. Auf der großen Seerose wartet seine Mama.'],
  numbers: (h) => `Auf jeder Seerose steht eine Zahl. Sein Zuhause ist die ${NAME[h]}.`,
  small: ['Aber Pip ist noch klein. Er kennt die Zahlen noch nicht.', 'Pip ist erst seit ein paar Tagen ein Frosch. Er kennt die Zahlen noch nicht.'],
  help: ['Wir helfen dir, Pip.', 'Wir zeigen dir den Weg, Pip.'],

  // ---------- Hüpfen (Eulentour f.huepfAuf, f.fliege, f.schnapp)
  hopOnto: (n) => `Pip, hüpf auf die ${NAME[n]}!`,
  comeBack: (n) => `Pip, komm zurück auf die ${NAME[n]}!`,
  aFly: ['{Schau|Schaut}, eine Fliege.', 'Da kommt eine Fliege.'],
  snap: ['Schnapp! Pip hat die Fliege gefangen.', 'Schnapp! Die Fliege schmeckt Pip.'],

  // ---------- Jemand zählt mit (Eulentour f.ichZaehle, f.nochmalZaehlen)
  iCount: 'Ich zähle mit, wie Pip hüpft.',
  landedOn: (n) => `Jetzt sitzt er auf der ${NAME[n]}.`,
  countAgain: 'Ich zähle noch einmal.',
  sitsOn: (n) => `Er sitzt jetzt auf der ${NAME[n]}.`,

  // ---------- Immer ein Blatt weiter (Eulentour f.zaehlenMit, f.dann, f.ichAuf)
  weCountAlong: ['Pip hüpft immer ein Blatt weiter. Wir zählen mit.', 'Pip hüpft Blatt für Blatt. Wir zählen mit.'],
  hopsOnto: (n) => `Er hüpft auf die ${NAME[n]}.`,
  after: (a, b) => `Nach der ${NAME[a]} kommt die ${NAME[b]}.`,

  // ---------- Wo ist die Vier (Eulentour f.wohin, f.hier, f.ichDa)
  whereTo: ['Pip weiß nicht, wohin.', 'Pip schaut sich um. Wohin soll er hüpfen?'],
  thereIs: (n) => `Da ist die ${NAME[n]}.`,
  thisIs: (n) => `Das ist die ${NAME[n]}.`,
  hereIs: (n) => `Hier ist die ${NAME[n]}.`,

  // ---------- Das Blatt (Eulentour f.wind, f.laub, f.unterIst)
  wind: ['Der Wind weht ein Blatt auf den Teich.', 'Huiii! Ein Blatt fliegt auf den Teich.'],
  onANumber: ['Das Blatt liegt auf einer Zahl.', 'Jetzt deckt das Blatt eine Zahl zu.'],
  underIs: (n) => `Unter dem Blatt ist die ${NAME[n]}.`,

  // ---------- Größer (Eulentour f.vorne, f.istGroesser, f.istKleiner)
  fliesAhead: ['Vorne summen Fliegen. Pip will nach vorne.', 'Weiter vorne sind Fliegen. Da will Pip hin.'],
  isBigger: (a, b) => `Die ${NAME[a]} ist größer als die ${NAME[b]}.`,
  isSmaller: (a, b) => `Die ${NAME[a]} ist kleiner als die ${NAME[b]}.`,

  // ---------- Nach vorne und zurück (Eulentour f.blaetterVor, f.blaetterZurueck, f.hintenFliege, f.ichLandet)
  padsForward: (n) => `Pip, hüpf ${blaetter(n)} nach vorne!`,
  padsBack: (n) => `Pip, hüpf ${blaetter(n)} zurück!`,
  flyBehind: ['Hinter Pip summt eine Fliege.', 'Hör mal, hinter Pip summt eine Fliege.'],
  landsOn: (n) => `Er landet auf der ${NAME[n]}.`,

  // ---------- Die Fliege (Eulentour f.fliegeSitzt, f.ichBrauche, f.waren)
  flySits: (n) => `Die Fliege sitzt auf der ${NAME[n]}.`,
  needsHops: (n) => `Er braucht ${spruenge(n)}.`,
  notThereYet: 'Er ist noch nicht da. Er hüpft weiter.',
  tooFar: 'Hoppla, das war zu weit. Er hüpft zurück.',
  thatWere: (n) => (n === 1 ? 'Das war ein Sprung.' : `Das waren ${ZAHL[n]} Sprünge.`),

  // ---------- Müde (Eulentour f.muede, f.fehlt)
  tired: ['Pip ist schon ein bisschen müde.', 'Pip ist vom vielen Hüpfen müde.'],
  missingHops: (n) => (n === 1 ? 'Es fehlt noch ein Sprung.' : `Es fehlen noch ${ZAHL[n]} Sprünge.`),
  hopHome: 'Und jetzt hüpf nach Hause, Pip!',

  // ---------- Zu Hause und platsch (Eulentour f.daheim, f.danke, f.abtauchen, f.dreiZweiEins, f.platsch)
  home: ['Pip ist zu Hause. Seine Mama freut sich.', 'Pip ist wieder bei seiner Mama.'],
  thanks: ['Er quakt ganz fröhlich. Das heißt bestimmt Danke.', 'Quak, quak! Das heißt bestimmt Danke.'],
  dive: 'Pip und seine Mama springen jetzt ins Wasser.',
  countdown: 'Drei, zwei, eins!',
  splash: 'Platsch! Weg sind sie.',
  moveOn: [
    [['a', 'Tschüss, kleiner Frosch.'], ['p', 'Gehen wir zurück?'], ['a', 'Ja. {Komm|Kommt}, wir gehen zurück zur Brücke.']],
    [['a', 'Jetzt ist er wieder bei seiner Mama.'], ['b?', 'Tschüss, Pip!'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Zurück zur Brücke.']],
  ],
};
