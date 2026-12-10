// Die eigenen Fragen beim Aufräumen, auf Deutsch: die Spielzeugkisten, die Formenbox, der Teddy, Verstecken.
// Eulentours Fragen (saetze.js: a.raeumst, a.welcheKiste, a.welcherKlotz, a.drehen, a.teddy, v.wo), wo sie zu den
// Regeln passen.
export default {
  'S1:do': {
    little: ['Leg den Ball {place}.', 'Legst du den Ball {place}?'],
    middle: ['Legst du den Ball bitte {place}?', 'Leg den Ball bitte {place}.'],
    big: ['Der Ball gehört {place}. Legst du ihn dorthin?', 'Legst du den Ball für uns {place}?'],
    school: ['Der Ball gehört {place}. Legst du ihn genau dorthin?', 'Legst du den Ball genau {place}?'],
  },
  'P1:do': {
    little: ['Jedes Ding hat seine Kiste. Räumst du die Sachen ein?', 'Jedes Spielzeug in seine Kiste, bitte.'],
    middle: ['Jedes Ding hat seine Kiste. Räumst du die Spielsachen ein?', 'Räumst du jedes Spielzeug in seine Kiste?'],
    big: ['Jedes Spielzeug hat seine eigene Kiste. Räumst du sie ein?', 'Räumst du jedes Spielzeug in die Kiste, wo es hingehört?'],
    school: ['Jedes Spielzeug hat seine eigene Kiste. Räumst du alle Spielsachen ein?', 'Räumst du jedes Spielzeug in die Kiste mit seiner Sorte?'],
  },
  'P1:recognize': {
    little: ['In welche Kiste gehört das Spielzeug?', 'Wohin kommt das Spielzeug?'],
    middle: ['In welche Kiste gehört das Spielzeug?', 'Schau dir die Kisten an. Wohin gehört das Spielzeug?'],
    big: ['Schau dir die Bilder auf den Kisten an. Wohin gehört das Spielzeug?', 'In welche Kiste gehört dieses Spielzeug?'],
    school: ['Schau dir die Bilder auf den Kisten an. In welche Kiste gehört das?', 'In welche von den Kisten gehört dieses Spielzeug?'],
  },
  'S4:recognize': {
    little: ['Welcher Klotz passt hier hinein?', 'Welcher Klotz passt ins Loch?'],
    middle: ['Welcher Klotz passt in dieses Loch?', 'Schau dir das Loch an. Welcher Klotz passt?'],
    big: ['Schau dir die Form vom Loch an. Welcher Klotz passt?', 'Welcher von den Klötzen passt in dieses Loch?'],
    school: ['Schau dir die Form vom Loch genau an. Welcher Klotz passt hinein?', 'Welcher Klotz hat dieselbe Form wie dieses Loch?'],
  },
  'S6:predict': {
    little: ['Passt er, wenn wir ihn drehen?', 'Wir drehen den Klotz. Passt er dann?'],
    middle: ['Passt der Klotz, wenn wir ihn drehen?', 'Und wenn wir den Klotz drehen? Passt er dann?'],
    big: ['Schau dir den Klotz an. Passt er, wenn wir ihn drehen?', 'Wenn wir den Klotz drehen, passt er dann?'],
    school: ['Schau dir die Form vom Klotz an. Passt er, wenn wir ihn drehen?', 'Wenn wir den Klotz drehen, passt er dann ins Loch?'],
  },
  'S2:do': {
    little: ['Setz den Teddy {place}.', 'Setzt du den Teddy {place}?'],
    middle: ['Setzt du den Teddy {place}?', 'Der Teddy sitzt {place}. Setzt du ihn hin?'],
    big: ['Der Teddy gehört {place}. Setzt du ihn dorthin?', 'Setzt du den Teddy für uns {place}?'],
    school: ['Der Teddy gehört {place}. Setzt du ihn genau dorthin?', 'Setzt du den Teddy genau {place}?'],
  },
  'S2:recognize': {
    little: ['Wo ist {figure}?', 'Findest du {figure}?'],
    middle: ['Wo versteckt sich {figure}?', 'Weißt du, wo {figure} ist? Zeig es mir.'],
    big: ['Wo könnte sich {figure} versteckt haben? Zeig es mir.', 'Weißt du, wo sich {figure} versteckt?'],
    school: ['Schau genau hin. Wo versteckt sich {figure}?', 'Wo könnte sich {figure} versteckt haben? Zeig es mir.'],
  },
  'S2:check': {
    little: ['{who} glaubt, {figure} ist dort. Stimmt das?', 'Ist {figure} dort, wo {who} sagt?'],
    middle: ['{who} glaubt, {figure} ist dort. Stimmt das?', 'Hat {who} recht, wo {figure} ist?'],
    big: ['{who} ist sicher, wo sich {figure} versteckt. Stimmt das?', 'Hat {who} mit dem Versteck recht?'],
    school: ['{who} ist sich beim Versteck sicher. Stimmt das?', 'Hat {who} recht, wo sich {figure} versteckt hat?'],
  },
  'S5:do': {
    little: ['Legst du die zwei Dreiecke in das Loch?', 'Steck die zwei Dreiecke in das Loch.'],
    middle: ['Legst du die zwei Dreiecke zusammen in das Loch?', 'Passen die zwei Dreiecke ins Loch? Leg sie hinein.'],
    big: ['Legst du die zwei Dreiecke so ins Loch, dass es ganz voll ist?', 'Steck die zwei Dreiecke zusammen in das Loch mit vier Ecken.'],
    school: ['Legst du die zwei Dreiecke so hinein, dass das Loch ganz gefüllt ist?', 'Füllst du das Loch mit vier Ecken mit den zwei Dreiecken?'],
  },
  'S5:check': {
    little: ['{who} sagt das über die Dreiecke. Stimmt das?', 'Hat {who} recht?'],
    middle: ['{who} sagt, wie die Dreiecke passen. Stimmt das?', 'Hat {who} mit den Dreiecken recht?'],
    big: ['{who} ist sich bei den Dreiecken sicher. Stimmt das?', 'Schau dir das Loch an. Hat {who} recht?'],
    school: ['{who} ist sich sicher, wie die Dreiecke passen. Stimmt das?', 'Schau dir das Loch genau an. Hat {who} recht?'],
  },
};
