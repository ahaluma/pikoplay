// Die eigenen Fragen am Froschteich, auf Deutsch: Pip, die Seerosen, die Sprünge. Aus Eulentour (saetze.js:
// f.suche, f.lesen, f.weiterZ, f.groesser, f.unter, f.landet, f.bisFliege, f.bisHause), wo sie zu den Regeln
// passen; sonst auf Deutsch geschrieben.
export default {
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
  // Erst ein Blatt, später mehr (9. Dezember 2026): ein Sprung nach vorne oder zurück.
  'N15:apply': {
    little: ['Wie viele Sprünge fehlen noch bis nach Hause?', 'Wie viele Sprünge fehlen noch?'],
    middle: ['Wie viele Sprünge fehlen {figure} noch bis nach Hause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen noch?'],
    big: ['{figure} ist müde. Wie viele Sprünge fehlen ihm noch bis nach Hause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen noch?'],
    school: ['{figure} ist müde. Wie viele Sprünge fehlen ihm noch bis zur {n}, seinem Zuhause?', 'Sein Zuhause ist die {n}. Wie viele Sprünge fehlen {figure} noch?'],
  },
  // Pips Blümchen (Stufe nach oben, Seerosen bis 10): eins zurück, eins weiter.
  'N9-fewer:predict': {
    little: ['{figure} sitzt auf der {n}. Er hüpft eins zurück. Wo landet er?', 'Eins zurück von der {n}. Wo landet {figure}?'],
    middle: ['{figure} sitzt auf der {n}. Er hüpft eins zurück. Wo landet er?', 'Eins zurück von der {n}. Auf welchem Blatt landet {figure}?'],
    big: ['{figure} sitzt auf der {n} und hüpft eins zurück. Wo landet er?', 'Ein Blatt zurück von der {n}. Wo landet {figure}?'],
    school: ['{figure} sitzt auf der {n} und hüpft ein Blatt zurück. Auf welchem Blatt landet er?', 'Denk an das Blatt vor der {n}. Wo landet {figure}?'],
  },
  'N9-more:predict': {
    little: ['{figure} sitzt auf der {n}. Er hüpft eins weiter. Wo landet er?', 'Eins weiter von der {n}. Wo landet {figure}?'],
    middle: ['{figure} sitzt auf der {n}. Er hüpft eins weiter. Wo landet er?', 'Eins weiter von der {n}. Auf welchem Blatt landet {figure}?'],
    big: ['{figure} sitzt auf der {n} und hüpft eins weiter. Wo landet er?', 'Ein Blatt weiter von der {n}. Wo landet {figure}?'],
    school: ['{figure} sitzt auf der {n} und hüpft ein Blatt weiter. Auf welchem Blatt landet er?', 'Denk an das Blatt nach der {n}. Wo landet {figure}?'],
  },
};
