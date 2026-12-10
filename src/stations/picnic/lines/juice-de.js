// Was die Freunde beim Picknick über den Saft sagen, auf Deutsch (pour-juice.js). Aus Eulentours Picknick
// (js/stationen/picknick/saetze.js: ankommen.*, decke.*, saft.*, P1.becher.*, aufraeumen.*, weiter.*), wo es
// dort einen Satz gibt, sonst auf Deutsch geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel
// wie lines/juice-en.js.
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'de'); return w.charAt(0).toUpperCase() + w.slice(1); };
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const becher = (n) => (n === 1 ? 'einen Becher' : `${word(n, 'de')} Becher`);

export default {
  words: { things: 'Becher', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf der Decke', singular: { Becher: 'ein Becher' } },

  // ---------- Die Becher (Eulentour P1.becher.*)
  getCups: (k) => `Ich hole ${becher(k)} aus dem Korb.`,
  cupsSay: (k) => `${cap(becher(k))}.`,
  noCup: 'Ich habe noch keinen Becher.',
  youNoCup: 'Du hast noch keinen Becher.',
  weAre: (n) => `Wir sind ${word(n, 'de')}. Wir brauchen ${word(n, 'de')} Becher.`,
  oneMore: (k) => (k === 1 ? 'Ich hole noch einen.' : `Ich hole noch ${word(k, 'de')}.`),

  // ---------- Einschenken, wer hat mehr (Eulentour saft.C2)
  iPour: ['Ich schenke den Saft ein.', 'Ich schenke allen ein.'],
  wideCupMine: ['Ich möchte den breiten Becher.', 'Ich nehme heute den breiten Becher.'],
  pourIntoSame: 'Ich gieße ihn in einen Becher wie deinen. Dann sieht man, wer mehr hat.',
  iHaveMore: 'Ich habe mehr.',
  hasMore: (name) => `${cap(name)} hat mehr.`,
  sameNow: ['Jetzt haben alle gleich viel.', 'Jetzt ist es gerecht.'],

  // ---------- Umgießen, schmal und breit
  wantWide: ['Ich hätte gern den breiten Becher.', 'Darf ich den breiten Becher haben?'],
  wideAgain: ['Und jetzt gieße ich ihn wieder in den breiten Becher. Mal sehen.', 'Jetzt zurück in den breiten Becher. Mal sehen, wie hoch der Saft steht.'],
  // Only for screen readers: the cards show the cups, never a word.
  level: { lower: 'tiefer', same: 'gleich hoch', higher: 'höher' },
  levelSay: { lower: 'Tiefer als jetzt.', same: 'Gleich hoch wie jetzt.', higher: 'Höher als jetzt.' },
  lowerSame: 'Jetzt steht er tiefer. Aber es ist derselbe Saft.',
  giveYouWide: 'Hier, du bekommst den breiten Becher.',
  pourBack: 'Ich gieße meinen wieder in einen schmalen Becher.',
  pourWideToo: 'Ich gieße ihn auch in einen breiten Becher.',
  sameHigh: 'Jetzt stehen beide gleich hoch. Es ist derselbe Saft.',

  // ---------- Piko als Lehrerin (plans/picnic-teacher-report.md, B)
  cupEach: ['Jeder kriegt einen Becher Saft.', 'Für jeden von uns einen Becher.'],
  getCupsFor: ['Ich hole die Becher aus dem Korb. Aber wie viele?', 'Ich hole die Becher. Wie viele brauche ich denn?'],
  cupLeft: (k) => (k === 1 ? 'Da ist ja ein Becher übrig.' : `Da sind ja ${word(k, 'de')} Becher übrig.`),
  cupsBack: (k) => (k === 1 ? 'Der kommt zurück in den Korb.' : 'Die kommen zurück in den Korb.'),
  cupsResult: (n) => `${W(n)} sind wir, ${becher(n)}.`,
  letMePour: ['Darf ich einschenken? Hoppla.', 'Ich schenke ein! Oh, hoppla.'],
  fairRule: ['Es soll gerecht sein. Aus dem Becher mit mehr gießen wir etwas rüber.', 'Das machen wir gerecht. Aus dem Becher mit mehr kommt etwas in den anderen.'],
  pourFrom: 'Dann gieße ich aus dem etwas rüber.',
  evenEmptier: (self) => (self ? 'Jetzt ist meiner ja noch leerer!' : 'Jetzt ist deiner ja noch leerer!'),
  lookCloser: 'Schauen wir zusammen hin?',
  pourEven: 'Ich gieße etwas rüber, dann ist es gleich.',
  bandThere: 'Da mache ich das Gummiband hin.',
  notAtBand: 'Der Saft kommt ja gar nicht bis zum Gummiband!',
  moveBand: 'Ich schiebe das Gummiband dahin, wo der Saft steht.',
  claimMore: ['Mein Saft steht höher. Also habe ich mehr. Dann bekommst du noch was aus der Flasche.', 'Schau, bei mir steht er höher. Ich habe mehr, also bekommst du noch was aus der Flasche.'],
  claimEqual: ['Bei mir steht er höher, aber dein Becher ist breiter. Wir haben gleich viel.', 'Meiner steht höher, aber deiner ist breiter. Wir haben beide gleich viel.'],
  moreForYou: 'Hier, noch was für dich.',
  nowYouMore: 'Ach, jetzt hast du mehr. Mein Becher war nur schmaler.',
  onlyThinner: 'Ach, mein Becher war nur schmaler.',
  backInBottle: 'Das gieße ich wieder zurück in die Flasche.',

  // ---------- Trinken und aufräumen (Eulentour aufraeumen.*, weiter.*)
  // Der kurze Rahmen
  arrive: ['Hier ist es perfekt. Ich habe Durst.', 'Schön ist es hier. Zeit für einen Schluck Saft.', 'Hier machen wir Pause. Wer hat Durst?'],
  unpack: ['Lass uns auspacken.', 'Jetzt packen wir aus.'],
  packUp: ['Lass uns einpacken.', 'Jetzt packen wir ein.'],
  goOn: ['Lass uns gehen.', 'Komm, wir gehen weiter.'],
  // Piko am Ende: „Drei Becher, gleich voll.“
  allSame: (n) => `${W(n)} Becher, gleich voll.`,
  cheers: ['Prost!', 'Zum Wohl!'],

  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
};
