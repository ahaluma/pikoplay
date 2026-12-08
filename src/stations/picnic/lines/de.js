// What the friends say at the picnic, in German. The lines come from Eulentour's picnic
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
    things: 'Stücke', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf dem Tablett', onTray: 'auf dem Tablett', onYourPlate: 'auf deinem Teller',
    singular: { Stücke: 'ein Stück', ...Object.fromEntries(Object.values(SNACK).map(([one, many, g]) => [many, `${ONE[g]} ${one}`])) },
  },
  snack: Object.fromEntries(Object.entries(SNACK).map(([k, [one, plural]]) => [k, { one, plural }])),
  // Die Wörter je nach Geschlecht des heutigen Essens, als Platzhalter für die Sätze: {der}, {Der}, {einen}, ...
  gender: (kind) => Object.fromEntries(Object.entries(GENDER[SNACK[kind][2]]).flatMap(([k, v]) => [[k, v], [cap(k), cap(v)]])),

  // ---------- Ankommen (Eulentour ankommen.*, decke.*, auspacken.*, saft.*)
  arrive: [
    [['a', 'Hier ist eine schöne Stelle.'], ['b?', 'Lass uns hier sitzen.'], ['p', 'Bleiben wir hier?'], ['a', 'Ja, hier bleiben wir.']],
    [['a', 'Hier ist es schön.'], ['p', 'Ist hier Platz für uns alle?'], ['a', 'Ja, Platz genug.']],
    [['a', 'Hier scheint die Sonne.'], ['b?', 'Hier will ich sitzen.'], ['p', 'Darf ich mich daneben setzen?'], ['a', 'Na klar.']],
    [['a', 'Ich habe Hunger.'], ['p', 'Machen wir hier Picknick?'], ['a', 'Ja, hier ist eine gute Stelle.']],
  ],
  blanket: [
    [['a', 'Ich breite die Decke aus.'], ['b?', 'Ich halte die Ecke.']],
    [['a', 'Ich habe die Decke dabei.'], ['p', 'Ist die weich?'], ['a', 'Ganz weich.']],
    [['p', 'Soll ich bei der Decke helfen?'], ['a', 'Danke. Jetzt liegt sie gerade.']],
  ],
  unpack: [
    [['a', 'Ich hole meinen Teller.'], ['b?', 'Meine Serviette ist auch dabei.']],
    [['a', 'Hier ist mein Teller.'], ['p', 'Wo ist meiner?'], ['a', 'Direkt vor dir.']],
    [['a', 'Jetzt packen wir aus.'], ['b?', 'Ich bin schon fertig.']],
  ],
  juice: [
    [['a', 'Wer hat Durst?'], ['b?', 'Ich, bitte.'], ['a', 'Apfelsaft gibt es nachher.']],
    [['a', 'Ich habe Apfelsaft dabei.'], ['p', 'Ist der Saft für uns alle?'], ['a', 'Ja, jeder bekommt einen Becher voll.']],
    [['p', 'Hat jemand Saft dabei?'], ['a', 'Ja, im Korb. Den trinken wir nachher.']],
  ],
  // Eulentour tablett.*
  brought: [
    [['a', 'Ich habe heute {snacks} dabei.'], ['b?', 'Schön, ich liebe {snacks}.'], ['p', 'Essen wir sie gleich?'], ['a', 'Ja, gleich.']],
    [['a', 'Ich habe etwas mitgebracht.'], ['p', 'Was ist in der Dose?'], ['a', '{Snacks}! Die sind ganz süß.']],
    [['p', 'Was ist in deiner Dose?'], ['a', 'Heute gibt es {snacks}.'], ['b?', 'Ich liebe {snacks}.']],
  ],
  broughtMine: [
    [['a', 'Du hast heute eine Dose dabei.'], ['p', 'Soll ich sie aufmachen?'], ['a', '{Snacks}! Die mag ich am liebsten.']],
    [['a', 'Was hast du mitgebracht?'], ['p', 'Essen wir meine {snacks}?'], ['a', 'Oh ja, die mag ich sehr.']],
  ],

  // ---------- Das Tablett
  onTray: ['Ich lege sie auf das Tablett.', 'Ab auf das Tablett.'],
  whyCount: {
    little: ['Jeder will welche.', 'Die sind für uns alle.'],
    middle: ['Jeder soll welche bekommen.', 'Wir wollen sie teilen.'],
    big: ['Jeder soll welche bekommen. Mal sehen, wie viele es sind.', 'Wir wollen sie gerecht teilen.'],
  },
  // Eulentour frage.passtG
  soMany: ['So viele {snacks}!', 'Das sind aber viele {snacks}.'],
  keepForLater: { little: ['Die anderen bleiben in der Dose.', 'Ein paar kommen zurück in die Dose.'], middle: ['Das sind zu viele für jetzt. Die anderen kommen zurück in die Dose.', 'Ein paar heben wir für später auf.'] },
  pieces: (n, kind) => `${cap(of(n, kind))}.`,
  about: (n) => `Ungefähr ${word(n, 'de')}.`,
  aboutIs: (n, near) => `${W(n)}. Das sind ungefähr ${word(near, 'de')}.`,
  countedAll: (n) => `${W(n)}. Du hast jedes einmal gezählt.`,

  // ---------- Verteilen (Eulentour verteilen.*, 6a bis 6f, einigen.*)
  hungry: ['Mir läuft schon das Wasser im Mund zusammen.', 'Ich habe so einen Hunger.', 'Die sehen so lecker aus.'],
  youShare: [
    [['a', 'Wer verteilt heute?'], ['p', 'Darf ich austeilen?'], ['a', 'Ja, gerne.']],
    [['a', 'Du verteilst sie heute.'], ['b?', 'Gute Idee.']],
  ],
  iShare: ['Ich teile aus. {Einer} für dich, {einer} für mich.', 'Ich verteile sie, immer reihum.'],
  // Eulentour helfe.A1
  iHelp: ['Ich helfe dir.', 'Ich verteile den Rest.'],
  // Eulentour einigen.A1, P2a.jederHat
  eachHas: ['Jeder hat {k}.', 'Jetzt hat jeder {k}.'],
  // Eulentour dank.*
  thanks: ['Danke.', 'Das nehme ich gern.', 'Das sieht lecker aus.'],
  // Eulentour P2a.duMehr, 6c.erMehr
  youHaveMore: 'Du hast mehr als ich.',
  hasMore: (name) => `${cap(name.nom ?? name)} hat mehr.`,
  canIHaveOne: ['Bekomme ich {einen}?', 'Gibst du mir {einen} ab?'],
  forYou: 'Hier, {der} ist für dich.',
  forName: (name) => `{Der} ist für ${name.acc ?? name}.`,
  putBack: ['{Den} legen wir zurück. Dann hat jeder {k}.', '{Der} kommt zurück auf das Tablett. So hat jeder {k}.'],
  // Eulentour 6f.uebrig
  leftOver: (n) => (n === 0 ? 'Nichts ist übrig.' : n === 1 ? '{Einer} ist übrig.' : `${W(n)} sind übrig.`),

  // ---------- Noch einer, vergleichen, auseinanderlegen
  // Eulentour 6d.wenn, 6d.dannHabe
  oneLeft: 'Auf dem Tablett liegt noch {einer}. {Den} kannst du haben.',
  moreInBox: 'In der Dose sind noch welche. Du bekommst noch {einen}.',
  thenIHave: (n) => `Dann habe ich ${word(n, 'de')}.`,
  youHave: (n) => `Du hast ${word(n, 'de')}.`,
  iHave: (n) => `Ich habe ${word(n, 'de')}.`,
  iHaveMore: 'Ich habe mehr.',
  me: 'ich',
  bothHave: (mine, name, theirs) => `Du hast ${word(mine, 'de')}, ${name.nom ?? name} hat ${word(theirs, 'de')}.`,
  lookPlates: ['Schauen wir mal auf unsere Teller.', 'Wie ist es ausgegangen?'],
  // Eulentour 6c.C1
  claimSame: ['Ich glaube, wir haben alle gleich viele.', 'Wir haben alle gleich viele, glaube ich.'],
  meToo: 'Dann nehmen wir uns auch noch {einen} aus der Dose. Jetzt ist es wieder gerecht.',
  // Eulentour 6e.B1, 6e.C1, 6e.immer
  spreadMine: 'Ich lege meine weit auseinander.',
  claimSpread: (n) => `Ich habe meine anders hingelegt. Jetzt habe ich ${n === 1 ? '{einen}' : word(n, 'de')}.`,
  stillN: (n) => `Immer noch ${word(n, 'de')}. Sie liegen nur weiter auseinander.`,

  // ---------- Essen und aufräumen (Eulentour einigen.D*, appetit.*, satt.*, tuecher.*, aufraeumen.*, weiter.*)
  takeRest: ['Den Rest nehmen wir mit.', 'Den Rest essen wir später.'],
  appetit: ['Guten Appetit.', 'Jetzt lassen wir es uns schmecken.', 'Jetzt wird gegessen.'],
  full: ['Das war lecker.', 'Ich bin satt.', 'Die waren süß.', 'Schön war das.'],
  napkins: [
    [['a', 'Wer bringt die Papiertücher weg?'], ['b?', 'Ich bringe meins zum Mülleimer.']],
    [['a', 'Da liegen noch Papiertücher.'], ['p', 'Kommen die in den Mülleimer?'], ['a', 'Ja, in den Mülleimer.']],
    [['a', 'Die Papiertücher kommen in den Mülleimer.'], ['b?', 'Danke.']],
  ],
  tidy: [
    [['a', 'Jetzt räumen wir auf.'], ['b?', 'Meine Sachen sind drin.'], ['a', 'Meine auch.']],
    [['a', 'Ich packe meinen Teller ein.'], ['p', 'Wohin kommt das Tablett?'], ['a', 'Das Tablett kommt in den Korb.']],
    [['a', 'Die Decke rolle ich ein.'], ['b?', 'Gut. Dann vergessen wir nichts.']],
  ],
  moveOn: [
    [['a', 'Lass uns weitergehen.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir schauen am Wegweiser nach.']],
    [['a', 'Das war ein schönes Picknick.'], ['p', 'Gehen wir weiter?'], ['a', 'Ja, komm.']],
  ],

  letUsCount: 'Wir zählen nach.',
  // Das Kind zählt mit dem Finger, der Freund zählt mit (Eulentour P2a.zaehl: „Ich zähle mit.“).
  countTogether: ['Zähl du, ich zähle mit.', 'Wir zählen zusammen. Zeig mir jeden einzeln.'],
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
};
