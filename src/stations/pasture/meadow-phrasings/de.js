// Wie die Wiese ihre Fragen stellt, auf Deutsch (siehe meadow-phrasings.js). Aus Eulentour: Z15·Vo („Es sind {n}
// {D}. Du siehst {m}. Wie viele sind versteckt?“), Z16·Pr („{Wer} rechnet: {m} und {k} dazu sind {n}.“), Z17·An
// („Auf dem Zaun sind {n} Vögel. {k} fliegen weg. Wie viele sind übrig?“), Z9 („Mach, dass es einer mehr ist.“).
// Bei einem Tier steht {k} {things} für „ein Schaf“, „eine Kuh“, „eine Amsel“ (k ist dann 1). Nach einer Zahl
// steht das Tier nie im Dativ („von 4 Schafen“), weil {things} nur den Nominativ kennt.
export default {
  // Die Tiere zusammen zählen, wenn Striche und Tiere nicht zusammenpassen (Stufe 2).
  'N4:do': {
    little: ['Zählen wir die {things} zusammen, jedes Tier einmal? Ich zähle mit.', 'Zähl die {things}, jedes Tier nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir die {things} zusammen, jedes Tier einmal? Ich zähle mit.', 'Zähl die {things}, jedes Tier nur einmal. Ich zähle mit.'],
    big: ['Zählen wir die {things} zusammen, jedes Tier einmal? Du zählst, ich zähle mit.', 'Zähl die {things}, jedes Tier nur einmal. Ich zähle dabei mit.'],
    school: ['Zähl die {things} der Reihe nach, jedes Tier genau einmal. Ich zähle mit.', 'Zählen wir die {things} zusammen? Jedes Tier genau einmal, ich zähle mit.'],
  },
  'N6:recognize': {
    little: ['Wie viele {things} sind da?', 'Wie viele {things} siehst du?'],
    middle: ['Wie viele {things} sind auf der Wiese?', 'Schau genau hin. Wie viele {things} sind da?'],
    big: ['Die {things} sind draußen auf der Wiese. Wie viele sind es?', 'Schau über die Wiese. Wie viele {things} sind da?'],
    school: ['Schau über die ganze Wiese. Wie viele {things} sind da?', 'Manche sind nah, manche weit weg. Wie viele {things} sind auf der Wiese?'],
  },

  'N16:predict': {
    little: ['Gleich kommen {k} {things} dazu. Wie viele sind es dann?', 'Es sind {m} {things}, und gleich kommen {k} dazu. Wie viele sind es dann?'],
    middle: ['Es sind {m}. Gleich kommen {k} dazu. Wie viele sind es dann?', 'Gleich kommen noch {k} {things} dazu. Wie viele sind es dann?'],
    big: ['Es sind {m} {things}, und gleich kommen {k} dazu. Wie viele sind es dann?', 'Kommen die {k} noch dazu, wie viele {things} sind es dann?'],
    school: ['Auf der Wiese sind {m} {things}, und gleich kommen {k} dazu. Wie viele sind es dann?', 'Denk voraus: {m} {things} und {k} dazu. Wie viele sind dann auf der Wiese?'],
  },
  'N16:check': {
    little: ['Gleich kommen {k} {things} dazu. {who} sagt: Dann sind es {n}. Stimmt das?', 'Es sind {m} {things}, und {k} kommen dazu. {who} sagt: {n}. Stimmt das?'],
    middle: ['Es sind {m}, und gleich kommen {k} dazu. {who} sagt: {n}. Stimmt das?', 'Gleich kommen {k} dazu. {who} sagt: Dann sind es {n}. Stimmt das?'],
    big: ['Es sind {m} {things}, und {k} kommen noch dazu. {who} sagt: {n}. Stimmt das?', '{who} rechnet: {m} und {k} dazu sind {n}. Stimmt das?'],
    school: ['Zu den {m} {things} kommen noch {k} dazu. {who} sagt: Dann sind es {n}. Stimmt das?', '{who} rechnet die neuen dazu und kommt auf {n}. Stimmt das?'],
  },


  'N17:apply': {
    little: ['{k} {things} sind weg. Wie viele sind übrig?', 'Es waren {n} {things}. {k} sind weg. Wie viele sind übrig?'],
    middle: ['Auf der Wiese waren {n} {things}. {k} sind weg. Wie viele sind übrig?', '{k} sind gerade weg. Wie viele {things} sind übrig?'],
    big: ['Es waren {n} {things} auf der Wiese, und {k} sind weg. Wie viele sind übrig?', 'Jetzt sind {k} weg. Wie viele {things} sind noch übrig?'],
    school: ['Erst waren {n} {things} auf der Wiese, dann sind {k} weg. Wie viele sind übrig?', 'Eben waren es {n} {things}, und {k} sind weg. Wie viele sind noch übrig?'],
  },
  'N17:predict': {
    little: ['Gleich gehen {k} {things}. Wie viele sind dann übrig?', 'Es sind {n} {things}. {k} gehen gleich. Wie viele sind dann übrig?'],
    middle: ['Es sind {n} {things}. Gleich gehen {k} weg. Wie viele sind dann übrig?', '{k} wollen gleich weg. Wie viele {things} sind dann übrig?'],
    big: ['Es sind {n} {things}, und gleich gehen {k} weg. Wie viele sind dann übrig?', 'Wenn die {k} weg sind, wie viele {things} sind dann übrig?'],
    school: ['Auf der Wiese sind {n} {things}, und gleich gehen {k} weg. Wie viele sind dann übrig?', 'Denk voraus: {n} {things}, und {k} gehen weg. Wie viele sind dann noch übrig?'],
  },
  'N17:check': {
    little: ['{k} {things} sind weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} meint, {m} {things} sind übrig. Stimmt das?'],
    middle: ['{k} {things} sind weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} schaut hin und sagt: {m} {things} sind übrig. Stimmt das?'],
    big: ['Es waren {n}, und {k} sind weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} schaut genau hin und sagt: {m} sind übrig. Stimmt das?'],
    school: ['Erst {n} {things}, dann sind {k} weg. {who} sagt: {m} sind übrig. Stimmt das?', '{who} schaut auf die Wiese und sagt: {m} sind übrig. Stimmt das?'],
  },
  'N15:predict': {
    little: ['Es sind {n} {things}. Du siehst {m}. Wie viele sind {hideout}?', 'Es sind {n} {things}. Wie viele sind {hideout}?'],
    middle: ['Es sind {n} {things}. Du siehst {m}. Wie viele sind {hideout}?', 'Wir wissen: Es sind {n} {things}. Wie viele sind {hideout}?'],
    big: ['Es sind {n} {things}, aber du siehst nur {m}. Wie viele sind {hideout}?', 'Der Bauer hat {n} {things}. Du siehst {m}. Wie viele sind {hideout}?'],
    school: ['Insgesamt sind es {n} {things}, aber du siehst nur {m}. Wie viele sind {hideout}?', 'Es sind {n} {things}, und {m} siehst du. Wie viele sind gerade {hideout}?'],
  },
  'G12:recognize': {
    little: ['Schau dir die Striche an. Wie viele {things} sind draußen?', 'Wie viele Striche sind das?'],
    middle: ['Schau dir die Striche an. Wie viele {things} sind draußen?', 'Wie viele Striche hat der Bauer gemacht?'],
    big: ['Lies die Striche vom Bauern. Wie viele {things} sind draußen?', 'Wie viele Striche sind an der Wand?'],
    school: ['Lies die Striche in Fünferbündeln. Wie viele {things} sind draußen?', 'Wie viele Striche sind an der Stallwand?'],
  },
  'G12:check': {
    little: ['{who} liest die Striche. Stimmt das?', 'Hat {who} die Striche richtig gelesen?'],
    middle: ['{who} liest die Striche vom Bauern. Stimmt das?', 'Hat {who} die Striche richtig gelesen?'],
    big: ['{who} hat die Striche an der Wand gelesen. Stimmt das?', 'Hat {who} die Striche richtig gelesen?'],
    school: ['{who} hat die Striche vom Bauern gelesen. Stimmt das?', 'Hat {who} die Fünferbündel richtig gelesen?'],
  },
};
