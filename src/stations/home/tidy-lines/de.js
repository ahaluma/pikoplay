// Was die Freunde beim Aufräumen im Kinderzimmer sagen, auf Deutsch (docs/languages.md). Aus Eulentours
// Kinderzimmer übernommen (js/stationen/zuhause/saetze.js: a.*, v.*, z.*), wo es einen Satz gibt; neue Sätze sind
// auf Deutsch geschrieben. Dieselben Schlüssel wie tidy-lines/en.js.
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export default {
  words: { things: 'Spielsachen', figure: 'Piko', place: 'unter das Bett', singular: {} },
  things: { toys: 'Spielsachen', blocks: 'Klötze', ball: 'Ball', teddy: 'Teddy', halves: 'Dreiecke' },

  // ---------- Ankommen (Eulentour a.an.*)
  arrive: [
    [['a', 'Hier liegt alles auf dem Boden.'], ['a', 'Da kann man gar nicht spielen.'], ['p', '{Hilfst du|Helft ihr} mir beim Aufräumen?'], ['b', 'Klar. Zusammen geht das schnell.']],
    [['a', 'Dein Zimmer ist ganz schön unordentlich.'], ['p', '{Hilfst du|Helft ihr} mir beim Aufräumen?'], ['a', 'Wir helfen dir.'], ['b?', 'Dann fangen wir an.']],
  ],

  arrivePlay: [
    [['a', 'Der Ball und der Teddy liegen ja auf dem Boden.'], ['p', 'Was spielen wir?'], ['b', 'Erst räumen wir die zwei weg. Dann spielen wir Verstecken.']],
    [['a', 'Hier ist ja fast alles aufgeräumt.'], ['a', 'Nur der Ball und der Teddy liegen noch herum.'], ['p', 'Spielen wir dann Verstecken?'], ['b?', 'Au ja.']],
  ],
  arriveBlocks: [
    [['a', 'Da liegen ja die Klötze von der Formenbox.'], ['p', '{Hilfst du|Helft ihr} mir, sie einzuräumen?'], ['b', 'Klar.']],
    [['a', 'Die Klötze sind aus der Formenbox gefallen.'], ['p', 'Wohin kommen die?'], ['a', 'Jeder in sein Loch.']],
  ],
  // ---------- Die Spielsachen (Eulentour a.jedes, a.falsch.*, a.zu.*, a.rest, a.ohne.*)
  eachBox: ['Jedes Ding hat seine Kiste.', 'Schau, auf jeder Kiste ist ein Bild.'],
  whereTo: ['Wohin kommt das?', '{@it}Und das hier?'],
  guestWhere: ['Wo gehört das hin?', 'Hm. Wohin kommt das denn?'],
  andThis: ['Und das?', 'Und wohin kommt das?'],
  toBox: { car: 'In die Kiste mit den Autos.', doll: 'In die Kiste mit den Puppen.', dino: 'In die Kiste mit den Dinos.', plane: 'In die Kiste mit den Flugzeugen.', top: 'In die Kiste mit den Kreiseln.' },
  belongs: {
    car: ['Das hat Räder. Das kommt zu den Autos.', 'Das ist ein Auto. Das kommt zu den Autos.'],
    doll: ['Die hat Haare und ein Kleid. Die kommt zu den Puppen.', 'Das ist eine Puppe. Die kommt zu den Puppen.'],
    dino: ['Der hat Zacken auf dem Rücken. Der kommt zu den Dinos.', 'Das ist ein Dino. Der kommt zu den Dinos.'],
    plane: ['Das hat Flügel. Das kommt zu den Flugzeugen.', 'Das ist ein Flugzeug. Das kommt zu den Flugzeugen.'],
    top: ['Den kann man tanzen lassen. Der kommt zu den Kreiseln.', 'Das ist ein Kreisel. Der kommt zu den Kreiseln.'],
  },
  kindTogether: { car: 'Die Autos zu den Autos.', doll: 'Die Puppen zu den Puppen.', dino: 'Die Dinos zu den Dinos.', plane: 'Die Flugzeuge zu den Flugzeugen.', top: 'Die Kreisel zu den Kreiseln.' },
  rest: ['Den Rest räumen wir zusammen ein.', 'Und jetzt der Rest, alle zusammen.'],
  allInBoxes: ['Jedes Spielzeug ist in seiner Kiste.', 'Jetzt ist alles in der richtigen Kiste.'],

  // ---------- Die Formenbox (Eulentour a.box, a.passtNicht, a.jetztPasst, a.form.*)
  blocksBox: ['Die Klötze kommen in die Box.', 'Und die Klötze kommen in die Box mit den Löchern.'],
  thisHole: ['Schau dir dieses Loch an.', 'Jetzt dieses Loch.'],
  notFit: ['Der passt nicht.', 'Oh. Der Klotz geht nicht hinein.'],
  blockSay: { round: 'Der runde.', three: 'Der mit drei Ecken.', four: 'Der mit vier Ecken.' },
  turnSay: (yes) => (yes ? 'Ja, wenn wir ihn drehen.' : 'Nein, auch gedreht nicht.'),
  nowFits: ['Wenn wir ihn drehen, passt er.', 'Jetzt passt er. Wir mussten ihn nur drehen.'],
  otherShape: 'Auch gedreht passt er nicht. Er hat eine andere Form.',
  notHere: 'Hier passt er nicht hinein.',
  guestNoFit: ['Das passt nicht.', 'Hm, das passt nicht.'],
  iTurn: ['Ich drehe ihn einmal.', 'Schau, ich drehe ihn einmal um.'],
  squareLost: ['Der Klotz mit vier Ecken ist weg.', 'Wo ist denn der viereckige Klotz?'],
  twoHalves: ['Unter dem Bett liegen zwei Dreiecke.', 'Schau, hier liegen zwei Dreiecke.'],
  halvesFitClaim: 'Die zwei Dreiecke passen zusammen in das Loch mit vier Ecken.',
  halvesNeverClaim: 'Dreiecke passen nie in das Loch mit vier Ecken.',
  tryHalves: ['Wir legen sie mal hinein.', 'Komm, wir legen sie ins Loch.'],
  halvesResult: ['Zwei Dreiecke zusammen sind ein Viereck.', 'Die zwei Dreiecke zusammen füllen das Loch mit vier Ecken.'],
  halvesMistake: ['Oh, sie passen ja doch zusammen.', 'Ach so. Zusammen passen sie.'],
  holeIs: { round: 'Das Loch ist rund. Der runde Klotz passt.', three: 'Das Loch hat drei Ecken. Das Dreieck passt.', four: 'Das Loch hat vier Ecken. Das Viereck passt.' },
  restBlocks: ['Die anderen Klötze kommen auch hinein.', 'Rein mit den anderen Klötzen.'],

  // ---------- Ball und Teddy (Eulentour a.ball, a.ballIst, a.teddy, a.teddyIst, a.ballOhne, a.teddyOhne)
  ballLies: ['Der Ball liegt noch auf dem Boden.', 'Schau, der Ball.'],
  ballPlace: { under: 'unter das Bett', on: 'auf das Bett', next: 'neben das Bett' },
  ballIs: { under: 'Jetzt liegt der Ball unter dem Bett.', on: 'Jetzt liegt der Ball auf dem Bett.', next: 'Jetzt liegt der Ball neben dem Bett.' },
  ballBelongs: { under: 'Der gehört unter das Bett.', on: 'Der gehört auf das Bett.', next: 'Der gehört neben das Bett.' },
  ballPut: ['Der Ball kommt {place}.', 'Ich lege den Ball {place}.'],
  teddyLies: ['Und der Teddy liegt auch auf dem Boden.', 'Schau, der Teddy.'],
  teddyPlace: { between: 'zwischen die Kissen', front: 'vor die Kissen' },
  teddyIs: { between: 'Jetzt sitzt der Teddy zwischen den Kissen.', front: 'Jetzt sitzt der Teddy vor den Kissen.', end: 'Jetzt sitzt der Teddy am Ende vom Bett.' },
  teddyBelongs: { between: 'Der gehört zwischen die Kissen.', front: 'Der gehört vor die Kissen.' },
  teddyPut: ['Der Teddy kommt {place}.', 'Ich setze den Teddy {place}.'],
  restTogether: ['Den Rest räumen wir zusammen weg.', 'Der Rest ist schnell weggeräumt.'],

  // ---------- Verstecken (Eulentour a.frei, a.spielen, v.spielen, v.zaehlen, v.niemand, v.gefunden, v.ichWar, v.glaube, v.sehe)
  floorFree: ['Jetzt ist der Boden frei. Jetzt können wir spielen.', 'Der Boden ist frei. Jetzt wird gespielt!'],
  iHide: ['Wir spielen Verstecken. Ich verstecke mich.', 'Verstecken! Ich verstecke mich.'],
  lookAway: ['Wir zählen zusammen bis zehn. Nicht gucken!', 'Nicht gucken! Wir zählen zusammen bis zehn.'],
  countTen: ['Eins.', 'Zwei.', 'Drei.', 'Vier.', 'Fünf.', 'Sechs.', 'Sieben.', 'Acht.', 'Neun.', 'Zehn. Ich komme!'],
  twoPlaces: (name, a, b) => { const at = { curtain: 'hinter dem Vorhang', chest: 'in der Kiste', tent: 'hinter dem Zelt', bed: 'unter dem Hochbett' }; return `Wo kann ${name} noch sein? {@a}${cap(at[a])} oder {@b}${at[b]}?`; },
  hearSomething: ['Da wackelt etwas.', 'Da hat sich etwas bewegt.'],
  hidePlace: { curtain: 'hinter dem Vorhang', chest: 'in der Kiste', tent: 'hinter dem Zelt', bed: 'unter dem Hochbett' },
  hideSay: { curtain: 'Hinter dem Vorhang.', chest: 'In der Kiste.', tent: 'Hinter dem Zelt.', bed: 'Unter dem Hochbett.' },
  iThink: (name, guess) => `Ich glaube, ${name} ist ${{ curtain: 'hinter dem Vorhang', chest: 'in der Kiste', tent: 'hinter dem Zelt', bed: 'unter dem Hochbett' }[guess]}.`,
  rightSay: (yes) => (yes ? 'Ja, ich glaube schon.' : 'Nein, ich glaube, das stimmt nicht.'),
  nobody: 'Hier ist niemand.',
  notThere: 'Hihi. Da bin ich nicht!',
  found: 'Du hast mich gefunden.',
  iWas: { curtain: 'Ich war hinter dem Vorhang.', chest: 'Ich war in der Kiste.', tent: 'Ich war hinter dem Zelt.', bed: 'Ich war unter dem Hochbett.' },

  // ---------- Weitergehen (Eulentour a.ab.*, z.raus, z.rausJa)
  moveOn: [
    [['a', 'Das Zimmer ist aufgeräumt.'], ['p', 'Gehen wir noch einmal raus?'], ['a', 'Ja. Dann gehen wir wieder zur Kreuzung.']],
    [['a', 'Aufgeräumt spielt es sich viel schöner.'], ['p', 'Wohin gehen wir jetzt?'], ['a', 'Noch einmal raus, zur Kreuzung.']],
  ],
};
