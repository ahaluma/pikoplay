// What the friends say at the pond, in German. The lines come from Eulentour's pond
// (js/stationen/teich/saetze.js, saetze-alter.js) where it has one, and are otherwise written in German, not
// translated from the English. The same keys as lines/en.js.
import { word } from '../../../play/visit.js';

const W = (n) => { const w = word(n, 'de'); return w.charAt(0).toUpperCase() + w.slice(1); };
// "eine Ente", "ein Brotstück", "drei Enten".
const de = (n, one, many) => (n === 1 ? one : `${word(n, 'de')} ${many}`);
const De = (n, one, many) => { const t = de(n, one, many); return t.charAt(0).toUpperCase() + t.slice(1); };

export default {
  words: {
    things: 'Enten',
    singular: { Enten: 'eine Ente', Brotstücke: 'ein Brotstück', Stücke: 'ein Stück' },
    figure: { nom: 'die Enten', acc: 'die Enten', dat: 'den Enten' },
    place: 'auf dem Teich',
    bread: (n) => (n === 1 ? 'Brotstück' : 'Brotstücke'),
    food: { pieces: 'Brotstücke', crumbs: 'Krümel' },
  },
  onePieceEach: {
    little: ['Jede Ente kriegt ein Stück.', 'Ein Stück für jede Ente.'],
    middle: ['Jede Ente soll ein Brotstück bekommen.', 'Für jede Ente ein Stück, das ist gerecht.'],
    big: ['Jede Ente soll ein Brotstück bekommen, sonst gibt es Streit.', 'Für jede ein Stück. Sonst schnappen die Schnellen alles weg.'],
    school: ['Jede Ente soll ein Brotstück bekommen. Ein Stück pro Ente, das ist die Regel.', 'Für jede Ente genau ein Stück. Sonst fressen die schnellsten alles allein.'],
  },
  breadTime: ['Jetzt gibt es Brot!', 'So, jetzt kommt das Brot.', 'Ich mache die Tüte auf.'],
  eaten: {
    little: ['Lecker!', 'Das schmeckt ihnen!', 'Alles weg!'],
    middle: ['Das schmeckt ihnen.', '{Hör|Hört} mal, wie sie schnattern!', '{@it}Die da hat ihr Stück ganz schnell verschluckt.'],
    big: ['Das schmeckt ihnen. {Hör|Hört} mal, wie zufrieden sie schnattern!', '{@it}Die da hat ihr Stück in einem Happs verschluckt.', 'Jetzt sind sie viel fröhlicher.'],
  },
  ducks: (n) => `${De(n, 'eine Ente', 'Enten')}.`,
  // ---------- Piko als Lehrerin (entschieden am 9. Dezember 2026): Der Gast holt, legt hin und behauptet; er
  // bemerkt, was nicht passt, und benennt seinen Irrtum erst danach; Piko spricht nach jeder Antwort das
  // Ergebnis aus. Neu auf Deutsch geschrieben, wo Eulentour keinen Satz hat.
  // Piko sagt das Problem und bittet den Gast, das Brot hinzulegen. Der Gast weiß nicht, wie viele Stücke.
  askGuest: (g) => [`${g}, legst du das Brot aufs Brett?`, `${g}, magst du das Brot aufs Brett legen?`],
  guestUnsure: ['Wie viele Stücke denn? Dafür muss ich wissen, wie viele Enten da sind.', 'Hm, wie viele Enten sind das eigentlich? Sonst weiß ich nicht, wie viel Brot.'],
  tryFirst: ['Ich lege Brot hin.', 'Ich lege mal ein bisschen Brot hin.'],
  // Eulentour fuettern.*: „Die Ente hier hat noch nichts.“, „Ein Brotstück ist noch da.“
  noticeWaiting: (k) => (k === 1 ? ['{@it}Die Ente hier hat noch nichts.', 'Oh, {@it}die da geht leer aus!'] : ['{@it}Die Enten hier haben noch nichts.', 'Oh, {@it}die da gehen leer aus!']),
  noticeLeft: (k) => (k === 1 ? ['Ein Brotstück ist noch da.', 'Da liegt ja noch eins.'] : [`${W(k)} Stücke sind noch da.`, `Da liegen ja noch ${word(k, 'de')}.`]),
  mistake: {
    miscounted: ['Ach, da habe ich mich verzählt.', 'Hoppla, verzählt.'],
    guessed: ['Ach, das hat doch nicht gereicht.', 'Hoppla, da habe ich nur geraten.'],
    forgot: ['Ach, die unter Wasser habe ich vergessen.', 'Hoppla, die Taucher habe ich vergessen.'],
    shared: ['Ach, {@it}die da hat zu viel gekriegt.', 'Hoppla, falsch verteilt.'],
  },
  putBack: (k) => (k === 1 ? 'Ich lege eins zurück.' : `Ich lege ${word(k, 'de')} zurück.`),
  result: (n, food) => `${De(n, 'eine Ente', 'Enten')}, ${food === 'crumbs' ? de(n, 'ein Krümel', 'Krümel') : de(n, 'ein Stück', 'Stücke')}. Für jede eins.`,
  resultLeft: (n, food, k) => `${De(n, 'eine Ente', 'Enten')}, ${food === 'crumbs' ? de(n, 'ein Krümel', 'Krümel') : de(n, 'ein Stück', 'Stücke')}. ${k === 1 ? 'Eins ist' : `${W(k)} sind`} übrig.`,
  allBack: ['Alle wieder da!', 'Alle sind wieder oben!'],
  topUnderAll: (m, k, n) => `${m === 1 ? 'Eine' : W(m)} oben, ${k === 1 ? 'eine' : word(k, 'de')} unter Wasser. ${De(n, 'eine Ente', 'Enten')}.`,
  // Eulentour brot.sind, brot.lege, fuettern.*
  pieces: (n) => (n === 1 ? 'Ein Brotstück.' : `${W(n)} Brotstücke.`),
  putOutN: (n) => (n === 1 ? 'Ich lege ein Brotstück hin.' : `Ich lege ${word(n, 'de')} Brotstücke hin.`),
  // Was der Gast behauptet, mit eigenen Worten gesagt, bevor er das Kind um Hilfe fragt. Eulentour: brot.glaube
  // (mit KLEIN, GROSS und SCHULE), tauchen.sind.
  claimEnough: { little: ['Das reicht, glaube ich.', 'Das reicht.'], middle: ['Ich glaube, das reicht.', 'Das reicht bestimmt für alle.'], big: ['Ich glaube, das reicht. Ganz sicher bin ich mir aber nicht.', 'Das reicht bestimmt für alle.'], school: ['Ich glaube, das reicht. Geschätzt ist aber nicht gezählt.', 'Das reicht bestimmt für alle.'] },
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  breadAndDucks: (b, n) => `${De(b, 'ein Brotstück', 'Brotstücke')} und ${de(n, 'eine Ente', 'Enten')}.`,
  feedNow: '{Schau|Schaut}, sie kommen ans Ufer. Jetzt füttern wir sie.',
  keepIt: 'Das heben wir für später auf.',
  // ---------- Die Leiter (plans/hauptaufgabe-stufen-konzept.md): was der Gast beim Absteigen aus eigener Not sagt,
  // und was Piko dann vorschlägt. Nie „du hast …“: Der Gast spricht von sich.
  hintHowMany: ['Ich müsste erst wissen, wie viele Enten es sind.', 'Wie viele Enten sind das eigentlich?'],
  hintCount: ['Jetzt weiß ich gar nicht mehr, wie viele es sind.', 'Jetzt bin ich ganz durcheinander. Wie viele sind es denn?'],
  hintEach: ['Wer hat denn schon was, und wer nicht?', 'Welche Ente hat schon was?'],
  eachTogether: ['Komm, wir bringen jeder Ente ihr Stück. {@a}Eins für die hier, {@b}eins für die da.', 'Wir geben jeder Ente ihr Stück. {@a}Eins für die, {@b}eins für die.'],
  needN: (n) => (n === 1 ? 'Eine Ente, dann brauchen wir ein Stück.' : `${W(n)} Enten, dann brauchen wir ${word(n, 'de')} Stücke.`),
  addN: (k) => (k === 1 ? 'Dann lege ich noch eins dazu.' : `Dann lege ich noch ${word(k, 'de')} dazu.`),
  takeN: (k) => (k === 1 ? 'Dann nehme ich eins weg.' : `Dann nehme ich ${word(k, 'de')} weg.`),
  fetchMore: 'Holst du noch Brot aus der Tüte?',
  getMore: () => 'Ich hole noch Brot aus der Tüte.',
  // ---------- Der Rahmen eines kurzen Besuchs (Ablauf vom 10. Dezember 2026): ein Satz beim Ankommen, einer zum Schluss.
  arrive: ['Die Enten sind da.', 'Da sind ja die Enten.', 'Oh, die Enten warten schon.'],
  arriveDiving: ['{Schau|Schaut}, ein paar Enten tauchen nach Wasserpflanzen.', 'Oh, die Enten tauchen gerade nach Futter.'],
  arriveTwo: ['Heute sind nur zwei Enten da.', '{Schau|Schaut}, zwei Enten warten auf uns.'],
  closing: ['So, wir packen ein.', 'Tschüss, Enten!', 'Jetzt gehen wir weiter.'],
  // ---------- Enten tauchen (dive-ducks.js): die Regel, vor jeder Frage.
  waitForAll: { little: ['Das Brot gibt es, wenn alle oben sind.', 'Erst kommen alle hoch. Dann gibt es Brot.'], middle: ['Wir werfen das Brot erst, wenn alle wieder oben sind.', 'Wir warten, bis alle oben sind. Dann gibt es Brot.'], big: ['Wir werfen das Brot erst, wenn alle wieder oben sind. Sonst gehen {@under}die da unten leer aus.', 'Wir warten, bis alle oben sind. Dann kriegt jede Ente ein Stück.'] },
  // Eulentour tauchen.sind: „Jetzt sind es nur noch drei Enten.“
  claimAll: (n) => `Es sind ${de(n, 'eine Ente', 'Enten')}. Ich lege ${de(n, 'ein Stück', 'Stücke')} hin.`,
  // ---------- Zwei Enten teilen (share-crumbs.js). Eulentour buchten.noch, verteilen.*, einigen.*.
  crumbWords: { things: 'Krümel', singular: { Krümel: 'einen Krümel' }, figure: { nom: 'die Enten', acc: 'die Enten', dat: 'den Enten' } },
  crumbsLeft: ['Ich habe noch ein paar Krümel.', 'In der Tüte sind noch Krümel.'],
  guestShares: ['Ich verteile sie. {@a}Einer für dich, {@b}einer für dich.', 'Ich teile sie aus. {@a}Einer für die hier, {@b}einer für die da.'],
  claimShared: ['Jetzt haben beide gleich viel.', 'So. Beide haben gleich viel.'],
  noticeMore: ['Oh, {@more}die da hat mehr!', '{@fewer}Die guckt immer zum anderen Häufchen.'],
  shareAgain: ['Wir teilen sie noch einmal neu.', 'Komm, wir fangen noch einmal von vorn an.'],
  takeTurns: ['Immer abwechselnd: {@a}einer für die hier, {@b}einer für die da.', 'Abwechselnd: {@a}einer für dich, {@b}einer für dich.'],
  firstRound: ['Ich fange an: {@a}einer für die hier, {@b}einer für die da. Machst du weiter?', 'Die erste Runde gebe ich. Und dann du.'],
  makeFair: ['Machst du es gerecht?', 'Kriegst du das gerecht hin?'],
  showGive: (k) => `{@from}Die hier gibt {@to}der da einen ab. Jetzt haben beide ${word(k, 'de')}.`,
  showBag: (k) => `{@it}Der kommt zurück in die Tüte. Jetzt haben beide ${word(k, 'de')}.`,
  sameTime: ['Die sind gleichzeitig fertig.', 'Beide gleichzeitig fertig!'],
  noCrumbs: ['{@it}Die da hat keinen.', '{@it}Die hier hat noch gar nichts.'],
  crumbsN: (n) => (n === 1 ? 'Ein Krümel.' : `${W(n)} Krümel.`),
  shareResult: (k, left) => `Zwei Enten, jede hat ${de(k, 'einen Krümel', 'Krümel')}.${left ? ` ${left === 1 ? 'Einer ist' : `${W(left)} sind`} übrig.` : ''}`,
};
