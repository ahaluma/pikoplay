// The picnic's own wording of its questions, in German: written in German, with Eulentour's picnic sentences
// where it has one (6f.B1 „Jeder hat {n}. Wie viele bleiben übrig?“, 6c.A1 „Wer hat mehr, du oder {ruf}?“,
// 6c.C1 „Haben wir alle gleich viele?“, 6d.wenn „Wenn ich dir {einen} gebe, wie viele hast du dann?“), not
// translated from the English. "1" is read as "eins", so it fits every snack.
export default {
  'N21:do': {
    little: ['Zähl die {things}, jedes nur einmal.', 'Zähl alle {things}, jedes einmal.'],
    middle: ['Zähl die {things}, jedes nur einmal. Ich zähle mit.', 'Zähl die {things} mit mir, jedes einmal.'],
    big: ['Das sind viele. Zähl die {things}, jedes einmal, ich zähle mit.', 'Du zählst die {things}, jedes nur einmal. Ich zähle dabei mit.'],
    school: ['Das sind viele {things}. Zähl jedes genau einmal, ich zähle mit.', 'Zähl die {things} der Reihe nach, jedes genau einmal. Ich zähle mit.'],
  },
  // Was für den Maulwurf übrig bleibt (Station 4b): {n} Stück auf dem Tablett, {k} für jeden von uns.
  'N17:predict': {
    little: ['Das sind {n} {things}. Jeder von uns kriegt {k}. Wie viele bleiben dann für den Maulwurf übrig?', 'Jeder von uns kriegt {k}. Wie viele bleiben dann für den Maulwurf übrig?'],
    middle: ['Das sind {n} {things}, und jeder von uns kriegt {k}. Wie viele bleiben dann für den Maulwurf übrig?', '{n} {things} liegen auf dem Tablett. Jeder kriegt {k}. Wie viele bleiben dann für den Maulwurf übrig?'],
    big: ['Das sind {n} {things}, und jeder von uns dreien kriegt {k}. Wie viele bleiben dann für den Maulwurf übrig?', 'Bevor wir teilen: {n} {things}, {k} für jeden. Wie viele bleiben dann für den Maulwurf übrig?'],
    school: ['Das sind {n} {things}. Gleich kriegt jeder von uns {k}. Wie viele bleiben dann für den Maulwurf übrig?', 'Denk voraus: {n} {things}, und jeder kriegt {k}. Wie viele bleiben dann für den Maulwurf übrig?'],
  },
  'N12:do': {
    little: ['Verteil die {things}. Alle sollen gleich viele haben.', 'Alle sollen gleich viele {things} haben.'],
    middle: ['Verteilst du die {things}? Alle sollen gleich viele bekommen.', 'Teil die {things} aus, alle bekommen gleich viele.'],
    big: ['Verteilst du die {things}? Wir sollen alle gleich viele bekommen.', 'Teil die {things} so aus, dass alle gleich viele haben.'],
    school: ['Verteil die {things} gerecht, sodass alle gleich viele bekommen.', 'Teilst du die {things} so aus, dass wir alle gleich viele haben?'],
  },
  // Der Saft (pour-juice.js): Becher, der breite Becher und die Flasche. Eulentour P1.becher.An: „Für jeden
  // Teller ein Becher. Wie viele hole ich?“, saft.C2: „Jeder bekommt einen Becher voll.“
  'N8-same:apply': {
    little: ['Für jeden einen Becher. Wie viele Becher brauchen wir?', 'Jeder kriegt einen Becher. Wie viele Becher sind das?'],
    middle: ['Für jeden einen Becher. Wie viele Becher brauchen wir?', 'Jeder von uns bekommt einen Becher. Wie viele sind das?'],
    big: ['Jeder bekommt einen Becher voll. Wie viele Becher brauchen wir?', 'Für jeden von uns ein Becher. Wie viele Becher sind das?'],
    school: ['Jeder von uns soll genau einen Becher bekommen. Wie viele Becher brauchen wir?', 'Genau ein Becher für jeden von uns. Wie viele Becher sind das?'],
  },
  'M4:recognize': {
    little: ['Wo ist mehr Saft drin?', 'In welchem Becher ist mehr Saft?'],
    middle: ['In welchem Becher ist mehr Saft?', 'Schau beide Becher an. Wo ist mehr Saft?'],
    big: ['Schau dir beide Becher genau an. In welchem ist mehr Saft?', 'In welchem der beiden Becher ist mehr Saft drin?'],
    school: ['Vergleiche die beiden Becher genau. In welchem ist mehr Saft?', 'Schau beide Becher gut an. Wo ist mehr Saft drin?'],
  },
  'M4:predict': {
    little: ['{who} gießt den Saft in den breiten Becher. Wie hoch steht er dann?', 'Jetzt kommt der Saft in den breiten Becher. Wie hoch steht er dann?'],
    middle: ['{who} gießt den Saft in den breiten Becher. Wie hoch steht er dann?', 'Der Saft kommt in den breiten Becher. Wie hoch steht er dann?'],
    big: ['{who} gießt den ganzen Saft in den breiten Becher. Wie hoch steht er dann?', 'Bevor {who} umgießt: Wie hoch wird der Saft im breiten Becher stehen?'],
    school: ['Denk voraus: {who} gießt alles in den breiten Becher. Wie hoch steht der Saft dann?', 'Wenn {who} den Saft in den breiten Becher gießt, wie hoch steht er dann?'],
  },
  'M4:check': {
    little: ['{who} sagt: Wo der Saft höher steht, ist mehr. Stimmt das?', '{who} meint, wo es höher ist, ist mehr drin. Stimmt das?'],
    middle: ['{who} meint, im Becher mit dem höheren Saft ist mehr. Stimmt das?', '{who} sagt, wo der Saft höher steht, ist mehr. Stimmt das?'],
    big: ['{who} sagt: Mein Saft steht höher, also habe ich mehr. Stimmt das?', '{who} ist sicher, wo es höher steht, ist mehr drin. Stimmt das?'],
    school: ['{who} behauptet, wo der Saft höher steht, ist mehr drin. Stimmt das?', '{who} sagt, mehr Saft steht immer höher. Stimmt das?'],
  },
};
