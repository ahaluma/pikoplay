// Was die Freunde beim Picknick über den Saft sagen, auf Deutsch (pour-juice.js). Aus Eulentours Picknick
// (js/stationen/picknick/saetze.js: ankommen.*, decke.*, saft.*, P1.becher.*, aufraeumen.*, weiter.*), wo es
// dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel
// wie lines/juice-en.js.
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'de'); return w.charAt(0).toUpperCase() + w.slice(1); };
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const becher = (n) => (n === 1 ? 'einen Becher' : `${word(n, 'de')} Becher`);
// „bei dem Bären“ sagt man „beim Bären“.
const bei = (name) => `bei ${name.dat ?? name}`.replace(/^bei dem /, 'beim ');

export default {
  words: { things: 'Becher', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf der Decke', singular: { Becher: 'ein Becher' } },

  // ---------- Ankommen (Eulentour ankommen.*, decke.*, saft.*)
  arrive: [
    [['a', 'Hier ist ein schöner Platz.'], ['b?', 'Und das Gras ist so weich.'], ['p', 'Bleiben wir hier?'], ['a', 'Ja, hier bleiben wir.']],
    [['a', 'Schön ist es hier.'], ['p', 'Haben wir alle Platz?'], ['a', 'Ja, Platz genug.']],
    [['a', 'Heute ist es richtig warm.'], ['p', 'Darf ich mich neben dich stellen?'], ['a', 'Na klar.']],
  ],
  blanket: [
    [['a', 'Ich breite die Decke aus.'], ['b?', 'Ich halte die Ecke fest.']],
    [['p', 'Soll ich mit der Decke helfen?'], ['a', 'Danke. Jetzt liegt sie glatt.']],
  ],
  thirsty: [
    [['a', 'Wer hat Durst?'], ['b?', 'Ich habe Durst.'], ['p', 'Bekomme ich auch was zu trinken?'], ['a', 'Na klar.']],
    [['a', 'Ist das warm heute. Ich habe Durst.'], ['b?', 'Ich auch, bitte.']],
    [['p', 'Gibt es was zu trinken?'], ['a', 'Ja, ich habe auch Durst.']],
  ],
  broughtJuice: [
    [['a', 'Ich habe Apfelsaft dabei.'], ['b?', 'Den mag ich gern.'], ['p', 'Ist der Saft für uns?'], ['a', 'Ja, jeder bekommt einen Becher voll.']],
    [['a', 'Ich habe eine große Flasche Saft mitgebracht.'], ['p', 'Ist das Apfelsaft?'], ['a', 'Ja, Apfelsaft.']],
  ],
  broughtJuiceMine: [
    [['a', 'Du hast heute die Flasche dabei.'], ['p', 'Trinken wir jetzt den Saft?'], ['a', 'Oh ja, ich habe Durst.']],
    [['a', 'Was ist in deiner Flasche?'], ['p', 'Wer möchte Apfelsaft?'], ['a', 'Ich, bitte.']],
  ],

  // ---------- Die Becher (Eulentour P1.becher.*)
  getCups: (k) => `Ich hole ${becher(k)} aus dem Korb.`,
  cupsSay: (k) => `${cap(becher(k))}.`,
  cupEach: ['Jeder hat einen Becher.', 'Für jeden ein Becher.'],
  noCup: 'Ich habe noch keinen Becher.',
  youNoCup: 'Du hast noch keinen Becher.',
  weAre: (n) => `Wir sind ${word(n, 'de')}. Wir brauchen ${word(n, 'de')} Becher.`,
  oneMore: (k) => (k === 1 ? 'Ich hole noch einen.' : `Ich hole noch ${word(k, 'de')}.`),
  extraCups: (k) => (k === 1 ? 'Ein Becher ist zu viel. Der kommt zurück in den Korb.' : `${W(k)} Becher sind zu viel. Die kommen zurück in den Korb.`),

  // ---------- Einschenken, wer hat mehr (Eulentour saft.C2)
  iPour: ['Ich schenke den Saft ein.', 'Ich schenke allen ein.'],
  wideCupMine: ['Ich möchte den breiten Becher.', 'Ich nehme heute den breiten Becher.'],
  letUsLook: 'Wir schauen mal genau hin.',
  pourIntoSame: 'Ich gieße ihn in einen Becher wie deinen. Dann sieht man, wer mehr hat.',
  moreInYours: 'In deinem Becher ist mehr Saft.',
  moreInMine: 'In meinem Becher ist mehr Saft.',
  moreIn: (name) => `${cap(bei(name))} ist mehr Saft im Becher.`,
  iHaveMore: 'Ich habe mehr.',
  hasMore: (name) => `${cap(name)} hat mehr.`,
  iGiveYou: 'Das ist ungerecht. Ich gieße dir was von meinem rüber.',
  pourFromYours: 'Das ist ungerecht. Ich gieße was aus deinem Becher hier rüber.',
  sameNow: ['Jetzt haben alle gleich viel.', 'Jetzt ist es gerecht.'],

  // ---------- Umgießen, schmal und breit
  wantWide: ['Ich hätte gern den breiten Becher.', 'Darf ich den breiten Becher haben?'],
  wideAgain: ['Und jetzt gieße ich ihn wieder in den breiten Becher. Mal sehen.', 'Jetzt zurück in den breiten Becher. Mal sehen, wie hoch der Saft steht.'],
  // Only for screen readers: the cards show the cups, never a word.
  level: { lower: 'tiefer', same: 'gleich hoch', higher: 'höher' },
  levelSay: { lower: 'Tiefer als jetzt.', same: 'Gleich hoch wie jetzt.', higher: 'Höher als jetzt.' },
  lowerSame: 'Jetzt steht er tiefer. Aber es ist derselbe Saft.',
  giveYouWide: 'Hier, du bekommst den breiten Becher.',
  claimTaller: ['Mein Saft steht höher. Also habe ich mehr.', 'Schau, bei mir steht er höher. Ich habe mehr.'],
  pourBack: 'Ich gieße meinen wieder in einen schmalen Becher.',
  pourWideToo: 'Ich gieße ihn auch in einen breiten Becher.',
  sameHigh: 'Jetzt stehen beide gleich hoch. Es ist derselbe Saft.',
  agreeNarrow: 'Ach so. Mein Becher ist nur schmaler.',
  whyLower: 'Dein Becher ist breiter. Darum steht der Saft tiefer.',

  // ---------- Die Flasche für später
  forLater: ['Da ist noch Saft übrig. Den nehmen wir für später mit, für uns alle.', 'Der Rest ist für später, wenn wir wieder Durst haben.'],
  theBottle: 'Die Flasche.',
  theCup: 'Den Becher.',
  tryCup: 'Wir gießen ihn in den Becher.',
  cupFull: 'Der Becher ist voll, und in der Flasche ist noch Saft.',
  bottleHolds: 'In die Flasche passt mehr. Wir nehmen die Flasche.',
  bottleAlong: ['Ich mache die Flasche zu. Da passt mehr rein.', 'In die Flasche passt mehr. Die nehmen wir mit.'],

  // ---------- Trinken und aufräumen (Eulentour aufraeumen.*, weiter.*)
  cheers: ['Prost!', 'Zum Wohl!'],
  yummy: ['Das hat gutgetan.', 'Jetzt habe ich keinen Durst mehr.', 'Feiner Apfelsaft.'],
  tidy: [
    [['a', 'Jetzt räumen wir auf.'], ['b?', 'Die Becher kommen zurück in den Korb.']],
    [['a', 'Die Decke rolle ich ein.'], ['p', 'Wohin kommen die Becher?'], ['a', 'In den Korb.']],
  ],
  moveOn: [
    [['a', 'Lass uns weitergehen.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir schauen am Wegweiser nach.']],
    [['a', 'Das war ein schönes Picknick.'], ['p', 'Gehen wir weiter?'], ['a', 'Ja, komm.']],
  ],

  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
};
