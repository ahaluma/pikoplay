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
  // Die Hauptaufgabe: Brezeln auf die Bank legen, für jeden eine.
  'N8-same:apply': {
    little: ['Jeder soll eine Brezel kriegen. Leg für jeden eine auf die Bank.', 'Für jeden von uns eine Brezel. Leg sie auf die Bank.'],
    middle: ['Jeder soll eine Brezel kriegen. Leg für jeden eine auf die Bank.', 'Für jeden von uns eine Brezel. Legst du sie schon mal auf die Bank?'],
    big: ['Leg für jeden von uns eine Brezel auf die Bank.', 'Jeder kriegt genau eine Brezel für unterwegs. Legst du sie auf die Bank?'],
    school: ['Leg für jeden von uns genau eine Brezel auf die Bank.', 'Jeder soll genau eine Brezel für unterwegs kriegen. Legst du sie auf die Bank?'],
  },
  'N8-same:check': {
    little: ['{who} sagt: Die Brezeln reichen. Stimmt das?', '{who} meint, das reicht für uns alle. Stimmt das?'],
    middle: ['{who} sagt: Die Brezeln reichen für alle. Stimmt das?', '{who} meint, es liegen genug Brezeln für alle da. Stimmt das?'],
    big: ['{who} schaut auf die Bank und sagt: Das reicht für alle. Stimmt das?', '{who} ist sicher, die Brezeln reichen für uns alle. Stimmt das?'],
    school: ['{who} behauptet, auf der Bank liegen genug Brezeln für alle. Stimmt das?', '{who} sagt, es sind genug Brezeln für uns alle da. Stimmt das?'],
  },
  'N4:do': {
    little: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns, jeden nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns, jeden nur einmal. Ich zähle mit.'],
    big: ['Zählen wir uns zusammen, jeden einmal? Du zählst, ich zähle mit.', 'Zähl uns der Reihe nach, jeden nur einmal. Ich zähle mit.'],
    school: ['Zähl unsere Reihe entlang, jeden genau einmal. Ich zähle mit.', 'Zählen wir uns zusammen? Jeden genau einmal, ich zähle mit.'],
  },
  'N9-more:recognize': {
    little: ['Einer kommt dazu. Wie viele sind wir jetzt?', 'Da kommt noch einer dazu. Wie viele sind wir jetzt?'],
    middle: ['Wir waren {n}. Einer kommt dazu. Wie viele sind wir jetzt?', 'Zu uns kommt einer dazu. Wie viele sind wir jetzt?'],
    big: ['Wir waren {n}, und jetzt kommt einer dazu. Wie viele sind wir jetzt?', 'Zu unserer Gruppe von {n} kommt einer dazu. Wie viele sind wir jetzt?'],
    school: ['Wir waren {n}. Dann kam noch einer dazu. Wie viele sind wir jetzt?', 'Zu uns {n} kommt einer dazu. Wie viele sind wir jetzt?'],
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
};
