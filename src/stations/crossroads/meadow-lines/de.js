// Was die Freunde auf der Wiese sagen, auf Deutsch. Wo Eulentour einen Satz hat, steht er hier
// (inhalt/modell/gelegenheiten.js: „Schau mal, Schafe!“, „Die Kühe sind heute …“; der Teich: „Hör mal, da kommen
// noch …“, „Ein paar schlagen schon mit den Flügeln.“, „Jetzt fliegen sie weiter.“); sonst auf Deutsch
// geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel wie meadow-lines/en.js.
import { word } from '../../../play/visit.js';

const w = (n) => word(n, 'de');
const W = (n) => { const x = w(n); return x.charAt(0).toUpperCase() + x.slice(1); };
// Ein Schaf, eine Kuh, eine Elster: das Wort für eins hängt vom Tier ab.
const ONE = { sheep: 'ein Schaf', cows: 'eine Kuh', magpies: 'eine Elster' };
const EINS = { sheep: 'eins', cows: 'eine', magpies: 'eine' };
const Eins = (kind) => (EINS[kind] === 'eins' ? 'Eins' : 'Eine');
const MANY = { sheep: 'Schafe', cows: 'Kühe', magpies: 'Elstern' };
const PLACE = { sheep: 'hinter dem Stall', cows: 'hinter dem Stall', magpies: 'im Baum' };
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export default {
  words: { things: 'Tiere', singular: { Schafe: 'ein Schaf', Kühe: 'eine Kuh', Elstern: 'eine Elster' }, figure: { nom: 'die Tiere', acc: 'die Tiere', dat: 'den Tieren' }, place: 'auf der Wiese' },
  things: MANY,
  hideout: PLACE,

  // ---------- Was jemand zur Zahl sagt
  are: (n, kind) => (n === 1 ? `${cap(ONE[kind])}.` : `${W(n)} ${MANY[kind]}.`),
  now: (n, kind) => (n === 1 ? `Jetzt ist es ${EINS[kind]}.` : `Jetzt sind es ${w(n)}.`),
  left: (n, kind) => (n === 1 ? `${Eins(kind)} ist übrig.` : `${W(n)} sind übrig.`),
  hidden: (n, kind) => (n === 1 ? `${Eins(kind)} war ${PLACE[kind]}.` : `${W(n)} waren ${PLACE[kind]}.`),
  came: (n, kind) => (n === 1 ? `${Eins(kind)} ist dazugekommen.` : `${W(n)} sind dazugekommen.`),
  then: (n, kind) => (n === 1 ? `Dann ist es ${EINS[kind]}.` : `Dann sind es ${w(n)}.`),
  thenLeft: (n, kind) => (n === 1 ? `Dann ist ${EINS[kind]} übrig.` : `Dann sind ${w(n)} übrig.`),
  before: (m, kind) => (m === 1 ? `Vorhin war es ${EINS[kind]}.` : `Vorhin waren es ${w(m)}.`),
  claimNow: (n, kind) => (n === 1 ? `Ich glaube, jetzt ist es nur noch ${EINS[kind]}.` : `Ich glaube, jetzt sind es ${w(n)}.`),
  claimLeft: (n, kind) => (n === 1 ? `Ich glaube, ${EINS[kind]} ist übrig.` : `Ich glaube, ${w(n)} sind übrig.`),
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Nein, das stimmt nicht.'),
  skipped: ['Da habe ich eins ausgelassen.', 'Ich habe eins übersprungen.'],
  tooMany: (k, kind) => (kind === 'magpies'
    ? (k === 1 ? 'Eine fliegt wieder weg.' : `${W(k)} fliegen wieder weg.`)
    : (k === 1 ? `${Eins(kind)} geht wieder in den Stall.` : `${W(k)} gehen wieder in den Stall.`)),
  stillWaiting: (k, kind) => (kind === 'magpies'
    ? (k === 1 ? 'Eine kommt noch geflogen.' : `${W(k)} kommen noch geflogen.`)
    : (k === 1 ? `${Eins(kind)} wartet noch an der Tür.` : `${W(k)} warten noch an der Tür.`)),

  // ---------- Die Geschichte um die Mathe
  arrive: {
    sheep: [
      [['a', '{Schau|Schaut} mal, Schafe!'], ['p', 'Können wir ein bisschen zuschauen?'], ['b?', 'Ja, komm, wir gehen an den Zaun.']],
      [['a', 'Die Schafe sind heute auf der Wiese.'], ['p', 'Darf ich sie streicheln?'], ['a', 'Vielleicht kommt eins an den Zaun.']],
      [['p', 'Was ist da auf der Wiese?'], ['a', 'Schafe! Die schauen wir uns an, bevor wir losgehen.']],
    ],
    cows: [
      [['a', 'Die Kühe sind heute auf der Wiese.'], ['p', 'Können wir ein bisschen zuschauen?'], ['b?', 'Ja, die sind so gemütlich.']],
      [['a', '{Schau|Schaut} mal, Kühe!'], ['p', 'Fressen die Gras?'], ['a', 'Den ganzen Tag.']],
      [['p', 'Was ist das Große da drüben?'], ['a', 'Eine Kuh! Heute stehen Kühe auf der Wiese.']],
    ],
    magpies: [
      [['a', '{Schau|Schaut} mal, Elstern!'], ['p', 'Sind die schwarz und weiß?'], ['b?', 'Ja, und sie haben einen langen Schwanz.']],
      [['a', '{Hör|Hört} mal, die Elstern schackern.'], ['p', 'Wo sind sie denn?'], ['a', 'Da, auf der Wiese.']],
      [['p', 'Was sind das für Vögel auf der Wiese?'], ['a', 'Elstern. Die hüpfen den ganzen Tag herum.']],
    ],
  },
  brought: {
    sheep: ['Ich habe einen Apfel für die Schafe dabei.', 'Hier ist ein Apfel. Schafe mögen Äpfel.'],
    cows: ['Ich habe einen Apfel für die Kühe dabei.', 'Hier ist ein Apfel. Kühe mögen Äpfel.'],
    magpies: ['Ich habe einen glänzenden Deckel dabei. Elstern lieben Glitzerzeug.', 'Ich habe etwas Glitzerndes mit. Elstern sind neugierig.'],
  },
  broughtMine: {
    sheep: [[['p', 'Soll ich ihnen meinen Apfel geben?'], ['a', 'Ja, leg ihn auf den Zaun.']], [['p', 'Mögen Schafe Äpfel?'], ['a', 'Sehr gern. Gut, dass du einen dabeihast.']]],
    cows: [[['p', 'Soll ich ihnen meinen Apfel geben?'], ['a', 'Ja, leg ihn auf den Zaun.']], [['p', 'Mögen Kühe Äpfel?'], ['a', 'Sehr gern. Gut, dass du einen dabeihast.']]],
    magpies: [[['p', 'Mögen Elstern meinen glänzenden Deckel?'], ['a', 'Elstern lieben Glitzerzeug.']], [['p', 'Kommen die Elstern und schauen sich meinen Deckel an?'], ['a', 'Bestimmt. Elstern sind neugierig.']]],
  },
  whyCount: {
    sheep: { little: ['Hallo, Schafe!', 'Sind alle da?'], middle: ['Ich sage jedem Schaf Guten Morgen.', 'Sind alle Schafe aus dem Stall?'], big: ['Ich möchte jedem einzelnen Schaf Guten Morgen sagen.', 'Mal sehen, ob alle Schafe aus dem Stall sind.'] },
    cows: { little: ['Hallo, Kühe!', 'Sind alle da?'], middle: ['Ich sage jeder Kuh Guten Morgen.', 'Sind alle Kühe aus dem Stall?'], big: ['Ich möchte jeder einzelnen Kuh Guten Morgen sagen.', 'Mal sehen, ob alle Kühe aus dem Stall sind.'] },
    magpies: { little: ['Hallo, Elstern!', 'So viele Vögel.'], middle: ['Mal sehen, wie viele zum Deckel gekommen sind.', 'Ich will wissen, wie viele Elstern da sind.'], big: ['Mal sehen, wie viele Elstern sich den glänzenden Deckel anschauen.', 'Elstern kommen in kleinen Gruppen. Wie viele es wohl sind?'] },
  },
  lookUp: { little: ['{Schau|Schaut} hoch!', 'Vögel!'], middle: ['{Schau|Schaut} schnell nach oben!', 'Da fliegt was vorbei.'], big: ['{Schau|Schaut} schnell nach oben! Da fliegt was Schwarz-Weißes vorbei.', '{Hör|Hört} mal, Flügel. Da fliegt was vorbei.'] },
  inTheTree: ['Weg sind sie! In den Baum.', 'Die verstecken sich im Laub.'],
  inTheTreeOne: ['Weg ist sie! In den Baum.', 'Die versteckt sich im Laub.'],
  flyOn: ['Jetzt fliegen sie weiter.', 'Und schon sind sie wieder weg.'],
  flyOnOne: ['Jetzt fliegt sie weiter.', 'Und schon ist sie wieder weg.'],
  oneComing: {
    sheep: ['{Schau|Schaut}, da steht noch ein Schaf in der Tür.', 'Da kommt noch eins aus dem Stall.'],
    cows: ['{Schau|Schaut}, da steht noch eine Kuh in der Tür.', 'Da kommt noch eine aus dem Stall.'],
    magpies: ['{Hör|Hört} mal, da kommt noch eine Elster.', 'Da kommt noch eine angeflogen.'],
  },
  severalComing: {
    sheep: ['{Schau|Schaut}, da stehen noch mehr Schafe in der Tür!', 'Da wollen noch ein paar raus.'],
    cows: ['{Schau|Schaut}, da stehen noch mehr Kühe in der Tür!', 'Da wollen noch ein paar raus.'],
    magpies: ['{Hör|Hört} mal, da kommen noch Elstern.', 'Da kommen noch ein paar angeflogen.'],
  },
  hereTheyCome: {
    sheep: ['Da kommen sie.', 'Raus aufs Gras.'],
    cows: ['Da kommen sie.', 'Ganz gemütlich aufs Gras.'],
    magpies: ['Da kommen sie.', 'Und runter auf die Wiese.'],
  },
  oneGoing: {
    sheep: ['Das Schaf da geht zum Stall.', 'Eins will wieder rein.'],
    cows: ['Die Kuh da geht zum Stall.', 'Eine will wieder rein.'],
    magpies: ['Eine schlägt schon mit den Flügeln.', 'Eine will gleich los.'],
  },
  severalGoing: {
    sheep: ['Ein paar gehen zum Stall.', 'Ein paar wollen wieder rein.'],
    cows: ['Ein paar gehen zum Stall.', 'Ein paar wollen wieder rein.'],
    magpies: ['Ein paar schlagen schon mit den Flügeln.', 'Ein paar wollen gleich los.'],
  },
  bye: {
    sheep: ['Tschüss, Schafe!', 'Ab in den Stall.'],
    cows: ['Tschüss, Kühe!', 'Ab in den Stall.'],
    magpies: ['Tschüss, Elstern!', 'Und weg sind sie.'],
  },
  someHide: {
    sheep: ['Ein paar gehen um den Stall herum.', '{Schau|Schaut}, ein paar laufen um den Stall herum.'],
    cows: ['Ein paar gehen um den Stall herum.', '{Schau|Schaut}, ein paar laufen um den Stall herum.'],
    magpies: ['Ein paar hüpfen in den Baum.', '{Schau|Schaut}, ein paar fliegen hoch in den Baum.'],
  },
  oneHides: {
    sheep: ['Eins geht um den Stall herum.', '{Schau|Schaut}, eins läuft um den Stall herum.'],
    cows: ['Eine geht um den Stall herum.', '{Schau|Schaut}, eine läuft um den Stall herum.'],
    magpies: ['Eine hüpft in den Baum.', '{Schau|Schaut}, eine fliegt hoch in den Baum.'],
  },
  whereAreThey: ['Jetzt sehe ich nicht mehr alle.', 'Jetzt sind nicht mehr alle zu sehen.'],
  comeOut: {
    sheep: ['Da kommen sie wieder.', 'Jetzt kommen sie wieder raus.'],
    cows: ['Da kommen sie wieder.', 'Jetzt kommen sie wieder raus.'],
    magpies: ['Da kommen sie wieder.', 'Jetzt hüpfen sie wieder runter.'],
  },
  comesOut: {
    sheep: ['Da kommt es wieder.', 'Jetzt kommt es wieder raus.'],
    cows: ['Da kommt sie wieder.', 'Jetzt kommt sie wieder raus.'],
    magpies: ['Da kommt sie wieder.', 'Jetzt hüpft sie wieder runter.'],
  },
  lookAtSignpost: ['Wohin gehen wir heute? Gehen wir mal rüber zum Wegweiser.', 'Wir gehen kurz rüber zum Wegweiser.'],
  moreNow: ['{Schau|Schaut} mal, auf der Wiese hat sich was getan!', 'Ist auf der Wiese was passiert?'],
  goodbye: {
    sheep: [[['a', 'Tschüss, Schafe!'], ['p', 'Kommen wir morgen wieder?'], ['b?', 'Klar.']], [['a', 'Jetzt gehen wir los.'], ['b?', 'Tschüss, Schafe!']]],
    cows: [[['a', 'Tschüss, Kühe!'], ['p', 'Kommen wir morgen wieder?'], ['b?', 'Klar.']], [['a', 'Jetzt gehen wir los.'], ['b?', 'Tschüss, Kühe!']]],
    magpies: [[['a', 'Tschüss, Elstern!'], ['p', 'Kommen wir morgen wieder?'], ['b?', 'Klar.']], [['a', 'Jetzt gehen wir los.'], ['b?', 'Tschüss, Elstern!']]],
  },
};
