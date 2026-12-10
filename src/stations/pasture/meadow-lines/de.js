// Was die Freunde auf der Wiese sagen, auf Deutsch. Wo Eulentour einen Satz hat, steht er hier
// (inhalt/modell/gelegenheiten.js: „Schau mal, Schafe!“, „Die Kühe sind heute …“; der Teich: „Hör mal, da kommen
// noch …“, „Ein paar schlagen schon mit den Flügeln.“, „Jetzt fliegen sie weiter.“); sonst auf Deutsch
// geschrieben, nicht aus dem Englischen übersetzt. Dieselben Schlüssel wie meadow-lines/en.js.
import { word } from '../../../play/visit.js';

const w = (n) => word(n, 'de');
const W = (n) => { const x = w(n); return x.charAt(0).toUpperCase() + x.slice(1); };
// Ein Schaf, eine Kuh, eine Amsel: das Wort für eins hängt vom Tier ab.
const ONE = { sheep: 'ein Schaf', cows: 'eine Kuh', blackbirds: 'eine Amsel' };
const EINS = { sheep: 'eins', cows: 'eine', blackbirds: 'eine' };
const Eins = (kind) => (EINS[kind] === 'eins' ? 'Eins' : 'Eine');
const MANY = { sheep: 'Schafe', cows: 'Kühe', blackbirds: 'Amseln' };
const PLACE = { sheep: 'hinter dem Stall', cows: 'hinter dem Stall', blackbirds: 'im Baum' };
// Wo das Futter liegt: auf dem Zaun, oder am Stall und unter dem Baum für die, die sich versteckt hatten.
const LYING = { fence: 'auf dem Zaun', shed: 'am Stall', tree: 'unter dem Baum' };
// Eins hier, eine hier: die Zahl allein, passend zum Tier.
const Alone = (n, kind) => (n === 1 ? Eins(kind) : W(n));
const alone = (n, kind) => (n === 1 ? EINS[kind] : w(n));
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

// One piece of the apple, or one berry on a blackbird day.
const food = (n, kind) => (kind === 'blackbirds' ? (n === 1 ? 'eine Beere' : `${w(n)} Beeren`) : (n === 1 ? 'ein Stück' : `${w(n)} Stücke`));

