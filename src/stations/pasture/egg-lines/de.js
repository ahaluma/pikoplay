// Was die Freunde und der Bauer am Hühnerstall sagen, auf Deutsch. Der Hühnerstall ist neu
// (plans/fehlende-faehigkeiten-bericht.md), darum gibt es keinen Satz aus Eulentour; alles direkt auf Deutsch
// geschrieben. Dieselben Schlüssel wie egg-lines/en.js.
const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const eier = (n) => (n === 1 ? 'ein Ei' : `${ZAHL[n]} Eier`);
const anzahl = (n) => (n === 1 ? 'eins' : ZAHL[n]);

export default {
  words: { things: 'Eier', figure: 'das Huhn', place: 'im Nest', singular: { Eier: 'ein Ei' } },
  things: { eggs: 'Eier' },
  numberSay: (n) => `${cap(ZAHL[n])}.`,

  arrive: [
    [['a', 'Hör mal, die Hühner gackern.'], ['p', 'Haben sie Eier gelegt?'], ['b?', 'Komm, wir schauen nach.']],
    [['a', 'Schau, zwei Nester am Stall.'], ['p', 'Sind da Eier drin?'], ['a', 'Wir schauen mal.']],
  ],
  farmerHello: (n) => [`Meine Hühner haben heute ${eier(n)} gelegt. Helft ihr mir beim Einsammeln?`, `Heute sind es ${eier(n)}. Legt ihr sie mit mir in den Eierkarton?`],
  henSits: ['Ein Huhn sitzt noch auf seinem Nest.', 'Aber ein Huhn brütet noch auf seinen Eiern.'],
  theseHere: (m) => (m === 1 ? 'Hier liegt ein Ei.' : `Hier liegen ${eier(m)}.`),
  intoCarton: ['Die lege ich schon mal in den Karton.', 'Die kommen zuerst in den Karton.'],
  underSay: (n) => `${cap(anzahl(n))} unter dem Huhn.`,
  claimUnder: (n) => [`Unter dem Huhn sind bestimmt ${anzahl(n)}.`, `Ich glaube, unter dem Huhn sind ${anzahl(n)}.`],
  rightSay: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
  keepFree: (n) => (n === 1 ? 'Dann halte ich einen Platz frei.' : `Dann halte ich ${ZAHL[n]} Plätze frei.`),
  henUp: ['Hopp, kleines Huhn.', 'Husch, Huhn, zeig mal deine Eier.'],
  moreEggs: ['Da sind ja mehr Eier als Plätze!', 'Oh, ein Ei hat keinen Platz.'],
  emptyPlace: ['Oh, ein Platz bleibt leer.', 'Für die Plätze reichen die Eier nicht.'],
  oopsVisible: ['Oh, ich habe die hier noch mal gezählt.', 'Hoppla, das waren die Eier im anderen Nest.'],
  oopsGuess: ['Oh, ich habe nur geraten.', 'Hoppla, das war geraten.'],
  hintHen: ['Unter das Huhn kann ich nicht schauen.', 'Wenn das Huhn nur aufstehen würde.'],
  hintCount: ['Jetzt weiß ich nicht, wie viele es sind.', 'Wie viele sind es eigentlich?'],
  inNestSay: (n) => `${cap(eier(n))} im Nest.`,
  pikoCounts: ['Ich zähle sie in den Karton.', 'Ich zähle sie mal in den Karton.'],
  result: (m, k) => `${cap(anzahl(m))} und ${anzahl(k)}, das sind ${eier(m + k)}.`,
  farmerThanks: ['Danke! Jetzt sind alle gut aufgehoben.', 'Danke, das war eine große Hilfe.'],
  farmerCake: (n) => [`Ich will einen Kuchen backen. Dafür brauche ich ${eier(n)}. Hier ist mein Korb von dieser Woche. Legst du ${ZAHL[n]} in den Karton?`, `Für einen Kuchen brauche ich ${eier(n)}. Legst du ${ZAHL[n]} aus meinem Korb in den Karton?`],
  cakeMore: (n) => [`Sind das nicht mehr als ${ZAHL[n]}?`, `Hm, sind das nicht zu viele für ${ZAHL[n]}?`],
  cakeFewer: (n) => [`Sind das schon ${ZAHL[n]}?`, `Hm, ich glaube, für ${ZAHL[n]} fehlt noch eins.`],
  cakeFix: ['Dann bringen wir es in Ordnung.', 'Das machen wir passend.'],
  cakeResult: (n) => `${cap(eier(n))} für den Kuchen.`,
  tenIntro: (m) => [`In diesen Karton passen zehn. ${cap(ZAHL[m])} sind drin.`, `Mein großer Karton hat Platz für zehn Eier. ${cap(ZAHL[m])} sind schon drin.`],
  moreSay: (n) => `Noch ${anzahl(n)}.`,
  tenPuts: ['Ich lege sie hinein.', 'Ich fülle sie auf.'],
  tenNoPlace: ['Oh, dieses Ei hat keinen Platz.', 'Der Karton ist voll, und ich habe noch ein Ei.'],
  tenEmpty: ['Oh, da ist noch ein Platz frei.', 'Hm, der Karton ist noch nicht voll.'],
  tenResult: (m, k) => `${cap(ZAHL[m])} und ${anzahl(k)}, das sind zehn.`,
  goodbye: [
    [['a', 'Tschüss, Hühner!'], ['p', 'Wo gehen wir jetzt hin?'], ['a', 'Wir gehen weiter.']],
    [['a', 'Danke für die Eier.'], ['p', 'Gehen wir weiter?'], ['b?', 'Ja, komm.']],
  ],
};
