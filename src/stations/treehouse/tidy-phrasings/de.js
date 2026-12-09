// Die eigenen Fragen beim Aufräumen im Baumhaus, auf Deutsch. Eulentours Fragen (js/stationen/baumhaus/saetze.js:
// r.raeumst, r.wasGehoert, r.welche, r.unter, r.zwischen, k.fehlen), wo sie zu den Regeln passen.
export default {
  'P1:do': {
    little: ['Räumst du alles in die Kisten?', 'Räum alles in die Kisten, bitte.'],
    middle: ['Räumst du alles in die Kisten?', 'Räumst du die Sachen in ihre Kisten?'],
    big: ['Räumst du alles in die richtigen Kisten ein?', 'Alles hat seine Kiste. Räumst du es ein?'],
    school: ['Räumst du alles in die passenden Kisten ein?', 'Alles hat seine Kiste. Räumst du alles richtig ein?'],
  },
  'P1:recognize': {
    little: ['Was gehört in diese Kiste?', 'Was kommt in diese Kiste hinein?'],
    middle: ['Was gehört in diese Kiste?', 'Schau das Bild an. Was kommt in diese Kiste hinein?'],
    big: ['Schau das Bild auf der Kiste an. Was gehört hinein?', 'Was gehört in diese Kiste? Zeig es mir.'],
    school: ['Schau das Bild auf der Kiste an. Was gehört alles hinein?', 'Welche Sachen gehören in diese Kiste? Zeig mir eine.'],
  },
  'P1:apply': {
    little: ['In welche Kiste gehört dieses Ding?', 'In welche Kiste kommt dieses Ding?'],
    middle: ['In welche Kiste gehört dieses Ding?', 'Schau es an. In welche Kiste kommt es?'],
    big: ['Schau, was es ist. In welche Kiste gehört es?', 'In welche von den Kisten gehört das?'],
    school: ['Schau, was es ist. In welche von den Kisten gehört es?', 'Was meinst du, in welche Kiste gehört das hier?'],
  },
  'S1:do': {
    little: ['Schiebst du die Kiste {place}?', 'Die Kiste kommt {place}. Schiebst du sie hin?'],
    middle: ['Schiebst du die Kiste {place}?', 'Die Kiste gehört {place}. Schiebst du sie hin?'],
    big: ['Die letzte Kiste gehört {place}. Schiebst du sie hin?', 'Schiebst du die Kiste für mich {place}?'],
    school: ['Die letzte Kiste gehört {place}. Schiebst du sie genau dorthin?', 'Schiebst du die Kiste genau {place}?'],
  },
  'S2:do': {
    little: ['Stellst du die Kiste {place}?', 'Die Kiste kommt {place}. Stellst du sie hin?'],
    middle: ['Stellst du die Kiste {place}?', 'Die Kiste gehört {place}. Stellst du sie hin?'],
    big: ['Die letzte Kiste gehört {place}. Stellst du sie hin?', 'Stellst du die Kiste für mich {place}?'],
    school: ['Die letzte Kiste gehört {place}. Stellst du sie genau dorthin?', 'Stellst du die Kiste genau {place}?'],
  },
  'N15:recognize': {
    little: ['Wie viele Kugeln fehlen?', 'Wie viele Kugeln fehlen noch?'],
    middle: ['Wie viele Kugeln fehlen?', 'Schau die Bahn an. Wie viele Kugeln fehlen?'],
    big: ['In die Bahn passen {n}. Wie viele Kugeln fehlen?', 'Schau die leeren Plätze in der Bahn an. Wie viele Kugeln fehlen?'],
    school: ['In die Bahn passen genau {n}. Wie viele Kugeln fehlen?', 'Schau die leeren Plätze an. Wie viele Kugeln fehlen?'],
  },
};
