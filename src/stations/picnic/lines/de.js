// What the friends say at the picnic with the snack (station 4b of the flow of 10 December 2026), in
// German. The lines come from Eulentour's picnic
// (js/stationen/picknick/saetze.js: ankommen.*, decke.*, auspacken.*, saft.*, tablett.*, verteilen.*, 6a to 6f,
// einigen.*, appetit.*, satt.*, tuecher.*, aufraeumen.*, weiter.*) where it has one, and are otherwise written
// in German, not translated from the English. The same keys as lines/en.js.
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'de'); return w.charAt(0).toUpperCase() + w.slice(1); };
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
// Eulentour ESSEN und GESCHLECHT (js/stationen/picknick/besuch.js).
const SNACK = {
  biscuit: ['Keks', 'Kekse', 'm'], grape: ['Weintraube', 'Weintrauben', 'f'], strawberry: ['Erdbeere', 'Erdbeeren', 'f'],
  cherry: ['Kirsche', 'Kirschen', 'f'], blueberry: ['Heidelbeere', 'Heidelbeeren', 'f'],
  apple: ['Apfelstück', 'Apfelstücke', 'n'], mandarin: ['Mandarinenstück', 'Mandarinenstücke', 'n'],
};
const ONE = { m: 'ein', f: 'eine', n: 'ein' };
// Die Wörter, die sich nach dem Geschlecht des Essens richten: {der} ist für dich, noch {einen}, {Einer} ist übrig.
const GENDER = {
  m: { der: 'der', den: 'den', einen: 'einen', einer: 'einer' },
  f: { der: 'die', den: 'die', einen: 'eine', einer: 'eine' },
  n: { der: 'das', den: 'das', einen: 'eins', einer: 'eins' },
};
const of = (n, kind) => (n === 1 ? `${ONE[SNACK[kind][2]]} ${SNACK[kind][0]}` : `${word(n, 'de')} ${SNACK[kind][1]}`);

