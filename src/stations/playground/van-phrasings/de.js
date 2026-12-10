// Die eigenen Fragen am Eiswagen, auf Deutsch: mit den Fingern zeigen, wie viele Waffeln wir wollen (9a, seit
// 10. Dezember 2026), und wie viele wir sind. Auf Deutsch geschrieben, nicht übersetzt.
export default {
  // Mit den Fingern zeigen: Am Fenster hört man uns wegen der Musik nicht (9a, die Hauptaufgabe seit 10. Dezember 2026).
  'N13:recognize': {
    little: ['Die Musik ist so laut. Zeig mit den Fingern, wie viele Waffeln wir wollen.', 'Welche Hand zeigt, wie viele Waffeln wir wollen?'],
    middle: ['Die Musik ist zu laut. Zeig mit den Fingern, wie viele Waffeln wir wollen.', 'Welche Hand zeigt, wie viele von uns eine Waffel wollen?'],
    big: ['Wir bestellen mit den Fingern. Welche Hand zeigt, wie viele Waffeln wir wollen?', 'Wie viele Finger hältst du für unsere Waffeln hoch?'],
    school: ['Wir bestellen ohne Worte. Welche Hand zeigt, wie viele Waffeln wir wollen?', 'Wie viele Finger hältst du hoch, damit alle eine Waffel bekommen?'],
  },
  'N13:check': {
    little: ['{who} hält {n} Finger für unsere Waffeln hoch. Stimmt das?', '{who} zeigt {n} Finger. Stimmt das?'],
    middle: ['{who} hält {n} Finger für unsere Waffeln hoch. Stimmt das?', '{who} zeigt am Fenster {n} Finger. Stimmt das?'],
    big: ['{who} hält eine Hand mit {n} Fingern für unsere Waffeln hoch. Stimmt das?', '{who} ist sich sicher: {n} Finger. Stimmt das?'],
    school: ['{who} zeigt am Fenster {n} Finger für unsere Waffeln. Stimmt das?', '{who} hält für uns alle {n} Finger hoch. Stimmt das?'],
  },

  // Uns zusammen zählen, wenn die Waffeln nicht gepasst haben (Stufe 2), und wie viele wir sind (Stufe 1).
  'N4:do': {
    little: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns, jeden nur einmal. Ich zähle mit.'],
    middle: ['Zählen wir uns zusammen, jeden einmal? Ich zähle mit.', 'Zähl uns, jeden nur einmal. Ich zähle mit.'],
    big: ['Zählen wir uns zusammen, jeden einmal? Du zählst, ich zähle mit.', 'Zähl uns der Reihe nach, jeden nur einmal. Ich zähle mit.'],
    school: ['Zähl uns der Reihe nach, jeden genau einmal. Ich zähle mit.', 'Zählen wir uns zusammen? Jeden genau einmal, ich zähle mit.'],
  },
  'N6:recognize': {
    little: ['Wie viele sind wir?', 'Wie viele von uns wollen ein Eis?'],
    middle: ['Wie viele sind wir?', 'Schau uns alle an. Wie viele wollen ein Eis?'],
    big: ['Wir stehen am Eiswagen. Wie viele sind wir?', 'Wie viele von uns wollen ein Eis?'],
    school: ['Schau uns am Eiswagen an. Wie viele sind wir?', 'Wie viele von uns möchten ein Eis?'],
  },


  'G10:predict': {
    little: ['Wir brauchen {n} Euro. Welches Geld geben wir?', 'Welches Geld sind {n} Euro?'],
    middle: ['Wir brauchen {n} Euro. Welches Geld geben wir?', 'Welches Häufchen sind genau {n} Euro?'],
    big: ['Das Eis kostet {n} Euro. Welches Häufchen passt genau?', 'Welches Geld sind genau {n} Euro?'],
    school: ['Zusammen kostet es {n} Euro. Welches Häufchen sind genau {n} Euro?', 'Welches Geld geben wir für {n} Euro?'],
  },
  'G10:recognize': {
    little: ['Wie viel Geld ist das?', 'Wie viel Geld liegt hier?'],
    middle: ['Wie viel Geld ist das?', 'Schau dir das Häufchen an. Wie viel Geld ist es?'],
    big: ['Schau dir das Häufchen an. Wie viel Geld ist es?', 'Wie viel Geld liegt in diesem Häufchen?'],
    school: ['Schau dir die Münzen in diesem Häufchen an. Wie viel Geld ist es?', 'Wie viel Geld liegt in diesem Häufchen?'],
  },
};
