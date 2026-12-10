// What the friends say in every station (the keys are explained in ../en/talk.js). Taken from Eulentour where it
// has the words ("Wir zählen gemeinsam.", "Zähl du, ich zähle mit.", "Stimmt das?"); the rest is
// written in German.
export default {
  takeUp: {
    number: ['Gut, dann {n}.', 'Okay, {n}.', 'Also {n}.'],
    other: ['Gut, dann probieren wir es aus.', 'Okay, wir probieren es aus.', 'Dann probieren wir es aus.'],
    doubt: ['Dann schauen wir zusammen nach.', 'Dann sehen wir mal zusammen nach.'],
  },
  lookTogether: ['Wir schauen zusammen nach.', 'Schauen wir mal zusammen?'],
  // Eulentour P2a.zaehl, frage.mit: das Kind zählt mit dem Finger, der Freund zählt mit.
  countTogether: 'Wir zählen gemeinsam.',
  countAlong: 'Zähl du, ich zähle mit.',
  askHelp: ['Stimmt das?', 'Was meinst du?', 'Hab ich recht?'],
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
