// What the friends say in every station. "Das prüfen wir." comes from Eulentour; "Das glaube ich auch." is
// written in German.
export default {
  letsCheck: 'Das prüfen wir.',
  // Eulentour P2a.zaehl, frage.mit: das Kind zählt mit dem Finger, der Freund zählt mit.
  countAlong: 'Zähl du, ich zähle mit.',
  agree: 'Das glaube ich auch.',
  isThatRight: 'Stimmt das?',
  labels: { scene: 'Die Szene', yes: 'Ja', no: 'Nein', next: 'Weiter' },
  // Jede Figur grüßt und verabschiedet sich mit ihren eigenen Worten (Eulentour js/skript/saetze.js: gruss.*,
  // tschuess.*). Känguru, Einhorn und Pinguin gibt es in Eulentour nicht; ihre Worte sind hier neu geschrieben.
  // Piko sagt immer „Hallo.“ Ein Satz mit {hello} oder {bye} bekommt die Worte dessen, der ihn sagt.
  greetings: {
    piko: { hello: 'Hallo.', bye: 'Tschüss.' },
    polarbear: { hello: 'Hallo, ihr Schleckermäuler.', bye: 'Bleibt cool.' },
    bear: { hello: 'Servus.', bye: 'Servus.' },
    kangaroo: { hello: 'Hallihallo.', bye: 'Hopp, hopp, tschüss.' },
    dino: { hello: 'Hallo zusammen.', bye: 'Tschüss zusammen.' },
    unicorn: { hello: 'Huhu, ihr Lieben.', bye: 'Bis bald, ihr Lieben.' },
    fox: { hello: 'Moin.', bye: 'Tschüss, bis bald.' },
    hare: { hello: 'Guten Tag.', bye: 'Auf Wiedersehen.' },
    cat: { hello: 'Grüezi.', bye: 'Ade.' },
    squirrel: { hello: 'Grüß euch.', bye: 'Macht es gut.' },
    hedgehog: { hello: 'Grüß Gott.', bye: 'Auf Wiederschauen.' },
    penguin: { hello: 'Guten Tag, guten Tag.', bye: 'Auf Wiedersehen, auf Wiedersehen.' },
    frog: { hello: 'Moin moin.', bye: 'Tschau.' },
    mouse: { hello: 'Hallöchen.', bye: 'Bis bald.' },
    smiley: { hello: 'Huhu.', bye: 'Tschüssi.' },
  },
};
