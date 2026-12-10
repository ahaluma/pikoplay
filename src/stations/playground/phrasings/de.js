// Die eigenen Fragen des Spielplatzes, auf Deutsch (content/lang/de/phrasings.js hat die gemeinsamen, die von
// Enten und einer Reihe Schwimmender sprechen): die Reihe an der Rutsche, die Kinder darin. Aus Eulentour
// (js/stationen/spielplatz/saetze.js: r.vorne, r.gleich, r.wieJetzt, r.wieNoch, r.wievielte), wo es passt.
export default {
  'S2:check': {
    little: ['{who} sagt, wer wo steht. Stimmt das?', 'Wer steht wo? {who} sagt es. Stimmt das?'],
    middle: ['{who} sagt, wer wo in der Reihe steht. Stimmt das?', '{who} hat gesagt, wer wo in der Reihe steht. Stimmt das?'],
    big: ['{who} hat sich die Reihe angeschaut und gesagt, wer wo steht. Stimmt das?', '{who} ist sich sicher, wer wo in der Reihe steht. Stimmt das?'],
    school: ['{who} behauptet zu wissen, wer wo in der Reihe steht. Stimmt das?', '{who} hat die Reihe entlanggeschaut und gesagt, wer wo steht. Stimmt das?'],
  },
  'N11:check': {
    little: ['{who} nennt die Stelle. Stimmt das?', '{who} sagt, an welcher Stelle das ist. Stimmt das?'],
    middle: ['{who} sagt, welche Stelle das ist. Stimmt das?', '{who} nennt die Stelle in der Reihe. Stimmt das?'],
    big: ['{who} nennt die Stelle in der Reihe. Stimmt das?', '{who} ist sich bei der Stelle in der Reihe sicher. Stimmt das?'],
    school: ['{who} nennt eine Stelle in der Reihe. Stimmt die Stelle?', '{who} behauptet, die Stelle in der Reihe zu kennen. Stimmt das?'],
  },
  'N11:recognize': {
    little: ['Wer ist Erster in der Reihe?', 'Wer steht ganz oben als Erster?'],
    middle: ['Wer ist der Erste in der Reihe?', 'Schau ganz nach oben. Wer ist der Erste?'],
    big: ['Alle warten in einer Reihe. Wer ist der Erste?', 'Schau, wo die Reihe anfängt. Wer ist der Erste?'],
    school: ['Alle warten in einer Reihe die Treppe hinauf. Wer ist der Erste?', 'Schau, wo die Reihe oben auf der Treppe anfängt. Wer ist der Erste?'],
  },
  'N16:apply': {
    little: ['{m} {things} warten. {k} kommen dazu. Wie viele sind es jetzt?', '{m} {things} warten, {k} kommen dazu. Wie viele sind es jetzt?'],
    middle: ['{m} {things} warten, und {k} kommen dazu. Wie viele warten jetzt?', '{m} {things} stehen in der Reihe. {k} kommen dazu. Wie viele sind es jetzt?'],
    big: ['{m} {things} warten, dann kommen {k} dazu. Wie viele warten jetzt?', 'In der Reihe waren {m} {things}, und {k} kommen dazu. Wie viele sind es jetzt?'],
    school: ['{m} {things} warten an der Rutsche. Dann kommen {k} dazu. Wie viele warten jetzt?', 'In der Reihe stehen {m} {things}. Dann kommen {k} dazu. Wie viele warten jetzt?'],
  },
  'N17:apply': {
    little: ['{n} {things} warten. {k} gehen heim. Wie viele warten noch?', '{k} {things} gehen nach Hause. Wie viele warten noch?'],
    middle: ['{n} {things} haben gewartet, und {k} gehen nach Hause. Wie viele warten noch?', '{n} {things} waren in der Reihe. {k} gehen heim. Wie viele warten noch?'],
    big: ['Es warteten {n} {things}, dann gehen {k} nach Hause. Wie viele warten noch?', '{n} {things} standen in der Reihe, und {k} gehen heim. Wie viele warten noch?'],
    school: ['{n} {things} haben an der Rutsche gewartet. Dann gehen {k} nach Hause. Wie viele warten noch?', 'In der Reihe standen {n} {things}. {k} gehen heim. Wie viele warten noch?'],
  },
};

export const MOVE_UP = {
  // Alle rutschen der Reihe nach, von oben: Wer rutscht als Zweiter, als Dritter …? ({place}: „Zweiter")
  'N11:recognize': {
    little: ['Zähl von oben. Wer rutscht als {place}?', 'Fang oben an. Wer rutscht als {place}?'],
    middle: ['Wir rutschen der Reihe nach, von oben. Wer rutscht als {place}?', 'Von oben gezählt: Wer rutscht als {place}?'],
    big: ['Alle rutschen nacheinander, von oben her. Wer rutscht als {place}?', 'Zähl von oben in der Reihe. Wer rutscht als {place}?'],
    school: ['Wir rutschen alle der Reihe nach, oben fängt es an. Wer rutscht als {place}?', 'Von oben auf der Treppe gezählt: Wer rutscht als {place}?'],
  },
};

// Neu in PikoPlay, die Treppe aus Blöcken: direkt auf Deutsch geschrieben.
export const WHICH_STEP = {
  'N11:recognize': {
    little: ['Zähl von unten. Wer steht auf der {place} Stufe?', 'Fang unten an. Wer ist auf der {place} Stufe?'],
    middle: ['Von unten gezählt: Wer steht auf der {place} Stufe?', 'Zähl die Stufen von unten. Wer steht auf der {place}?'],
    big: ['Auf der Treppe warten Kinder. Wer steht auf der {place} Stufe von unten?', 'Zähl von unten. Wer wartet auf der {place} Stufe?'],
    school: ['Von unten gezählt: Wer wartet gerade auf der {place} Stufe?', 'Auf der Treppe warten Kinder. Wer steht auf der {place} Stufe, von unten gezählt?'],
  },
};

