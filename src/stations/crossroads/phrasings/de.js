// The crossroads' own wording of its questions, in German: written in German, with Eulentour's crossroads
// sentences where it has one (zaehlen.frage „Wie viele sind wir heute?“, kommt.frage „Wie viele sind wir
// jetzt?“, geht.frage „Wie viele sind wir noch?“, weg.frage „Wo ist {seite}?“), not translated from the English.
export default {
  'N6:recognize': {
    little: ['Wie viele sind wir?', 'Wie viele sind wir heute?'],
    middle: ['Wie viele sind wir heute?', 'Schau uns alle an. Wie viele sind wir?'],
    big: ['Wir stehen alle in einer Reihe. Wie viele sind wir heute?', 'Wie viele von uns machen heute den Ausflug?'],
    school: ['Schau unsere Reihe entlang. Wie viele sind wir heute?', 'Wie viele von uns sind heute beim Ausflug dabei?'],
  },
  'N9-more:recognize': {
    little: ['Einer kommt dazu. Wie viele sind wir jetzt?', 'Da kommt noch einer dazu. Wie viele sind wir jetzt?'],
    middle: ['Wir waren {n}. Einer kommt dazu. Wie viele sind wir jetzt?', 'Zu uns kommt einer dazu. Wie viele sind wir jetzt?'],
    big: ['Wir waren {n}, und jetzt kommt einer dazu. Wie viele sind wir jetzt?', 'Zu unserer Gruppe von {n} kommt einer dazu. Wie viele sind wir jetzt?'],
    school: ['Wir waren {n}. Dann kam noch einer dazu. Wie viele sind wir jetzt?', 'Zu uns {n} kommt einer dazu. Wie viele sind wir jetzt?'],
  },
  'N4:check': {
    little: ['{who} hat uns gezählt. Wurde jeder einmal gezählt?', 'Hat {who} jeden gezählt?'],
    middle: ['{who} hat uns gezählt. Hat {who} jeden einmal gezählt?', 'Hat {who} jeden von uns einmal gezählt?'],
    big: ['{who} hat die Reihe entlang gezählt. Hat {who} jeden einmal gezählt?', 'Denk daran, wie {who} gezählt hat. Hat {who} jeden einmal gezählt?'],
    school: ['{who} hat unsere Reihe gezählt. Hat {who} jeden genau einmal gezählt?', 'Denk daran, wie {who} uns gezählt hat. Wurde jeder genau einmal gezählt?'],
  },
  'S3:apply': {
    little: ['Wo ist {place}?', 'Welcher Weg geht nach {place}?'],
    middle: ['Der Weg geht hier nach beiden Seiten. Wo ist {place}?', 'Schau den Weg entlang. Wo ist {place}?'],
    big: ['Hier geht der Weg in zwei Richtungen. Wo ist {place}?', 'Wir haben uns umgedreht und schauen in dieselbe Richtung wie du. Wo ist {place}?'],
    school: ['Der Weg geht hier nach beiden Seiten. So wie wir jetzt schauen: Wo ist {place}?', 'Wir schauen jetzt in dieselbe Richtung wie du. Welches Ende vom Weg ist {place}?'],
  },
  'N9-fewer:predict': {
    little: ['Gleich geht einer. Wie viele sind wir dann?', 'Wir sind {n}. Einer geht gleich. Wie viele sind wir dann?'],
    middle: ['Wir sind {n}. Gleich geht einer weiter. Wie viele sind wir dann?', '{n} von uns sind da, und einer geht gleich weiter. Wie viele sind wir dann?'],
    big: ['Wir sind jetzt {n}, und gleich geht einer weiter. Wie viele sind wir dann?', 'Bevor jemand geht: Wir sind {n}, und einer geht weiter. Wie viele sind wir dann?'],
    school: ['Wir sind jetzt {n}. Gleich geht einer allein weiter. Wie viele sind wir dann?', 'Denk voraus: {n} von uns, und einer geht gleich. Wie viele sind wir dann?'],
  },
  'N9-fewer:recognize': {
    little: ['Einer geht weiter. Wie viele sind wir jetzt?', 'Einer ist weg. Wie viele sind wir?'],
    middle: ['Wir waren {n}. Einer geht weiter. Wie viele sind wir jetzt?', 'Einer von uns ist weg. Wie viele sind wir jetzt?'],
    big: ['Wir waren {n}, und einer geht weiter. Wie viele sind wir jetzt?', 'Von unserer Gruppe mit {n} geht einer weg. Wie viele sind wir jetzt?'],
    school: ['Wir waren {n}. Dann ging einer allein weiter. Wie viele sind wir jetzt?', 'Von uns {n} geht einer weiter. Wie viele sind wir jetzt?'],
  },
  // Wie grüßt der Gast heute? (Eulentour raetsel.frage „Wie grüßt {gast} heute?“) {who}: wer gleich grüßt.
  'P3:predict': {
    little: ['Wie grüßt {who} heute?', 'Was sagt {who} heute?'],
    middle: ['Wie grüßt uns {who} heute?', 'Was meinst du: Wie grüßt {who} heute?'],
    big: ['Denk an das Muster. Wie grüßt {who} heute?', 'Was sagt {who} heute zur Begrüßung?'],
    school: ['Denk an das Muster der Grüße. Wie grüßt {who} heute?', 'Welchen Gruß sagt {who} heute, wenn das Muster weitergeht?'],
  },
  'P5:predict': {
    little: ['Wie grüßt {who} heute?', 'Was sagt {who} heute?'],
    middle: ['Wie grüßt uns {who} heute?', 'Was meinst du: Wie grüßt {who} heute?'],
    big: ['Denk an das Muster. Wie grüßt {who} heute?', 'Was sagt {who} heute zur Begrüßung?'],
    school: ['Denk an das Muster der Grüße. Wie grüßt {who} heute?', 'Welchen Gruß sagt {who} heute, wenn das Muster weitergeht?'],
  },
};
