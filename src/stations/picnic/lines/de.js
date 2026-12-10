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
    things: 'Stücke', figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'auf dem Tablett', onTray: 'auf dem Tablett',
    singular: { Stücke: 'ein Stück', ...Object.fromEntries(Object.values(SNACK).map(([one, many, g]) => [many, `${ONE[g]} ${one}`])) },
  },
  snack: Object.fromEntries(Object.entries(SNACK).map(([k, [one, plural]]) => [k, { one, plural }])),
  // Die Wörter je nach Geschlecht des heutigen Essens, als Platzhalter für die Sätze: {der}, {Der}, {einen}, ...
  gender: (kind) => Object.fromEntries(Object.entries(GENDER[SNACK[kind][2]]).flatMap(([k, v]) => [[k, v], [cap(k), cap(v)]])),

  // ---------- Ankommen (Eulentour ankommen.*, decke.*, auspacken.*, saft.*)
  arrive: [
    [['a', 'Hier ist eine schöne Stelle.'], ['b?', 'Und das Gras ist so weich.'], ['p', 'Bleiben wir hier?'], ['a', 'Ja, hier bleiben wir.']],
    [['a', 'Hier ist es schön.'], ['p', 'Ist hier Platz für uns alle?'], ['a', 'Ja, Platz genug.']],
    [['a', 'Hier scheint die Sonne.'], ['b?', 'Hier gefällt es mir.'], ['p', 'Darf ich mich neben dich stellen?'], ['a', 'Na klar.']],
    [['a', 'Ich habe Hunger.'], ['p', 'Machen wir hier Picknick?'], ['a', 'Ja, hier ist eine gute Stelle.']],
  ],
  blanket: [
    [['a', 'Ich breite die Decke aus.'], ['b?', 'Ich halte die Ecke fest.']],
    [['a', 'Ich habe die Decke dabei.'], ['p', 'Ist die weich?'], ['a', 'Ganz weich.']],
    [['p', 'Soll ich bei der Decke helfen?'], ['a', 'Danke. Jetzt liegt sie gerade.']],
  ],
  unpack: [
    [['a', 'Ich hole meinen Teller.'], ['b?', 'Meine Serviette ist auch dabei.']],
    [['a', 'Hier ist mein Teller.'], ['p', 'Wo ist meiner?'], ['a', 'Direkt vor dir.']],
    [['a', 'Jetzt packen wir aus.'], ['b?', 'Ich bin schon fertig.']],
  ],
  // Eulentour tablett.*
  brought: [
    [['a', 'Ich habe heute {snacks} dabei.'], ['b?', 'Schön, ich liebe {snacks}.'], ['p', 'Essen wir sie gleich?'], ['a', 'Ja, gleich.']],
    [['a', 'Ich habe etwas mitgebracht.'], ['p', 'Was ist in der Dose?'], ['a', '{Snacks}! Die sind ganz süß.']],
    [['p', 'Was ist in deiner Dose?'], ['a', 'Heute gibt es {snacks}.'], ['b?', 'Ich liebe {snacks}.']],
  ],
  broughtMine: [
    [['a', 'Du hast heute eine Dose dabei.'], ['p', 'Schauen wir mal rein?'], ['a', '{Snacks}! Die mag ich am liebsten.']],
    [['a', 'Was hast du mitgebracht?'], ['p', 'Essen wir meine {snacks}?'], ['a', 'Oh ja, die mag ich sehr.']],
  ],

  // ---------- Das Tablett
  onTray: ['Ich lege sie auf das Tablett.', 'Ab aufs Tablett.'],
  // Die Papierförmchen (plans/picnic-teacher-report.md, A1): der Gast hat sie dabei, für jedes Stück eins.
  casesBrought: ['Ich habe Papierförmchen dabei. Für jedes Stück eins.', 'Ich habe kleine Förmchen mitgebracht. In jedes kommt ein Stück.'],
  packsBrought: ['Ich habe drei Packungen Förmchen. Welche mache ich auf?', 'Schau, drei Packungen Förmchen. Welche nehme ich?'],
  casesOn: (k) => (k === 1 ? 'Ich nehme ein Förmchen.' : `Ich nehme ${word(k, 'de')} Förmchen.`),
  openPack: (k) => `Ich mache die Packung mit ungefähr ${word(k, 'de')} auf.`,
  noCase: (k) => (k === 1 ? 'Da ist ja {einer} ohne Förmchen!' : 'Da sind ja noch welche ohne Förmchen!'),
  emptyCase: (k) => (k === 1 ? 'Ein Förmchen ist noch leer.' : `${W(k)} Förmchen sind noch leer.`),
  moreCases: (k) => (k === 1 ? 'Ich nehme noch eins.' : `Ich nehme noch ${word(k, 'de')}.`),
  casesBack: (k, pack = false) => `${k === 1 ? 'Das kommt' : 'Die kommen'} zurück ${pack ? 'in die Packung' : 'auf den Stapel'}.`,
  casesResult: (n, kind) => `${cap(of(n, kind))}, ${n === 1 ? 'ein Förmchen' : `${word(n, 'de')} Förmchen`}.`,
  // Eulentour frage.passtG
  soMany: ['So viele {snacks}!', 'Das sind aber viele {snacks}.'],
  keepForLater: { little: ['Die anderen bleiben in der Dose.', 'Ein paar kommen zurück in die Dose.'], middle: ['Das sind zu viele für jetzt. Die anderen kommen zurück in die Dose.', 'Ein paar heben wir für später auf.'] },
  pieces: (n, kind) => `${cap(of(n, kind))}.`,
  about: (n) => `Ungefähr ${word(n, 'de')}.`,
  aboutIs: (n, near) => `${W(n)}. Das sind ungefähr ${word(near, 'de')}.`,

  // ---------- Verteilen (Eulentour verteilen.*, 6a bis 6f, einigen.*)
  hungry: ['Mir läuft schon das Wasser im Mund zusammen.', 'Ich habe so einen Hunger.', 'Die sehen so lecker aus.'],
  youShare: [
    [['a', 'Wer verteilt heute?'], ['p', 'Darf ich austeilen?'], ['a', 'Ja, gerne.']],
    [['a', 'Du verteilst sie heute.'], ['b?', 'Gute Idee.']],
  ],
  iShare: ['Ich teile aus. {Einer} für dich, {einer} für mich.', 'Ich verteile sie der Reihe nach.'],
  // Eulentour helfe.A1
  iHelp: ['Ich helfe dir.', 'Ich verteile den Rest.'],
  // Eulentour einigen.A1, P2a.jederHat
  eachHas: ['Jeder hat {k}.', 'Jetzt hat jeder {k}.'],
  // Eulentour dank.*
  thanks: ['Danke.', 'Das nehme ich gern.', 'Das sieht lecker aus.'],
  // Eulentour P2a.duMehr, 6c.erMehr
  hasMore: (name) => `${cap(name.nom ?? name)} hat mehr.`,
  canIHaveOne: ['Bekomme ich {einen}?', 'Gibst du mir {einen} ab?'],
  forYou: 'Hier, {der} ist für dich.',
  forName: (name) => `{Der} ist für ${name.acc ?? name}.`,
  putBack: ['{Den} legen wir zurück. Dann hat jeder {k}.', '{Der} kommt zurück auf das Tablett. So hat jeder {k}.'],
  putBackMany: ['Die legen wir zurück. Dann hat jeder {k}.', 'Die kommen zurück auf das Tablett. So hat jeder {k}.'],
  // Wenn die Teller nicht gleich sind, merkt es der Gast (A2). Eulentour 6d.A1 „Du hast mehr als ich.“
  moreThanMe: (name) => (name ? `${cap(name.nom ?? name)} hat ja mehr als ich!` : 'Du hast ja mehr als ich!'),
  fewerThan: (name) => (name ? `${cap(name.nom ?? name)} hat ja weniger!` : 'Du hast ja weniger!'),
  hasN: (name, n) => `${cap(name.nom ?? name)} hat ${word(n, 'de')}.`,
  hasNone: (name) => (name === 'me' ? 'Ich habe keine.' : name ? `${cap(name.nom ?? name)} hat keine.` : 'Du hast keine.'),
  evenOut: ['Machst du es gerecht?', 'Kannst du sie so hinlegen, dass alle gleich viele haben?'],
  // Was übrig ist, kommt zurück in die Dose (A2, N12:apply). Eulentour einigen.D1, 6f.C2
  restToBox: ['Was übrig ist, kommt für später zurück in die Dose.', 'Der Rest kommt zurück in die Dose.'],
  besideBox: (k) => (k === 0 ? 'Dann kommt nichts zurück in die Dose.' : k === 1 ? 'Ich lege {einen} neben die Dose.' : `Ich lege ${word(k, 'de')} neben die Dose.`),
  stillOnTray: (k) => (k === 1 ? 'Auf dem Tablett liegt ja noch {einer}.' : `Auf dem Tablett liegen ja noch ${word(k, 'de')}.`),
  noMore: 'Oh, da liegt ja nichts mehr.',
  intoBox: ['Ab in die Dose.', 'Zurück in die Dose.'],
  // Eulentour 6f.uebrig
  leftOver: (n) => (n === 0 ? 'Nichts ist übrig.' : n === 1 ? '{Einer} ist übrig.' : `${W(n)} sind übrig.`),

  // ---------- Noch einer, vergleichen, auseinanderlegen
  // Eulentour 6d.wenn, 6d.dannHabe
  thenIHave: (n) => `Dann habe ich ${word(n, 'de')}.`,
  youHave: (n) => `Du hast ${word(n, 'de')}.`,
  iHave: (n) => `Ich habe ${word(n, 'de')}.`,
  iHaveMore: 'Ich habe mehr.',
  me: 'ich',
  bothHave: (mine, name, theirs) => `Du hast ${word(mine, 'de')}, ${name.nom ?? name} hat ${word(theirs, 'de')}.`,
  // Eulentour 6e.B1, 6e.immer
  spreadMine: 'Ich lege meine weit auseinander.',
  stillN: (n) => `Immer noch ${word(n, 'de')}. Sie liegen nur weiter auseinander.`,

  // ---------- Noch einer (A3): der Gast will genauso viele, wie das Kind dann hat
  oneMoreAll: ['In der Dose sind noch welche! Du bekommst noch {einen}. Ich nehme mir zuerst. Ich will genauso viele wie du.', 'Schau, in der Dose sind noch welche. Noch {einer} für dich! Aber ich nehme mir zuerst. Ich will so viele wie du.'],
  fillTo: (k, name) => `Dann haben ${name.nom ?? name} und ich auch ${word(k, 'de')}.`,
  fewerThanUs: 'Du hast ja weniger als wir!',
  iHaveFewer: 'Ich habe ja weniger als du!',
  weTakeBack: (k, name) => `${cap(name.nom ?? name)} und ich legen ${k === 1 ? '{einen}' : word(k, 'de')} zurück.`,
  weTakeMore: (k, name) => `${cap(name.nom ?? name)} und ich nehmen noch ${k === 1 ? '{einen}' : word(k, 'de')}.`,
  oneMoreResult: (n, total) => `${W(n)} und {einer} dazu. Jeder hat ${word(total, 'de')}.`,
  // ---------- Wer hat mehr (A4): der Gast hat schon einen gegessen, und ein Spatz kommt
  ateOne: ['Mmh, {einen} habe ich schon gegessen.', 'Ich konnte nicht warten. {Einen} habe ich schon gegessen.'],
  sparrowCame: ['Schau mal, ein Spatz!', 'Oh, ein kleiner Spatz!'],
  sparrowRule: ['Es soll gerecht bleiben. Wer mehr hat, gibt dem Spatz ein Stück ab.', 'Es bleibt gerecht: Wer mehr hat, gibt dem Spatz eins ab.'],
  hereSparrow: ['Hier, kleiner Spatz.', 'Das ist für dich, Spatz.'],
  evenFewer: (self) => (self ? 'Jetzt habe ich ja noch weniger!' : 'Jetzt hast du ja noch weniger!'),
  pikoToo: 'Ich gebe dem Spatz auch ein Stück. Dann haben wir alle gleich viele.',
  sameBoth: (n) => `${W(n)} und ${word(n, 'de')}. Gleich viele.`,
  // ---------- Haben wir alle gleich viele? (A4): der Gast teilt noch einen aus und vergisst vielleicht Piko
  oneMoreEach: ['In der Dose sind noch ein paar. Noch {einer} für jeden!', 'Da sind noch welche in der Dose. Jeder bekommt noch {einen}!'],
  // Eulentour 6c.C1 als Behauptung, einigen.A2
  claimSameEat: ['Jetzt haben wir alle gleich viele. Dann essen wir!', 'Jetzt hat jeder gleich viele. Dann wird gegessen!'],
  noneLeftFirst: (name) => `${cap(name.nom ?? name)} hat schon keine mehr, und wir haben noch welche!`,
  forgot: (name) => `Ach, ${name.acc ?? name} habe ich vergessen.`,
  allGone: ['Alle gleichzeitig leer!', 'Wir sind alle zusammen fertig!'],
  hadEach: (k) => `Jeder hatte ${word(k, 'de')}.`,
  // ---------- Auseinanderlegen (A5): die Behauptung des Gasts, ungefähr zur Hälfte richtig (Eulentour 6e)
  claimSpreadWrong: (n) => `Schau! Jetzt habe ich ${word(n, 'de')}, mehr als du. Dann gebe ich dir {einen}.`,
  claimSpreadRight: (n) => `Schau! Immer noch ${word(n, 'de')}, so viele wie du.`,
  looksEmpty: 'Hm, jetzt sieht mein Teller so leer aus.',
  miscounted: 'Ach, da habe ich mich verzählt.',
  giveBack: 'Bekomme ich {den} zurück?',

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
    [['a', 'Jetzt räumen wir auf.'], ['b?', 'Meine Sachen sind schon eingepackt.'], ['a', 'Meine auch.']],
    [['a', 'Ich packe meinen Teller ein.'], ['p', 'Wohin kommt das Tablett?'], ['a', 'Das Tablett kommt in den Rucksack.']],
    [['a', 'Die Decke rolle ich ein.'], ['b?', 'Gut. Dann vergessen wir nichts.']],
  ],
  moveOn: [
    [['a', 'Lass uns weitergehen.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Wir schauen am Wegweiser nach.']],
    [['a', 'Das war ein schönes Picknick.'], ['p', 'Gehen wir weiter?'], ['a', 'Ja, komm.']],
  ],

  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
};
