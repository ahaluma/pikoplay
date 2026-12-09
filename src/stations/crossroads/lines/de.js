// What the friends say at the crossroads, in German. The lines come from Eulentour's crossroads
// (js/stationen/kreuzung/saetze.js, saetze-alter.js) where it has one, and are otherwise written in German, not
// translated from the English. The same keys as lines/en.js.
import { word } from '../../../play/visit.js';
import NAMES from '../../../../content/lang/de/names.js';

const w = (n) => word(n, 'de');
const W = (n) => { const x = w(n); return x.charAt(0).toUpperCase() + x.slice(1); };

export default {
  words: { things: 'Freunde', singular: { Freunde: 'ein Freund' }, figure: { nom: 'wir', acc: 'uns', dat: 'uns' }, place: 'hier' },
  // Wie sich die Freunde rufen: „Guten Morgen, Bär.“
  call: (name, c) => NAMES[c]?.name ?? name,
  to: { home: 'nach Hause', pond: 'zum Teich', playground: 'zum Spielplatz' },
  side: { left: 'links', right: 'rechts' },

  // ---------- Der Morgen (Eulentour morgen.*)
  morning: [
    [['a', '{hello}'], ['p', 'Machen wir heute einen Ausflug?'], ['a', 'Ja. Ich freue mich schon.']],
    [['a', '{hello} Die Sonne scheint schon.'], ['b?', 'Das wird ein schöner Tag.'], ['p', 'Wohin gehen wir?']],
    [['a', 'Da ist schon der Wegweiser.'], ['p', 'Beginnt hier unser Ausflug?'], ['a', 'Ja, genau hier.']],
  ],
  // Der Gast wartet auf der Bank (Eulentour gast.*).
  guestWaiting: [
    [['guest', '{hello} Ich warte schon auf euch.'], ['a', '{hello} Komm mit uns, {guest}.']],
    [['a', 'Da sitzt ja {guest}.'], ['guest', 'Darf ich mitkommen?'], ['a', 'Ja, gern.']],
    [['p', 'Sitzt da {guest} auf der Bank?'], ['guest', '{hello} Ich komme heute mit.']],
  ],
  // Eulentour kommt.A1, kommt.B1
  someoneComing: { little: ['{Schau|Schaut}, da kommt jemand!', 'Wer ist das?'], middle: ['{Schau|Schaut}, da kommt jemand.', 'Da kommt jemand den Weg entlang.'], big: ['{Schau|Schaut}, da kommt jemand den Weg entlang.', 'Ich sehe jemanden den Weg herunterkommen.'] },
  // Eulentour kommt.A2, kommt.B3
  joins: [
    [['visitor', '{hello}'], ['a', '{hello} Schön, dich zu sehen, {visitor}.'], ['visitor', 'Darf ich ein Stück mit euch gehen?'], ['b?', 'Ja, gern!']],
    [['visitor', '{hello} Schön, euch zu sehen.'], ['p', 'Kommst du mit uns?'], ['visitor', 'Nur ein kleines Stück.']],
    [['a', '{hello} Da ist ja {visitor}.'], ['visitor', '{hello} Darf ich mich zu euch stellen?'], ['b?', 'Ja, komm zu uns.']],
  ],
  biggerGroup: { little: ['Jetzt sind wir mehr.', 'Unsere Gruppe ist größer.'], middle: ['Unsere Gruppe wird größer.', 'Jetzt sind wir mehr.'], big: ['Unsere Gruppe wird größer. Zusammen macht der Ausflug mehr Spaß.', 'Jetzt sind wir mehr.'] },
  // Eulentour verzaehlt.mich
  forgotMe: ['Ach, mich habe ich vergessen.', 'Ach, mich selbst habe ich vergessen!'],
  // Eulentour weg.*
  lookingFor: (to) => `Ich suche den Weg ${to}.`,
  signShows: ['Der Wegweiser zeigt es.', 'Wir schauen auf den Wegweiser.'],
  wayGoes: (to, side) => `${to.charAt(0).toUpperCase()}${to.slice(1)} geht es nach ${side}.`,
  // Eulentour weg.ichLinks, weg.ichRechts, weg.dort
  toSide: (side) => `Nach ${side}.`,
  thanks: ['Danke. Jetzt weiß ich es.', 'Danke! Jetzt verlaufe ich mich nicht.'],
  // Eulentour geht.*
  mustGo: (to) => `Ich muss jetzt weiter ${to}.`,
  bye: ['{bye}'],
  byeVisitor: (name) => `{bye} Bis bald, ${name}.`,
  asBefore: (n) => `Einer ist gekommen, und einer ist gegangen. Jetzt sind wir wieder ${word(n, 'de')}, so viele wie vorher.`,

  // Eulentour zaehlen.sind: „{Z} sind wir.“
  weAre: (n) => (n === 1 ? 'Einer ist da.' : `${W(n)} sind wir.`),
  areLeft: (n) => (n === 1 ? 'Einer ist noch da.' : `${W(n)} sind noch da.`),
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),

  // ---------- Brezeln für unterwegs (plans/crossroads-teacher-report.md, A2 und A3): für jeden eine.
  pretzels: ['Ich habe Brezeln für unterwegs dabei. Für jeden eine.', 'Hier, Brezeln für unterwegs! Für jeden von uns eine.'],
  // Die Figur des Spielers hat sie dabei: Sie fragt, ein Freund antwortet.
  pretzelsMine: [
    [['p', 'Ich habe Brezeln für unterwegs dabei. Reichen die für jeden?'], ['a', 'Ja, für jeden eine.']],
    [['p', 'Ich habe Brezeln mitgebracht. Wer will eine?'], ['a', 'Oh ja, jeder von uns bekommt eine.']],
  ],
  // Der Gast teilt sie aus.
  handOut: ['Ich teile sie aus. Für jeden eine.', 'Ich gebe jedem eine.'],
  takeOut: (n) => (n === 1 ? 'Dann hole ich eine raus.' : `Dann hole ich ${w(n)} raus.`),
  visitorToo: ['{visitor} möchte auch eine Brezel.', '{visitor} bekommt auch eine.'],

  // ---------- Sonnen-Aufkleber vom Gast (A4): für jeden einen. Eulentour zaehlen.ich „Ich zähle uns.“
  stickers: ['Ich habe Sonnen-Aufkleber für unseren Ausflug mit! Für jeden einen.', 'Hier, Sonnen-Aufkleber! Jeder bekommt einen.'],
  countFirst: ['Ich zähle uns. Dann weiß ich, wie viele ich abmache.', 'Ich zähle uns erst mal.'],
  claimUs: (n) => `${W(n)} sind wir. Also ${w(n)} Aufkleber.`,
  stickOn: (n) => (n === 1 ? 'Ich klebe einen auf.' : `Ich klebe ${w(n)} auf.`),

  // ---------- Was der Gast bemerkt, und das Ergebnis (derselbe Satz nach jeder Antwort)
  noticeMine: { pretzel: ['Oh, ich habe ja keine Brezel!', 'Oh, für mich ist keine mehr da!'], sticker: ['Oh, ich habe ja keinen Aufkleber!', 'Oh, für mich ist keiner mehr da!'] },
  noticeOther: { pretzel: (name) => `Oh, ${name} hat ja keine Brezel!`, sticker: (name) => `Oh, ${name} hat ja keinen Aufkleber!` },
  noticeSeveral: { pretzel: (k) => `Oh, ${w(k)} von uns haben keine Brezel!`, sticker: (k) => `Oh, ${w(k)} von uns haben keinen Aufkleber!` },
  noticeLeft: { pretzel: (k) => (k === 1 ? 'Oh, eine ist übrig.' : `Oh, ${w(k)} sind übrig.`), sticker: (k) => (k === 1 ? 'Oh, einer ist übrig.' : `Oh, ${w(k)} sind übrig.`) },
  putBack: { pretzel: (k) => (k === 1 ? 'Die kommt wieder in die Tüte.' : 'Die kommen wieder in die Tüte.'), sticker: (k) => (k === 1 ? 'Den klebe ich wieder auf den Bogen.' : 'Die klebe ich wieder auf den Bogen.') },
  oneMore: { pretzel: (k) => (k === 1 ? 'Ich hole noch eine.' : `Ich hole noch ${w(k)}.`), sticker: (k) => (k === 1 ? 'Ich mache noch einen ab.' : `Ich mache noch ${w(k)} ab.`) },
  // Eulentour zaehlen.sind „{Z} sind wir.“
  result: { pretzel: (n) => `${W(n)} sind wir, ${w(n)} Brezeln.`, sticker: (n) => `${W(n)} sind wir, ${w(n)} Aufkleber.`, place: (n) => `${W(n)} sind wir, ${w(n)} Plätze.` },

  // ---------- Der Weg (A5): wer vorbeikommt, probiert den Weg, den das Kind gezeigt hat.
  signTo: { home: 'nach Hause', pond: 'zum Teich', picnic: 'zur Picknickwiese', playground: 'zum Spielplatz' },
  otherWay: (to) => `Da geht es ja ${to}!`,
  lookAtSign: ['Schauen wir zusammen auf den Wegweiser.', 'Komm, wir schauen zusammen auf den Wegweiser.'],
  goThatWay: ['Dann gehe ich mal da lang.', 'Hier lang?'],
  stayLittle: ['Ich bleibe noch ein bisschen bei euch.', 'Ich warte noch kurz mit euch.'],

  // ---------- Die Bank (A6): noch nass vom Tau (Eulentour morgen.B1); der Gast wischt für jeden einen Platz trocken.
  wetBench: ['Die Bank ist noch nass vom Tau. Ich wische für jeden einen Platz trocken.', 'Oh, die Bank ist ganz nass. Ich mache für jeden einen Platz trocken.'],
  wipe: (n) => (n === 1 ? 'Dann wische ich einen Platz trocken.' : `Dann wische ich ${w(n)} Plätze trocken.`),
  sitDown: ['Setzen wir uns kurz, bevor wir losgehen.', 'Kurz hinsetzen, dann geht es los.'],
  noticeWetMine: ['Oh, mein Platz ist ja noch nass!', 'Huch, ich sitze im Nassen!'],
  noticeWet: (k) => (k === 1 ? 'Oh, einer von uns sitzt im Nassen!' : `Oh, ${w(k)} von uns sitzen im Nassen!`),
  noticeDryLeft: (k) => (k === 1 ? 'Da ist ja noch ein trockener Platz frei.' : `Da sind ja noch ${w(k)} trockene Plätze frei.`),
  wipeMore: (k) => (k === 1 ? 'Ich wische noch einen trocken.' : `Ich wische noch ${w(k)} trocken.`),
};
