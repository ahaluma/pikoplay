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
  bye: ['{bye}'],
  byeVisitor: (name) => `{bye} Bis bald, ${name}.`,
  weAre: (n) => (n === 1 ? 'Einer ist da.' : `${W(n)} sind wir.`),
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Brezeln für unterwegs (1a): Wie viele sind noch in der Tüte für den Heimweg?
  pretzels: ['Ich habe Brezeln für unterwegs dabei.', 'Schaut mal, ich habe Brezeln für unterwegs mitgebracht!'],
  // Die Figur des Spielers hat sie mitgebracht: Sie fragt, ein Freund antwortet.
  pretzelsMine: [
    [['p', 'Ich habe Brezeln für unterwegs dabei. Sind die für jetzt oder für später?'], ['a', 'Für beides! Ein paar jetzt und ein paar für den Heimweg.']],
    [['p', 'Ich habe Brezeln mitgebracht. Heben wir sie für später auf?'], ['a', 'Ein paar davon. Ein paar können wir gleich essen.']],
  ],
  pretzelsN: (n) => (n === 0 ? 'Keine Brezel.' : n === 1 ? 'Eine Brezel.' : `${W(n)} Brezeln.`),
  // Essen kommt nie direkt auf die Bank: Erst wird ein Tuch ausgebreitet.
  cloth: ['Moment, erst kommt ein Tuch drunter. Die Bank ist ja schmutzig.', 'Ich breite schnell ein Tuch aus, dann bleiben die Brezeln sauber.'],
  forHome: ['Ein paar jetzt, und der Rest für den Heimweg.', 'Ein paar heben wir für den Heimweg auf.'],
  intoBag: ['Ab in die Tüte, dann bleiben sie frisch.', 'Die kommen in die Tüte, sonst werden sie hart.'],
  whoHungry: ['Wer will jetzt schon eine?', 'Wer hat schon Hunger?'],
  takeOne: ['Ich nehme eine.', 'Eine für mich, bitte.', 'Mmh, ich nehme mir eine.'],
  // Die Figur des Spielers fragt (eine Frage aus der Geschichte).
  enoughHome: ['Bleibt für den Heimweg noch was übrig?', 'Haben wir für später noch Brezeln?'],
  // Die Behauptung des Gastes, nachdem er die Tüte geschüttelt hat.
  shakeBag: ['Ich schüttle mal die Tüte.', 'Ich fühle mal an der Tüte.'],
  claimLeft: (m) => (m === 0 ? 'Die Tüte ist jetzt leer.' : m === 1 ? 'Da ist noch eine drin.' : `Da sind noch ${w(m)} drin.`),
  // Das Ende: Die Tüte wird auf dem Tuch ausgeschüttet.
  tipOut: ['Ich schütte sie aufs Tuch.', 'Komm, wir schütten die Tüte aus.'],
  soMany: (k) => (k === 1 ? 'Oh, da ist eine!' : `Oh, da sind ja ${w(k)}!`),
  onlyThere: (k) => (k === 0 ? 'Oh, da ist gar keine.' : k === 1 ? 'Oh, da ist nur eine.' : `Oh, da sind nur ${w(k)}.`),
  mistake: ['Oh, ich habe nur geraten.', 'Hoppla, da habe ich mich verfühlt.'],
  // Die Stufe darunter: Der Gast legt die Zahl des Kindes in die Tüte.
  putIn: (k) => (k === 1 ? 'Dann lege ich eine in die Tüte.' : `Dann lege ich ${w(k)} in die Tüte.`),
  stillHere: (k) => (k === 1 ? 'Oh, da liegt noch eine.' : `Oh, da liegen noch ${w(k)}.`),
  hintCount: ['Jetzt weiß ich nicht mehr, wie viele es sind.', 'Jetzt bin ich ganz durcheinander.'],
  // Piko führt alles zusammen, derselbe Satz, was auch passiert ist.
  result: (n, k, left) => `${W(n)} Brezeln, ${k === 1 ? 'eine' : w(k)} gegessen, ${left === 1 ? 'eine ist' : `${w(left)} sind`} noch in der Tüte.`,
  wayHome: (left, us) => (left >= us ? 'Für den Heimweg reicht es für jeden.' : left === 0 ? 'Bei der Mühle kaufen wir noch welche.' : 'Auf dem Heimweg teilen wir sie.'),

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
};
