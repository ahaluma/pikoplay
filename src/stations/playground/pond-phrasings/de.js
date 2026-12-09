// Die eigenen Fragen am Froschteich, auf Deutsch: Pip, die Seerosen, die Sprünge. Aus Eulentour (saetze.js:
// f.suche, f.lesen, f.weiterZ, f.groesser, f.unter, f.landet, f.bisFliege, f.bisHause), wo sie zu den Regeln
// passen; sonst auf Deutsch geschrieben.
export default {
  'P3:check': {
    little: ['{who} sagt, er heißt heute so. Stimmt das?', 'So heißt er heute, sagt {who}. Stimmt das?'],
    middle: ['{who} meint, heute kommt dieser Name. Stimmt das?', '{who} sagt, so heißt er heute. Stimmt das?'],
    big: ['{who} kennt die Namen und sagt den von heute. Stimmt das?', '{who} ist sicher, wie er heute heißt. Stimmt das?'],
    school: ['{who} behauptet, nach dem Muster heißt er heute so. Stimmt das?', '{who} sagt, die Reihe der Namen geht so weiter. Stimmt das?'],
  },
  'P5:check': {
    little: ['{who} sagt, er heißt heute so. Stimmt das?', 'So heißt er heute, sagt {who}. Stimmt das?'],
    middle: ['{who} meint, heute kommt dieser Name. Stimmt das?', '{who} sagt, so heißt er heute. Stimmt das?'],
    big: ['{who} kennt die Namen und sagt den von heute. Stimmt das?', '{who} ist sicher, wie er heute heißt. Stimmt das?'],
    school: ['{who} behauptet, nach dem Muster heißt er heute so. Stimmt das?', '{who} sagt, die Reihe der Namen geht so weiter. Stimmt das?'],
  },
  'N3:check': {
    little: ['{who} hat die Blätter gezählt. Stimmt das?', '{who} hat mitgezählt. Stimmt das?'],
    middle: ['{who} hat mitgezählt, wie {figure} hüpft. Stimmt das?', '{who} hat die Zahlen der Blätter gesagt. Stimmt das?'],
    big: ['{who} hat die Seerosen gezählt, während {figure} gehüpft ist. Stimmt das?', '{who} hat die Zahlen auf den Blättern gesagt. Stimmt das?'],
    school: ['{who} hat Blatt für Blatt mitgezählt, während {figure} gehüpft ist. Stimmt das?', '{who} hat die Blätter der Reihe nach genannt. Stimmt das?'],
  },
  'N10:predict': {
    little: ['Wohin hüpft {figure} jetzt?', 'Und wohin hüpft er jetzt?'],
    middle: ['{figure} hüpft immer ein Blatt weiter. Wohin hüpft er jetzt?', 'Wohin hüpft {figure} als Nächstes?'],
    big: ['{figure} hüpft immer genau ein Blatt weiter. Wohin hüpft er jetzt?', 'Denk an das nächste Blatt. Wohin hüpft {figure} jetzt?'],
    school: ['{figure} hüpft immer nur ein Blatt weiter. Wohin hüpft er jetzt?', 'Denk ein Blatt voraus. Wohin hüpft {figure} als Nächstes?'],
  },
  'N20:do': {
    little: ['Welche Seerose hat die {n}?', 'Wo ist die {n}?'],
    middle: ['Wo ist die Seerose mit der {n}?', '{figure} will auf die {n}. Wo ist sie?'],
    big: ['{figure} soll auf die {n} hüpfen. Wo ist diese Seerose?', 'Wo ist die Seerose mit der {n}?'],
    school: ['{figure} soll auf die {n} hüpfen. Welche Seerose ist das?', 'Schau dir die Zahlen an. Wo ist die Seerose mit der {n}?'],
  },
  'N20:recognize': {
    little: ['Auf welcher Seerose sitzt {figure}?', 'Wo sitzt {figure} jetzt?'],
    middle: ['Auf welcher Seerose sitzt {figure} jetzt?', 'Schau dir {figure} an. Auf welcher Zahl sitzt er?'],
    big: ['Schau genau hin. Auf welcher Seerose sitzt {figure} jetzt?', 'Auf welcher Zahl sitzt {figure} jetzt?'],
    school: ['Schau auf die Zahl unter {figure}. Auf welcher Seerose sitzt er?', 'Welche Zahl steht auf dem Blatt, auf dem {figure} jetzt sitzt?'],
  },
  'N10:recognize': {
    little: ['Welche Zahl ist unter dem Blatt?', 'Was ist unter dem Blatt?'],
    middle: ['Welche Zahl ist unter dem Blatt?', 'Das Blatt deckt eine Zahl zu. Welche ist es?'],
    big: ['Schau die Seerosen daneben an. Welche Zahl ist unter dem Blatt?', 'Das Blatt deckt eine Seerose zu. Welche Zahl ist es?'],
    school: ['Schau dir die Zahlen auf beiden Seiten an. Welche ist unter dem Blatt?', 'Das Blatt versteckt eine Zahl in der Reihe. Welche ist es?'],
  },
  'N10:do': {
    little: ['Welche Zahl ist größer als {n}?', 'Such eine Zahl größer als {n}.'],
    middle: ['Wo ist eine Zahl, die größer ist als {n}?', '{figure} will nach vorne. Wo ist eine Zahl größer als {n}?'],
    big: ['{figure} will nach vorne. Wo ist eine Zahl, die größer ist als {n}?', 'Auf welcher Seerose steht eine Zahl, die größer ist als {n}?'],
    school: ['{figure} will nach vorne. Such eine Seerose mit einer Zahl, die größer ist als {n}.', 'Wo ist eine Seerose mit einer Zahl, die größer ist als {n}?'],
  },
  'N16:predict': {
    little: ['{figure} sitzt auf der {m} und hüpft {k} Blätter nach vorne. Wo landet er?', 'Er hüpft {k} Blätter nach vorne. Wo landet er?'],
    middle: ['{figure} hüpft von der {m} {k} Blätter nach vorne. Wo landet er?', '{figure} hüpft {k} Blätter nach vorne. Wo landet er?'],
    big: ['{figure} sitzt auf der {m} und hüpft {k} Blätter nach vorne. Wo landet er?', 'Von der {m} hüpft {figure} {k} Blätter nach vorne. Wo landet er?'],
    school: ['{figure} sitzt auf der {m}. Er hüpft {k} Blätter nach vorne. Auf welcher Seerose landet er?', 'Von der {m} hüpft {figure} {k} Blätter nach vorne. Wo landet er?'],
  },
  'N17:predict': {
    little: ['{figure} sitzt auf der {n} und hüpft {k} Blätter zurück. Wo landet er?', 'Er hüpft {k} Blätter zurück. Wo landet er?'],
    middle: ['{figure} hüpft von der {n} {k} Blätter zurück. Wo landet er?', '{figure} hüpft {k} Blätter zurück. Wo landet er?'],
    big: ['{figure} sitzt auf der {n} und hüpft {k} Blätter zurück. Wo landet er?', 'Von der {n} hüpft {figure} {k} Blätter zurück. Wo landet er?'],
    school: ['{figure} sitzt auf der {n}. Er hüpft {k} Blätter zurück. Auf welcher Seerose landet er?', 'Von der {n} hüpft {figure} {k} Blätter zurück. Wo landet er?'],
  },
  // Erst ein Blatt, später mehr (9. Dezember 2026): ein Sprung nach vorne oder zurück.
  'N9-more:predict': {
    little: ['{figure} sitzt auf der {m} und hüpft ein Blatt nach vorne. Wo landet er?', 'Er hüpft ein Blatt nach vorne. Wo landet er?'],
    middle: ['{figure} hüpft von der {m} ein Blatt nach vorne. Wo landet er?', '{figure} hüpft ein Blatt nach vorne. Wo landet er?'],
    big: ['{figure} sitzt auf der {m} und hüpft ein Blatt nach vorne. Wo landet er?', 'Von der {m} hüpft {figure} ein Blatt nach vorne. Wo landet er?'],
    school: ['{figure} sitzt auf der {m}. Er hüpft ein Blatt nach vorne. Auf welcher Seerose landet er?', 'Von der {m} hüpft {figure} nur ein Blatt nach vorne. Wo landet er?'],
  },
  'N9-fewer:predict': {
    little: ['{figure} sitzt auf der {n} und hüpft ein Blatt zurück. Wo landet er?', 'Er hüpft ein Blatt zurück. Wo landet er?'],
    middle: ['{figure} sitzt auf der {n} und hüpft ein Blatt zurück. Wo landet er?', '{figure} hüpft ein Blatt zurück. Wo landet er?'],
    big: ['{figure} sitzt auf der {n} und hüpft ein Blatt zurück. Wo landet er?', 'Von der {n} hüpft {figure} ein Blatt zurück. Wo landet er?'],
    school: ['{figure} sitzt auf der {n}. Er hüpft ein Blatt zurück. Auf welcher Seerose landet er?', 'Von der {n} hüpft {figure} nur ein Blatt zurück. Wo landet er?'],
  },
  'N15:recognize': {
    little: ['Wie viele Sprünge bis zur Fliege?', 'Wie viele Sprünge braucht {figure}?'],
    middle: ['Wie viele Sprünge braucht {figure} bis zur Fliege?', 'Die Fliege sitzt auf der {n}. Wie viele Sprünge braucht {figure}?'],
    big: ['{figure} sitzt auf der {m}, die Fliege auf der {n}. Wie viele Sprünge braucht er?', 'Wie viele Sprünge braucht {figure} bis zur Fliege?'],
    school: ['{figure} sitzt auf der {m}, die Fliege auf der {n}. Wie viele Sprünge braucht er?', 'Wie viele Sprünge braucht {figure} von der {m} bis zur Fliege?'],
  },
  'N15:apply': {
    little: ['Wie viele Sprünge fehlen noch bis nach Hause?', 'Wie viele Sprünge fehlen noch?'],
    middle: ['Wie viele Sprünge fehlen {figure} noch bis nach Hause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen noch?'],
    big: ['{figure} ist müde. Wie viele Sprünge fehlen ihm noch bis nach Hause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen noch?'],
    school: ['{figure} ist müde. Wie viele Sprünge fehlen ihm noch bis zur {n}, seinem Zuhause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen {figure} noch?'],
  },
};
