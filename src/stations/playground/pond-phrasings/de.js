// Die eigenen Fragen am Froschteich, auf Deutsch: Pip, die Seerosen, die Sprünge. Aus Eulentour (saetze.js:
// f.suche, f.lesen, f.weiterZ, f.groesser, f.unter, f.landet, f.bisFliege, f.bisHause), wo sie zu den Regeln
// passen; sonst auf Deutsch geschrieben.
export default {
  'N3:check': {
    little: ['{who} hat die Blätter gezählt. Stimmt das?', '{who} hat mitgezählt. Stimmt das?'],
    middle: ['{who} hat mitgezählt, wie Pip hüpft. Stimmt das?', '{who} hat die Zahlen der Blätter gesagt. Stimmt das?'],
    big: ['{who} hat die Seerosen gezählt, während Pip gehüpft ist. Stimmt das?', '{who} hat die Zahlen auf den Blättern gesagt. Stimmt das?'],
    school: ['{who} hat Blatt für Blatt mitgezählt, während Pip gehüpft ist. Stimmt das?', '{who} hat die Blätter der Reihe nach genannt. Stimmt das?'],
  },
  'N10:predict': {
    little: ['Wohin hüpft Pip jetzt?', 'Und wohin hüpft er jetzt?'],
    middle: ['Pip hüpft immer ein Blatt weiter. Wohin hüpft er jetzt?', 'Wohin hüpft Pip als Nächstes?'],
    big: ['Pip hüpft immer genau ein Blatt weiter. Wohin hüpft er jetzt?', 'Denk an das nächste Blatt. Wohin hüpft Pip jetzt?'],
    school: ['Pip hüpft immer nur ein Blatt weiter. Wohin hüpft er jetzt?', 'Denk ein Blatt voraus. Wohin hüpft Pip als Nächstes?'],
  },
  'N20:do': {
    little: ['Welche Seerose hat die {n}?', 'Wo ist die {n}?'],
    middle: ['Wo ist die Seerose mit der {n}?', 'Pip will auf die {n}. Wo ist sie?'],
    big: ['Pip soll auf die {n} hüpfen. Wo ist diese Seerose?', 'Wo ist die Seerose mit der {n}?'],
    school: ['Pip soll auf die {n} hüpfen. Welche Seerose ist das?', 'Schau dir die Zahlen an. Wo ist die Seerose mit der {n}?'],
  },
  'N20:recognize': {
    little: ['Auf welcher Seerose sitzt Pip?', 'Wo sitzt Pip jetzt?'],
    middle: ['Auf welcher Seerose sitzt Pip jetzt?', 'Schau dir Pip an. Auf welcher Zahl sitzt er?'],
    big: ['Schau genau hin. Auf welcher Seerose sitzt Pip jetzt?', 'Auf welcher Zahl sitzt Pip jetzt?'],
    school: ['Schau auf die Zahl unter Pip. Auf welcher Seerose sitzt er?', 'Welche Zahl steht auf dem Blatt, auf dem Pip jetzt sitzt?'],
  },
  'N10:recognize': {
    little: ['Welche Zahl ist unter dem Blatt?', 'Was ist unter dem Blatt?'],
    middle: ['Welche Zahl ist unter dem Blatt?', 'Das Blatt deckt eine Zahl zu. Welche?'],
    big: ['Schau die Seerosen daneben an. Welche Zahl ist unter dem Blatt?', 'Das Blatt deckt eine Seerose zu. Welche Zahl ist es?'],
    school: ['Schau dir die Zahlen auf beiden Seiten an. Welche ist unter dem Blatt?', 'Das Blatt versteckt eine Zahl in der Reihe. Welche ist es?'],
  },
  'N10:do': {
    little: ['Welche Zahl ist größer als {n}?', 'Welches Blatt ist größer als {n}?'],
    middle: ['Wo ist eine Zahl, die größer ist als {n}?', 'Pip will nach vorne. Wo ist eine Zahl größer als {n}?'],
    big: ['Pip will nach vorne. Wo ist eine Zahl, die größer ist als {n}?', 'Auf welcher Seerose steht eine Zahl, die größer ist als {n}?'],
    school: ['Pip will nach vorne. Such eine Seerose mit einer Zahl, die größer ist als {n}.', 'Wo ist eine Seerose mit einer Zahl, die größer ist als {n}?'],
  },
  'N16:predict': {
    little: ['Pip sitzt auf der {m}. Wo landet er?', 'Er hüpft nach vorne. Wo landet er?'],
    middle: ['Pip sitzt auf der {m} und hüpft nach vorne. Wo landet er?', 'Pip hüpft {k} Blätter nach vorne. Wo landet er?'],
    big: ['Pip sitzt auf der {m} und hüpft {k} Blätter nach vorne. Wo landet er?', 'Von der {m} hüpft Pip {k} Blätter nach vorne. Wo landet er?'],
    school: ['Pip sitzt auf der {m}. Er hüpft {k} Blätter nach vorne. Auf welcher Seerose landet er?', 'Von der {m} hüpft Pip {k} Blätter nach vorne. Wo landet er?'],
  },
  'N17:predict': {
    little: ['Pip sitzt auf der {n}. Wo landet er?', 'Er hüpft zurück. Wo landet er?'],
    middle: ['Pip sitzt auf der {n} und hüpft zurück. Wo landet er?', 'Pip hüpft {k} Blätter zurück. Wo landet er?'],
    big: ['Pip sitzt auf der {n} und hüpft {k} Blätter zurück. Wo landet er?', 'Von der {n} hüpft Pip {k} Blätter zurück. Wo landet er?'],
    school: ['Pip sitzt auf der {n}. Er hüpft {k} Blätter zurück. Auf welcher Seerose landet er?', 'Von der {n} hüpft Pip {k} Blätter zurück. Wo landet er?'],
  },
  'N15:recognize': {
    little: ['Wie viele Sprünge bis zur Fliege?', 'Wie viele Sprünge braucht Pip?'],
    middle: ['Wie viele Sprünge braucht Pip bis zur Fliege?', 'Die Fliege sitzt auf der {n}. Wie viele Sprünge braucht Pip?'],
    big: ['Pip sitzt auf der {m}, die Fliege auf der {n}. Wie viele Sprünge braucht er?', 'Wie viele Sprünge braucht Pip bis zur Fliege?'],
    school: ['Pip sitzt auf der {m}, die Fliege auf der {n}. Wie viele Sprünge braucht er?', 'Wie viele Sprünge braucht Pip von der {m} bis zur Fliege?'],
  },
  'N15:apply': {
    little: ['Bis nach Hause: Wie viele fehlen?', 'Wie viele Sprünge fehlen noch?'],
    middle: ['Wie viele Sprünge fehlen Pip noch bis nach Hause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen noch?'],
    big: ['Pip ist müde. Wie viele Sprünge fehlen ihm noch bis nach Hause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen noch?'],
    school: ['Pip ist müde. Wie viele Sprünge fehlen ihm noch bis zur {n}, seinem Zuhause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen Pip noch?'],
  },
};