export default {
  words: { things: 'Tiere', singular: { Schafe: 'ein Schaf', Kühe: 'eine Kuh', Amseln: 'eine Amsel' }, figure: { nom: 'die Tiere', acc: 'die Tiere', dat: 'den Tieren' }, place: 'auf der Wiese' },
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
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  tooMany: (k, kind) => (kind === 'blackbirds'
    ? (k === 1 ? 'Eine fliegt wieder weg.' : `${W(k)} fliegen wieder weg.`)
    : (k === 1 ? `${Eins(kind)} geht wieder in den Stall.` : `${W(k)} gehen wieder in den Stall.`)),
  stillWaiting: (k, kind) => (kind === 'blackbirds'
    ? (k === 1 ? 'Eine kommt noch geflogen.' : `${W(k)} kommen noch geflogen.`)
    : (k === 1 ? `${Eins(kind)} wartet noch an der Tür.` : `${W(k)} warten noch an der Tür.`)),

  // ---------- Die Geschichte um die Mathe
  arrive: {
    sheep: [
      [['a', '{Schau|Schaut} mal, Schafe!'], ['p', 'Können wir ein bisschen zuschauen?'], ['b?', 'Ja, komm, wir gehen an den Zaun.']],
      [['a', 'Die Schafe sind heute auf der Wiese.'], ['p', 'Darf ich sie streicheln?'], ['a', 'Vielleicht kommt eins an den Zaun.']],
      [['p', 'Was ist da auf der Wiese?'], ['a', 'Schafe! Die schauen wir uns an.']],
    ],
    cows: [
      [['a', 'Die Kühe sind heute auf der Wiese.'], ['p', 'Können wir ein bisschen zuschauen?'], ['b?', 'Ja, die sind so gemütlich.']],
      [['a', '{Schau|Schaut} mal, Kühe!'], ['p', 'Fressen die Gras?'], ['a', 'Den ganzen Tag.']],
      [['p', 'Was ist das Große da drüben?'], ['a', 'Eine Kuh! Heute stehen Kühe auf der Wiese.']],
    ],
    blackbirds: [
      [['a', '{Schau|Schaut} mal, Amseln!'], ['p', 'Sind die ganz schwarz?'], ['b?', 'Ja, und sie haben einen gelben Schnabel.']],
      [['a', '{Hör|Hört} mal, wie die Amseln singen.'], ['p', 'Wo sind sie denn?'], ['a', 'Da, auf der Wiese.']],
      [['p', 'Was sind das für Vögel auf der Wiese?'], ['a', 'Amseln. Die hüpfen herum und suchen Würmer.']],
    ],
  },
  brought: {
    sheep: ['Ich habe einen Apfel für die Schafe dabei.', 'Hier ist ein Apfel. Schafe mögen Äpfel.'],
    cows: ['Ich habe einen Apfel für die Kühe dabei.', 'Hier ist ein Apfel. Kühe mögen Äpfel.'],
    blackbirds: ['Ich habe Heidelbeeren dabei. Die mögen Amseln besonders gern.', 'Ich habe ein paar Beeren für die Vögel mit.'],
  },
  broughtMine: {
    sheep: [[['p', 'Soll ich ihnen meinen Apfel geben?'], ['a', 'Ja, leg ihn auf den Zaun.']], [['p', 'Mögen Schafe Äpfel?'], ['a', 'Sehr gern. Gut, dass du einen dabeihast.']]],
    cows: [[['p', 'Soll ich ihnen meinen Apfel geben?'], ['a', 'Ja, leg ihn auf den Zaun.']], [['p', 'Mögen Kühe Äpfel?'], ['a', 'Sehr gern. Gut, dass du einen dabeihast.']]],
    blackbirds: [[['p', 'Mögen Amseln meine Heidelbeeren?'], ['a', 'Und wie! Amseln naschen gern Beeren.']], [['p', 'Kommen die Amseln zu meinen Beeren?'], ['a', 'Bestimmt. Beeren mögen sie sehr.']]],
  },
  severalComing: {
    sheep: ['{Schau|Schaut}, da stehen noch mehr Schafe in der Tür!', 'Da wollen noch ein paar raus.'],
    cows: ['{Schau|Schaut}, da stehen noch mehr Kühe in der Tür!', 'Da wollen noch ein paar raus.'],
    blackbirds: ['{Hör|Hört} mal, da kommen noch Amseln.', 'Da kommen noch ein paar angeflogen.'],
  },
  hereTheyCome: {
    sheep: ['Da kommen sie.', 'Raus aufs Gras.'],
    cows: ['Da kommen sie.', 'Ganz gemütlich aufs Gras.'],
    blackbirds: ['Da kommen sie.', 'Und runter auf die Wiese.'],
  },
  oneGoing: {
    sheep: ['Das Schaf da geht zum Stall.', 'Eins will wieder rein.'],
    cows: ['Die Kuh da geht zum Stall.', 'Eine will wieder rein.'],
    blackbirds: ['Eine schlägt schon mit den Flügeln.', 'Eine will gleich los.'],
  },
  severalGoing: {
    sheep: ['Ein paar gehen zum Stall.', 'Ein paar wollen wieder rein.'],
    cows: ['Ein paar gehen zum Stall.', 'Ein paar wollen wieder rein.'],
    blackbirds: ['Ein paar schlagen schon mit den Flügeln.', 'Ein paar wollen gleich los.'],
  },
  bye: {
    sheep: ['Ab in den Stall.', 'Rein mit euch, ihr Schafe.'],
    cows: ['Ab in den Stall.', 'Rein mit euch, ihr Kühe.'],
    blackbirds: ['Und weg sind sie.', 'Fliegt schön!'],
  },
  someHide: {
    sheep: ['Ein paar gehen um den Stall herum.', '{Schau|Schaut}, ein paar laufen um den Stall herum.'],
    cows: ['Ein paar gehen um den Stall herum.', '{Schau|Schaut}, ein paar laufen um den Stall herum.'],
    blackbirds: ['Ein paar hüpfen in den Baum.', '{Schau|Schaut}, ein paar fliegen hoch in den Baum.'],
  },
  oneHides: {
    sheep: ['Eins geht um den Stall herum.', '{Schau|Schaut}, eins läuft um den Stall herum.'],
    cows: ['Eine geht um den Stall herum.', '{Schau|Schaut}, eine läuft um den Stall herum.'],
    blackbirds: ['Eine hüpft in den Baum.', '{Schau|Schaut}, eine fliegt hoch in den Baum.'],
  },
  comeOut: {
    sheep: ['Da kommen sie wieder.', 'Jetzt kommen sie wieder raus.'],
    cows: ['Da kommen sie wieder.', 'Jetzt kommen sie wieder raus.'],
    blackbirds: ['Da kommen sie wieder.', 'Jetzt hüpfen sie wieder runter.'],
  },
  comesOut: {
    sheep: ['Da kommt es wieder.', 'Jetzt kommt es wieder raus.'],
    cows: ['Da kommt sie wieder.', 'Jetzt kommt sie wieder raus.'],
    blackbirds: ['Da kommt sie wieder.', 'Jetzt hüpft sie wieder runter.'],
  },
  goodbye: {
    sheep: [[['a', 'Tschüss, Schafe!'], ['p', 'Kommen wir morgen wieder?'], ['b?', 'Klar.']], [['a', 'Jetzt gehen wir los.'], ['b?', 'Tschüss, Schafe!']]],
    cows: [[['a', 'Tschüss, Kühe!'], ['p', 'Kommen wir morgen wieder?'], ['b?', 'Klar.']], [['a', 'Jetzt gehen wir los.'], ['b?', 'Tschüss, Kühe!']]],
    blackbirds: [[['a', 'Tschüss, Amseln!'], ['p', 'Kommen wir morgen wieder?'], ['b?', 'Klar.']], [['a', 'Jetzt gehen wir los.'], ['b?', 'Tschüss, Amseln!']]],
  },
  // ---------- Der Bauer lässt noch welche heraus (die Hauptaufgabe seit 10. Dezember 2026, N16): Heute Abend holt
  // der Bauer alle wieder in den Stall und muss wissen, wie viele draußen sind. Kreidestriche an der Stallwand.
  farmerEvening: {
    sheep: ['{hello} Heute Abend hole ich alle Schafe wieder in den Stall. Da muss ich wissen, wie viele draußen sind.', '{hello} Am Abend kommen alle wieder rein. Darum muss ich wissen, wie viele draußen sind.'],
    cows: ['{hello} Heute Abend hole ich alle Kühe wieder in den Stall. Da muss ich wissen, wie viele draußen sind.', '{hello} Am Abend kommen alle wieder rein. Darum muss ich wissen, wie viele draußen sind.'],
    blackbirds: ['{hello} Heute ist Vogelzählung. Ich schreibe auf, wie viele Amseln auf meiner Wiese sind.', '{hello} Ich zähle heute die Vögel, für die Vogelzählung.'],
  },
  letsOut: (k, kind) => (kind === 'blackbirds'
    ? (k === 1 ? 'Da kommt noch eine Amsel angeflogen.' : `Da kommen noch ${w(k)} Amseln angeflogen.`)
    : (k === 1 ? `Der Bauer lässt noch ${ONE[kind]} heraus.` : `Der Bauer lässt noch ${w(k)} ${MANY[kind]} heraus.`)),
  chalkIt: ['Ich mache für jedes einen Kreidestrich an den Stall.', 'Ich schreibe es mit Kreide an die Stallwand.'],
  chalked: ['So.', 'Fertig.'],
  evening: ['Es wird spät. Die {things} kommen jetzt in den Stall.', 'Schon Abend. Die {things} gehen zurück in den Stall.'],
  myLines: ['Meine Striche sagen, wie viele draußen sind. Jeder fünfte geht quer.', 'Schau dir meine Kreidestriche an. Jeder fünfte Strich geht quer über die vier davor.'],
  claimLines: ['Ich kann die Striche lesen: {k}.', 'Ganz leicht, das sind {k} Striche.'],
  rightLines: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  closeAfter: ['Dann mache ich die Tür nach {k} zu.', 'Ich schließe die Tür, wenn {k} drin sind.'],
  stillOutside: (k) => (k === 1 ? 'Oh, eins ist noch draußen!' : `Oh, ${w(k)} sind noch draußen!`),
  nobodyElse: ['Die Tür ist noch offen, und keiner kommt mehr.', 'Hm, die Tür ist offen, aber draußen ist keiner mehr.'],
  oopsAcross: ['Oh, die Striche quer hab ich nicht gezählt.', 'Hoppla, die Querstriche hab ich vergessen.'],
  openAgain: ['Ich mache die Tür noch mal auf.', 'Rein mit euch, ihr anderen.'],
  wipeAll: ['Und die Striche wische ich weg, für morgen.', 'Die Striche kommen weg, für morgen.'],
  linesSay: (n) => `${W(n)} Striche.`,
  tallyResult: (n, kind) => `${W(n)} Striche, ${w(n)} ${MANY[kind]}. Alle sind drin.`,
  claimThen: (n, kind) => (n === 1 ? `Dann ist es ${EINS[kind] === 'eins' ? 'eins' : 'eine'}.` : `Dann sind es ${w(n)}.`),
  noticeMore: (kind) => [`Da sind ja mehr ${MANY[kind]} als Striche!`, `Die Striche reichen nicht für alle ${MANY[kind]}.`],
  noticeFewer: (kind) => [`Da sind ja mehr Striche als ${MANY[kind]}!`, `Da sind zu viele Striche für die ${MANY[kind]}.`],
  wipe: ['Ich wische es weg und schreibe es neu.', 'Weg damit. Ich schreibe es noch mal.'],
  hintPicture: ['Das kann ich mir nicht vorstellen.', 'Das krieg ich im Kopf nicht hin.'],
  letOutResult: (m, k, kind) => `${m === 1 ? `${cap(ONE[kind])} war` : `${W(m)} waren`} draußen, ${k === 1 ? EINS[kind] : w(k)} ${k === 1 ? 'ist' : 'sind'} ${kind === 'blackbirds' ? 'dazugeflogen' : 'dazugekommen'}. ${W(m + k)} ${MANY[kind]}.`,
  leftResult: (n, k, kind) => `${n === 1 ? `${cap(ONE[kind])} war` : `${W(n)} waren`} da, ${k === 1 ? EINS[kind] : w(k)} ${k === 1 ? 'ist' : 'sind'} ${kind === 'blackbirds' ? 'weggeflogen' : 'hineingegangen'}. ${n - k === 1 ? `${Eins(kind)} ist` : `${W(n - k)} sind`} übrig.`,
  appleFor: {
    sheep: ['Und der Apfel ist für die Schafe.', 'Die Schafe kriegen unseren Apfel.'],
    cows: ['Und der Apfel ist für die Kühe.', 'Die Kühe kriegen unseren Apfel.'],
    blackbirds: ['Und die Beeren sind für die Amseln.', 'Die Amseln kriegen unsere Beeren.'],
  },
  changeLines: ['Dann muss ich meine Striche ändern.', 'Jetzt stimmen meine Kreidestriche nicht mehr.'],
  farmerThanks: ['Danke! Jetzt weiß ich es.', 'Danke, das hilft mir sehr.'],

  // ---------- Futter für die Versteckten (Sind alle da?, 5b): für jedes Tier ein Stück, eine Beere.
  putOut: (n, kind) => `Dann lege ich ${food(n, kind)} hin.`,
  comeEat: {
    sheep: ['Kommt, Schafe, es gibt Apfel!', 'Hier, Schafe, für euch!'],
    cows: ['Kommt, Kühe, es gibt Apfel!', 'Hier, Kühe, für euch!'],
    blackbirds: ['Hier, Amseln, für euch!', 'Kommt, es gibt Beeren!'],
  },
  noticeWaiting: (k, kind) => (k === 1
    ? { sheep: 'Das Schaf da hat noch nichts!', cows: 'Die Kuh da hat noch nichts!', blackbirds: 'Die Amsel da hat noch keine Beere!' }[kind]
    : `${W(k)} ${MANY[kind]} haben noch ${kind === 'blackbirds' ? 'keine Beere' : 'nichts'}!`),
  noticeLeft: (k, kind, at = 'fence') => (k === 1 ? `Da liegt ja noch ${food(1, kind)} ${LYING[at]}.` : `Da liegen ja noch ${food(k, kind)} ${LYING[at]}.`),
  keepIt: (k) => (k === 1 ? 'Das hebe ich für später auf.' : 'Die hebe ich für später auf.'),
  more: (k, kind) => `Ich lege noch ${food(k, kind)} hin.`,
  mistake: { miscounted: ['Ach, da habe ich mich verzählt.', 'Oh, falsch gezählt.'], guessed: ['Oh, das hat doch nicht gereicht.', 'Ach, ich habe nur geraten.'] },
  result: (n, kind) => (n === 1
    ? { sheep: 'Ein Schaf, ein Stück.', cows: 'Eine Kuh, ein Stück.', blackbirds: 'Eine Amsel, eine Beere.' }[kind]
    : `${W(n)} ${MANY[kind]}, ${food(n, kind)}. Für ${kind === 'sheep' ? 'jedes' : 'jede'} ${kind === 'blackbirds' ? 'eine' : 'eins'}.`),
  // Die Versteckten bekommen ihres am Stall oder unter dem Baum (B5).
  hiddenGet: {
    sheep: ['Die hinter dem Stall bekommen auch ein Stück.', 'Die hinter dem Stall sollen nicht leer ausgehen.'],
    cows: ['Die hinter dem Stall bekommen auch ein Stück.', 'Die hinter dem Stall sollen nicht leer ausgehen.'],
    blackbirds: ['Die im Baum bekommen auch eine Beere.', 'Die im Baum sollen nicht leer ausgehen.'],
  },
  putThere: (n, kind) => `Dann lege ich ${food(n, kind)} ${kind === 'blackbirds' ? 'unter den Baum' : 'an den Stall'}.`,
  hideResult: (m, h, kind) => `${Alone(m, kind)} hier, ${alone(h, kind)} ${PLACE[kind]}. ${m + h === 1 ? cap(ONE[kind]) : `${W(m + h)} ${MANY[kind]}`}.`,
  // ---------- Sind alle da (5b): Der Bauer kommt vorbei.
  farmerAsks: (n, kind) => `{hello} Ich habe ${w(n)} ${MANY[kind]}. Sind alle da?`,
  notAllInSight: ['Ich sehe nicht alle.', 'Ein paar sind wohl hinter dem Stall.'],
  allHere: ['Alle sind da.', 'Es sind alle da.'],
  farmerGlad: ['Alle da. Danke euch!', 'Wunderbar, alle sind da.'],
  hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele es sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind es denn?'],
};
