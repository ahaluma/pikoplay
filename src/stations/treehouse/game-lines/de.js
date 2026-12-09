// Was Piko bei den Spielen im Baumhaus sagt, auf Deutsch (docs/languages.md). Aus Eulentours Baumhaus
// (js/stationen/baumhaus/saetze.js und saetze-alter.js: heute.*, ku.*, ta.*, d.*); die Eule heißt hier Piko.
// Dieselben Schlüssel wie game-lines/en.js. Im Baumhaus sind nur Piko und die Figur des Spielers; die Figur des
// Spielers sagt nur, was das Kind antwortet.
export default {
  words: { things: 'Kugeln', singular: { Kugeln: 'Kugel' } },
  things: { balls: 'Kugeln', pairs: 'Paare' },
  // ---------- Ein Spiel (Eulentour heute.*)
  today: { balls: 'Heute nehmen wir die Kugeln.', cards: 'Heute nehmen wir die Karten.', beads: 'Heute nehmen wir die Perlen.' },
  // ---------- Der Kugelautomat (Eulentour ku.*)
  rules: {
    little: ['Blau für dich. Rot für mich.'],
    middle: ['Blau ist für dich. Rot ist für mich.'],
  },
  first: {
    little: ['Wer hat zuerst {n} Kugeln?'],
    middle: ['Wessen Dose zuerst {n} Kugeln hat, ist als Erstes fertig.'],
    school: ['Wessen Dose zuerst {n} Kugeln hat, ist als Erstes fertig. Der Automat entscheidet, nicht wir.'],
  },
  turn: ['Drehst du am Knopf?'],
  yourTurn: ['Jetzt bist du dran.', 'Du bist wieder dran.'],
  myTurn: ['Jetzt drehe ich.', 'Ich bin dran.'],
  colour: {
    blue: ['Blau. Die ist für dich.', 'Eine blaue. Die bekommst du.'],
    red: ['Rot. Die ist für mich.', 'Eine rote. Die bekomme ich.'],
    yellow: {
      little: ['Gelb. Die ist für keinen.', 'Eine gelbe. Die zählt nicht.'],
      middle: ['Gelb. Die ist für keinen.', 'Eine gelbe. Die zählt nicht.'],
      big: ['Gelb. Die gehört keinem von uns, sie zählt nicht.'],
      school: ['Gelb. Die gehört keinem von uns, sie zählt also für niemanden.'],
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
      school: ['Meine Dose ist voll. Das war reiner Zufall, mit Können hat das nichts zu tun.', 'Meine Dose ist voll. Beim Drehen kann jeder Glück haben, heute war ich es.', 'Dieses Mal war ich schneller. Beim nächsten Mal kann es genau andersherum sein.'],
    },
  },
  close: {
    little: ['Das war knapp.'],
    middle: ['Das war knapp.'],
    big: ['Das war knapp. Fast hätte es andersherum ausgehen können.'],
    school: ['Das war knapp. Mit einer Kugel mehr wäre es andersherum ausgegangen.'],
  },
  // ---------- Der Stern an der Tafel (Eulentour ta.*)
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
    school: ['Wir räumen das Spiel in seine Kiste. Dann ist es morgen vollständig.'],
  },
  inPlace: {
    little: ['Alles ist aufgeräumt.'],
    middle: ['Alles ist wieder an seinem Platz.'],
    big: ['Alles ist wieder an seinem Platz. So mag ich mein Baumhaus.'],
    school: ['Alles ist wieder an seinem Platz. Das Baumhaus sieht aus, als wäre nichts gewesen.'],
  },
  // ---------- Welches Spiel (Eulentour w.*)
  which: ['Welches Spiel spielen wir?'],
  take: { balls: 'Ich nehme die Kugeln.', cards: 'Ich nehme die Karten.', beads: 'Ich nehme die Perlen.' },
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
  pairYou: ['Zwei gleiche. Das Paar gehört dir.'],
  pairMe: ['Zwei gleiche. Das Paar gehört mir.'],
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
    piko: { little: ['Ich habe mehr Paare.'], middle: ['Dieses Mal hatte ich Glück.', 'Dieses Mal habe ich mehr gefunden.'], big: ['Dieses Mal hatte ich Glück beim Aufdecken.', 'Dieses Mal habe ich mehr gefunden. Das kann sich schnell ändern.'], school: ['Dieses Mal hatte ich Glück beim Aufdecken.', 'Dieses Mal habe ich mehr gefunden. Beim Memory kann sich das schnell drehen.'] },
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
};

const pairs = (n) => (n === 0 ? 'noch kein Paar' : n === 1 ? 'ein Paar' : `${['', '', 'zwei', 'drei', 'vier', 'fünf', 'sechs'][n] ?? n} Paare`);
