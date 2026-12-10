// The crossroads' own wording of its questions, in German: written in German, with Eulentour's crossroads
// sentences where it has one (zaehlen.frage „Wie viele sind wir heute?“, kommt.frage „Wie viele sind wir
// jetzt?“, geht.frage „Wie viele sind wir noch?“, weg.frage „Wo ist {seite}?“), not translated from the English.
export default {
  // Die Hauptaufgabe: Wie viele Brezeln sind noch in der Tüte (man sieht nicht hinein)?
  'N17:predict': {
    little: ['In der Tüte waren {n} Brezeln. Wir haben {k} davon gegessen. Wie viele sind noch übrig?', 'Wir haben {k} aus der Tüte genommen. Wie viele sind noch übrig?'],
    middle: ['In der Tüte waren {n} Brezeln, und wir haben {k} davon gegessen. Wie viele sind noch übrig?', '{n} Brezeln kamen in die Tüte, {k} wieder heraus. Wie viele sind noch übrig?'],
    big: ['In der Tüte waren {n} Brezeln. Wir haben {k} davon gegessen. Wie viele sind jetzt noch übrig?', 'Die Tüte ist zu. {n} kamen hinein, {k} heraus. Wie viele sind übrig?'],
    school: ['{n} Brezeln kamen in die Tüte, und wir haben {k} davon gegessen. Wie viele sind noch übrig?', 'Überleg mal, ohne hineinzuschauen: {n} in der Tüte, {k} herausgenommen. Wie viele sind übrig?'],
  },
  'N17:check': {
    little: ['{who} sagt, {m} sind noch übrig. Stimmt das?', '{who} meint, da sind {m} übrig. Stimmt das?'],
    middle: ['{who} hat die Tüte geschüttelt und sagt: {m} sind übrig. Stimmt das?', '{who} meint, in der Tüte sind {m} Brezeln übrig. Stimmt das?'],
    big: ['{n} kamen hinein, {k} heraus. {who} sagt: {m} sind übrig. Stimmt das?', '{who} ist sich sicher: {m} Brezeln sind übrig. Stimmt das?'],
    school: ['{n} in der Tüte, {k} herausgenommen. {who} sagt: {m} sind übrig. Stimmt das?', '{who} behauptet, in der Tüte sind {m} Brezeln übrig. Stimmt das?'],
  },
  // Eine Stufe tiefer: Die Brezeln bleiben auf der Bank, man sieht, wie sie genommen werden (Eulentour „Wie viele sind übrig?“).
  'N6:recognize': {
    little: ['Wir haben {k} davon gegessen. Wie viele sind übrig?', 'Wie viele Brezeln sind auf der Bank übrig?'],
    middle: ['Es waren {n} Brezeln, und wir haben {k} davon gegessen. Wie viele sind übrig?', 'Schau auf die Bank. Wie viele Brezeln sind für den Heimweg übrig?'],
    big: ['Auf der Bank lagen {n} Brezeln, und wir haben {k} davon gegessen. Wie viele sind übrig?', 'Wie viele Brezeln sind auf der Bank für den Heimweg übrig?'],
    school: ['{n} Brezeln lagen auf der Bank, {k} wurden genommen. Wie viele sind übrig?', 'Wie viele Brezeln sind auf der Bank für den Heimweg übrig?'],
  },
  'N4:do': {
    little: ['Wie viele sind für den Heimweg übrig? Zählen wir sie zusammen? Ich zähle mit.', 'Wie viele Brezeln sind übrig? Zähl sie mit mir. Ich zähle mit.'],
    middle: ['Wie viele sind für den Heimweg übrig? Zählen wir sie zusammen? Ich zähle mit.', 'Wie viele Brezeln sind übrig? Zähl sie, eine nach der anderen. Ich zähle mit.'],
    big: ['Wie viele sind für den Heimweg übrig? Zähl die Brezeln, eine nach der anderen. Ich zähle mit.', 'Wie viele Brezeln sind übrig? Du zählst, ich zähle mit.'],
    school: ['Wie viele Brezeln sind übrig? Zähl sie, eine nach der anderen. Ich zähle mit.', 'Wie viele sind für den Heimweg übrig? Du zählst, ich zähle mit.'],
  },
  'S3:apply': {
    little: ['Wo ist {place}?', 'Welcher Weg geht nach {place}?'],
    middle: ['Der Weg geht hier nach beiden Seiten. Wo ist {place}?', 'Schau den Weg entlang. Wo ist {place}?'],
    big: ['Hier geht der Weg in zwei Richtungen. Wo ist {place}?', 'Wir haben uns umgedreht und schauen in dieselbe Richtung wie du. Wo ist {place}?'],
    school: ['Der Weg geht hier nach beiden Seiten. So wie wir jetzt schauen: Wo ist {place}?', 'Wir schauen jetzt in dieselbe Richtung wie du. Welches Ende vom Weg ist {place}?'],
  },
};
