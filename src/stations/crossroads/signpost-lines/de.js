// Was die Freunde am Wegweiser sagen, auf Deutsch. Aus Eulentours Wegweiser (js/stationen/kreuzung/saetze.js,
// saetze-alter.js: zurueck.*, wahl.*, los.*, wunsch.*, pause.*), wo es dort einen Satz gibt; sonst direkt auf
// Deutsch geschrieben. Dieselben Schlüssel wie signpost-lines/en.js. Tabellen nach Altersgruppe (little,
// middle, big; school nimmt big), Listen: einer wird gewählt. {Komm|Kommt}: einer oder mehrere hören zu.
export default {
  // Die erste Rückkehr des Tages (zurueck.1).
  thereAgain: {
    little: ['Da ist wieder der Wegweiser.', 'Wir sind wieder hier.'],
    middle: ['Da ist wieder der Wegweiser.', 'Jetzt sind wir wieder am Wegweiser.'],
    big: ['Da ist wieder der Wegweiser.', 'Hier sind wir wieder, an unserem Wegweiser.'],
  },
  // Das Kind wählt (wahl.frage, wahl.nochmal). Bitten an das Kind sind in allen Gruppen gleich.
  whereTo: ['Wohin gehen wir?', 'Wo wollen wir jetzt hin?'],
  tapSign: ['Wohin möchtest du gehen?', 'Welches Schild magst du?'],
  // Die Spielerfigur sagt, was das Kind gewählt hat (los.*, los.beiMir, los.beiMirAlle).
  go: {
    pond: 'Wir gehen zum Teich.', meadow: 'Wir gehen auf die Wiese.', playground: 'Wir gehen zum Spielplatz.',
    home: { little: '{Komm|Kommt}, wir spielen bei mir.', middle: '{Komm|Kommt}, wir spielen bei mir zu Hause.' },
  },
  // Ein Freund stimmt zu; zum Zuhause antwortet er so (los.beiDir).
  agree: ['Au ja.', 'Ja, gern.', 'Gute Idee.'],
  atYours: ['Gut. Wir spielen bei dir zu Hause.', 'Au ja, bei dir zu Hause.'],
  // Ein Freund wählt (wunsch.*), mit einem Grund.
  wish: {
    pond: {
      little: ['Ich möchte zum Teich.', 'Ich möchte zu den Enten.'],
      middle: ['Ich möchte zum Teich. Die Enten warten bestimmt.', 'Ich möchte zum Teich. Am Wasser ist immer was los.'],
      big: ['Ich möchte zum Teich. Am Wasser bin ich am liebsten.', 'Ich möchte zum Teich. Ich schaue den Enten so gern beim Schwimmen zu.'],
    },
    // Das Schild zur Wiese führt zum Picknick oder zur Weide; der Grund passt zu beidem.
    meadow: {
      little: ['Ich möchte auf die Wiese.', 'Ich möchte ins Gras.'],
      middle: ['Ich möchte auf die Wiese. Dort wohnen die Schafe.', 'Ich möchte auf die Wiese. Da ist so viel Platz.'],
      big: ['Ich möchte auf die Wiese. Dort ist das Gras so schön weich.', 'Ich möchte auf die Wiese. Gleich dahinter wohnen die Schafe.'],
    },
    playground: {
      little: ['Ich möchte zum Spielplatz.', 'Ich möchte spielen.'],
      middle: ['Ich möchte zum Spielplatz. Dort gibt es so viel zum Spielen.', 'Ich möchte zum Spielplatz. Dort ist die Wippe.'],
      big: ['Ich möchte zum Spielplatz. Auf der Rutsche bin ich am schnellsten.', 'Ich möchte zum Spielplatz, über die Brücke am Bach.'],
    },
    home: {
      little: ['Ich möchte zu dir nach Hause.', 'Spielen wir bei dir?'],
      middle: ['Ich möchte bei dir zu Hause spielen.', 'Ich möchte zu dir. Bei dir gibt es immer was zu tun.'],
      big: ['Ich möchte bei dir zu Hause spielen. Dort ist es so gemütlich.', 'Ich möchte zu dir nach Hause. Dort gibt es immer was zu tun.'],
    },
  },
  nextTime: {
    little: ['Nächstes Mal bist du dran.', 'Dann suchst du aus.'],
    middle: ['Nächstes Mal bist du dran.', 'Beim nächsten Mal suchst du aus.'],
    big: ['Nächstes Mal bist du dran mit Aussuchen. Versprochen.', 'Beim nächsten Mal darfst du aussuchen.'],
  },
  // Zwei Orte passen gleich gut (wunsch.zwei); {a} und {b} aus `to`.
  whichRather: ['Was möchtest du lieber?', '{a} oder {b}? Was magst du lieber?'],
  to: { pond: 'Zum Teich', meadow: 'Auf die Wiese', playground: 'Zum Spielplatz', home: 'Zu dir nach Hause' },
  // Lange tippt keiner (pause.1). Ein Tipp weckt sie.
  rest: {
    little: ['Ich ruhe mich kurz aus.', 'Ich mache kurz die Augen zu.'],
    middle: ['Ich ruhe mich kurz aus.', 'Ich mache kurz die Augen zu.'],
    big: ['Ich ruhe mich kurz aus. Meine Flügel sind ganz schwer.', 'Ich mache kurz die Augen zu. Weckst du mich?'],
  },
  awake: ['Oh, da bist du ja.', 'Jetzt bin ich wieder wach.'],

  // ---------- Müde werden (muede.*) und der Abschied (heim.*)
  tired: {
    little: ['Ich bin müde.', 'Ich bin müde. Ich muss schlafen.'],
    middle: ['Ich bin langsam müde und muss schlafen.', 'Ich bin eine Eule. Eulen schlafen am Tag.'],
    big: ['Ich bin langsam müde und muss schlafen.', 'Ich bin eine Eule. Wenn die Sonne scheint, schlafen Eulen.'],
  },
  letUsGoHome: ['Dann gehen wir nach Hause.', 'Dann ist für heute Schluss.'],
  tomorrow: {
    little: ['Morgen treffen wir uns wieder.', 'Morgen spielen wir weiter.'],
    middle: ['Morgen treffen wir uns wieder.', 'Morgen geht unser Ausflug weiter.'],
    big: ['Morgen treffen wir uns wieder hier am Wegweiser.', 'Morgen geht unser Ausflug weiter, versprochen.'],
  },
  guestHome: ['Ich gehe jetzt auch nach Hause.', 'Ich gehe jetzt auch heim.'],
  bye: ['{bye}', '{bye} Bis bald!'],
  byeGuest: ['Bis morgen, {guest}.', 'Tschüss, {guest}. Bis morgen.'],
  seeYou: ['Bis morgen.', 'Schlaf gut. Bis morgen.'],
};
