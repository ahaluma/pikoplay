// Wie die Wiese ihre Fragen stellt, auf Deutsch (siehe meadow-phrasings.js). Aus Eulentour: Z15·Vo („Es sind {n}
// {D}. Du siehst {m}. Wie viele sind versteckt?“), Z16·Pr („{Wer} rechnet: {m} und {k} dazu sind {n}.“), Z17·An
// („Auf dem Zaun sind {n} Vögel. {k} fliegen weg. Wie viele sind übrig?“), Z9 („Mach, dass es einer mehr ist.“).
// Bei einem Tier steht {k} {things} für „ein Schaf“, „eine Kuh“, „eine Elster“ (k ist dann 1). Nach einer Zahl
// steht das Tier nie im Dativ („von 4 Schafen“), weil {things} nur den Nominativ kennt.
export default {
  'N6:recognize': {
    little: ['Wie viele {things} sind da?', 'Wie viele {things} siehst du?'],
    middle: ['Wie viele {things} sind auf der Wiese?', 'Schau genau hin. Wie viele {things} sind da?'],
    big: ['Die {things} sind draußen auf der Wiese. Wie viele sind es?', 'Schau über die Wiese. Wie viele {things} sind da?'],
    school: ['Schau über die ganze Wiese. Wie viele {things} sind da?', 'Manche sind nah, manche weit weg. Wie viele {things} sind auf der Wiese?'],
  },
  'N4:do': {
    little: ['Zähl die {things}, jedes einmal.', 'Zähl jedes Tier einmal.'],
    middle: ['Zähl die {things}, jedes Tier nur einmal. Ich zähle mit.', 'Zähl die {things} mit mir, jedes Tier einmal.'],
    big: ['Zähl die {things} auf der Wiese, jedes Tier nur einmal.', 'Wir zählen die {things}. Jedes Tier nur einmal.'],
    school: ['Zähl alle {things} auf der Wiese, jedes Tier genau einmal.', 'Zähl die {things} der Reihe nach, jedes Tier genau einmal.'],
  },
  'N6:check': {
    little: ['{who} hat {n} {things} gezählt. Stimmt das?', '{who} sagt: {n} {things}. Stimmt das?'],
    middle: ['{who} hat {n} {things} gezählt. Stimmt das?', '{who} sagt: Das sind {n} {things}. Stimmt das?'],
    big: ['{who} hat die {things} gezählt und sagt: {n}. Stimmt das?', '{who} ist fertig mit Zählen: {n} {things}. Stimmt das?'],
    school: ['{who} hat die {things} auf der Wiese gezählt und kommt auf {n}. Stimmt das?', '{who} hat beim Zählen auf die Tiere gezeigt und sagt: {n}. Stimmt das?'],
  },
  'N2:recognize': {
    little: ['Husch! Wie viele Elstern waren das?', 'Weg sind sie! Wie viele Elstern sind das gewesen?'],
    middle: ['Da sind Elstern vorbeigeflogen. Wie viele waren es?', 'Wie viele Elstern sind gerade in den Baum geflogen?'],
    big: ['Ein paar Elstern sind an uns vorbeigeflogen. Wie viele waren es?', 'Husch, in den Baum! Wie viele Elstern waren es?'],
    school: ['Gerade sind Elstern vorbeigeflogen und haben sich im Baum versteckt. Wie viele waren es?', 'Du hast sie in den Baum fliegen sehen. Wie viele Elstern waren es?'],
  },
  'N9-more:recognize': {
    little: ['Noch {k} {things} kommt dazu. Wie viele sind es jetzt?', 'Da kommt noch {k} {things} dazu. Wie viele sind es jetzt?'],
    middle: ['Es waren {n}, und noch {k} {things} kam dazu. Wie viele sind es jetzt?', 'Noch {k} {things} kommt auf die Wiese dazu. Wie viele sind es jetzt?'],
    big: ['Es waren {n} {things}, dann kam noch {k} {things} dazu. Wie viele sind es jetzt?', 'Zu den {n} auf der Wiese kommt noch {k} {things} dazu. Wie viele sind es jetzt?'],
    school: ['Auf der Wiese waren {n} {things}, und noch {k} {things} kam dazu. Wie viele sind es jetzt?', 'Zu den {n} anderen kommt noch {k} {things} dazu. Wie viele sind jetzt auf der Wiese?'],
  },
  'N9-more:predict': {
    little: ['Gleich kommt noch {k} {things} dazu. Wie viele sind es dann?', '{n} und noch {k} {things} dazu. Wie viele sind es dann?'],
    middle: ['Es sind {n}. Gleich kommt noch {k} {things} dazu. Wie viele sind es dann?', 'Noch {k} {things} kommt gleich dazu. Wie viele {things} sind es dann?'],
    big: ['Es sind {n} {things}, und gleich kommt noch {k} {things} dazu. Wie viele sind es dann?', 'Kommt noch {k} {things} dazu, wie viele {things} sind es dann?'],
    school: ['Auf der Wiese sind {n} {things}, und gleich kommt noch {k} {things} dazu. Wie viele sind es dann?', 'Denk voraus: {n} {things} und noch {k} {things} dazu. Wie viele sind dann auf der Wiese?'],
  },
  'N9-more:check': {
    little: ['{n} und noch {k} {things} dazu. {who} sagt: {m}. Stimmt das?', 'Noch {k} {things} kam dazu. {who} sagt: {m}. Stimmt das?'],
    middle: ['Es waren {n}, und {k} {things} kam dazu. {who} sagt: {m}. Stimmt das?', 'Noch {k} {things} kam dazu. {who} sagt: Jetzt sind es {m}. Stimmt das?'],
    big: ['Es waren {n} {things}, dann kam {k} {things} dazu. {who} sagt: {m}. Stimmt das?', '{who} rechnet: {n} und {k} {things} dazu sind {m}. Stimmt das?'],
    school: ['Noch {k} {things} kam zu den {n} dazu. {who} sagt: Jetzt sind es {m}. Stimmt das?', '{who} behauptet: {n} und noch {k} {things} dazu sind {m}. Stimmt das?'],
  },
  'N9-more:do': {
    little: ['Hier sind {n}. Es soll {k} {things} mehr sein.', 'Hol {k} {things} mehr her.'],
    middle: ['Hier sind {n} {things}. Mach, dass es {k} {things} mehr ist.', 'Auf der Wiese sind {n} {things}. Hol {k} {things} mehr dazu.'],
    big: ['Auf der Wiese sind {n} {things}. Mach, dass es genau {k} {things} mehr ist.', 'Es sind {n} {things}. Auf der Wiese soll {k} {things} mehr sein.'],
    school: ['Auf der Wiese sind {n} {things}. Sorg dafür, dass es genau {k} {things} mehr ist.', 'Aus {n} {things} soll genau {k} {things} mehr werden. Mach das.'],
  },
  'N9-fewer:recognize': {
    little: ['{k} {things} ist weg. Wie viele sind es jetzt?', 'Tschüss! Wie viele {things} sind es jetzt?'],
    middle: ['Es waren {n}, und {k} {things} ist weg. Wie viele sind es jetzt?', '{k} {things} ist gerade weg. Wie viele {things} sind es jetzt?'],
    big: ['Es waren {n} {things}, und {k} {things} ist weg. Wie viele sind es jetzt?', 'Jetzt ist {k} {things} weg. Wie viele sind noch auf der Wiese?'],
    school: ['Auf der Wiese waren {n} {things}, und {k} {things} ist weg. Wie viele sind es jetzt?', '{k} {things} hat die Wiese verlassen. Wie viele sind jetzt noch da?'],
  },
  'N9-fewer:predict': {
    little: ['Gleich geht {k} {things}. Wie viele sind es dann?', '{k} {things} will gleich weg. Wie viele sind es dann?'],
    middle: ['Es sind {n}. Gleich geht {k} {things} weg. Wie viele sind es dann?', '{k} {things} will gleich weg. Wie viele {things} sind es dann?'],
    big: ['Es sind {n} {things}, und gleich geht {k} {things} weg. Wie viele sind es dann?', 'Wenn {k} {things} weg ist, wie viele {things} sind es dann?'],
    school: ['Auf der Wiese sind {n} {things}, und gleich geht {k} {things} weg. Wie viele sind es dann?', 'Denk voraus: {n} {things}, und {k} {things} geht weg. Wie viele sind dann auf der Wiese?'],
  },
  'N9-fewer:check': {
    little: ['{k} {things} ist weg. {who} sagt: {m}. Stimmt das?', 'Es waren {n}, und {k} {things} ist weg. {who} sagt: {m}. Stimmt das?'],
    middle: ['Es waren {n}, und {k} {things} ist weg. {who} sagt: {m}. Stimmt das?', '{k} {things} ist weg. {who} sagt: Jetzt sind es {m}. Stimmt das?'],
    big: ['Es waren {n} {things}, dann ging {k} {things} weg. {who} sagt: {m}. Stimmt das?', '{who} rechnet: {n} und {k} weg sind {m}. Stimmt das?'],
    school: ['{k} {things} hat die Wiese verlassen. {who} sagt: Jetzt sind es {m}. Stimmt das?', '{who} behauptet: {n} und {k} weg sind {m}. Stimmt das?'],
  },
  'N16:apply': {
    little: ['Es waren {m} {things}. {k} kamen dazu. Wie viele sind es jetzt?', 'Da kommen noch {k} {things} dazu! Wie viele sind es jetzt?'],
    middle: ['Es waren {m} {things}, und {k} kamen dazu. Wie viele sind es jetzt?', '{k} {things} kamen auf die Wiese dazu. Wie viele sind es jetzt?'],
    big: ['Es waren schon {m} {things} da, und {k} kamen dazu. Wie viele sind es jetzt?', 'Zu den {m} auf der Wiese kamen {k} dazu. Wie viele sind es jetzt?'],
    school: ['Erst waren {m} {things} auf der Wiese, dann kamen {k} dazu. Wie viele sind es jetzt?', 'Zu den {m} auf der Wiese kommen noch {k} {things} dazu. Wie viele sind es jetzt?'],
  },
  'N16:predict': {
    little: ['Gleich kommen {k} {things} dazu. Wie viele sind es dann?', 'Es sind {m} {things}, und gleich kommen {k} dazu. Wie viele sind es dann?'],
    middle: ['Es sind {m}. Gleich kommen {k} dazu. Wie viele sind es dann?', 'Gleich kommen noch {k} {things} dazu. Wie viele sind es dann?'],
    big: ['Es sind {m} {things}, und gleich kommen {k} dazu. Wie viele sind es dann?', 'Kommen die {k} noch dazu, wie viele {things} sind es dann?'],
    school: ['Auf der Wiese sind {m} {things}, und gleich kommen {k} dazu. Wie viele sind es dann?', 'Denk voraus: {m} {things} und {k} dazu. Wie viele sind dann auf der Wiese?'],
  },
  'N16:check': {
    little: ['{k} {things} kamen dazu. {who} sagt: {n}. Stimmt das?', 'Es waren {m} {things}, und {k} kamen dazu. {who} sagt: {n}. Stimmt das?'],
    middle: ['Es waren {m}, und {k} kamen dazu. {who} sagt: {n}. Stimmt das?', '{k} kamen dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?'],
    big: ['Es waren {m} {things}, dann kamen {k} dazu. {who} sagt: {n}. Stimmt das?', '{who} rechnet: {m} und {k} dazu sind {n}. Stimmt das?'],
    school: ['Erst {m} {things}, dann kamen {k} dazu. {who} sagt: Jetzt sind es {n}. Stimmt das?', '{who} rechnet die neuen dazu und kommt auf {n}. Stimmt das?'],
  },
  'N16:do': {
    little: ['Es sollen {n} {things} sein. Hol mehr dazu.', 'Hier sind {m} {things}. Es sollen {n} sein. Hol mehr.'],
    middle: ['Es sind {m} {things}. Hol dazu, bis es {n} sind.', 'Auf der Wiese sollen {n} {things} sein. Hol mehr dazu.'],
    big: ['Auf der Wiese sind {m} {things}. Hol dazu, bis es {n} sind.', 'Es sollen {n} {things} auf der Wiese sein. Hol dazu, was noch gebraucht wird.'],
    school: ['Auf der Wiese sind {m} {things}. Hol genau so lange dazu, bis es {n} sind.', 'Es sollen genau {n} {things} auf der Wiese sein. Hol dazu, bis es passt.'],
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
    big: ['Es sind {n} {things}, aber du siehst nur {m}. Wie viele sind {hideout}?', 'Wir haben {n} {things} gezählt. Du siehst {m}. Wie viele sind {hideout}?'],
    school: ['Insgesamt sind es {n} {things}, aber du siehst nur {m}. Wie viele sind {hideout}?', 'Es sind {n} {things}, und {m} siehst du. Wie viele sind gerade {hideout}?'],
  },
  'N15:apply': {
    little: ['Es waren {m} {things}. Jetzt sind es {n}. Wie viele sind gekommen?', 'Jetzt sind es {n} {things}. Wie viele sind gekommen?'],
    middle: ['Vorhin waren es {m} {things}. Jetzt sind es {n}. Wie viele sind gekommen?', 'Es waren {m} {things}, und jetzt sind es {n}. Wie viele sind gekommen?'],
    big: ['Vorhin waren es {m} {things}, jetzt sind es {n}. Wie viele sind gekommen?', 'Eben waren es noch {m} {things}. Jetzt sind es {n}. Wie viele kamen, als wir weggeschaut haben?'],
    school: ['Vorhin waren {m} {things} auf der Wiese. Jetzt sind es {n}. Wie viele sind gekommen?', 'Wir haben auf den Wegweiser geschaut. Vorhin waren es {m}, jetzt sind es {n}. Wie viele sind gekommen?'],
  },
};
