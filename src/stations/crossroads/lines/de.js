// What the friends say at the crossroads, in German. The lines come from Eulentour's crossroads
// (js/stationen/kreuzung/saetze.js, saetze-alter.js) where they fit, and are otherwise written in German, not
// translated from the English. The same keys as lines/en.js.
import { word } from '../../../play/visit.js';
import NAMES from '../../../../content/lang/de/names.js';

const w = (n) => word(n, 'de');
const W = (n) => { const x = w(n); return x.charAt(0).toUpperCase() + x.slice(1); };

export default {
  words: { things: 'Freunde', singular: { Freunde: 'ein Freund' }, figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'hier' },
  // Wie sich die Freunde rufen: „Guten Morgen, Bär.“
  call: (name, c) => NAMES[c]?.name ?? name,
  to: { home: 'nach Hause', pond: 'zum Teich', playground: 'zum Spielplatz', mill: 'zur Mühle' },
  side: { left: 'links', right: 'rechts' },

  // ---------- Der Rahmen: Der Gast steht von der Bank auf und sagt einen Satz; ein Satz vor dem Losgehen.
  goodMorning: ['{hello} Da seid ihr ja.', '{hello} Ich habe schon auf euch gewartet.', '{hello} Heute komme ich mit.'],
  closing: ['Dann kann es losgehen.', 'Jetzt kann unser Ausflug losgehen.', 'Auf geht’s. Wohin gehen wir heute?'],

  // ---------- Jemand kommt vorbei (Eulentour kommt.*, geht.*)
  someoneComing: { little: ['{Schau|Schaut}, da kommt jemand!', 'Wer ist das?'], middle: ['{Schau|Schaut}, da kommt jemand.', 'Da kommt jemand den Weg entlang.'], big: ['{Schau|Schaut}, da kommt jemand den Weg entlang.', 'Ich sehe jemanden den Weg herunterkommen.'] },
  joins: [
    [['visitor', '{hello}'], ['a', '{hello} Schön, dich zu sehen, {visitor}.'], ['visitor', 'Darf ich ein Stück mit euch gehen?'], ['b?', 'Ja, gern!']],
    [['visitor', '{hello} Schön, euch zu sehen.'], ['p', 'Kommst du mit uns?'], ['visitor', 'Nur ein kleines Stück.']],
    [['a', '{hello} Da ist ja {visitor}.'], ['visitor', '{hello} Darf ich ein Stück mitkommen?'], ['b?', 'Ja, komm mit.']],
  ],
  visitorToo: ['{visitor} möchte auch eine Brezel.', '{visitor} soll auch eine Brezel kriegen.'],
  // Die Figur des Spielers fragt (eine Frage aus der Geschichte).
  enoughStill: ['Reichen die Brezeln noch?', 'Haben wir noch genug Brezeln?'],
  mustGo: (to) => `Ich muss jetzt weiter ${to}.`,
  bye: ['{bye}'],
  byeVisitor: (name) => `{bye} Bis bald, ${name}.`,
  asBefore: (n) => `Einer ist gekommen, und einer ist gegangen. Jetzt sind wir wieder ${w(n)}, so viele wie vorher.`,

  // Eulentour zaehlen.sind: „{Z} sind wir.“
  weAre: (n) => (n === 1 ? 'Einer ist da.' : `${W(n)} sind wir.`),
  areLeft: (n) => (n === 1 ? 'Einer ist noch da.' : `${W(n)} sind noch da.`),
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Brezeln für unterwegs (1a, 1b): für jeden eine.
  pretzels: ['Ich habe Brezeln für unterwegs dabei. Für jeden eine.', 'Hier, Brezeln für unterwegs! Für jeden von uns eine.'],
  // Die Figur des Spielers hat sie dabei: Sie fragt, ein Freund antwortet.
  pretzelsMine: [
    [['p', 'Ich habe Brezeln für unterwegs dabei. Reichen die für jeden?'], ['a', 'Für jeden eine, das wollen wir.']],
    [['p', 'Ich habe Brezeln mitgebracht. Wer will eine?'], ['a', 'Oh ja, jeder von uns kriegt eine.']],
  ],
  // Piko gibt dem Gast die Aufgabe; der Gast weiß nicht, wie viele er rausholen soll, und fragt das Kind.
  howManyOut: ['Gern. Aber wie viele muss ich rausholen?', 'Mach ich. Aber wie viele hole ich raus?'],
  takeOut: (n) => (n === 1 ? 'Dann hole ich eine raus.' : `Dann hole ich ${w(n)} raus.`),
  // Der Gast zählt uns erst und vergisst sich manchmal selbst (Eulentour zaehlen.ich, verzaehlt.mich).

  // ---------- Was der Gast bemerkt, und das Ergebnis (derselbe Satz nach jeder Antwort)
  noticeMine: ['Oh, ich habe ja keine Brezel!', 'Oh, für mich ist keine mehr da!'],
  noticeOther: (name) => `Oh, ${name} hat ja keine Brezel!`,
  noticeSeveral: (k) => `Oh, ${w(k)} von uns haben keine Brezel!`,
  noticeLeft: (k) => (k === 1 ? 'Oh, eine ist übrig.' : `Oh, ${w(k)} sind übrig.`),
  putBack: (k) => (k === 1 ? 'Die kommt wieder in die Tüte.' : 'Die kommen wieder in die Tüte.'),
  oneMore: (k) => (k === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${w(k)}.`),
  result: (n, left) => `${W(n)} sind wir, ${w(n)} Brezeln. ${left === 0 ? 'Jetzt ist die Tüte leer.' : left === 1 ? 'Eine bleibt in der Tüte.' : `${W(left)} bleiben in der Tüte.`}`,
  // ---------- Die Leiter (plans/hauptaufgabe-stufen-konzept.md): Brezeln auf die Bank legen, dann nimmt sich jeder
  // eine. Beim Absteigen sagt der Gast aus eigener Not, was ihm fehlt.
  problem: ['Jeder soll eine Brezel kriegen.', 'Für jeden von uns eine Brezel.'],
  askGuest: (g) => [`${g}, legst du die Brezeln auf die Bank?`, `${g}, magst du die Brezeln auf die Bank legen?`],
  tryFirst: ['Ich lege schon mal Brezeln auf die Bank.', 'Ich lege mal ein paar Brezeln hin.'],
  claimEnough: ['Das reicht für alle.', 'Ich glaube, das reicht für uns.'],
  fits: ['Jetzt hat jeder eine.', 'Lecker, für jeden eine.'],
  mistake: { guessed: ['Oh, das waren doch zu wenig.', 'Ach, ich habe nur geraten.'], miscounted: ['Oh, ich habe mich verzählt.', 'Ups, da habe ich falsch gezählt.'] },
  hintHowMany: ['Wie viele muss ich denn hinlegen?', 'Wie viele sind wir eigentlich?'],
  hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele wir sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind wir denn?'],
  hintEach: ['Wer hat denn schon eine, und wer nicht?', 'Wer hat schon eine Brezel?'],
  eachTogether: ['Komm, wir geben jedem seine Brezel. {@a}Eine für den, {@b}eine für den.', 'Jeder bekommt seine Brezel. Eine nach der anderen.'],
  needN: (n) => `${W(n)} sind wir, dann brauchen wir ${w(n)} Brezeln.`,
  addN: (k) => (k === 1 ? 'Dann lege ich noch eine dazu.' : `Dann lege ich noch ${w(k)} dazu.`),
  takeN: (k) => (k === 1 ? 'Dann tue ich eine zurück in die Tüte.' : `Dann tue ich ${w(k)} zurück in die Tüte.`),
  putOutN: (n) => (n === 1 ? 'Dann lege ich eine hin.' : `Dann lege ich ${w(n)} hin.`),
  fetchMore: ['Holst du noch Brezeln aus der Tüte?', 'Legst du noch Brezeln dazu?'],
  keepIt: ['Die heben wir für später auf.', 'Die kommt für später in die Tüte.'],

  // ---------- Der Weg zur Mühle (1c): Der Wanderer probiert den Weg, den das Kind gezeigt hat (Eulentour weg.*).
  lookingFor: (to) => `{hello} Ich suche den Weg ${to}.`,
  wayGoes: (to, side) => `${to.charAt(0).toUpperCase()}${to.slice(1)} geht es nach ${side}.`,
  // Eulentour weg.ichLinks, weg.ichRechts
  toSide: (side) => `Nach ${side}.`,
  goThatWay: ['Dann gehe ich mal da lang.', 'Hier lang?'],
  signTo: { home: 'nach Hause', pond: 'zum Teich', picnic: 'zur Picknickwiese', playground: 'zum Spielplatz' },
  otherWay: (to) => `Da geht es ja ${to}!`,
  signPoints: ['Das Schild zeigt doch irgendwohin.', 'Schau mal, das Schild zeigt in eine Richtung.'],
  sameWay: ['Schau auf den Pfeil. Welcher Weg geht in dieselbe Richtung?', 'Der Pfeil zeigt in eine Richtung. Welcher Weg geht genauso?'],
  millThere: ['Oh, da hinten ist ja die Mühle!', 'Jetzt sehe ich die Mühle!'],
  lookAtSign: ['Schauen wir zusammen auf den Wegweiser.', 'Komm, wir schauen zusammen auf den Wegweiser.'],
  seeMill: ['Da hinten sieht man schon die Mühle.', 'Ganz klein da hinten steht die Mühle.'],
  thanks: ['Danke. Jetzt weiß ich es.', 'Danke! Jetzt verlaufe ich mich nicht.'],

  // ---------- Die Bank (1b): noch nass vom Tau (Eulentour morgen.B1); der Gast wischt für jeden einen Platz trocken.
  wetBench: ['Die Bank ist noch nass vom Tau. Ich wische für jeden einen Platz trocken.', 'Oh, die Bank ist ganz nass. Ich mache für jeden einen Platz trocken.'],
  wipe: (n) => (n === 1 ? 'Dann wische ich einen Platz trocken.' : `Dann wische ich ${w(n)} Plätze trocken.`),
  sitDown: ['Setzen wir uns kurz, bevor wir losgehen.', 'Kurz hinsetzen, dann geht es los.'],
  noticeWetMine: ['Oh, mein Platz ist ja noch nass!', 'Huch, ich sitze im Nassen!'],
  noticeWet: (k) => (k === 1 ? 'Oh, einer von uns sitzt im Nassen!' : `Oh, ${w(k)} von uns sitzen im Nassen!`),
  noticeDryLeft: (k) => (k === 1 ? 'Da ist ja noch ein trockener Platz frei.' : `Da sind ja noch ${w(k)} trockene Plätze frei.`),
  wipeMore: (k) => (k === 1 ? 'Ich wische noch einen trocken.' : `Ich wische noch ${w(k)} trocken.`),
  resultPlace: (n) => `${W(n)} sind wir, ${w(n)} Plätze.`,
};
