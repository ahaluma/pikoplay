// Die eigenen Fragen am Hühnerstall, auf Deutsch: die Eier hier, unter dem Huhn, im Karton.
export default {
  'N14:predict': {
    little: ['{n} Eier sind es zusammen. {m} sind hier. Wie viele sind unter dem Huhn?', 'Wie viele Eier sind unter dem Huhn?'],
    middle: ['{n} Eier sind es zusammen, {m} sind hier. Wie viele sind unter dem Huhn?', 'Es sind {n} Eier, und {m} liegen hier. Wie viele sind unter dem Huhn?'],
    big: ['{n} Eier sind es zusammen. {m} liegen hier. Wie viele sind unter dem Huhn?', 'Von {n} Eiern liegen {m} hier. Wie viele sind unter dem Huhn?'],
    school: ['Die Hühner haben {n} Eier gelegt, und {m} liegen hier. Wie viele sind unter dem Huhn?', 'Von {n} Eiern liegen {m} in diesem Nest. Wie viele sind unter dem Huhn?'],
  },
  'N14:check': {
    little: ['{who} sagt, wie viele unter dem Huhn sind. Stimmt das?', 'Wie viele sind unter dem Huhn? Hat {who} recht?'],
    middle: ['{n} Eier zusammen, {m} hier. Weiß {who}, wie viele unter dem Huhn sind?', '{who} sagt, wie viele unter dem Huhn sind. Stimmt das?'],
    big: ['{n} Eier zusammen, {m} hier. Hat {who} recht damit, wie viele unter dem Huhn sind?', 'Weiß {who}, wie viele unter dem Huhn sind?'],
    school: ['{n} Eier zusammen, und {m} hier. Hat {who} recht damit, wie viele unter dem Huhn sind?', 'Hat {who} recht damit, wie viele Eier unter dem Huhn sind?'],
  },
  'N6:recognize': {
    little: ['Wie viele Eier sind im Nest?', 'Wie viele Eier siehst du im Nest?'],
    middle: ['Das Huhn ist aufgestanden. Wie viele Eier sind im Nest?', 'Wie viele Eier sind in seinem Nest?'],
    big: ['Das Huhn ist aufgestanden. Wie viele Eier siehst du in seinem Nest?', 'Schau ins Nest. Wie viele Eier sind da?'],
    school: ['Das Huhn ist aufgestanden. Wie viele Eier liegen in seinem Nest?', 'Schau dir die Eier im Nest an. Wie viele sind es?'],
  },
  'N5:do': {
    little: ['Legst du {n} Eier in den Karton?', 'Leg bitte {n} Eier in den Karton.'],
    middle: ['Der Bauer braucht {n} Eier. Legst du sie in den Karton?', 'Legst du {n} Eier für den Bauern in den Karton?'],
    big: ['Der Bauer braucht genau {n} Eier. Legst du sie in den Karton?', 'Leg {n} Eier für den Kuchen in den Karton.'],
    school: ['Der Bauer braucht für den Kuchen genau {n} Eier. Legst du sie in den Karton?', 'Legst du genau {n} Eier in den Karton?'],
  },
  'G2:recognize': {
    little: ['{m} sind drin. Wie viele kommen noch dazu bis zehn?', 'Wie viele Eier kommen noch dazu bis zehn?'],
    middle: ['{m} Eier sind drin. Wie viele kommen noch dazu bis zehn?', 'In den Karton passen zehn. {m} sind drin. Wie viele kommen noch dazu?'],
    big: ['{m} Eier sind drin. Wie viele kommen noch dazu bis zehn?', 'Zehn passen hinein, {m} sind drin. Wie viele Eier brauchen wir mehr bis zehn?'],
    school: ['{m} Eier sind im Karton. Wie viele kommen noch dazu, damit es zehn sind?', 'Zehn passen hinein, und {m} sind drin. Wie viele Eier brauchen wir mehr bis zehn?'],
  },
};
