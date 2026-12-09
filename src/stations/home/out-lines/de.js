// Gehen wir noch einmal raus? Aus Eulentours Zuhause (js/stationen/zuhause/saetze.js: z.raus, z.rausJa,
// z.bleiben, z.heim, z.bisMorgenGast, z.bisMorgen); die zweite Fassung jeweils direkt auf Deutsch geschrieben.
// Dieselben Schlüssel wie out-lines/en.js. Die Frage an das Kind ist in allen Gruppen gleich.
export default {
  ask: ['Gehen wir noch einmal raus?', 'Wollen wir noch mal nach draußen?'],
  // Was das Kind antippt, sagt seine Figur.
  yes: 'Ja.',
  no: 'Nein.',
  goOut: ['Dann gehen wir wieder zur Kreuzung.', 'Gut. Zurück zum Wegweiser.'],
  stay: ['Dann bleiben wir zu Hause.', 'Gut, dann bleiben wir hier.'],
  guestGoes: ['Dann gehe ich jetzt nach Hause.', 'Dann gehe ich jetzt heim.'],
  getHome: ['Komm gut nach Hause.', 'Tschüss! Komm gut heim.'],
  sleep: {
    little: ['Ich schlafe jetzt. Bis morgen.', 'Ich gehe schlafen. Bis morgen.'],
    middle: ['Ich schlafe mich jetzt aus. Bis morgen.', 'Ich fliege jetzt in mein Baumhaus. Bis morgen.'],
    big: ['Ich schlafe mich jetzt gründlich aus. Bis morgen.', 'Ich fliege jetzt in mein Baumhaus und schlafe. Bis morgen.'],
  },
};
