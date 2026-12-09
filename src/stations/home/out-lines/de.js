// Gehen wir noch einmal raus? Aus Eulentours Zuhause (js/stationen/zuhause/saetze.js: z.raus, z.rausJa,
// z.bleiben, z.heim, z.bisMorgenGast, z.bisMorgen); die zweite Fassung jeweils direkt auf Deutsch geschrieben.
// Dieselben Schlüssel wie out-lines/en.js. Die Frage an das Kind ist in allen Gruppen gleich.
export default {
  ask: ['Gehen wir noch einmal raus?', 'Wollen wir noch mal nach draußen?'],
  // Was das Kind antippt, sagt seine Figur.
  yes: 'Ja.',
  no: 'Nein.',
  goOut: ['Dann gehen wir wieder zur Kreuzung.', 'Gut. Wir gehen zurück zum Wegweiser.'],
  stay: ['Dann bleiben wir zu Hause.', 'Gut, dann bleiben wir hier.'],
  guestGoes: ['Dann gehe ich jetzt nach Hause.', 'Dann gehe ich jetzt heim.'],
  getHome: ['Komm gut nach Hause.', 'Tschüss! Komm gut heim.'],
  sleep: {
    little: ['Ich schlafe jetzt. Bis morgen.', 'Ich gehe schlafen. Bis morgen.'],
    middle: ['Ich schlafe mich jetzt aus. Bis morgen.', 'Ich fliege jetzt in mein Baumhaus. Bis morgen.'],
    big: ['Ich schlafe jetzt ganz lange. Bis morgen.', 'Ich fliege jetzt in mein Baumhaus und schlafe. Bis morgen.'],
  },
  // Piko lädt ins Baumhaus ein (Eulentour js/stationen/kreuzung/saetze.js und saetze-alter.js: bh.*).
  secret: {
    little: ['Warte. Ich habe noch ein Geheimnis.'],
    middle: ['Warte. Ich habe noch ein Geheimnis.'],
    big: ['Warte. Ich habe noch ein Geheimnis, das kennt sonst keiner.'],
    school: ['Warte. Ich habe noch ein Geheimnis, das kennt bis jetzt niemand.'],
  },
  invite: ['Spielst du mit mir im Baumhaus?'],
  inviteYes: {
    little: ['Komm mit. Es ist hinter dem Haus.'],
    middle: ['Komm mit. Es ist hinter dem Haus.'],
    big: ['Komm mit. Es ist hinter dem Haus versteckt.'],
    school: ['Komm mit. Es ist hinter dem Haus versteckt, da sieht es keiner.'],
  },
  inviteNo: {
    little: ['Dann spielen wir morgen. Bis morgen.'],
    middle: ['Dann spielen wir ein anderes Mal. Bis morgen.'],
  },
};
