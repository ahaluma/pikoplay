// The picnic's own wording of its questions, in German: written in German, with Eulentour's picnic sentences
// where it has one (6f.B1 „Jeder hat {n}. Wie viele bleiben übrig?“, 6c.A1 „Wer hat mehr, du oder {ruf}?“,
// 6c.C1 „Haben wir alle gleich viele?“, 6d.wenn „Wenn ich dir {einen} gebe, wie viele hast du dann?“), not
// translated from the English. "1" is read as "eins", so it fits every snack.
export default {
  'N12:apply': {
    little: ['Jeder hat {k}. Wie viele sind übrig?', 'Jeder {k}. Wie viele bleiben übrig?'],
    middle: ['Jeder hat {k}. Wie viele bleiben übrig?', 'Jeder von uns hat jetzt {k}. Wie viele sind noch übrig?'],
    big: ['Jeder von uns hat {k} bekommen. Wie viele bleiben auf dem Tablett übrig?', 'Jeder hat {k}. Wie viele sind auf dem Tablett übrig?'],
    school: ['Jeder von uns hat {k} bekommen. Wie viele {things} bleiben übrig?', 'Jeder bekam {k}. Wie viele liegen noch übrig auf dem Tablett?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: gleich viele. Stimmt das?', '{who} meint, alle haben gleich viele. Stimmt das?'],
    middle: ['{who} meint, wir haben alle gleich viele. Stimmt das?', '{who} sagt, wir haben alle gleich viele. Stimmt das?'],
    big: ['{who} schaut auf die Teller und sagt: alle gleich viele. Stimmt das?', '{who} ist sicher, wir haben alle gleich viele. Stimmt das?'],
    school: ['{who} behauptet, auf allen Tellern liegen gleich viele. Stimmt das?', '{who} sagt, alle Teller haben gleich viele. Stimmt das?'],
  },
  'N8-more:recognize': {
    little: ['Wer hat mehr, du oder {figure}?', 'Wer hat mehr: du oder {figure}?'],
    middle: ['Wer hat mehr {things}, du oder {figure}?', 'Schau beide Teller an. Wer hat mehr?'],
    big: ['Wer hat mehr {things} auf dem Teller, du oder {figure}?', 'Schau auf deinen Teller und auf den anderen. Wer hat mehr?'],
    school: ['Vergleiche die beiden Teller. Wer hat mehr {things}, du oder {figure}?', 'Wer hat jetzt mehr {things}, du oder {figure}?'],
  },
  'N9-more:predict': {
    little: ['{who} gibt dir 1 dazu. Wie viele dann?', 'Noch 1 dazu für dich. Wie viele dann?'],
    middle: ['{who} gibt dir noch 1 dazu. Wie viele hast du dann?', 'Du hast {n}. Gleich kommt 1 dazu. Wie viele hast du dann?'],
    big: ['Du hast {n}, und {who} gibt dir noch 1 dazu. Wie viele hast du dann?', 'Wenn {who} dir noch 1 dazu gibt, wie viele hast du dann?'],
    school: ['Du hast jetzt {n}. Wenn {who} dir 1 dazu gibt, wie viele hast du dann?', 'Denk voraus: {who} gibt dir 1 dazu. Wie viele hast du dann?'],
  },
  // Der Saft (pour-juice.js): Becher, der breite Becher und die Flasche. Eulentour P1.becher.An: „Für jeden
  // Teller ein Becher. Wie viele hole ich?“, saft.C2: „Jeder bekommt einen Becher voll.“
  'N8-same:apply': {
    little: ['Für jeden einen Becher. Wie viele?', 'Jeder kriegt einen Becher. Wie viele?'],
    middle: ['Für jeden einen Becher. Wie viele Becher brauchen wir?', 'Jeder von uns bekommt einen Becher. Wie viele hole ich?'],
    big: ['Jeder bekommt einen Becher voll. Wie viele Becher brauchen wir?', 'Für jeden von uns ein Becher. Wie viele Becher soll ich holen?'],
    school: ['Jeder von uns soll genau einen Becher bekommen. Wie viele Becher brauchen wir?', 'Genau ein Becher für jeden von uns. Wie viele Becher sind das?'],
  },
  'M4:recognize': {
    little: ['Wo ist mehr Saft drin?', 'Mehr Saft: welcher Becher?'],
    middle: ['In welchem Becher ist mehr Saft?', 'Schau beide Becher an. Wo ist mehr Saft?'],
    big: ['Schau dir beide Becher genau an. In welchem ist mehr Saft?', 'In welchem der beiden Becher ist mehr Saft drin?'],
    school: ['Vergleiche die beiden Becher genau. In welchem ist mehr Saft?', 'Schau beide Becher gut an. Wo ist mehr Saft drin?'],
  },
  'M4:predict': {
    little: ['{who} gießt in den breiten Becher. Wie hoch?', 'In den breiten Becher. Wie hoch dann?'],
    middle: ['{who} gießt den Saft in den breiten Becher. Wie hoch steht er dann?', 'Der Saft kommt in den breiten Becher. Wie hoch steht er dann?'],
    big: ['{who} gießt den ganzen Saft in den breiten Becher. Wie hoch steht er dann?', 'Bevor {who} umgießt: Wie hoch wird der Saft im breiten Becher stehen?'],
    school: ['Denk voraus: {who} gießt alles in den breiten Becher. Wie hoch steht der Saft dann?', 'Wenn {who} den Saft in den breiten Becher gießt, wie hoch steht er dann?'],
  },
  'M4:check': {
    little: ['{who} sagt: höher ist mehr. Stimmt das?', 'Höher heißt mehr, sagt {who}. Stimmt das?'],
    middle: ['{who} meint, höherer Saft ist mehr Saft. Stimmt das?', '{who} sagt, wo der Saft höher steht, ist mehr. Stimmt das?'],
    big: ['{who} sagt: Mein Saft steht höher, also habe ich mehr. Stimmt das?', '{who} ist sicher, wo es höher steht, ist mehr drin. Stimmt das?'],
    school: ['{who} behauptet, wo der Saft höher steht, ist mehr drin. Stimmt das?', '{who} sagt, mehr Saft steht immer höher. Stimmt das?'],
  },
  'M4:apply': {
    little: ['Saft für später. Flasche oder Becher?', 'Für später: Flasche oder Becher?'],
    middle: ['Saft für uns alle, für später. Flasche oder Becher?', 'Wir nehmen Saft mit für später. Flasche oder Becher?'],
    big: ['Wir wollen später Saft für alle. Nehmen wir die Flasche oder den Becher?', 'Später haben alle wieder Durst. Flasche oder Becher?'],
    school: ['Wir wollen später Saft für uns alle. Nehmen wir die Flasche oder den Becher?', 'Denk an später, wenn alle Durst haben. Nehmen wir die Flasche oder den Becher?'],
  },
};
