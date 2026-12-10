// Was Piko bei den Spielen im Baumhaus sagt, auf Deutsch (docs/languages.md). Aus Eulentours Baumhaus
// (js/stationen/baumhaus/saetze.js und saetze-alter.js: heute.*, ku.*, ta.*, d.*, me.*, w.*, pe.*); die Eule heißt hier Piko.
// Dieselben Schlüssel wie game-lines/en.js. Im Baumhaus sind Piko, der Gast des Tages und die Figur des Spielers; die
// Figur des Spielers sagt nur, was das Kind antwortet.
import { word, Word } from '../../../play/visit.js';
// Ein Name am Satzanfang ("der Fuchs" wird "Der Fuchs").
const up = (s) => { const t = String(s ?? ''); return t.charAt(0).toUpperCase() + t.slice(1); };
export default {
  words: { things: 'Kugeln', singular: { Kugeln: 'Kugel', Perlen: 'Perle' } },
  things: { balls: 'Kugeln', pairs: 'Paare', beads: 'Perlen' },
  // ---------- Ein Spiel (Eulentour heute.*)
  today: { balls: 'Heute nehmen wir die Kugeln.', cards: 'Heute nehmen wir die Karten.', beads: 'Heute nehmen wir die Perlen.', colours: 'Heute raten wir Farben.', dice: 'Heute spielen wir das Würfelspiel.' },
  // ---------- Der Kugelautomat (Eulentour ku.*)
  rules: {
    little: ['Blau für dich. Rot für mich.'],
    middle: ['Blau ist für dich. Rot ist für mich.'],
  },
  first: {
    little: ['Wer hat zuerst {n} Kugeln?'],
    middle: ['Wer zuerst {n} Kugeln in der Dose hat, gewinnt.'],
    school: ['Wer zuerst {n} Kugeln in der Dose hat, gewinnt. Der Automat entscheidet, nicht wir.'],
  },
  turn: ['Drehst du am Knopf?'],
  yourTurn: ['Jetzt bist du dran.', 'Du bist wieder dran.'],
  myTurn: ['Jetzt drehe ich.', 'Ich bin dran.'],
  colour: {
    blue: ['Blau. {@it}Die ist für dich.', 'Eine blaue. {@it}Die bekommst du.'],
    red: ['Rot. {@it}Die ist für mich.', 'Eine rote. {@it}Die bekomme ich.'],
    yellow: {
      little: ['Gelb. {@it}Die ist für keinen.', 'Eine gelbe. {@it}Die zählt nicht.'],
      middle: ['Gelb. {@it}Die ist für keinen.', 'Eine gelbe. {@it}Die zählt nicht.'],
      big: ['Gelb. {@it}Die gehört keinem von uns. Also zählt sie nicht.'],
      school: ['Gelb. {@it}Die gehört keinem von uns. Also bekommt sie keiner.'],
    },
  },
  empty: (n) => (n === 1 ? 'Ein Platz ist noch leer.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'][n] ?? n} Plätze sind noch leer.`),
  needSay: (n) => (n === 1 ? 'Noch eine.' : `Noch ${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'][n] ?? n}.`),
  // Wer vorn liegt: Piko sagt, was geschehen ist. Liegt sie selbst vorn, freut sie sich leise.
  won: {
    me: {
      little: ['Deine Dose ist voll.', 'Deine Dose ist zuerst voll.'],
      middle: ['Deine Dose ist zuerst voll geworden.', 'Deine Dose ist voll. Du warst schneller da.'],
      big: ['Deine Dose ist zuerst voll geworden.', 'Deine Dose ist voll. Du warst schneller als ich.'],
      school: ['Deine Dose ist zuerst voll geworden.', 'Deine Dose ist voll. Der Automat war heute auf deiner Seite.'],
    },
    piko: {
      little: ['Meine Dose ist voll.', 'Meine Dose ist voll. Glück gehabt.'],
      middle: ['Meine Dose ist voll. Das war Zufall.', 'Meine Dose ist voll. Ich hatte Glück.', 'Dieses Mal war ich schneller als du.'],
      big: ['Meine Dose ist voll. Das war reiner Zufall.', 'Meine Dose ist voll. Beim Drehen hatte ich Glück.', 'Dieses Mal war ich schneller. Nächstes Mal bist es vielleicht du.'],
      school: ['Meine Dose ist voll. Das war reines Glück. Das hat nichts damit zu tun, wer besser spielt.', 'Meine Dose ist voll. Beim Drehen kann jeder Glück haben. Heute war ich es.', 'Dieses Mal war ich schneller. Beim nächsten Mal kann es genau andersherum sein.'],
    },
  },
  close: {
    little: ['Das war knapp.'],
    middle: ['Das war knapp.'],
    big: ['Das war knapp. Fast hätte es andersherum ausgehen können.'],
    school: ['Das war knapp. Mit einer Kugel mehr wäre es andersherum ausgegangen.'],
  },
  // ---------- Der Stern an der Tafel (Eulentour ta.*)
  // Der Gast am Kugelautomaten: Die gelben Kugeln gehören ihm (neu, 10. Dezember 2026). Auf Deutsch geschrieben.
  rulesGuest: ['Und Gelb ist für mich!', 'Dann ist Gelb meins!'],
  colourMine: ['Gelb! Die ist meine.', 'Eine gelbe. Die gehört mir.'],
  guestNeeds: (n) => (n === 1 ? 'Mir fehlt nur noch eine!' : `Mir fehlen noch ${word(n, 'de')}.`),
  guestAsks: ['Stimmt das?', 'Hab ich recht?'],
  guestEmpty: (n, who) => `${n === 1 ? 'Ein Platz ist' : `${Word(n, 'de')} Plätze sind`} noch leer. ${up(who)} braucht noch ${n === 1 ? 'eine' : word(n, 'de')}.`,
  guestOops: ['Oh, ich hab mich verzählt.', 'Hoppla, verzählt.'],
  wonGuest: ['Meine Dose ist zuerst voll!', 'Meine Dose ist voll! Glück gehabt.'],
  noStar: (who) => `${up(who)} war heute am schnellsten. Diesmal gibt es keinen Stern für uns zwei.`,
  // Kugeln zurück: Der Gast legt zuerst ein paar hinein.
  guestPuts: ['Ich helfe. Ich lege ein paar von deinen Kugeln rein.', 'Warte, ich helfe dir. Ein paar von deinen kommen rein.'],
  guestPutClaim: (k) => `So. Das sind genau ${word(k, 'de')}.`,
  // Perlen verstecken, zweite Runde: Der Gast rät zuerst.
  guestGuess: (n) => (n === 1 ? 'Ich glaube, Piko hat eine Perle versteckt.' : `Ich glaube, Piko hat ${word(n, 'de')} Perlen versteckt.`),
  guessOops: ['Oh, falsch geraten.', 'Hoppla, da hab ich falsch geraten.'],
  starYou: ['Dein Stern kommt an die Tafel.', 'Ich male dir einen Stern an die Tafel.'],
  starMe: ['Mein Stern kommt an die Tafel.', 'Ich male mir einen Stern an die Tafel.'],
  // ---------- Danach (Eulentour d.*)
  back: { little: ['Die Kugeln kommen in die Bahn.'], middle: ['Die Kugeln kommen zurück in die Kugelbahn.'] },
  lie: (n) => (n === 0 ? 'Die Bahn ist noch leer.' : n === 1 ? 'In der Bahn liegt eine Kugel.' : `In der Bahn liegen ${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][n] ?? n} Kugeln.`),
  mine: ['Ich lege meine dazu.'],
  missingSay: (n) => (n === 1 ? 'Eine fehlt noch.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'][n] ?? n} fehlen noch.`),
  away: {
    little: ['Das Spiel kommt in die Kiste.'],
    middle: ['Wir räumen das Spiel in die Kiste.'],
    big: ['Wir räumen das Spiel in seine Kiste. Dann finden wir es morgen wieder.'],
    school: ['Wir räumen das Spiel in seine Kiste. Dann fehlt morgen nichts.'],
  },
  inPlace: {
    little: ['Alles ist aufgeräumt.'],
    middle: ['Alles ist wieder an seinem Platz.'],
    big: ['Alles ist wieder an seinem Platz. So mag ich mein Baumhaus.'],
    school: ['Alles ist wieder an seinem Platz. Das Baumhaus sieht aus, als hätten wir gar nicht gespielt.'],
  },
  // ---------- Welches Spiel (Eulentour w.*)
  which: ['Welches Spiel spielen wir?'],
  take: { balls: 'Ich nehme die Kugeln.', cards: 'Ich nehme die Karten.', beads: 'Ich nehme die Perlen.', colours: 'Ich möchte Farben raten.', dice: 'Ich nehme das Würfelspiel.' },
  then: ['Dann spielen wir das.'],
  starBoth: ['Wir bekommen beide einen Stern.', 'Für jeden von uns kommt ein Stern an die Tafel.'],
  // ---------- Memory (Eulentour me.*, d.neben, d.du, d.ich, d.mehr)
  cardsRule: {
    little: ['Wir suchen zwei gleiche Karten.'],
    middle: ['Wir suchen zwei gleiche Karten.'],
    big: ['Wir suchen zwei gleiche Karten. Wer sich merkt, wo sie liegen, findet mehr.'],
    school: ['Wir suchen zwei gleiche Karten. Wer sich die Plätze merkt, findet mehr Paare.'],
  },
  youStart: ['Fang du an.', 'Du fängst an.'],
  pairYou: ['Die sind gleich. Das Paar gehört dir.'],
  pairMe: ['Die sind gleich. Das Paar gehört mir.'],
  different: {
    little: ['Die sind verschieden.'],
    middle: ['Die sind verschieden.'],
    big: ['Die sind verschieden. Ich merke mir, wo sie liegen.'],
    school: ['Die sind verschieden. Ich merke mir beide Plätze für später.'],
  },
  myCards: ['Jetzt bin ich dran.', 'Ich decke zwei Karten auf.'],
  yourCards: ['Jetzt bist du dran.', 'Du bist wieder dran.'],
  score: (me, piko) => `Du hast ${pairs(me)}. Ich habe ${pairs(piko)}.`,
  cardsWon: {
    me: { little: ['Du hast mehr Paare.'], middle: ['Du hast mehr Paare gefunden.', 'Du hast dir mehr Karten gemerkt.'], big: ['Du hast mehr Paare gefunden. Dein Gedächtnis ist stark.', 'Du hast dir mehr Karten gemerkt als ich.'], school: ['Du hast mehr Paare gefunden. Dein Gedächtnis arbeitet wie ein Fotoapparat.', 'Du hast dir mehr Karten gemerkt als ich.'] },
    piko: { little: ['Ich habe mehr Paare.'], middle: ['Dieses Mal hatte ich Glück.', 'Dieses Mal habe ich mehr gefunden.'], big: ['Dieses Mal hatte ich Glück beim Aufdecken.', 'Dieses Mal habe ich mehr gefunden. Das kann sich schnell ändern.'], school: ['Dieses Mal hatte ich Glück beim Aufdecken.', 'Dieses Mal habe ich mehr gefunden. Bei diesem Spiel kann sich das schnell ändern.'] },
    both: ['Wir haben gleich viele Paare.'],
  },
  rows: {
    little: ['Oben liegen meine Paare. Unten liegen deine.'],
    middle: ['Oben liegen meine Paare. Unten liegen deine.'],
    big: ['Oben liegen meine Paare, unten deine. So kann man gut vergleichen.'],
    school: ['Oben liegen meine Paare, unten deine. Nebeneinander sieht man sofort, welche Reihe länger ist.'],
  },
  // Was Piko über die Reihen sagt (aus ihrer Sicht), und was die Figur des Spielers sagt (aus der Sicht des Kindes).
  longer: { me: 'Deine Reihe ist länger.', piko: 'Meine Reihe ist länger.' },
  longerSay: { me: 'Meine Reihe ist länger.', piko: 'Deine Reihe ist länger.' },
  morePairs: (n) => (n === 1 ? 'Ein Paar mehr.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs'][n] ?? n} Paare mehr.`),
  // Memory zu dritt (17b): die echten Regeln, und danach, wer mehr Paare hat, das Kind oder der Gast.
  goAgainRule: ['Wer ein Paar findet, darf gleich noch einmal.', 'Wer ein Paar findet, ist gleich noch mal dran.'],
  againYou: ['Du darfst noch einmal.', 'Noch mal du.'],
  againMe: ['Ich darf noch einmal.', 'Noch mal ich.'],
  allFound: ['Alle Paare sind gefunden.', 'Keine Karte liegt mehr verdeckt da.'],
  claimMore: ['Ich glaube, ich habe mehr Paare.', 'Ich glaube, ich hab mehr.'],
  claimOops: ['Oh, ich habe ja weniger.', 'Oh, da hab ich mich verguckt.'],
  oneToOne: ['Ich lege jedem Paar eins gegenüber.', 'Jetzt lege ich immer eins gegenüber.'],
  pickAgain: ['Schau, wo ein Paar allein liegt. Wer hat mehr Paare?', 'Schau, was sich gegenüberliegt. Wer hat mehr?'],
  whoMoreSay: (side, name) => (side === 'me' ? 'Ich habe mehr Paare.' : side === 'piko' ? 'Du hast mehr Paare.' : `${cap(String(name))} hat mehr Paare.`),
  pairsResult: (me, other, name, kind) => (name
    ? `Du hast ${pairsN(me)}, ${String(name)} ${pairsN(other)}. ${kind === 'me' ? 'Du hast mehr.' : kind === 'other' ? `${cap(String(name))} hat mehr.` : 'Ihr habt gleich viele.'}`
    : `Du hast ${pairsN(me)}, ich ${pairsN(other)}. ${kind === 'me' ? 'Du hast mehr.' : kind === 'other' ? 'Ich habe mehr.' : 'Wir haben gleich viele.'}`),
  myPairs: (n) => `Ich habe ${pairsN(n)}.`,
  guestMost: ['{who} hat die meisten Paare gefunden.'],
  // ---------- Das Würfelspiel (17d)
  takeBox: { 0: 'Ich nehme die Kugeln.', 1: 'Ich nehme die Schachtel mit den Karten.' },
  cardsOrDice: ['Spielen wir Memory oder das Würfelspiel?', 'In der Schachtel sind zwei Spiele. Memory oder Würfelspiel?'],
  iChoose: ['Ich habe beim Würfelspiel gewonnen. Ich darf aussuchen.', 'Heute darf ich aussuchen.'],
  youChoose: ['Du hast beim Würfelspiel gewonnen. Du darfst aussuchen.', 'Heute suchst du aus.'],
  diceRule: {
    little: ['Wir würfeln und ziehen so viele Felder weiter.'],
    middle: ['Wir würfeln und ziehen so viele Felder weiter.'],
    big: ['Wir würfeln. So viele Punkte, so viele Felder geht die Figur weiter.'],
    school: ['Wir würfeln. So viele Punkte der Würfel zeigt, so viele Felder zieht die Figur weiter.'],
  },
  diceWin: ['Wer zuerst am Ziel ist, darf beim nächsten Mal das Spiel aussuchen.'],
  youRoll: ['Du würfelst.', 'Tipp, dann rollt der Würfel.'],
  iRoll: ['Jetzt würfle ich.', 'Ich bin mit Würfeln dran.'],
  diceWon: { me: ['Du bist zuerst am Ziel. Beim nächsten Mal suchst du das Spiel aus.'], piko: ['Ich bin zuerst am Ziel. Beim nächsten Mal suche ich das Spiel aus.'], guest: ['Ich bin zuerst am Ziel! Beim nächsten Mal suche ich aus.'] },
  dotsSay: (n) => (n === 1 ? 'Ein Punkt.' : `${Word(n)} Punkte.`),
  dots: (n) => (n === 1 ? 'Ein Punkt.' : `${Word(n)} Punkte.`),
  dotsFields: (n) => (n === 1 ? 'Ein Punkt, ein Feld.' : `${Word(n)} Punkte, ${word(n)} Felder.`),
  landSay: (i) => `Auf Feld ${word(i)}.`,
  countOn: (k, m, to) => `${Word(k)} und ${word(m)}, ${word(to)}.`,
  guestWonders: ['Hm, zeigt der Würfel so viele Punkte?', 'Waren das so viele Punkte?'],
  guestWondersOn: ['Hm, waren das so viele Felder?', 'Ist die Figur so weit gegangen?'],
  countDots: ['Zählen wir die Punkte zusammen?', 'Wir zählen die Punkte zusammen.'],
  fieldByField: ['Zurück, und jetzt Feld für Feld.', 'Die Figur geht zurück. Jetzt ziehen wir Feld für Feld.'],
  countOnFrom: (k) => `Du stehst auf Feld ${word(k)}. Von da zählen wir weiter.`,
  countWord: (n) => `${Word(n)}.`,
  // ---------- Perlen verstecken (Eulentour pe.*)
  beadsOn: (n) => `An der Kette sind ${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][n] ?? n} Perlen.`,
  cover: {
    little: ['Ich decke die Perlen zu. Dann verstecke ich ein paar.'],
    middle: ['Ich decke sie zu und verstecke welche.'],
    big: ['Ich decke die Kette zu und verstecke ein paar Perlen im Beutel.'],
    school: ['Ich decke die Kette zu und verstecke ein paar Perlen im Beutel. Wie viele, verrate ich nicht.'],
  },
  again: ['Ich verstecke wieder welche.', 'Jetzt verstecke ich noch einmal welche.'],
  howMany: ['Wie viele Perlen habe ich versteckt?', 'Wie viele sind im Beutel verschwunden?'],
  hiddenSay: (n) => (n === 1 ? 'Eine Perle.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'][n] ?? n} Perlen.`),
  wereIn: (n) => (n === 1 ? 'Eine Perle war im Beutel.' : `${['', '', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'][n] ?? n} Perlen waren im Beutel.`),
  starForYou: ['Der Stern ist für dich.'],
  starForMe: ['Der Stern ist für mich.'],
  turnAround: {
    little: ['Jetzt drehe ich mich um.'],
    middle: ['Jetzt drehe ich mich um und schaue nicht hin.'],
    big: ['Jetzt drehe ich mich um und schaue nicht hin. Ehrenwort.'],
    school: ['Jetzt drehe ich mich um. Ich könnte über die Schulter schauen, aber das mache ich nicht.'],
  },
  youHide: ['Versteckst du welche?', 'Jetzt versteckst du welche in deinem Beutel.'],
  guess: (n) => (n === 1 ? 'Hast du eine Perle versteckt?' : `Hast du ${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'][n] ?? n} Perlen versteckt?`),
  yes: 'Ja.',
  no: 'Nein.',
  allThere: ['Alle Perlen sind noch da.', 'Du hast keine versteckt. Alle sind noch da.'],
  itWas: (n) => (n === 1 ? 'Es war eine Perle.' : `Es waren ${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'][n] ?? n} Perlen.`),
  beadScore: (me, piko) => `Du hast ${stars(me)}. Ich habe ${stars(piko)}.`,
  beadsWon: {
    me: { little: ['Du hast mehr Sterne.'], middle: ['Du hast mehr Sterne gesammelt.', 'Du hast genauer hingeschaut.'], big: ['Du hast mehr Sterne gesammelt. Du hast genau hingeschaut.', 'Du hast genauer hingeschaut als ich.'], school: ['Du hast mehr Sterne gesammelt. Du hast genau hingeschaut und nachgedacht.', 'Du hast genauer hingeschaut als ich.'] },
    piko: { little: ['Ich habe mehr Sterne.'], middle: ['Dieses Mal hatte ich Glück.', 'Dieses Mal habe ich mehr gesammelt.'], big: ['Dieses Mal hatte ich Glück beim Raten.', 'Dieses Mal habe ich mehr gesammelt. Das kann sich schnell ändern.'], school: ['Dieses Mal hatte ich Glück beim Raten.', 'Dieses Mal habe ich mehr gesammelt. Beim nächsten Mal sieht es vielleicht anders aus.'] },
    both: ['Wir haben gleich viele Sterne.'],
  },
  // ---------- Rate die Farbe (neu, die Idee des Nutzers vom 9. Dezember 2026; nicht aus Eulentour)
  raceOrColours: ['Spielen wir Wettrennen oder Farben raten?', 'In der Kiste sind zwei Spiele. Spielen wir Wettrennen oder Farben raten?'],
  takeMachine: { balls: 'Ich möchte Wettrennen spielen.', colours: 'Ich möchte Farben raten.', cards: 'Ich möchte Memory spielen.', dice: 'Ich möchte das Würfelspiel spielen.' },
  colourRule: {
    little: ['Wir raten die Farbe. Wenn du richtig rätst, darfst du die Kugel behalten.'],
    middle: ['Wir raten, welche Farbe herauskommt. Wer richtig rät, behält die Kugel.'],
    big: ['Wir raten abwechselnd, welche Farbe herauskommt. Wer richtig rät, behält die Kugel. Wir spielen sieben Runden.'],
    school: ['Wir raten abwechselnd, welche Farbe herauskommt. Wer richtig rät, behält die Kugel. Sonst bekommt sie keiner. Wir spielen sieben Runden.'],
  },
  iStart: ['Ich fange an.', 'Heute fange ich an.'],
  fillFirst: { little: ['Schau mal, was in den Beutel kommt.'], middle: ['Ich fülle den Beutel. Schau genau, was hineinkommt.'] },
  fillAgain: ['Neue Kugeln kommen in den Beutel.', 'Hier sind neue Kugeln für den Beutel.', 'Ich fülle den Beutel neu.'],
  whatInside: ['Hm, was ist denn alles im Beutel?', 'Was war noch mal im Beutel?'],
  emptyBag: ['Wir schütten den Beutel aus. Dann sehen wir, was drin ist.', 'Wir kippen den Beutel aus und schauen nach.'],
  backInBag: ['Alles kommt wieder in den Beutel.', 'Zurück in den Beutel.'],
  yourGuess: ['Welche Farbe rätst du?', 'Was rätst du?'],
  iGuess: { blue: 'Ich rate Blau.', red: 'Ich rate Rot.', yellow: 'Ich rate Gelb.' },
  guessForYou: { blue: 'Dann rate ich für dich: Blau.', red: 'Dann rate ich für dich: Rot.', yellow: 'Dann rate ich für dich: Gelb.' },
  pikoGuess: {
    blue: ['Blaue sind die meisten. Ich rate Blau.', 'Ich rate Blau. Davon sind die meisten drin.'],
    red: ['Rote sind die meisten. Ich rate Rot.', 'Ich rate Rot. Davon sind die meisten drin.'],
    yellow: ['Gelbe sind die meisten. Ich rate Gelb.', 'Ich rate Gelb. Davon sind die meisten drin.'],
  },
  keepYou: { blue: ['Blau! {@it}Die Kugel gehört dir.'], red: ['Rot! {@it}Die Kugel gehört dir.'], yellow: ['Gelb! {@it}Die Kugel gehört dir.'] },
  keepMe: { blue: ['Blau! {@it}Die behalte ich.'], red: ['Rot! {@it}Die behalte ich.'], yellow: ['Gelb! {@it}Die behalte ich.'] },
  nobody: { blue: ['Blau. {@it}Die bekommt keiner.', 'Eine blaue. {@it}Die kommt zurück in die Kiste.'], red: ['Rot. {@it}Die bekommt keiner.', 'Eine rote. {@it}Die kommt zurück in die Kiste.'], yellow: ['Gelb. {@it}Die bekommt keiner.', 'Eine gelbe. {@it}Die kommt zurück in die Kiste.'] },
  kept: (me, piko) => `Du hast ${balls(me)} behalten. Ich habe ${balls(piko)}.`,
  colourWon: {
    me: { little: ['Du hast mehr Kugeln.'], middle: ['Du hast mehr Kugeln behalten.', 'Du hast öfter richtig geraten.'], big: ['Du hast öfter richtig geraten als ich.', 'Du hast mehr Kugeln behalten. Heute hattest du Glück.'] },
    piko: { little: ['Ich habe mehr Kugeln.'], middle: ['Dieses Mal hatte ich Glück.', 'Ich habe öfter richtig geraten.'], big: ['Dieses Mal hatte ich Glück beim Raten.', 'Ich habe öfter richtig geraten. Das kann beim nächsten Mal anders sein.'], school: ['Dieses Mal hatte ich Glück. Man kann klug raten, aber am Ende entscheidet das Glück.'] },
    both: ['Wir haben gleich viele Kugeln.', 'Unentschieden. Wir haben gleich viele.'],
  },
  colourName: { blue: 'Blau', red: 'Rot', yellow: 'Gelb' },
  colourBalls: { blue: 'blaue Kugeln', red: 'rote Kugeln', yellow: 'gelbe Kugeln' },
  countColour: (c, n) => `${{ blue: 'Blau', red: 'Rot', yellow: 'Gelb' }[c]}: ${n === 0 ? 'keine' : ['', 'eine', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][n] ?? n}.`,
  canSay: (yes) => (yes ? 'Ja, die können herauskommen.' : 'Nein, die können nicht herauskommen.'),
  canShow: (c, n, all) => {
    const adj = { blue: 'blaue', red: 'rote', yellow: 'gelbe' }[c];
    if (n === 0) return `Es sind gar keine ${adj}n drin. Eine ${adj} kann nicht herauskommen.`;
    if (n === all) return `Es sind nur ${adj} drin. Es kommt ganz sicher eine ${adj} heraus.`;
    return n === 1 ? `Eine ${adj} ist drin. Die kann herauskommen.` : `Es sind ${adj} drin. Eine ${adj} kann herauskommen.`;
  },
};

const pairs = (n) => (n === 0 ? 'noch kein Paar' : n === 1 ? 'ein Paar' : `${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs'][n] ?? n} Paare`);
const stars = (n) => (n === 0 ? 'noch keinen Stern' : n === 1 ? 'einen Stern' : `${['', '', 'zwei'][n] ?? n} Sterne`);
const balls = (n) => (n === 0 ? 'keine Kugel' : n === 1 ? 'eine Kugel' : `${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben'][n] ?? n} Kugeln`);
const pairsN = (n) => (n === 0 ? 'kein Paar' : n === 1 ? 'ein Paar' : `${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs'][n] ?? n} Paare`);
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
