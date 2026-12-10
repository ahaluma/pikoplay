// Was die Freunde und der Bauer beim Wettrennen bis zum Baum sagen, auf Deutsch. Das Wettrennen ist neu
// (plans/fehlende-faehigkeiten-bericht.md), darum gibt es keinen Satz aus Eulentour; alles direkt auf Deutsch
// geschrieben. Dieselben Schlüssel wie race-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const NAME = ['Null', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const row = (list) => list.map((n, i) => (i ? ZAHL[n] : NAME[n])).join(', ');
const upTo = (r) => Array.from({ length: r }, (_, i) => i + 1);

export default {
  words: { things: 'Steine', figure: 'uns', singular: { Steine: 'ein Stein' } },
  things: { stones: 'Steine' },
  numberSay: (n) => `${NAME[n]}.`,
  numberCall: (n) => `${NAME[n]}!`,
  counting: (list, open = false) => `${row(list)}${open ? ' …' : ','}`,

  arrive: [
    [['a', 'Ist der Weg aber lang.'], ['p', 'Machen wir ein Wettrennen?'], ['a', 'Au ja! Wer ist zuerst am Baum?']],
    [['a', 'Heute ist der Weg ganz leer.'], ['p', 'Wollen wir bis zum Baum um die Wette laufen?'], ['b?', 'Oh ja, los!']],
  ],
  farmerHello: ['Ein Wettrennen? Dann halte ich das Fähnchen.', 'Ein Wettrennen! Ich stelle mich mit dem Fähnchen hin.'],
  farmerRule: (r) => [`Für jede Zahl lege ich einen Stein hin. Einer zählt bis ${ZAHL[r]}. Beim letzten Stein laufen alle los.`, `Jede Zahl bekommt einen Stein. Beim letzten Stein, bei ${ZAHL[r]}, laufen alle.`],
  toStart: ['Alle an die Startlinie!', 'Stellt euch an die Linie.'],
  iCount: ['Ich zähle!', 'Darf ich zählen?'],
  stuck: ['Hm, wie geht es jetzt weiter?', 'Oh, ich weiß nicht mehr weiter.'],
  go: ['Los!', 'Und los!'],
  claimGo: (n) => [`${NAME[n]}, los!`, `${NAME[n]}, und los!`],
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  tooEarly: ['Halt, zurück! Da sind noch dunkle Steine.', 'Stopp, zurück an die Linie! Nicht jeder Stein leuchtet.'],
  noStone: (n) => [`Moment, für die ${NAME[n]} ist gar kein Stein mehr da.`, `Halt, die ${NAME[n]} hat keinen Stein.`],
  notThereYet: (r) => [`Alle Steine leuchten, aber wir sind noch nicht bei ${ZAHL[r]}.`, `Hm, kein Stein mehr übrig, und es ist noch nicht ${ZAHL[r]}.`],
  oopsSkip: (n) => [`Oh, ich habe die ${NAME[n]} vergessen.`, `Hoppla, die ${NAME[n]} habe ich ausgelassen.`],
  oopsTwice: (n) => [`Oh, ich habe die ${NAME[n]} zweimal gesagt.`, `Hoppla, die ${NAME[n]} kam doppelt.`],
  oopsJump: ['Oh, da haben wir Zahlen ausgelassen.', 'Hoppla, das ging zu schnell.'],
  backToLine: ['Zurück an die Linie.', 'Alle wieder an den Start.'],
  pikoSlow: ['Wir zählen langsam zusammen. Bei jeder Zahl leuchtet ein Stein.', 'Komm, wir zählen ganz langsam. Für jede Zahl ein Stein.'],
  result: (r) => `${row(upTo(r))}, los. Jeder Stein hat geleuchtet.`,
  wave: ['Los geht’s!', 'Lauft, lauft, lauft!'],
  first: (name) => [`${cap(name)} war als Erstes da.`, `${cap(name)} war am schnellsten.`],
  firstMe: ['Du warst als Erstes da.', 'Du warst am schnellsten.'],
  atTree: ['Puh, war das schnell!', 'Ich bin ganz außer Puste.'],
  rocketIntro: ['Und wieder zurück! Diesmal starten wir wie eine Rakete: von zehn rückwärts.', 'Zurück zum Start! Wie bei einer Rakete, von zehn runter bis eins.'],
  rocketStuck: ['Hm, welche Zahl kommt jetzt?', 'Oh, ich weiß nicht weiter. Was kommt dann?'],
  rocketResult: () => `${row([10, 9, 8, 7, 6, 5, 4, 3, 2, 1])}, los. Jeder Stein hat geleuchtet.`,
  rocketEarly: ['Halt! Die Rakete ist noch nicht bei eins.', 'Stopp, nicht jeder Stein leuchtet!'],
  rocketNotYet: ['Alle Steine leuchten, aber wir sind noch nicht bei eins.', 'Hm, kein Stein mehr übrig, und es ist noch nicht eins.'],
  backAtStart: ['Wieder am Start!', 'Zurück an der Linie.'],
  thanks: ['Danke fürs Fähnchenhalten!', 'Danke für das Wettrennen!'],
  goodbye: [
    [['a', 'Das war ein schönes Wettrennen.'], ['p', 'Wo gehen wir jetzt hin?'], ['a', 'Wir gehen weiter.']],
    [['a', 'Meine Beine sind ganz müde.'], ['p', 'Gehen wir weiter?'], ['b?', 'Ja, komm.']],
  ],
};
