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
  },
  // ---------- Die Geschichte um die Mathe (docs/concept.md). Eulentour: ankommen.*, erste.C1, brot.jede,
  // schauen.*, tauchen.kruemel, landen.*, weg.*, weiter.*, mit KLEIN, GROSS, SCHULE aus saetze-alter.js.
  arrive: [
    [['a', 'Da ist der Teich.'], ['b', 'Oh, die Enten warten schon!'], ['a', 'Ich habe Brot dabei.']],
    [['p', 'Wo sind denn die Enten?'], ['a', 'Dort draußen. {Warte|Wartet}, ich hole das Brot.']],
    [['a', 'Ich mag Enten füttern.'], ['b?', 'Ich auch. Hier ist es so still.'], ['a', 'Ich habe eine ganze Tüte Brot dabei.']],
  ],
  arriveMine: [
    [['a', 'Da ist der Teich.'], ['p', 'Soll ich das Brot auspacken?'], ['a', 'Ja, gern. Die Enten warten schon!']],
    [['p', 'Wo sind denn die Enten?'], ['a', 'Dort draußen. Gut, dass du Brot dabeihast.']],
    [['a', 'Ich mag Enten füttern.'], ['p', 'Habe ich genug Brot dabei?'], ['a', 'Eine ganze Tüte! Das reicht bestimmt.'], ['b?', 'Da freuen sich die Enten.']],
  ],
  comeOver: {
    little: ['Da kommen sie!', 'Sie haben uns gesehen!', '{Schau|Schaut}, sie kommen!'],
    middle: ['Da kommen sie angeschwommen.', 'Jetzt haben sie uns gesehen.', '{Schau|Schaut}, sie kommen schon.'],
    big: ['Da kommen sie angeschwommen. Die wissen genau, dass wir Brot haben.', 'Jetzt haben sie uns gesehen. Die Tüte kennen sie schon.', '{Schau|Schaut}, sie kommen schon. Wer ist wohl zuerst da?'],
  },
  hungry: {
    little: ['Die sehen hungrig aus.', 'Die wollen Brot.', 'Hungrige Enten!'],
    middle: ['Die Enten sehen hungrig aus.', 'Die Enten haben bestimmt Hunger.', '{Hör|Hört} mal, wie sie schnattern.'],
    big: ['Die Enten haben bestimmt Hunger. Sie suchen schon die ganze Zeit nach Futter.', '{Hör|Hört} mal, wie sie schnattern. Die wollen ihr Frühstück.', 'Die sehen hungrig aus. Jede will etwas abhaben.'],
    school: ['Die Enten haben bestimmt Hunger. Beim Gründeln stecken sie den Kopf unter Wasser und suchen Futter.', '{Hör|Hört} mal, wie sie schnattern. So betteln Enten.', 'Die sehen hungrig aus. Jede will etwas abhaben.'],
  },
  whyCount: {
    little: ['Jede Ente braucht Brot.', 'Jede will etwas haben.'],
    middle: ['Ich muss wissen, wie viel Brot wir brauchen.', 'Jede Ente soll etwas bekommen.'],
    big: ['Ich muss wissen, wie viel Brot wir brauchen. Jede Ente will ihren Teil.', 'Jede Ente soll etwas bekommen, keine soll leer ausgehen.'],
    school: ['Ich muss wissen, wie viel Brot wir brauchen. Dafür muss ich erst die Enten zählen.', 'Jede Ente soll etwas bekommen. Also müssen wir wissen, wie viele es sind.'],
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
    middle: ['Das schmeckt ihnen.', '{Hör|Hört} mal, wie sie schnattern!', 'Die da hat ihr Stück ganz schnell verschluckt.'],
    big: ['Das schmeckt ihnen. {Hör|Hört} mal, wie zufrieden sie schnattern!', 'Die da hat ihr Stück in einem Happs verschluckt.', 'Jetzt sind sie viel fröhlicher.'],
  },
  watch: {
    little: ['Die schwimmen schnell!', 'Wie die schaukeln!', 'Das Wasser glitzert!'],
    middle: ['Die schwimmen aber schnell.', '{Schau|Schaut} mal, wie sie auf dem Wasser schaukeln.', 'Das Wasser glitzert in der Sonne.'],
    big: ['Die schwimmen aber schnell. Ihre Füße paddeln unter Wasser wie verrückt.', '{Schau|Schaut} mal, wie sie auf den kleinen Wellen schaukeln.', 'Das Wasser glitzert in der Sonne wie tausend kleine Spiegel.'],
    school: ['Die schwimmen aber schnell. Unter Wasser paddeln ihre Schwimmfüße wie kleine Ruder.', 'Sie schaukeln auf den Wellen wie kleine Boote.', 'Das Wasser glitzert in der Sonne. Jede kleine Welle wirft Licht zurück wie ein Spiegel.'],
  },
  whatAreTheyDoing: [[['p', 'Was machen die denn da?'], ['a', 'Sie tauchen nach den Krümeln.']], [['a', '{Schau|Schaut}, sie tauchen nach den Krümeln!']]],
  watchThem: {
    little: ['Kommen sie wieder?', 'Wie lange bleiben die da unten?'],
    middle: ['Hoffentlich kommen alle wieder hoch.', 'Ich passe auf, dass alle wiederkommen.'],
    big: ['Ich passe auf, dass alle wieder hochkommen.', 'Wir passen auf, bis alle wieder oben sind.'],
  },
  landing: { little: ['{Hör|Hört} mal! Noch mehr Enten!', '{Schau|Schaut} hoch! Besuch!'], middle: ['{Hör|Hört} mal, da kommen noch Enten.', '{Schau|Schaut} mal hoch, wir kriegen Besuch!'], big: ['{Hör|Hört} mal, da kommen noch Enten. Die wollen auch Brot.', '{Schau|Schaut} mal hoch, wir kriegen Besuch! Hoffentlich reicht das Brot.'] },
  landingFed: { little: ['{Hör|Hört} mal! Noch mehr Enten!', '{Schau|Schaut} hoch! Besuch!'], middle: ['{Hör|Hört} mal, da kommen noch Enten.', '{Schau|Schaut} mal hoch, wir kriegen Besuch!'], big: ['{Hör|Hört} mal, da kommen noch Enten. Die haben das Brot gerochen.', '{Schau|Schaut} mal hoch, wir kriegen Besuch! Bei uns gab es Brot, das spricht sich herum.'] },
  landingOne: { little: ['{Hör|Hört} mal! Eine Ente!', '{Schau|Schaut} hoch! Besuch!'], middle: ['{Hör|Hört} mal, da kommt noch eine Ente.', '{Schau|Schaut} mal hoch, wir kriegen Besuch!'], big: ['{Hör|Hört} mal, da kommt noch eine Ente. Die will auch Brot.', '{Schau|Schaut} mal hoch, wir kriegen Besuch! Hoffentlich reicht das Brot.'] },
  landingFedOne: { little: ['{Hör|Hört} mal! Eine Ente!', '{Schau|Schaut} hoch! Besuch!'], middle: ['{Hör|Hört} mal, da kommt noch eine Ente.', '{Schau|Schaut} mal hoch, wir kriegen Besuch!'], big: ['{Hör|Hört} mal, da kommt noch eine Ente. Die hat das Brot gerochen.', '{Schau|Schaut} mal hoch, wir kriegen Besuch! Bei uns gab es Brot, das spricht sich herum.'] },
  leavingOne: { little: ['Eine ist satt.', 'Eine will los.'], middle: ['Eine sieht satt aus.', 'Eine schlägt schon mit den Flügeln.'], big: ['Eine sieht satt aus. Sie schlägt schon mit den Flügeln.', 'Eine hat genug. Gleich fliegt sie los.'] },
  leaving: { little: ['Ein paar sind satt.', 'Ein paar wollen los.'], middle: ['Ein paar sehen satt aus.', 'Ein paar schlagen schon mit den Flügeln.'], big: ['Ein paar sehen satt aus. Sie schlagen schon mit den Flügeln.', 'Ein paar haben genug. Gleich fliegen sie los.'] },
  goodbye: [
    [['a', 'Die Enten sind satt.'], ['b?', 'Tschüss, Enten!']],
    [['a', 'Jetzt schwimmen die Enten wieder hinaus.'], ['b?', 'Bis zum nächsten Mal, Enten.']],
    [['a', 'Jetzt haben sie genug.'], ['p', 'Kommen wir morgen wieder?'], ['b', 'Klar. Dann bringen wir wieder Brot mit.']],
  ],
  moveOn: [[['a', 'Das war schön.'], ['p', 'Wohin gehen wir jetzt?']], [['a', 'Zeit zum Weitergehen.']], [['a', 'Ich komme bald wieder her.'], ['b?', 'Ich auch. {Komm|Kommt}.']]],
  ducks: (n) => `${De(n, 'eine Ente', 'Enten')}.`,
  letUsCount: 'Wir zählen nach.',
  eachTappedOnce: (n) => `${De(n, 'eine Ente', 'Enten')}. Jede einmal gezählt.`,
  // Eulentour brot.sind, brot.lege, fuettern.*
  pieces: (n) => (n === 1 ? 'Ein Brotstück.' : `${W(n)} Brotstücke.`),
  putOutN: (n) => (n === 1 ? 'Ich lege ein Brotstück hin.' : `Ich lege ${word(n, 'de')} Brotstücke hin.`),
  // Was jemand behauptet, mit eigenen Worten gesagt, bevor jemand fragt, ob es stimmt. Eulentour: brot.glaube
  // (mit KLEIN, GROSS und SCHULE), landen.jetzt, tauchen.sind.
  claimPieces: (n) => (n === 1 ? 'Das ist ein Brotstück, für jede Ente eins.' : `Das sind ${word(n, 'de')} Brotstücke, für jede Ente eins.`),
  claimEnough: { little: ['Das reicht, glaube ich.', 'Das reicht.'], middle: ['Ich glaube, das reicht.', 'Das reicht bestimmt für alle.'], big: ['Ich glaube, das reicht. Ganz sicher bin ich mir aber nicht.', 'Das reicht bestimmt für alle.'], school: ['Ich glaube, das reicht. Geschätzt ist aber nicht gezählt.', 'Das reicht bestimmt für alle.'] },
  claimDived: (n) => (n === 1 ? 'Ich glaube, eine ist getaucht.' : `Ich glaube, ${word(n, 'de')} sind getaucht.`),
  claimAll: (n, all) => (all ? `Es sind immer noch ${de(n, 'eine Ente', 'Enten')}.` : `Jetzt sind es nur noch ${de(n, 'eine Ente', 'Enten')}.`),
  claimNow: (n) => (n === 1 ? 'Jetzt ist es eine Ente.' : `Jetzt sind es ${word(n, 'de')} Enten.`),
  putOutSome: 'Ich lege Brot hin.',
  right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  countBread: 'Ich zähle das Brot.',
  breadAndDucks: (b, n) => `${De(b, 'ein Brotstück', 'Brotstücke')} und ${de(n, 'eine Ente', 'Enten')}.`,
  feedNow: '{Schau|Schaut}, sie kommen ans Ufer. Jetzt füttern wir sie.',
  leftOver: (k) => (k === 1 ? 'Ein Brotstück ist noch da.' : `${W(k)} Brotstücke sind noch da.`),
  keepIt: 'Das heben wir auf.',
  justEnough: 'Jede Ente hat ein Brotstück bekommen.',
  gotNothing: (k) => (k === 1 ? 'Die Ente hier hat noch nichts.' : 'Die Enten hier haben noch nichts.'),
  fetchMore: 'Holst du noch Brot aus der Tüte?',
  getMore: () => 'Ich hole noch Brot aus der Tüte.',
  // Eulentour tauchen.kruemel, tauchen.sind, tauchen.ich1, tauchen.wieder
  underWater: (n) => (n === 1 ? 'Eine ist unter Wasser.' : `${W(n)} sind unter Wasser.`),
  onTop: 'Oben',
  under: 'Unter Wasser',
  moreOnTop: 'Oben sind mehr.',
  moreUnder: 'Unter Wasser sind mehr.',
  onTopAndUnder: (m, k) => `${m === 1 ? 'Eine ist' : `${W(m)} sind`} oben geblieben, ${k === 1 ? 'eine war' : `${word(k, 'de')} waren`} unter Wasser.`,
  dived: (k) => (k === 1 ? 'Eine ist getaucht.' : `${W(k)} sind getaucht.`),
};