export const BLOCKS = {
  'N6:recognize': {
    little: ['Wie viele Blöcke sind unter {place.dat}?', 'Wie viele Blöcke liegen unter {place.dat}?'],
    middle: ['{place} steht auf einer Stufe. Wie viele Blöcke hat sie?', 'Wie viele Blöcke hat die Stufe unter {place.dat}?'],
    big: ['Schau die Stufe unter {place.dat} an. Wie viele Blöcke hat sie?', 'Die Stufen sind aus Blöcken. Wie viele Blöcke sind unter {place.dat}?'],
    school: ['Die Stufe, auf der {place} steht, ist aus Blöcken gebaut. Wie viele sind es?', 'Die Treppe ist aus weichen Blöcken gebaut. Wie viele Blöcke hat die Stufe unter {place.dat}?'],
  },
};

export const NEXT_STEP = {
  'N9-more:predict': {
    little: ['Unter {place.dat} sind {n} Blöcke. Die nächste Stufe hat einen mehr. Wie viele Blöcke hat sie?', '{place} steht auf {n} Blöcken. Die nächste Stufe hat einen mehr. Wie viele Blöcke sind das?'],
    middle: ['{place} steht auf {n} Blöcken. Die nächste Stufe hat einen Block mehr. Wie viele Blöcke hat sie?', 'Die Stufe unter {place.dat} hat {n} Blöcke. Die nächste hat einen mehr. Wie viele sind das?'],
    big: ['{place} steht auf einer Stufe mit {n} Blöcken. Die nächste Stufe hat einen Block mehr. Wie viele Blöcke hat sie?', 'Unter {place.dat} liegen {n} Blöcke. Die Stufe darüber hat einen Block mehr. Wie viele Blöcke sind das?'],
    school: ['{place} steht auf einer Stufe mit {n} Blöcken. Die Stufe darüber hat einen Block mehr. Wie viele Blöcke hat diese Stufe?', 'Die Stufe unter {place.dat} ist {n} Blöcke hoch. Die nächste Stufe hat einen mehr. Wie viele Blöcke hat sie?'],
  },
};

// Erst kommt eins dazu oder geht eins weg, später mehrere (N16:apply, N17:apply oben).
export const COME_ONE = {
  'N9-more:recognize': {
    little: ['{m} {things} warten. Da kommt eins mehr. Wie viele sind es jetzt?', '{m} {things} warten, und eins kommt dazu. Wie viele sind es jetzt?'],
    middle: ['{m} {things} warten, und eins mehr kommt dazu. Wie viele warten jetzt?', '{m} {things} stehen in der Reihe. Eins mehr kommt. Wie viele sind es jetzt?'],
    big: ['{m} {things} warten, dann kommt eins mehr dazu. Wie viele warten jetzt?', 'In der Reihe waren {m} {things}, und eins mehr kommt. Wie viele sind es jetzt?'],
    school: ['{m} {things} warten an der Rutsche. Dann kommt eins mehr dazu. Wie viele warten jetzt?', 'In der Reihe stehen {m} {things}. Dann kommt noch eins mehr dazu. Wie viele warten jetzt?'],
  },
};
export const GO_ONE = {
  'N9-fewer:recognize': {
    little: ['{n} {things} warten. Eins geht heim. Wie viele warten noch?', 'Ein Kind geht nach Hause. Wie viele warten noch?'],
    middle: ['{n} {things} haben gewartet, und eins geht nach Hause. Wie viele warten noch?', '{n} {things} waren in der Reihe. Eins geht heim. Wie viele warten noch?'],
    big: ['Es warteten {n} {things}, dann geht eins nach Hause. Wie viele warten noch?', '{n} {things} standen in der Reihe, und eins geht heim. Wie viele warten noch?'],
    school: ['{n} {things} haben an der Rutsche gewartet. Dann geht eins nach Hause. Wie viele warten noch?', 'In der Reihe standen {n} {things}. Eins geht heim. Wie viele warten noch?'],
  },
};

export const FALLEN = {
  'P4:recognize': {
    little: ['Ein Block ist runtergefallen. Wo fehlt er?', 'Welcher Stufe fehlt ein Block?'],
    middle: ['Ein Block ist heruntergefallen. Welcher Stufe fehlt jetzt ein Block?', 'Einer Stufe fehlt ein Block. Wo fehlt er?'],
    big: ['Ein Block ist von der Treppe gefallen. Welcher Stufe fehlt er?', 'Schau die Stufen entlang. Einer Stufe fehlt ein Block. Welcher?'],
    school: ['Ein Block ist von einer Stufe heruntergefallen. Welcher Stufe fehlt jetzt ein Block?', 'Schau die Stufen der Reihe nach an. Welcher Stufe fehlt ein Block?'],
  },
};

export const HIGHER = {
  'N19:recognize': {
    little: ['Wie viele Stufen höher steht {place}?', 'Zähl die Stufen. Wie viele Stufen höher steht {place}?'],
    middle: ['Schau die beiden an. Wie viele Stufen höher steht {place}?', 'Schau auf die Treppe. Wie viele Stufen höher steht {place}?'],
    big: ['Beide warten auf der Treppe. Wie viele Stufen höher steht {place}?', 'Schau die Stufen dazwischen an. Wie viele Stufen höher steht {place}?'],
    school: ['Zwei warten auf der Treppe. Wie viele Stufen höher steht {place}?', 'Zähl die Stufen zwischen den beiden. Wie viele Stufen höher steht {place}?'],
  },
};
