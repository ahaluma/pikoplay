// Die eigenen Fragen mit den weichen Blöcken im Hüpfzimmer, auf Deutsch: die Körbe, die Formen, das Springen auf
// der Matte. Eulentour hat kein Hüpfzimmer: Die Sätze sind direkt auf Deutsch geschrieben (docs/languages.md).
export default {
  'S4:check': {
    little: ['{who} sagt, welche Form dieser Block hat. Stimmt das?', 'Stimmt die Form, die {who} sagt?'],
    middle: ['{who} sagt, welche Form der Block hat. Stimmt das?', 'Hat {who} mit der Form vom Block recht?'],
    big: ['{who} ist sich bei der Form vom Block sicher. Stimmt das?', 'Schau dir die Form vom Block an. Hat {who} recht?'],
    school: ['{who} ist sich sicher, welche Form der Block hat. Stimmt das?', 'Schau dir die Form vom Block genau an. Hat {who} recht?'],
  },
  'G8:predict': {
    little: ['Rollt der Block die Schräge hinunter?', 'Rollt dieser Block hinunter?'],
    middle: ['Rollt dieser Block die Schräge hinunter?', 'Schau dir den Block an. Rollt er die Schräge hinunter?'],
    big: ['Schau dir seine Form an. Rollt dieser Block die Schräge hinunter?', 'Was meinst du: Rollt dieser Block die Schräge hinunter?'],
    school: ['Schau dir die Form vom Block an. Rollt er die Schräge hinunter?', 'Rollt dieser Block die Schräge hinunter, oder bleibt er liegen?'],
  },
  'G8:recognize': {
    little: ['Auf welchem Block bleibt noch einer liegen?', 'Auf welchen Block passt noch einer?'],
    middle: ['Auf welchen Block können wir noch einen stellen?', 'Auf welchem Block bleibt ein Block oben liegen?'],
    big: ['Schau dir die Formen an. Auf welchen Block können wir einen stellen?', 'Auf welchem Block bleibt ein zweiter Block oben liegen?'],
    school: ['Schau dir die Formen genau an. Auf welchen Block können wir noch einen stellen?', 'Auf welchem von diesen Blöcken bleibt ein zweiter Block oben liegen?'],
  },
  'G8:check': {
    little: ['{who} sagt, da bleibt ein Block oben. Stimmt das?', '{who} meint, da bleibt einer oben liegen. Stimmt das?'],
    middle: ['{who} sagt, da bleibt ein Block oben. Stimmt das?', '{who} meint, auf dem Block hält noch einer. Stimmt das?'],
    big: ['{who} ist sich sicher, dass dort ein Block oben bleibt. Stimmt das?', 'Schau dir die Form vom Block an. Hat {who} recht?'],
    school: ['{who} ist sich sicher, dass dort noch ein Block oben bleibt. Stimmt das?', 'Bleibt dort ein Block oben, wie {who} sagt? Schau auf die Form.'],
  },
  'P1:do': {
    little: ['Räumst du die Blöcke ein?', 'Leg die Blöcke in die Körbe, bitte.'],
    middle: ['Räumst du die Blöcke in die richtigen Körbe?', 'Schau auf die Körbe. Räumst du die Blöcke ein?'],
    big: ['Auf den Körben sind Formen. Räumst du die Blöcke richtig ein?', 'Räumst du die Blöcke in den Korb mit ihrer Form?'],
    school: ['Auf den Körben sind Formen. Räumst du alle Blöcke richtig ein?', 'Räumst du die Blöcke ein, immer in den Korb mit ihrer Form?'],
  },
  'P1:recognize': {
    little: ['In welchen Korb gehört der?', 'Wohin kommt dieser Block?'],
    middle: ['In welchen Korb gehört dieser Block?', 'Schau dir die Körbe an. Wohin kommt der?'],
    big: ['Schau dir die Formen auf den Körben an. Wohin kommt der?', 'In welchen Korb gehört dieser Block, was meinst du?'],
    school: ['Schau dir die Form vom Block genau an. In welchen Korb gehört er?', 'In welchen von den Körben gehört dieser Block?'],
  },
  'S4:recognize': {
    little: ['Wo ist {place}?', 'Zeig mir {place.acc}.'],
    middle: ['Welcher Block ist {place}?', 'Findest du {place.acc}?'],
    big: ['Schau dir die Formen an. Welcher Block ist {place}?', 'Welcher von den Blöcken ist {place}?'],
    school: ['Schau dir die Formen genau an. Welcher Block ist {place}?', 'Welcher von diesen Blöcken ist {place}? Achte auf die Form.'],
  },
  'N5:do': {
    little: ['Spring {n} Mal!', 'Hüpf {n} Mal, bitte.'],
    middle: ['Kannst du {n} Mal springen?', 'Spring {n} Mal auf der Matte!'],
    big: ['Spring genau {n} Mal auf der Matte!', 'Kannst du genau {n} Mal hüpfen?'],
    school: ['Kannst du auf der Matte genau {n} Mal springen?', 'Spring genau {n} Mal. Wir zählen mit.'],
  },
};
