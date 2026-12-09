// Die wechselnden Grüße, auf Deutsch. Aus Eulentours Begrüßungs-Rätsel (js/skript/raetsel-saetze.js: raetsel.*),
// wo es dort einen Satz gibt, sonst direkt auf Deutsch geschrieben. Dieselben Schlüssel wie greet-lines/en.js.
// Die Figur des Spielers sagt hier nur Fragen und die Antwort des Kindes.
import { characterName } from '../../../play/visit.js';

const N = (c) => characterName(c, 'de');
const der = (c) => N(c).nom;
const Der = (c) => { const n = der(c); return n.charAt(0).toUpperCase() + n.slice(1); };
const dem = (c) => N(c).dat;
const er = (c) => N(c).pronoun ?? 'er';

export default {
  // ---------- Ahnung: jemand grüßt mit einem geliehenen Wort (raetsel.ahnung, raetsel.ahnungAntwort)
  hunch: (word, from) => [`${word} sagt doch sonst ${der(from)}.`, `So grüßt doch sonst ${der(from)}.`],
  hunchAnswer: ['Das Wort gefällt mir.', 'Das habe ich mir ausgeliehen.'],

  // ---------- Verdacht: das Muster war zweimal ganz zu hören (raetsel.verdachtMal, raetsel.zuletzt, raetsel.geheim)
  various: (c) => [`${Der(c)} grüßt mal so und mal so.`, `${Der(c)} grüßt nicht jedes Mal gleich.`],
  lastTime: (c) => [`So hat ${er(c)} zuletzt gegrüßt.`, `Das hat ${er(c)} zuletzt gesagt.`],
  // Die Figur des Spielers fragt.
  askPattern: ['Grüßt du nach einem Muster?', 'Steckt da ein Muster drin?'],
  secret: ['Das ist mein Geheimnis.', 'Das verrate ich nicht.'],
  listen: ['Beim nächsten Mal hören wir genau hin.', 'Beim nächsten Mal passen wir gut auf.'],

  // ---------- Das Rätsel: Wie grüßt der Bär heute? (raetsel.eule, raetsel.ich, raetsel.still, raetsel.gewusst, raetsel.anders)
  joke: (c) => [`Vielleicht sagt ${er(c)} heute Kikeriki.`, `Vielleicht brummt ${er(c)} heute nur.`, `Vielleicht singt ${er(c)} heute ein Lied.`],
  guess: (c, word) => `Ich glaube, ${er(c)} sagt ${word}.`,
  soon: 'Gleich hören wir es.',
  predicted: ['Das hast du schon vorher gewusst!', 'Genau das hast du gesagt.'],
  soToday: (c, word) => [`Heute sagt ${er(c)} also ${word}.`, `Heute ist also ein ${word}-Tag.`],
  // Wer gegrüßt hat, erklärt sein Muster (raetsel.AB, AAB, ABB, ABC, raetsel.von, raetsel.naechstes).
  explain: {
    AB: (a, b) => `Ich wechsle immer ab. Einmal ${a}, einmal ${b}.`,
    AAB: (a, b) => `Ich sage zweimal ${a}. Dann einmal ${b}.`,
    ABB: (a, b) => `Ich sage einmal ${a}. Dann zweimal ${b}.`,
    ABC: (a, b, c) => `Erst ${a}, dann ${b}, dann ${c}. Und immer so weiter.`,
  },
  from: (word, b) => [`${word} sagt sonst ${der(b)}.`, `Das ${word} habe ich mir bei ${dem(b)} abgeschaut.`],
  nextTime: (c, word) => [`Dann sagt ${er(c)} beim nächsten Mal ${word}.`, `Beim nächsten Mal kommt bestimmt ${word}.`],
  // Zum zweiten Mal vorhergesagt (raetsel.geknackt, raetsel.neues, raetsel.wiederRaten).
  cracked: ['Ihr habt mein Geheimnis herausgefunden!', 'Jetzt kennt ihr mein Muster.'],
  newOne: ['Ab jetzt grüße ich mit einem neuen Muster.', 'Ich denke mir ein neues Muster aus.'],
  again: ['Dann gibt es bald wieder etwas zu raten.', 'Das neue finden wir auch noch heraus.'],

  // ---------- Der Gast auf der Bank (wie guestWaiting in lines/de.js)
  sees: ['Da sitzt ja {guest}.', 'Schau, {guest} wartet schon auf uns.'],
  welcome: ['{hello} Komm mit uns, {guest}.', '{hello} Schön, dass du da bist, {guest}.'],
};
