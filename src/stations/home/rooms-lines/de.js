// Unterwegs durchs Haus (src/stations/home/rooms.js): Ankommen im Kinderzimmer, in ein anderes Zimmer gehen, in
// der Küche etwas trinken. Aus Eulentours Zuhause, wo es einen Satz gibt (js/stationen/zuhause/saetze.js:
// a.ab.A2, a.ab.B2, sa.durst, sa.hier); alles andere direkt auf Deutsch geschrieben. Dieselben Schlüssel wie
// rooms-lines/en.js. Gespräche sind Listen von Zügen [wer, Satz]: 'a' ein Freund, 'b' ein anderer Freund ('b?' nur,
// wenn es einen gibt), 'p' die Figur des Kindes (sie fragt nur). Es ist das Haus des Kindes.
export default {
  // Ankommen: Jeder Besuch beginnt im Kinderzimmer.
  arrive: [
    [['a', 'Schön ist es bei dir.'], ['b?', 'Oh, das Zelt! Da will ich nachher mal rein.']],
    [['a', 'Da sind wir.'], ['b?', 'Ich bin so gern in deinem Zimmer.']],
    [['a', 'Hallo, Kinderzimmer!'], ['b?', 'Schau mal, die Weltkarte über dem Bett.']],
  ],
  // Weiter in das Zimmer, in dem heute gespielt wird.
  toKitchen: [
    [['p', 'Gehen wir in die Küche?'], ['a', 'Au ja.']],
    [['p', 'Kommt ihr mit in die Küche?'], ['a', 'Klar.']],
  ],
  toDining: [
    [['p', 'Gehen wir ins Esszimmer?'], ['a', 'Au ja.']],
    [['p', 'Kommt ihr mit ins Esszimmer?'], ['a', 'Klar, wir kommen.']],
  ],
  toJumping: [
    [['p', 'Gehen wir ins Hüpfzimmer?'], ['a', 'Au ja!']],
    [['p', 'Wollen wir ins Hüpfzimmer?'], ['a', 'Juhu, ins Hüpfzimmer!']],
  ],
  // Nach dem Spielen im Kinderzimmer geht es in die Küche (Eulentour a.ab.A2, sa.durst).
  hungry: [
    [['a', 'Jetzt habe ich Hunger.'], ['p', 'Gehen wir in die Küche?'], ['b', 'Au ja.']],
    [['a', 'Ich habe Durst.'], ['p', 'Wollen wir in die Küche gehen?'], ['b?', 'Gute Idee.']],
  ],
  // Wer an der Reihe ist, holt den Saft aus dem Kühlschrank (Eulentour sa.hier).
  juice: ['Ich hole uns Saft.', 'Ich schaue mal in den Kühlschrank.'],
  juiceMine: [
    [['p', 'Soll ich uns Saft holen?'], ['a', 'Au ja.']],
    [['p', 'Wollt ihr etwas trinken?'], ['a', 'Ja, gern.']],
  ],
  here: ['Hier ist Saft.', 'Hier, für uns alle.'],
  yum: ['Mmh, lecker.', 'Das tut gut.'],
  // Ohne die Frage nach draußen (ein gründlicher Lauf, Tests).
  moveOn: [
    [['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Dann gehen wir wieder zur Kreuzung.']],
    [['p', 'Wohin gehen wir jetzt?'], ['a', 'Noch einmal raus, zur Kreuzung.']],
  ],
};
