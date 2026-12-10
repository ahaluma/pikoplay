// Was die Freunde bei den Eichhörnchen am Picknickplatz sagen, auf Deutsch. Die Eichhörnchen sind neu
// (plans/fehlende-faehigkeiten-bericht.md), darum gibt es keinen Satz aus Eulentour; alles direkt auf Deutsch
// geschrieben. Dieselben Schlüssel wie squirrel-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const nuesse = (n) => (n === 1 ? 'eine Nuss' : `${ZAHL[n]} Nüsse`);
const zahl = (n) => (n === 1 ? 'eins' : ZAHL[n]);

export default {
  words: { things: 'Nüsse', singular: { Nüsse: 'eine Nuss' } },
  numberSay: (n) => `${cap(ZAHL[n])}.`,

  arrive: [
    [['a', 'Das war ein schönes Picknick.'], ['p', 'Ist noch was übrig?'], ['b?', 'Nur ein Beutel Nüsse.']],
    [['a', 'Ich bin satt.'], ['p', 'Was ist in dem kleinen Beutel?'], ['a', 'Nüsse. Die wollte keiner.']],
  ],
  squirrelsCome: ['Schau, da kommen zwei Eichhörnchen den Baum herunter.', 'Psst, zwei Eichhörnchen klettern vom Baum.'],
  collecting: ['Die sammeln Nüsse für den Winter.', 'Die brauchen Vorrat für den Winter.'],
  rule: ['Wir können ihnen unsere Nüsse geben. Das Eichhörnchen mit weniger Nüssen bekommt die nächste.', 'Wer weniger Nüsse hat, bekommt eine aus unserem Beutel. Das ist gerecht.'],
  whoGets: ['Wer bekommt die Nuss?', 'Welches bekommt die Nuss?'],
  pickSay: ['Das hier.', 'Das da.'],
  claimFewer: ['Das hier hat weniger, sein Haufen ist so klein.', 'Schau, der kleine Haufen. Das hier hat weniger.'],
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  giveNut: ['Bitte schön, eine Nuss für dich.', 'Die Nuss ist für dich.'],
  crossOther: ['Oh, das andere schaut ganz böse.', 'Oje, das andere Eichhörnchen schimpft.'],
  takeBack: ['Dann nehme ich die Nuss erst mal zurück.', 'Dann kommt die Nuss erst mal wieder in den Beutel.'],
  oopsSmall: ['Oh, ich hab nur geschaut, wie klein der Haufen ist.', 'Hoppla, der kleine Haufen hat mich reingelegt.'],
  hintFar: ['Die Nüsse liegen so weit auseinander.', 'So viele Nüsse, überall verstreut.'],
  hintCount: ['Jetzt weiß ich gar nicht, wie viele es sind.', 'Wie viele sind das eigentlich?'],
  lineUp: (n) => (n === 1 ? 'Dann lege ich eine in die Reihe.' : `Dann lege ich ${ZAHL[n]} in eine Reihe.`),
  stillThere: ['Da liegt ja noch eine Nuss!', 'Oh, da sind noch mehr.'],
  notThatMany: ['Oh, so viele sind es gar nicht.', 'Hm, mir gehen die Nüsse aus.'],
  nutsSay: (n) => `${cap(nuesse(n))}.`,
  otherOne: ['Und wie viele hat das hier?', 'Und das hier?'],
  andThisOne: (n) => [`Und das hier hat ${nuesse(n)}.`, `Das hier hat ${nuesse(n)}.`],
  sideBySide: ['Ich lege die Nüsse nebeneinander.', 'Ich lege die Nüsse mal schön in Reihen.'],
  leftOver: (k) => (k === 1 ? 'Hier bleibt eine Nuss übrig. Das andere Eichhörnchen hat weniger.' : `Hier bleiben ${ZAHL[k]} Nüsse übrig. Das andere Eichhörnchen hat weniger.`),
  compare: (a, b) => `Das hier hatte ${nuesse(a)}, das da ${nuesse(b)}. ${cap(zahl(a))} ist weniger.`,
  oneMore: ['Es hat immer noch weniger. Hier ist noch eine.', 'Immer noch weniger. Noch eine für dich.'],
  result: (n) => `Jetzt haben beide ${nuesse(n)}.`,
  carry: ['Sie tragen ihre Nüsse auf den Baum.', 'Und hopp, mit den Nüssen den Baum hinauf.'],
  goodbye: [
    [['a', 'Tschüss, ihr Eichhörnchen!'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Komm, wir gehen weiter.']],
    [['a', 'Jetzt haben sie Vorrat für den Winter.'], ['p', 'Gehen wir weiter?'], ['b?', 'Ja, komm.']],
  ],
};
