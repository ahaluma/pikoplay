// The picnic's own wording of its questions, in German: written in German, with Eulentour's picnic sentences
// where it has one (6f.B1 „Jeder hat {n}. Wie viele bleiben übrig?“, 6c.A1 „Wer hat mehr, du oder {ruf}?“,
// 6c.C1 „Haben wir alle gleich viele?“, 6d.wenn „Wenn ich dir {einen} gebe, wie viele hast du dann?“), not
// translated from the English. "1" is read as "eins", so it fits every snack.
export default {
  // The shared wording of these says "them" and "there"; the picnic names the snack and where it lies
  // ({place}: on the tray, or on your plate).
  'N6:recognize': {
    little: ['Wie viele {things} sind {place}?', 'Schau mal {place}. Wie viele {things} sind das?'],
    middle: ['Wie viele {things} sind {place}?', 'Schau genau hin. Wie viele {things} sind {place}?'],
    big: ['Schau mal genau hin. Wie viele {things} sind das {place}?', 'Wie viele {things} sind da {place}?'],
    school: ['Wie viele {things} sind {place}?', 'Schau dir die {things} {place} an. Wie viele sind es?'],
  },
  'N21:do': {
    little: ['Zähl die {things}, jedes nur einmal.', 'Zähl alle {things}, jedes einmal.'],
    middle: ['Zähl die {things}, jedes nur einmal. Ich zähle mit.', 'Zähl die {things} mit mir, jedes einmal.'],
    big: ['Das sind viele. Zähl die {things}, jedes einmal, ich zähle mit.', 'Du zählst die {things}, jedes nur einmal. Ich zähle dabei mit.'],
    school: ['Das sind viele {things}. Zähl jedes genau einmal, ich zähle mit.', 'Zähl die {things} der Reihe nach, jedes genau einmal. Ich zähle mit.'],
  },
  'N12:do': {
    little: ['Verteil die {things}. Alle sollen gleich viele haben.', 'Alle sollen gleich viele {things} haben.'],
    middle: ['Verteilst du die {things}? Alle sollen gleich viele bekommen.', 'Teil die {things} aus, alle bekommen gleich viele.'],
    big: ['Verteilst du die {things}? Wir sollen alle gleich viele bekommen.', 'Teil die {things} so aus, dass alle gleich viele haben.'],
    school: ['Verteil die {things} gerecht, sodass alle gleich viele bekommen.', 'Teilst du die {things} so aus, dass wir alle gleich viele haben?'],
  },
  'N7:check': {
    little: ['{who} sagt: Jetzt sind es {n} {things}. Stimmt das?', '{who} meint, es sind {n} {things}. Stimmt das?'],
    middle: ['{who} sagt: Jetzt sind es {n} {things}. Stimmt das?', '{who} meint, jetzt sind es {n} {things}. Stimmt das?'],
    big: ['{who} schaut hin und sagt: Jetzt sind es {n} {things}. Stimmt das?', '{who} ist sicher, jetzt sind es {n} {things}. Stimmt das?'],
    school: ['{who} behauptet, jetzt sind es nur noch {n} {things}. Stimmt das?', '{who} sagt, jetzt sind es insgesamt {n} {things}. Stimmt das?'],
  },
  'N12:apply': {
    little: ['Jeder hat {k}. Wie viele {things} sind übrig?', 'Jeder bekommt {k}. Wie viele {things} bleiben übrig?'],
    middle: ['Jeder hat {k}. Wie viele bleiben auf dem Tablett übrig?', 'Jeder von uns hat jetzt {k}. Wie viele sind noch übrig?'],
    big: ['Jeder von uns hat {k} bekommen. Wie viele bleiben auf dem Tablett übrig?', 'Jeder hat {k}. Wie viele sind auf dem Tablett übrig?'],
    school: ['Jeder von uns hat {k} bekommen. Wie viele {things} bleiben übrig?', 'Jeder bekam {k}. Wie viele liegen noch übrig auf dem Tablett?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Wir haben alle gleich viele. Stimmt das?', '{who} meint, alle haben gleich viele. Stimmt das?'],
    middle: ['{who} meint, wir haben alle gleich viele. Stimmt das?', '{who} sagt, wir haben alle gleich viele. Stimmt das?'],
    big: ['{who} schaut auf die Teller und sagt: Alle haben gleich viele. Stimmt das?', '{who} ist sicher, wir haben alle gleich viele. Stimmt das?'],
    school: ['{who} behauptet, auf allen Tellern liegen gleich viele. Stimmt das?', '{who} sagt, alle Teller haben gleich viele. Stimmt das?'],
  },
  'N8-more:recognize': {
    little: ['Wer hat mehr, du oder {figure}?', 'Wer hat mehr: du oder {figure}?'],
    middle: ['Wer hat mehr {things}, du oder {figure}?', 'Schau beide Teller an. Wer hat mehr?'],
    big: ['Wer hat mehr {things} auf dem Teller, du oder {figure}?', 'Schau auf deinen Teller und auf den anderen. Wer hat mehr?'],
    school: ['Vergleiche die beiden Teller. Wer hat mehr {things}, du oder {figure}?', 'Wer hat jetzt mehr {things}, du oder {figure}?'],
  },
  'N9-more:predict': {
    little: ['{who} gibt dir 1 dazu. Wie viele hast du dann?', 'Du bekommst noch 1 dazu. Wie viele hast du dann?'],
    middle: ['{who} gibt dir noch 1 dazu. Wie viele hast du dann?', 'Du hast {n}. Gleich kommt 1 dazu. Wie viele hast du dann?'],
    big: ['Du hast {n}, und {who} gibt dir noch 1 dazu. Wie viele hast du dann?', 'Wenn {who} dir noch 1 dazu gibt, wie viele hast du dann?'],
    school: ['Du hast jetzt {n}. Wenn {who} dir 1 dazu gibt, wie viele hast du dann?', 'Denk voraus: {who} gibt dir 1 dazu. Wie viele hast du dann?'],
  },
  // Der Saft (pour-juice.js): Becher, der breite Becher und die Flasche. Eulentour P1.becher.An: „Für jeden
  // Teller ein Becher. Wie viele hole ich?“, saft.C2: „Jeder bekommt einen Becher voll.“
  'N8-same:apply': {
    little: ['Für jeden einen Becher. Wie viele Becher brauchen wir?', 'Jeder kriegt einen Becher. Wie viele Becher sind das?'],
    middle: ['Für jeden einen Becher. Wie viele Becher brauchen wir?', 'Jeder von uns bekommt einen Becher. Wie viele hole ich?'],
    big: ['Jeder bekommt einen Becher voll. Wie viele Becher brauchen wir?', 'Für jeden von uns ein Becher. Wie viele Becher soll ich holen?'],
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
  'M4:apply': {
    little: ['Wir wollen Saft für später. Wo passt mehr hinein, in die Flasche oder in den Becher?', 'Flasche oder Becher? Wo passt mehr hinein?'],
    middle: ['Saft für uns alle, für später. Wo passt mehr hinein, Flasche oder Becher?', 'Wir nehmen Saft mit für später. Wo passt mehr hinein, Flasche oder Becher?'],
    big: ['Wir wollen später Saft für alle. Wo passt mehr hinein, in die Flasche oder in den Becher?', 'Später haben alle wieder Durst. Wo passt mehr Saft hinein, Flasche oder Becher?'],
    school: ['Wir wollen später Saft für uns alle. Wo passt mehr hinein, in die Flasche oder in den Becher?', 'Denk an später, wenn alle Durst haben. Wo passt mehr Saft hinein, Flasche oder Becher?'],
  },
};
