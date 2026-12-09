// Was Piko bei den Spielen im Baumhaus sagt, auf Deutsch (docs/languages.md). Aus Eulentours Baumhaus
// (js/stationen/baumhaus/saetze.js und saetze-alter.js: heute.*, ku.*, ta.*, d.*); die Eule heißt hier Piko.
// Dieselben Schlüssel wie game-lines/en.js. Im Baumhaus sind nur Piko und die Figur des Spielers; die Figur des
// Spielers sagt nur, was das Kind antwortet.
export default {
  words: { things: 'Kugeln', singular: { Kugeln: 'Kugel' } },
  things: { balls: 'Kugeln' },
  // ---------- Ein Spiel (Eulentour heute.*)
  today: { balls: 'Heute nehmen wir die Kugeln.' },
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
};
