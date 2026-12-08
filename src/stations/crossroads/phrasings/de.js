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
    little: ['Einer kommt dazu. Wie viele jetzt?', 'Noch einer dazu. Wie viele sind wir?'],
    middle: ['Wir waren {n}. Einer kommt dazu. Wie viele sind wir jetzt?', 'Zu uns kommt einer dazu. Wie viele sind wir jetzt?'],
    big: ['Wir waren {n}, und jetzt kommt einer dazu. Wie viele sind wir jetzt?', 'Zu unserer Gruppe von {n} kommt einer dazu. Wie viele sind wir jetzt?'],
    school: ['Wir waren {n}. Dann kam noch einer dazu. Wie viele sind wir jetzt?', 'Zu uns {n} kommt einer dazu. Wie viele sind wir jetzt?'],
  },
  'N16:apply': {
    little: ['Wir waren {m}. {k} dazu. Wie viele jetzt?', '{m} und {k} dazu. Wie viele jetzt?'],
    middle: ['Wir waren {m}, und {k} kommen dazu. Wie viele sind wir jetzt?', '{m} von uns waren da. {k} kommen dazu. Wie viele sind wir jetzt?'],
    big: ['Wir waren {m} am Wegweiser, dann kommen {k} dazu. Wie viele sind wir jetzt?', 'Es waren schon {m} von uns da, und {k} kommen dazu. Wie viele sind wir jetzt?'],
    school: ['Wir waren {m}. Dann kamen {k} dazu. Wie viele sind wir jetzt?', 'Zu uns {m} am Wegweiser kommen {k} dazu. Wie viele sind wir jetzt?'],
  },
  'N4:check': {
    little: ['{who} hat gezählt. Jeden einmal?', 'Hat {who} jeden gezählt?'],
    middle: ['{who} hat uns gezählt. Hat {who} jeden einmal gezählt?', 'Hat {who} jeden von uns einmal gezählt?'],
    big: ['{who} hat die Reihe entlang gezählt. Hat {who} jeden einmal gezählt?', 'Denk daran, wie {who} gezählt hat. Hat {who} jeden einmal gezählt?'],
    school: ['{who} hat unsere Reihe gezählt. Hat {who} jeden genau einmal gezählt?', 'Denk daran, wie {who} uns gezählt hat. Wurde jeder genau einmal gezählt?'],
  },
  'S3:apply': {
    little: ['Wo ist {place}?', 'Welcher Weg geht nach {place}?'],
    middle: ['Hier teilt sich der Weg. Wo ist {place}?', 'Schau den Weg entlang. Wo ist {place}?'],
    big: ['Hier geht der Weg in zwei Richtungen. Wo ist {place}?', 'Wir schauen in Laufrichtung. Wo ist {place}?'],
    school: ['Hier teilt sich der Weg. In Laufrichtung gesehen: Wo ist {place}?', 'Wir schauen, wohin wir gehen. Welches Ende vom Weg ist {place}?'],
  },
  'N17:predict': {
    little: ['Gleich gehen {k}. Wie viele sind dann übrig?', 'Wir sind {n}. {k} gehen gleich. Wie viele übrig?'],
    middle: ['Wir sind {n}. Gleich gehen {k} weiter. Wie viele sind dann übrig?', '{n} von uns sind da, und {k} gehen gleich weiter. Wie viele sind dann übrig?'],
    big: ['Wir sind jetzt {n}, und gleich gehen {k} weiter. Wie viele sind dann übrig?', 'Bevor jemand geht: Wir sind {n}, und {k} gehen weiter. Wie viele sind dann übrig?'],
    school: ['Wir sind jetzt {n}. Gleich gehen {k} allein weiter. Wie viele sind dann übrig?', 'Denk voraus: {n} von uns, und {k} gehen gleich. Wie viele sind dann übrig?'],
  },
  'N17:apply': {
    little: ['{k} sind weg. Wie viele sind übrig?', 'Wir waren {n}. {k} sind weg. Wie viele übrig?'],
    middle: ['Wir waren {n}, und {k} sind weitergegangen. Wie viele sind übrig?', '{n} von uns waren da. {k} sind weitergegangen. Wie viele sind übrig?'],
    big: ['Wir waren {n}, dann gehen {k} allein weiter. Wie viele sind noch übrig?', 'Am Wegweiser waren wir {n}, und {k} gehen weiter. Wie viele sind noch übrig?'],
    school: ['Wir waren {n}. Dann gehen {k} allein weiter. Wie viele sind jetzt übrig?', 'Von uns {n} am Wegweiser gehen {k} weiter. Wie viele sind noch übrig?'],
  },
  'N9-fewer:recognize': {
    little: ['Einer geht weiter. Wie viele jetzt?', 'Einer ist weg. Wie viele sind wir?'],
    middle: ['Wir waren {n}. Einer geht weiter. Wie viele sind wir jetzt?', 'Einer von uns ist weg. Wie viele sind wir jetzt?'],
    big: ['Wir waren {n}, und einer geht weiter. Wie viele sind wir jetzt?', 'Von unserer Gruppe mit {n} geht einer weg. Wie viele sind wir jetzt?'],
    school: ['Wir waren {n}. Dann ging einer allein weiter. Wie viele sind wir jetzt?', 'Von uns {n} geht einer weiter. Wie viele sind wir jetzt?'],
  },
};
