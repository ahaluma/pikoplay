// What the friends say at the pond, in every language (docs/languages.md). Same keys in every language; a
// test checks it. The German lines come from Eulentour's pond (js/stationen/teich/saetze.js) where it has
// one, and are otherwise written in German, not translated from the English.
//
// A line is a string or a function of numbers. word(n, code) gives the number word.
import { word } from '../../play/visit.js';

const W = (n, code) => { const w = word(n, code); return w.charAt(0).toUpperCase() + w.slice(1); };
const en = (n, one, many) => `${word(n, 'en')} ${n === 1 ? one : many}`;
const En = (n, one, many) => `${W(n, 'en')} ${n === 1 ? one : many}`;
// German: "eine Ente", "ein Brotstück", "drei Enten".
const de = (n, one, many) => (n === 1 ? one : `${word(n, 'de')} ${many}`);
const De = (n, one, many) => { const t = de(n, one, many); return t.charAt(0).toUpperCase() + t.slice(1); };

export const LINES = {
  en: {
    // The words the questions fill in (src/play/visit.js, fill).
    words: {
      things: 'ducks',
      singular: { ducks: '1 duck', 'pieces of bread': '1 piece of bread', pieces: '1 piece' },
      figure: 'the ducks',
      place: 'on the pond',
      bread: (n) => (n === 1 ? 'piece of bread' : 'pieces of bread'),
    },
    // ---------- The story around the maths (docs/concept.md, "The story comes first"). A line is a string, a
    // list (one is picked), or a table by age group (little, middle, big, school; a missing group takes the
    // next simpler one). A conversation is a list of turns [who, text]: 'a' the one who brought the bread,
    // 'b' another friend ('b?' only said when there is one), 'p' the player's character, which only asks.
    // {Look|Look} picks the form for one listener or several.
    arrive: [
      [['a', "There's the pond."], ['b', 'Oh look, the ducks are already waiting!'], ['a', 'Good thing I brought bread.']],
      [['p', 'Where are the ducks?'], ['a', "Way out there. Wait, I'll get the bread out."]],
      [['a', 'I love feeding the ducks.'], ['b?', "Me too. It's so peaceful here."], ['a', 'I brought a whole bag of bread.']],
    ],
    // The player's character brought the bread. It only asks, so a friend says the rest.
    arriveMine: [
      [['a', "There's the pond."], ['p', 'Shall I get the bread out?'], ['a', 'Yes, please. The ducks are already waiting!']],
      [['p', 'Where are the ducks?'], ['a', 'Way out there. Good thing you brought bread.']],
      [['a', 'I love feeding the ducks.'], ['p', 'Did I bring enough bread?'], ['a', 'A whole bag! That will do.'], ['b?', 'The ducks will be happy.']],
    ],
    comeOver: {
      little: ['Here they come!', 'They saw us!', 'Look, they are coming!'],
      middle: ['Here they come!', "They've spotted us!", 'Look, they are swimming over.'],
      big: ['Here they come! They know we have bread.', "They've spotted the bag already.", 'Look, they are racing each other over.'],
    },
    hungry: {
      little: ['They look hungry.', 'They want bread.', 'Hungry ducks!'],
      middle: ['They look really hungry.', 'I bet they want some bread.', 'Listen, they are quacking for bread.'],
      big: ['They look hungry. They have been looking for food all morning.', 'Listen to them quack. They want their breakfast.', 'They look hungry. Every one of them wants a piece.'],
    },
    // Why we need to know how many there are.
    whyCount: {
      little: ['Each one needs bread.', 'Every duck wants some.'],
      middle: ['I need to know how much bread we need.', 'Every duck should get some bread.'],
      big: ['Before we start, I need to know how much bread we need.', 'Every duck should get some, so nobody goes without.'],
      school: ['First we need to know how many ducks there are. Then we know how much bread we need.', 'Every duck should get something, so we had better know how many there are.'],
    },
    // Why one piece each.
    onePieceEach: {
      little: ['One piece for each duck.', 'Each duck gets one piece.'],
      middle: ['Each duck should get one piece.', 'One piece for every duck, that is fair.'],
      big: ['Each duck should get one piece, or they start squabbling.', 'One piece each. Otherwise the fast ones get it all.'],
      school: ['Each duck gets exactly one piece. Otherwise the fastest ducks gobble up everything.', 'One piece per duck, that is the rule.'],
    },
    // After feeding.
    eaten: {
      little: ['Yum!', 'They like it!', 'All gone!'],
      middle: ['Mmm, they like it.', 'Listen to them quacking!', 'That one gobbled it right up.'],
      big: ['They like it. Listen to them quacking!', 'That one gobbled it up in one go.', 'Mmm. Now they are much happier.'],
    },
    // Watching before something happens: no maths.
    watch: {
      little: ['They swim so fast!', 'I like the little one.', 'The water sparkles!'],
      middle: ['They swim so fast!', 'I like the little one over there.', 'Look how the water sparkles.'],
      big: ['They swim so fast! Their feet must be paddling like crazy.', 'I like the little one over there. She always wants to be first.', 'Look how the water sparkles in the sun.'],
      school: ['Their webbed feet work like little paddles under the water.', 'I like the little one over there. She is always at the front.', 'The sun makes the water sparkle like glass.'],
    },
    // The ducks go for the crumbs that sank, and why we watch them.
    whatAreTheyDoing: [[['p', 'What are they doing?'], ['a', 'They are diving for the crumbs that sank.']], [['a', '{Look|Look}, they are diving for crumbs!']]],
    watchThem: {
      little: ['Will they come back?', 'Where did they go?'],
      middle: ['I hope they all come back up.', 'Let us keep an eye on them.'],
      big: ['I want to make sure they all come back up.', 'Let us keep watch until they are back.'],
    },
    // Just before ducks land or fly away: what is about to happen, without numbers (the question tells them).
    landing: { little: ['Listen! More ducks!', 'Look up! Visitors!'], middle: ['Listen, more ducks are coming.', 'Look up, we are getting visitors!'], big: ['Listen, more ducks are coming. They must have smelled the bread.', 'Look up, we are getting visitors! I hope we have enough bread.'] },
    leaving: { little: ['Some are full.', 'Some want to go.'], middle: ['Some of them look full.', 'Some are flapping their wings.'], big: ['Some of them look full. They are flapping their wings.', 'Some have had enough. They are getting ready to fly.'] },
    // Saying goodbye, and moving on.
    goodbye: [
      [['a', 'The ducks are full now.'], ['b?', 'Bye, ducks!']],
      [['a', 'Now they are swimming back out.'], ['b?', 'See you next time, ducks!']],
      [['a', 'They have had enough.'], ['p', 'Can we come back tomorrow?'], ['b', 'Of course. We will bring bread again.']],
    ],
    moveOn: [[['a', 'That was lovely.'], ['p', 'Where shall we go now?']], [['a', 'Time to go.']], [['a', "I'll come back here soon."], ['b?', 'Me too. Come on.']]],
    ducks: (n) => `${En(n, 'duck', 'ducks')}.`,
    letUsCount: 'Let us count.',
    eachTappedOnce: (n) => `${En(n, 'duck', 'ducks')}. Each one tapped once.`,
    // Bread
    pieces: (n) => `${En(n, 'piece', 'pieces')}.`,
    putOutN: (n) => `I put out ${en(n, 'piece', 'pieces')}.`,
    putOutExact: (n) => `I put out ${en(n, 'piece', 'pieces')}, one for each duck.`,
    putOutSome: 'I put out some bread.',
    right: (yes) => (yes ? 'Yes, that is right.' : 'Hmm, I do not think so.'),
    countBread: 'Let us count the bread.',
    breadAndDucks: (b, n) => `${En(b, 'piece', 'pieces')}, and ${en(n, 'duck', 'ducks')}.`,
    feedNow: 'Now we feed them.',
    leftOver: (k) => `${En(k, 'piece is', 'pieces are')} left over.`,
    keepIt: 'We keep it for later.',
    justEnough: 'Every duck got one piece.',
    gotNothing: (k) => (k === 1 ? 'One duck got nothing yet.' : 'Some ducks got nothing yet.'),
    fetchMore: 'Can you get more bread from the bag?',
    getMore: (k) => `I get ${word(k, 'en')} more from the bag.`,
    // Diving
    underWater: (n) => `${W(n, 'en')} ${n === 1 ? 'is' : 'are'} under the water.`,
    onTop: 'On top',
    under: 'Under the water',
    moreOnTop: 'More are on top.',
    moreUnder: 'More are under the water.',
    onTopAndUnder: (m, k) => `${W(m, 'en')} stayed on top, ${word(k, 'en')} ${k === 1 ? 'was' : 'were'} under the water.`,
    dived: (k) => (k === 1 ? 'One dived.' : `${W(k, 'en')} dived.`),
  },

  de: {
    words: {
      things: 'Enten',
      singular: { Enten: 'eine Ente', Brotstücke: 'ein Brotstück', Stücke: 'ein Stück' },
      figure: { nom: 'die Enten', acc: 'die Enten', dat: 'den Enten' },
      place: 'auf dem Teich',
      bread: (n) => (n === 1 ? 'Brotstück' : 'Brotstücke'),
    },
    // ---------- Die Geschichte um die Mathe (docs/concept.md). Eulentour: ankommen.*, erste.C1, brot.jede,
    // schauen.*, tauchen.kruemel, landen.*, weg.*, weiter.*, mit KLEIN, GROSS, SCHULE aus saetze-alter.js.
    arrive: [
      [['a', 'Da ist der Teich.'], ['b', 'Oh, die Enten warten schon!'], ['a', 'Ich habe Brot dabei.']],
      [['p', 'Wo sind denn die Enten?'], ['a', 'Dort draußen. {Warte|Wartet}, ich hole das Brot.']],
      [['a', 'Ich mag Enten füttern.'], ['b?', 'Ich auch. Hier ist es so still.'], ['a', 'Ich habe eine ganze Tüte Brot dabei.']],
    ],
    arriveMine: [
      [['a', 'Da ist der Teich.'], ['p', 'Soll ich das Brot auspacken?'], ['a', 'Ja, gern. Die Enten warten schon!']],
      [['p', 'Wo sind denn die Enten?'], ['a', 'Dort draußen. Gut, dass du Brot dabeihast.']],
      [['a', 'Ich mag Enten füttern.'], ['p', 'Habe ich genug Brot dabei?'], ['a', 'Eine ganze Tüte! Das reicht bestimmt.'], ['b?', 'Da freuen sich die Enten.']],
    ],
    comeOver: {
      little: ['Da kommen sie!', 'Sie haben uns gesehen!', '{Schau|Schaut}, sie kommen!'],
      middle: ['Da kommen sie angeschwommen.', 'Jetzt haben sie uns gesehen.', '{Schau|Schaut}, sie kommen schon.'],
      big: ['Da kommen sie angeschwommen. Die wissen genau, dass wir Brot haben.', 'Jetzt haben sie uns gesehen. Die Tüte kennen sie schon.', '{Schau|Schaut}, sie kommen schon. Wer ist wohl zuerst da?'],
    },
    hungry: {
      little: ['Die sehen hungrig aus.', 'Die wollen Brot.', 'Hungrige Enten!'],
      middle: ['Die Enten sehen hungrig aus.', 'Die Enten haben bestimmt Hunger.', '{Hör|Hört} mal, wie sie schnattern.'],
      big: ['Die Enten haben bestimmt Hunger. Sie suchen schon die ganze Zeit nach Futter.', '{Hör|Hört} mal, wie sie schnattern. Die wollen ihr Frühstück.', 'Die sehen hungrig aus. Jede will etwas abhaben.'],
      school: ['Die Enten haben bestimmt Hunger. Beim Gründeln stecken sie den Kopf unter Wasser und suchen Futter.', '{Hör|Hört} mal, wie sie schnattern. So betteln Enten.', 'Die sehen hungrig aus. Jede will etwas abhaben.'],
    },
    whyCount: {
      little: ['Jede Ente braucht Brot.', 'Jede will etwas haben.'],
      middle: ['Ich muss wissen, wie viel Brot wir brauchen.', 'Jede Ente soll etwas bekommen.'],
      big: ['Ich muss wissen, wie viel Brot wir brauchen. Jede Ente will ihren Teil.', 'Jede Ente soll etwas bekommen, keine soll leer ausgehen.'],
      school: ['Ich muss wissen, wie viel Brot wir brauchen. Dafür muss ich erst die Enten zählen.', 'Jede Ente soll etwas bekommen. Also müssen wir wissen, wie viele es sind.'],
    },
    onePieceEach: {
      little: ['Jede Ente kriegt ein Stück.', 'Ein Stück für jede Ente.'],
      middle: ['Jede Ente soll ein Brotstück bekommen.', 'Für jede Ente ein Stück, das ist gerecht.'],
      big: ['Jede Ente soll ein Brotstück bekommen, sonst gibt es Streit.', 'Für jede ein Stück. Sonst schnappen die Schnellen alles weg.'],
      school: ['Jede Ente soll ein Brotstück bekommen. Ein Stück pro Ente, das ist die Regel.', 'Für jede Ente genau ein Stück. Sonst fressen die schnellsten alles allein.'],
    },
    eaten: {
      little: ['Lecker!', 'Das schmeckt ihnen!', 'Alles weg!'],
      middle: ['Hm, das schmeckt ihnen.', '{Hör|Hört} mal, wie sie schnattern!', 'Die da hat ihr Stück ganz schnell verschluckt.'],
      big: ['Das schmeckt ihnen. {Hör|Hört} mal, wie zufrieden sie schnattern!', 'Die da hat ihr Stück in einem Happs verschluckt.', 'Hm. Jetzt sind sie viel fröhlicher.'],
    },
    watch: {
      little: ['Die schwimmen schnell!', 'Die kleine mag ich.', 'Das Wasser glitzert!'],
      middle: ['Die schwimmen aber schnell.', 'Die kleine dort gefällt mir.', 'Das Wasser glitzert in der Sonne.'],
      big: ['Die schwimmen aber schnell. Ihre Füße paddeln unter Wasser wie verrückt.', 'Die kleine dort gefällt mir. Sie ist die Mutigste.', 'Das Wasser glitzert in der Sonne wie tausend kleine Spiegel.'],
      school: ['Die schwimmen aber schnell. Unter Wasser paddeln ihre Schwimmfüße wie kleine Ruder.', 'Die kleine dort gefällt mir. Sie schwimmt immer vorneweg.', 'Das Wasser glitzert in der Sonne. Jede kleine Welle wirft Licht zurück wie ein Spiegel.'],
    },
    whatAreTheyDoing: [[['p', 'Was machen die denn da?'], ['a', 'Sie tauchen nach den Krümeln.']], [['a', '{Schau|Schaut}, sie tauchen nach den Krümeln!']]],
    watchThem: {
      little: ['Kommen sie wieder?', 'Wo sind sie hin?'],
      middle: ['Hoffentlich kommen alle wieder hoch.', 'Ich passe auf, dass alle wiederkommen.'],
      big: ['Ich passe auf, dass alle wieder hochkommen.', 'Wir passen auf, bis alle wieder oben sind.'],
    },
    landing: { little: ['{Hör|Hört} mal! Noch mehr Enten!', '{Schau|Schaut} hoch! Besuch!'], middle: ['{Hör|Hört} mal, da kommen noch Enten.', '{Schau|Schaut} mal hoch, wir kriegen Besuch!'], big: ['{Hör|Hört} mal, da kommen noch Enten. Die haben das Brot gerochen.', '{Schau|Schaut} mal hoch, wir kriegen Besuch! Hoffentlich reicht das Brot.'] },
    leaving: { little: ['Ein paar sind satt.', 'Ein paar wollen los.'], middle: ['Ein paar sehen satt aus.', 'Ein paar schlagen schon mit den Flügeln.'], big: ['Ein paar sehen satt aus. Sie schlagen schon mit den Flügeln.', 'Ein paar haben genug. Gleich fliegen sie los.'] },
    goodbye: [
      [['a', 'Die Enten sind satt.'], ['b?', 'Tschüss, Enten!']],
      [['a', 'Jetzt schwimmen die Enten wieder hinaus.'], ['b?', 'Bis zum nächsten Mal, Enten.']],
      [['a', 'Jetzt haben sie genug.'], ['p', 'Kommen wir morgen wieder?'], ['b', 'Klar. Dann bringen wir wieder Brot mit.']],
    ],
    moveOn: [[['a', 'Das war schön.'], ['p', 'Wohin gehen wir jetzt?']], [['a', 'Zeit zum Weitergehen.']], [['a', 'Ich komme bald wieder her.'], ['b?', 'Ich auch. {Komm|Kommt}.']]],
    ducks: (n) => `${De(n, 'eine Ente', 'Enten')}.`,
    letUsCount: 'Wir zählen nach.',
    eachTappedOnce: (n) => `${De(n, 'eine Ente', 'Enten')}. Jede einmal gezählt.`,
    // Eulentour brot.sind, brot.lege, fuettern.*
    pieces: (n) => (n === 1 ? 'Ein Brotstück.' : `${W(n, 'de')} Brotstücke.`),
    putOutN: (n) => (n === 1 ? 'Ich lege ein Brotstück hin.' : `Ich lege ${word(n, 'de')} Brotstücke hin.`),
    putOutExact: (n) => `Ich lege ${de(n, 'ein Brotstück', 'Brotstücke')} hin, für jede Ente eins.`,
    putOutSome: 'Ich lege Brot hin.',
    right: (yes) => (yes ? 'Ja, das stimmt.' : 'Ich glaube, das stimmt nicht.'),
    countBread: 'Ich zähle das Brot.',
    breadAndDucks: (b, n) => `${De(b, 'ein Brotstück', 'Brotstücke')} und ${de(n, 'eine Ente', 'Enten')}.`,
    feedNow: 'Jetzt füttern wir sie.',
    leftOver: (k) => (k === 1 ? 'Ein Brotstück ist noch da.' : `${W(k, 'de')} Brotstücke sind noch da.`),
    keepIt: 'Das heben wir auf.',
    justEnough: 'Jede Ente hat ein Brotstück bekommen.',
    gotNothing: (k) => (k === 1 ? 'Die Ente hier hat noch nichts.' : 'Die Enten hier haben noch nichts.'),
    fetchMore: 'Holst du noch Brot aus der Tüte?',
    getMore: () => 'Ich hole noch Brot aus der Tüte.',
    // Eulentour tauchen.kruemel, tauchen.sind, tauchen.ich1, tauchen.wieder
    underWater: (n) => (n === 1 ? 'Eine ist unter Wasser.' : `${W(n, 'de')} sind unter Wasser.`),
    onTop: 'Oben',
    under: 'Unter Wasser',
    moreOnTop: 'Oben sind mehr.',
    moreUnder: 'Unter Wasser sind mehr.',
    onTopAndUnder: (m, k) => `${m === 1 ? 'Eine ist' : `${W(m, 'de')} sind`} oben geblieben, ${k === 1 ? 'eine war' : `${word(k, 'de')} waren`} unter Wasser.`,
    dived: (k) => (k === 1 ? 'Eine ist getaucht.' : `${W(k, 'de')} sind getaucht.`),
  },
};