export default {
  words: {
    things: 'Stücke', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf dem Tablett', onTray: 'auf dem Tablett',
    singular: { Stücke: 'ein Stück', ...Object.fromEntries(Object.values(SNACK).map(([one, many, g]) => [many, `${ONE[g]} ${one}`])) },
  },
  snack: Object.fromEntries(Object.entries(SNACK).map(([k, [one, plural]]) => [k, { one, plural }])),
  // Die Wörter je nach Geschlecht des heutigen Essens, als Platzhalter für die Sätze: {der}, {Der}, {einen}, ...
  gender: (kind) => Object.fromEntries(Object.entries(GENDER[SNACK[kind][2]]).flatMap(([k, v]) => [[k, v], [cap(k), cap(v)]])),

  // ---------- Der kurze Rahmen: ankommen, der Maulwurf, auspacken
  arrive: ['Hier ist ein schöner Platz.', 'Hier ist es schön. Hier bleiben wir.', 'Was für eine schöne Stelle zum Picknicken.'],
  moleLives: ['Hier wohnt der Maulwurf. Für ihn lassen wir immer ein Stück übrig.', 'Schau, ein Maulwurfshügel. Dem Maulwurf lassen wir immer ein Stück übrig.'],
  unpack: ['Komm, wir packen aus.', 'Jetzt packen wir aus.'],

  // ---------- 4b: die Schüssel und das Teilen
  keepForLater: ['Das sind zu viele für jetzt. Die anderen heben wir für später auf.', 'Ein paar kommen für später zurück in die Dose.'],
  pieces: (n, kind) => `${cap(of(n, kind))}.`,
  about: (n) => `Ungefähr ${word(n, 'de')}.`,
  aboutIs: (n, near) => `${W(n)}. Das sind ungefähr ${word(near, 'de')}.`,
  youShare: ['Verteilst du sie? Jeder soll gleich viele kriegen.', 'Du teilst heute aus.'],
  iShare: ['Ich teile aus. {Einer} für dich, {einer} für mich.', 'Ich verteile sie der Reihe nach.'],
  // Eulentour helfe.A1
  iHelp: ['Ich helfe dir.', 'Ich verteile den Rest.'],
  // Eulentour dank.*
  thanks: ['Danke.', 'Das nehme ich gern.', 'Das sieht lecker aus.'],
  canIHaveOne: ['Bekomme ich {einen}?', 'Gibst du mir {einen} ab?'],
  forYou: 'Hier, {@it}{der} ist für dich.',
  forName: (name) => `{@it}{Der} ist für ${name.acc ?? name}.`,
  putBack: ['{@it}{Den} legen wir zurück. Dann hat jeder {k}.', '{@it}{Der} kommt zurück auf das Tablett. So hat jeder {k}.'],
  putBackMany: ['{@it}Die legen wir zurück. Dann hat jeder {k}.', '{@it}Die kommen zurück auf das Tablett. So hat jeder {k}.'],
  // Eulentour 6d.A1 „Du hast mehr als ich.“
  moreThanMe: (name) => (name ? `${cap(name.nom ?? name)} hat ja mehr als ich!` : 'Du hast ja mehr als ich!'),
  fewerThan: (name) => (name ? `${cap(name.nom ?? name)} hat ja weniger!` : 'Du hast ja weniger!'),
  iHaveMore: (name) => (name ? `Ich habe ja mehr als ${name.nom ?? name}!` : 'Ich habe ja mehr als du!'),
  // Die Hilfe, wenn es nicht gleich viele werden: alles zurück, reihum, und Piko legt die erste Runde.
  allBack: ['Wir legen alle zurück aufs Tablett. Dann teilen wir noch mal.', 'Alle wieder aufs Tablett, und noch einmal von vorn.'],
  takeTurns: ['Immer reihum: {Einer} für jeden Teller, dann wieder {einer} für jeden.', 'Reihum, jeder {einen}. Dann kommt die nächste Runde.'],
  eachPlate: ['Jeder von uns hat einen Teller.', 'Schau, für jeden ist ein Teller da.'],
  firstRound: ['Ich lege die erste Runde: {einen} auf jeden Teller.', 'Ich fange an. Auf jeden Teller {einen}.'],
  goOn: ['Jetzt du. Immer reihum.', 'Machst du weiter? Wieder {einen} für jeden.'],
  youHave: (n) => `Du hast ${word(n, 'de')}.`,
  iHave: (n) => `Ich habe ${word(n, 'de')}.`,
  hasN: (name, n) => `${cap(name.nom ?? name)} hat ${word(n, 'de')}.`,
  hasNone: (name) => (name === 'me' ? 'Ich habe keine.' : name ? `${cap(name.nom ?? name)} hat keine.` : 'Du hast keine.'),
  evenOut: ['Es soll gerecht sein. Legst du sie anders hin?', 'Kannst du sie so hinlegen, dass alle gleich viele haben?'],

  // ---------- Was übrig ist, kriegt der Maulwurf
  toMole: (k) => (k === 0 ? 'Dann kriegt der Maulwurf nichts.' : k === 1 ? 'Ich lege {einen} zum Maulwurfshügel.' : `Ich lege ${word(k, 'de')} zum Maulwurfshügel.`),
  stillOnTray: (k) => (k === 1 ? 'Auf dem Tablett liegt ja noch {einer}.' : `Auf dem Tablett liegen ja noch ${word(k, 'de')}.`),
  noMore: 'Oh, da liegt ja nichts mehr.',
  forMole: (n) => (n === 0 ? 'Für den Maulwurf bleibt nichts.' : n === 1 ? '{Einer} bleibt für den Maulwurf.' : `${W(n)} bleiben für den Maulwurf.`),
  // „Sieben Erdbeeren. Zwei, zwei, zwei. Eine bleibt für den Maulwurf.“
  // Bei einem Stück für jeden: „Eine, eine, eine.“ (nach dem Geschlecht des Essens).
  result: (n, each, people, rest, kind) => {
    const shares = each === 1 ? ['{Einer}', ...Array(people - 1).fill('{einer}')] : Array.from({ length: people }, (_, i) => (i ? word(each, 'de') : W(each)));
    return `${cap(of(n, kind))}. ${shares.join(', ')}. ${rest === 1 ? '{Einer} bleibt für den Maulwurf.' : `${W(rest)} bleiben für den Maulwurf.`}`;
  },

  // ---------- Essen, der Maulwurf, einpacken (Eulentour appetit.*, tuecher.*, aufraeumen.*)
  appetit: ['Guten Appetit.', 'Jetzt lassen wir es uns schmecken.', 'Jetzt wird gegessen.'],
  packUp: ['Komm, wir packen ein. Die Papiertücher kommen in den Mülleimer.', 'Jetzt packen wir ein. Zuerst die Papiertücher in den Mülleimer.'],
  goOn: ['Wir gehen weiter.', 'Komm, wir gehen weiter.'],

  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
};
