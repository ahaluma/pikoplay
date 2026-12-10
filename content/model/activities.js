// Activities: sequences of events in a setup, such as feeding the ducks. See docs/model.md#activities.
// Only built activities are listed; each new one comes with its station.
//
//   id, name, station
//   setting     the situation a skill is shown in; a skill counts as transferred when it succeeded in two settings
//   twins       activities that practise the same in another setting; never on the same day
//   guests      [from, to]
//   ranges      number ranges the activity can be played in
//   occasions   why we do it today (at least two); for the model and the parents' view. What the friends say
//               on arrival is the station's own conversation (its lines.js)
//   orders      the orders events are played in; events no order names come after, in data order
//   parents     why: why this is maths; tip: an idea for everyday life without extra time
//   open        free parts without a wrong answer
//   end         the end state
//   events      see below
//
// An event:
//   id          '<activity>.<name>', never changes
//   what        what happens, for humans
//   questions   the model questions this situation allows, already resolved by number range
//   layout      spread | row | track | side-by-side: how the things are laid out
//   followUp    an event that comes only after an unfitting answer (it carries followUpOnly and has no
//               follow-up of its own, so every path meets again at the next event)
//   required    the event is never skipped
//   hidden      some things are hidden (reeds, napkin)
//   arriving    things arrive or leave (ducks land)
const ranged = (type, ranges = [3, 5, 10]) => {
  const [family, perspective] = type.split(':');
  return ranges.map((r) => `${family}-${r}:${perspective}`);
};

export default [
  {
    // Feeding the ducks (station 2a; the ladder of plans/hauptaufgabe-stufen-konzept.md, content/model/main-tasks.js):
    // every duck should get one piece of bread. The main task: the child puts the bread out itself. When it does
    // not fit, the visit goes down as help: say how many ducks, count them together, bring each duck its piece.
    id: 'feed-ducks',
    name: 'Feeding the ducks',
    station: 'pond',
    setting: 'feed-ducks',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['The ducks are hungry. Each one should get a piece of bread.', 'Somebody brought bread for the ducks.'],
    parents: {
      why: 'One piece of bread for each duck: your child has to find out how many ducks there are and put out just as many pieces. That needs counting, knowing that the last number tells how many, and matching one to one, all together.',
      tip: 'Whether you feed ducks or hand things out at home, let your child get them ready first: so that everybody gets one.',
    },
    open: [{ id: 'feed-ducks.feed-more', what: 'The child feeds the ducks and fetches more bread from the bag.' }],
    end: 'the ducks are fed',
    events: [
      { id: 'feed-ducks.feed', what: 'Every duck should get one piece of bread. The child puts the bread on the board (or the guest does and asks if it fits), then the ducks are fed. If a duck waits or a piece is left: how many ducks are there; if that does not fit either, the ducks are counted together; at last each duck gets its piece one by one.',
        questions: [...ranged('N8-same:apply'), ...ranged('N8-same:check'), ...ranged('N6:recognize'), ...ranged('N4:do')], layout: 'spread', required: true },
    ],
  },
  {
    // Ducks diving (station 2b): some ducks are diving for water plants as we arrive, and we throw the bread only
    // when they are all on top. How many ducks will there be then? From five (the script asks nothing younger).
    id: 'dive-ducks',
    name: 'Ducks diving',
    station: 'pond',
    setting: 'dive-ducks',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Some ducks are diving for water plants. We wait until they are all up.', 'We brought bread, but some ducks are under the water.'],
    parents: {
      why: 'Ducks under the water are still there: your child learns that an amount stays the same even when part of it is out of sight.',
      tip: 'When some toys are hidden under a cloth, ask: How many are there in all?',
    },
    open: [{ id: 'dive-ducks.feed', what: 'The child feeds the ducks once they are all back up.' }],
    end: 'the ducks are fed',
    events: [
      { id: 'dive-ducks.wait', what: 'Some ducks are under the water. How many ducks will there be when they are all up (each gets a piece)? Or the guest puts out bread for the ones on top only. Then they come up and are fed.',
        questions: [...ranged('N7:predict'), ...ranged('N7:check')], layout: 'spread', hidden: true, required: true },
    ],
  },
  {
    // Pretzels for the way (station 1a): whoever brings the bag lays the pretzels on the bench and Piko counts them;
    // some of us take one now, and the rest is for the way home. How many are left in the bag (agreed 10 December
    // 2026: taking away; "one for each" is the pond's)?
    id: 'pretzels',
    name: 'Pretzels for the way',
    station: 'crossroads',
    setting: 'pretzels',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['Good morning! Our outing starts at the signpost.', 'Somebody brought pretzels for the way, and some are kept for the way home.'],
    parents: {
      why: 'Some pretzels are eaten, the rest goes into the bag: your child works out how many are left without seeing them. That is taking away, the first step to subtraction.',
      tip: 'When something is eaten from a box, ask before you look: how many are left in there now?',
    },
    open: [{ id: 'pretzels.eat', what: 'Whoever is hungry eats a pretzel.' }],
    end: 'setting off',
    events: [
      { id: 'pretzels.share', what: 'The pretzels lie on the bench and are counted; some of us take one. How many are left in the bag (or is the guest right)? The bag is tipped out. Levels down: they stay on the bench, how many are left there; count them together; Piko counts them.',
        questions: [...ranged('N17:predict', [3, 5]), ...ranged('N17:check', [3, 5]), ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
    ],
  },
  {
    // The way to the mill (station 1c): a hiker asks the way to the mill. The signpost shows it lies to the left.
    // Everybody turns round and looks the way the child looks; which way is left? The hiker walks it.
    id: 'way-to-mill',
    name: 'The way to the mill',
    station: 'crossroads',
    setting: 'way-to-mill',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['Good morning! A hiker is looking for the way.', 'Somebody wants to go to the mill.'],
    parents: {
      why: 'Left and right depend on where you look. With everybody facing the same way, your child finds the side that is named.',
      tip: 'On a walk, stop at a fork and ask: Which way is left? Then walk that way together.',
    },
    open: [{ id: 'way-to-mill.wave', what: 'The friends wave to the hiker.' }],
    end: 'the hiker is on the way',
    events: [
      { id: 'way-to-mill.way', what: 'The hiker asks the way to the mill; the signpost shows it goes left. Everybody faces the way the child looks. Which way is left? The hiker walks the way the child showed; the other way shows other places, and the hiker comes back. Then the guest looks at the sign, Piko shows the arrow, and at last the hiker walks the way of the sign and sees the mill.',
        questions: ['S3:apply'], layout: 'row', required: true },
    ],
  },
  {
    // The farmer lets more out (station 5a, the addition since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md).
    id: 'meadow',
    name: 'The farmer lets more out',
    station: 'pasture',
    setting: 'meadow',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Tonight the farmer takes the animals back in, and he lets some more out first.', 'The farmer needs to know how many animals are out.'],
    orders: [
      // The farmer lets more out first. Then, as a level up, some go back in.
      ['meadow.let-out', 'meadow.several-go'],
    ],
    parents: {
      why: 'Three sheep are out, two more come: how many then? Your child adds before seeing the result, and the farmer\'s chalk lines show whether it fits. Later some go back in, and your child takes away.',
      tip: 'When more people join at the table or more cars park, ask first: how many will there be then? Then count together.',
    },
    open: [{ id: 'meadow.watch', what: 'The friends watch the animals graze and the blackbirds hop about.' }],
    end: 'the farmer knows how many are out, and the friends go on',
    events: [
      { id: 'meadow.let-out', what: 'Tonight the farmer takes them all back into the shed and must know how many are out. Some graze, more wait in the door (or fly over, for the bird count): how many will there be then (or the guest says how many and asks)? The farmer puts the number as chalk lines on the shed wall, then they come out. Lines and animals do not match: the guest notices, the farmer wipes the lines off. Levels down: they come out and the child says how many there are now; they are counted together; Piko counts.',
        questions: [...ranged('N16:predict', [3, 5, 10]), ...ranged('N16:check', [3, 5, 10]), ...ranged('N6:recognize', [3, 5, 10]), ...ranged('N4:do', [3, 5, 10])], layout: 'spread', required: true },
      { id: 'meadow.several-go', what: 'From 5: some go back into the shed or fly away. How many are left out? The farmer changes his lines; when they do not match, the animals are counted together.',
        questions: [...ranged('N17:apply', [3, 5, 10]), ...ranged('N17:predict', [3, 5, 10]), ...ranged('N17:check', [3, 5, 10])], layout: 'spread', arriving: true },
      { id: 'meadow.tally', what: 'From 6, sheep or cows, six or more: evening, the farmer takes them back into the shed. His chalk lines say how many are out, every fifth across the four before. How many must go in (or the guest reads the lines and asks)? The farmer closes the door after that many: one still outside, or the door open and nobody coming, shows it. Piko counts the lines in fives, and the rest go in.',
        questions: ['G12:recognize', 'G12:check'], layout: 'row' },
    ],
  },
  {
    // The race to the tree (new, plans/fehlende-faehigkeiten-bericht.md, N3 the number word sequence): somebody
    // counts, and at the last stone it is "go!". The farmer lays one stone for each number at the start line; every
    // number word lights up a stone. The guest counts and gets stuck: what comes next (N3:do)? Or the guest counts
    // the whole row and asks (N3:check): a number left out leaves a stone dark at "go", one said twice runs out of
    // stones. Below it only: Piko counts slowly and the child taps along. Up, from 6½: the second race starts like a
    // rocket, from ten down (G4).
    id: 'race',
    name: 'The race to the tree',
    station: 'pasture',
    setting: 'race',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Shall we race? To the tree!', 'The path is long and empty: a race to the tree.'],
    orders: [['race.count', 'race.rocket']],
    parents: {
      why: 'One, two, three, four, five: saying the numbers in the right order, without leaving one out or saying one twice, is the ground for all counting.',
      tip: 'Before a race or a game of hide and seek, count together. Stop now and then and ask: What comes next?',
    },
    open: [{ id: 'race.run', what: 'Everybody runs to the tree, and the farmer waves.' }],
    end: 'everybody ran to the tree and back',
    events: [
      { id: 'race.count', what: 'One stone for each number lies at the start line; at the last stone it is go. The guest counts and gets stuck: what comes next? The guest goes on from the child\'s number; the stones show whether it fits (go too early, two run off and the farmer calls them back; or the stones run out before the last number). Or the guest counts the whole row and asks (a number left out, or one said twice). Below it: Piko counts slowly, the child taps along. Then everybody runs.',
        questions: [...ranged('N3:do', [3, 5, 10]), ...ranged('N3:check', [3, 5, 10])], layout: 'row', required: true },
      { id: 'race.rocket', what: 'Up, from 6½ (up to 10): the race back starts like a rocket, from ten down. The guest stops: what comes next?',
        questions: ['G4:do'], layout: 'row' },
    ],
  },
  {
    // The eggs in the hen house (new, plans/fehlende-faehigkeiten-bericht.md, N14 splitting into parts): the farmer
    // says how many eggs his hens laid today; some lie open in one nest, a hen still sits on the other. How many are
    // under the hen? The guest keeps that many places free in the carton, the hen gets up, and the eggs show
    // whether it fits. Up, from 5: the farmer wants seven eggs for a cake (N5 up to 10); from 6: a carton for ten,
    // how many more to make ten (G2).
    id: 'eggs',
    name: 'Eggs in the hen house',
    station: 'pasture',
    setting: 'eggs',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['The hens have laid eggs. The farmer needs help collecting them.', 'A hen is still sitting on her nest.'],
    orders: [['eggs.collect', 'eggs.cake', 'eggs.ten']],
    parents: {
      why: 'Five eggs together, three are here: how many are under the hen? Your child splits a number into two parts and finds the part that is hidden.',
      tip: 'Hide some of five buttons in your hand: Five together, three are on the table. How many are in my hand?',
    },
    open: [{ id: 'eggs.hens', what: 'The hens peck about in front of the shed.' }],
    end: 'all the eggs are in the carton, and the farmer is glad',
    events: [
      { id: 'eggs.collect', what: 'The farmer says how many eggs there are today. Some lie in one nest, a hen sits on the other: how many are under the hen (or the guest says how many and asks)? The guest keeps that many places free in the carton; the hen gets up, and when eggs and places do not match the guest notices. Levels down: the hen gets up and the child says how many eggs lie in the other nest; they are counted together; Piko counts them into the carton.',
        questions: [...ranged('N14:predict', [3, 5, 10]), ...ranged('N14:check', [3, 5, 10]), ...ranged('N6:recognize', [3, 5, 10]), ...ranged('N4:do', [3, 5, 10])], layout: 'spread', required: true },
      { id: 'eggs.cake', what: 'Up, from 5: the farmer wants seven eggs for a cake. The child puts them from his basket into a carton for ten; when it is not seven, the guest wonders, and they are counted together.',
        questions: ranged('N5:do', [10]), layout: 'row' },
      { id: 'eggs.ten', what: 'Up, from 6: a carton for ten, six are in. How many more to make ten? The guest puts the child\'s number in; an egg without a place, or a place left empty, shows it.',
        questions: ['G2:recognize'], layout: 'row' },
    ],
  },
  {
    // Are all there (station 5b)? The farmer comes by and says how many sheep (or cows) he has. Some are behind the
    // shed: how many are hidden (N15, from about 5½, which the controller decides)? They get their pieces by the
    // shed, come out to eat, and Piko says: "Three here, two behind the shed. Five. They are all here."
    id: 'all-there',
    name: 'Are they all there?',
    station: 'pasture',
    setting: 'all-there',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['The farmer comes by: are all the sheep there?', 'Some sheep are behind the shed.'],
    parents: {
      why: 'Knowing the whole and seeing a part, your child works out the part that is hidden: the first step towards splitting numbers.',
      tip: 'Hide some of five spoons under a cloth and ask: Five spoons, three are here. How many are under the cloth?',
    },
    open: [{ id: 'all-there.watch', what: 'The friends watch the animals come out from behind the shed.' }],
    end: 'all the animals are there, and the farmer is glad',
    events: [
      { id: 'all-there.hide', what: 'The farmer says how many animals he has; some are behind the shed. How many are hidden? That many pieces go by the shed, and they come out to eat.',
        questions: ranged('N15:predict', [3, 5]), layout: 'spread', hidden: true, required: true },
    ],
  },
  {
    // Sharing fairly (station 4b of the flow of 10 December 2026): everybody should get the same number, and one
    // piece is always left for the mole that lives by the blanket. The tray never shares out exactly (4, 5, 7 or
    // 8). The child shares out onto the three plates; from 5, how many are left for the mole; from 6, the full
    // bowl is counted or estimated first.
    id: 'share-snack',
    name: 'Sharing fairly',
    station: 'picnic',
    setting: 'share-snack',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10, 20],
    occasions: ['I am hungry. Let us have a picnic.', 'I brought a snack for all of us.'],
    orders: [
      ['share-snack.bowl', 'share-snack.share'],
    ],
    parents: {
      why: 'Sharing fairly means giving everybody the same number, and seeing what is left over.',
      tip: 'When you share a snack, let your child hand it out: one for you, one for me. What is left over?',
    },
    open: [
      { id: 'share-snack.share-out', what: 'The child shares the snack out onto the plates.' },
      { id: 'share-snack.tidy', what: 'The child puts the napkin into the bin.' },
    ],
    end: 'eaten, the mole has its piece, and tidied up',
    events: [
      { id: 'share-snack.bowl', what: 'A full bowl: before we share, how many have we got? Count them all, or about how many?',
        questions: ['N21:do', 'N22:recognize'], layout: 'spread' },
      { id: 'share-snack.share', what: 'Everybody should get the same, and the rest is for the mole. The child shares them out; or says how many will be left for the mole.',
        questions: ['N12:do', ...ranged('N17:predict', [5, 10])], layout: 'side-by-side', required: true },
    ],
  },
  {
    // Nuts for the squirrels (new, plans/fehlende-faehigkeiten-bericht.md, N8 fewer): after the picnic two squirrels
    // come down from the tree, each lays its nuts down. Fair is: the squirrel with fewer nuts gets the next one from
    // our bag. One pile lies close together, the other spread wide, so the wide one looks like more.
    id: 'squirrels',
    name: 'Nuts for the squirrels',
    station: 'picnic',
    setting: 'squirrels',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Two squirrels are collecting nuts for the winter.', 'We still have nuts from the picnic, and two squirrels come down from the tree.'],
    orders: [['squirrels.fewer']],
    parents: {
      why: 'A pile spread wide looks like more. Which has fewer? Your child compares two amounts by number, not by how much room they take.',
      tip: 'Lay five buttons close together and four far apart. Ask: Where are there fewer? Then lay them side by side.',
    },
    open: [{ id: 'squirrels.carry', what: 'The squirrels carry their nuts up into the tree.' }],
    end: 'both squirrels have the same number of nuts and carry them into the tree',
    events: [
      { id: 'squirrels.fewer', what: 'Two squirrels lay their nuts down, one pile close together, the other spread wide. Which squirrel has fewer? It gets the next nut (or the guest says which and asks). The squirrel that got it is glad; when it had more, the other one looks at both piles and grumbles. Levels down: how many nuts does the spread squirrel have (Piko says the other); counting the nuts together; Piko lays them side by side. Then the one with fewer gets nuts until both have the same.',
        questions: [...ranged('N8-fewer:recognize', [3, 5, 10]), ...ranged('N8-fewer:check', [3, 5, 10]), ...ranged('N6:recognize', [3, 5, 10]), ...ranged('N4:do', [3, 5, 10])], layout: 'spread', required: true },
    ],
  },
  {
    // The boat hire at the pond (new, plans/fehlende-faehigkeiten-bericht.md, G15 dividing into groups, school
    // preparation): children from the playground want to go out in the pedal boats, exactly two in each. How many
    // boats do they need? Up from 6½: more children come running, does each have a partner, how many are left over.
    id: 'boats',
    name: 'The boat hire',
    station: 'pond',
    setting: 'boats',
    twins: [],
    guests: [1, 1],
    ranges: [10],
    occasions: ['The boat hire at the pond is open, and children from the playground want to go out.', 'Pedal boats! Some children would like a ride.'],
    orders: [['boats.hire', 'boats.late']],
    parents: {
      why: 'Six children, two in each boat: how many boats? Your child divides an amount into equal groups, the beginning of dividing.',
      tip: 'Share socks into pairs or children into twos and ask before: How many pairs will that be? Then check together.',
    },
    open: [],
    end: 'everybody goes out for a round in the pedal boats, two in each',
    events: [
      { id: 'boats.hire', what: 'Four or six children, exactly two fit in each pedal boat: how many boats do they need (or the guest says how many and asks)? The guest pulls that many along the jetty and the children get in two by two: children left on the bank, or a boat rocking empty, show it. Levels down: the boats are there and the children got in as they came, are there as many in each boat (a boat with three wobbles, one with a single child goes round in circles); the children stand in pairs, how many pairs; Piko puts them in pair by pair. Then a round on the pond.',
        questions: ['G15:predict', 'G15:check', 'G14:recognize', 'G5:recognize'], layout: 'row', required: true },
      { id: 'boats.late', what: 'From 6½: one or two more children come running. Does each child have a partner, or how many are left over? They stand in pairs; a child alone goes with Piko.',
        questions: ['G6:predict', 'G16:predict'], layout: 'row' },
    ],
  },
  {
    // The juice at the picnic (station 4c of the flow of 10 December 2026): everybody should have the same juice.
    // One cup for each of us, then the friends pour, and the see-through cups show who has more. Higher is not
    // always more: a wide cup holds more at the same height. In the end: "Three cups, all the same."
    id: 'pour-juice',
    name: 'Pouring the juice',
    station: 'picnic',
    setting: 'pour-juice',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['I am thirsty. Let us have a picnic.', 'I brought juice for all of us.'],
    orders: [
      // Which has more comes first, before anybody pours over.
      ['pour-juice.which-more', 'pour-juice.pour-over', 'pour-juice.tall-wide'],
      ['pour-juice.which-more', 'pour-juice.tall-wide', 'pour-juice.pour-over'],
    ],
    parents: {
      why: 'Which cup holds more is not only how high the juice stands: in a wide cup the same juice stands lower.',
      tip: 'Pour the same juice into a tall glass and a wide one. Ask: where is more? Then pour it back and see.',
    },
    open: [
      { id: 'pour-juice.drink', what: 'Everybody drinks, and the cups go back into the basket.' },
    ],
    end: 'drunk and tidied up',
    events: [
      { id: 'pour-juice.which-more', what: 'A friend pours, and one cup gets more. In which cup is more juice? Then it is poured fair.',
        questions: ['M4:recognize'], layout: 'side-by-side', required: true },
      { id: 'pour-juice.pour-over', what: 'A friend pours their juice from the tall cup into the wide one. How high will it be?',
        questions: ['M4:predict'], layout: 'side-by-side' },
      { id: 'pour-juice.tall-wide', what: 'The same juice in a tall and a wide cup. A friend says: higher is more. Is that right?',
        questions: ['M4:check'], layout: 'side-by-side' },
    ],
  },
  {
    // Mending the railing at the brook (Eulentour W1 "Brücke bauen", the railing; docs/station-plans.md, the
    // brook). The flood took slats out of the railing. The slats in the box are sorted, the gaps are filled after
    // the plan, or the plan stops and the row goes on, or one slat is swapped, or there are no red ones left; then
    // which part comes again and again, and which slat wobbles. The child puts every slat in by tap or drag.
    id: 'mend-railing',
    name: 'Mending the railing',
    station: 'brook',
    setting: 'mend-railing',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['The flood broke the bridge. Let us mend it.', 'I want to cross the brook to the playground.'],
    parents: {
      why: 'Patterns are rules you can see: red, blue, red, blue. Whoever sees the rule can go on, find a mistake and build it with other colours.',
      tip: 'Lay a pattern with spoons and forks or with coloured blocks. Stop in the middle and ask: what comes next?',
    },
    open: [
      { id: 'mend-railing.cross', what: 'Everybody walks across the mended bridge.' },
    ],
    end: 'mended and across',
    events: [
      { id: 'mend-railing.repair', what: 'Slats are missing. After the plan, or the plan stops, or one is swapped, or other colours.',
        questions: ['P2:do', 'P2:check', 'P3:do', 'P3:recognize', 'P3:predict', 'P3:check', 'P4:do', 'P4:recognize', 'P4:check',
          'P5:do', 'P5:recognize', 'P5:predict', 'P5:check', 'P6:do', 'P6:check'], layout: 'row', required: true },
    ],
  },
  {
    // A long piece of railing is missing (station 7c of the flow of 10 December 2026, from 5½). Slat by slat takes
    // too long, so we always take a whole bundle out of the box: which bundle fits again and again? The chosen one
    // is laid in from the left, again and again; where it does not match the plan, the guest notices.
    id: 'railing-bundles',
    name: 'Bundles for the railing',
    station: 'brook',
    setting: 'railing-bundles',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['The flood took a long piece of the railing. Let us mend it.', 'I want to cross the brook to the playground.'],
    parents: {
      why: 'Whoever finds the piece that comes again and again has found the rule of the pattern, and can build it as long as needed.',
      tip: 'Lay a pattern with spoons and forks: spoon, fork, fork, spoon, fork, fork. Ask: which little group comes again and again?',
    },
    open: [
      { id: 'railing-bundles.cross', what: 'Everybody walks across the mended bridge.' },
    ],
    end: 'mended and across',
    events: [
      { id: 'railing-bundles.bundle', what: 'A long piece is missing. Which bundle fits again and again? It is laid in from the left.',
        questions: ['P7:recognize', 'P7:check'], layout: 'row', required: true },
    ],
  },
  {
    // Mending the floor at the brook (Eulentour W1, the floor; docs/station-plans.md, the brook). The flood took
    // boards out of the floor. Which board reaches across both beams (the main task)? Up: how many boards fit into
    // the hole? Then everybody walks across.
    id: 'mend-floor',
    name: 'Mending the floor',
    station: 'brook',
    setting: 'mend-floor',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['The flood broke the bridge. Let us mend it.', 'There is a hole in the bridge. We can fix it.'],
    orders: [
      ['mend-floor.board', 'mend-floor.measure'],
    ],
    parents: {
      why: 'Measuring starts with the question: how many of these fit? And a board only holds if it is long enough.',
      tip: 'Measure the table with spoons or a room with steps: how many fit? Guess first, then try.',
    },
    open: [
      { id: 'mend-floor.lay', what: 'The child lays the boards into the hole.' },
    ],
    end: 'mended and across',
    events: [
      { id: 'mend-floor.board', what: 'A long and a short board. Which one reaches across both beams? The chosen one is tried.',
        questions: ['M1:predict'], layout: 'side-by-side', required: true },
      { id: 'mend-floor.measure', what: 'One board is this wide. How many fit into the hole? As many go in as the child says.',
        questions: ['M5:predict'], layout: 'row' },
    ],
  },
  {
    // When is it my turn (station 8 of the flow of 10 December 2026, 8a and 8b merged)? We queue up at the back
    // first (you always join at the back; decided 10 December 2026, so making room and "stand between" are struck),
    // then the places: who slides first? Who slides second, or which place is the guest in (so when does it slide)? After a tap that does not fit: who is right at the front, then Piko points
    // at the first and the child counts on.
    // Everybody slides in order: "First the rabbit, then the mouse, then you."
    id: 'slide-turn',
    name: 'When is it my turn?',
    station: 'playground',
    setting: 'slide-turn',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Everybody wants to slide. When is it our turn?', 'Some are waiting at the slide already. We wait for our turn.'],
    orders: [['slide-turn.front', 'slide-turn.move-up']],
    parents: {
      why: 'A line has a front: first, second, third. Whoever knows the places knows when it is their turn.',
      tip: 'When you queue at the bakery or the slide, ask: Which place are we in? Who goes before us?',
    },
    open: [{ id: 'slide-turn.slide', what: 'Everybody slides down in order, the player\'s character too.' }],
    end: 'everybody slid',
    events: [
      { id: 'slide-turn.front', what: 'Children of the playground wait on the steps, and we queue up behind them. Who is first, at the top? The guest calls them.',
        questions: ['N11:recognize'], layout: 'row' },
      { id: 'slide-turn.move-up', what: 'Everybody slides in order from the top. Who slides second (they can get ready)? Or the guest says its place, and so when it slides.',
        questions: ['N11:recognize', 'N11:check'], layout: 'row', required: true },
    ],
  },
  {
    // The little train (new on 10 December 2026, plans/bahn-station-bericht.md): a locomotive with three cars (five
    // from 5), one in each. The driver shows that counting starts at the locomotive. The main task: the guest would
    // like to sit in the third car, and the child puts it in (or the guest gets in and says which car it is). The
    // place in a row (ordinal numbers) comes here, not at the slide, where pushing into the queue felt unfair.
    id: 'little-train',
    name: 'The little train',
    station: 'playground',
    setting: 'little-train',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['A little train stands on the playground. There is room for one in each car.', 'The little train is about to leave. Who sits where?'],
    orders: [['little-train.seats', 'little-train.between']],
    parents: {
      why: 'First, second, third: an ordinal number says where something is in a row, and counting starts at the front. That is something else than how many.',
      tip: 'On a staircase or in a queue, ask: Which is the third step? Where do we start counting?',
    },
    open: [{ id: 'little-train.ride', what: 'The train drives a round; everybody waves from their car.' }],
    end: 'everybody rode a round',
    events: [
      { id: 'little-train.seats', what: 'The guest would like to sit in the third car (of three: the second or third; of five: the third, fourth or fifth): the child puts it in, by drag or tap. Or the guest gets in by itself and says which car it is, right about half the time (it counted the locomotive too, or from the back). If it is not the wished car, the guest wonders. Levels down: count the cars from the locomotive up to the wished one; at last Piko counts. Then we get in too.',
        questions: ['N11:do', 'N11:check', ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
      { id: 'little-train.between', what: 'Up, from 5: a child of the playground comes running and would like to sit between two of us. Which car is it?',
        questions: ['S2:do'], layout: 'row' },
    ],
  },
  {
    // One more for the slide (station 8c, one more since 10 December 2026, plans/hauptaufgaben-vielfalt-bericht.md):
    // the children in the line have their mats, and one more is coming. How many mats will we need then? Above it,
    // from 5: one goes home (N9 fewer).
    id: 'slide-mats',
    name: 'One more for the slide',
    station: 'playground',
    setting: 'slide-mats',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['Everybody slides on a mat today. Then somebody calls: I am coming too!', 'Some are waiting at the slide with their mats. And one more is coming.'],
    orders: [['slide-mats.come', 'slide-mats.go']],
    parents: {
      why: 'Three children are waiting, and one more is coming: your child works out how many there will be before the child arrives. One more is the next number.',
      tip: 'When somebody is about to join you, ask: How many will we be then? And how many plates do we need?',
    },
    open: [{ id: 'slide-mats.slide', what: 'Everybody slides down on a mat, the player\'s character too.' }],
    end: 'everybody slid',
    events: [
      { id: 'slide-mats.come', what: 'The children in the line each took a mat. A child calls from the climbing frame: I am coming too! How many mats will we need then (or the guest says how many and asks)? The guest makes the mats match, the child arrives and takes one: somebody without a mat or a mat left over, and the guest notices. Levels down: the child is there, how many are waiting now; counting them together; at last Piko counts.',
        questions: [...ranged('N9-more:predict', [3, 5]), ...ranged('N9-more:check', [3, 5]), ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
      { id: 'slide-mats.go', what: 'Up, from 5: one child goes home. How many are still waiting? The mats show it.',
        questions: ranged('N9-fewer:recognize', [3, 5]), layout: 'row', arriving: true },
    ],
  },
  {
    id: 'ice-cream-van',
    name: 'At the ice-cream van',
    station: 'playground',
    setting: 'ice-cream-van',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['It is hot, and the ice-cream van is here. Its music is so loud!', 'The ice-cream van has come. We order with our fingers.'],
    parents: {
      why: 'Three fingers for three cones: your child sees a finger picture as a number at a glance, without counting, and links it to how many we are.',
      tip: 'Show a number with your fingers and ask: How many is that? Or ask your child to show you three with their fingers.',
    },
    open: [{ id: 'ice-cream-van.eat', what: 'Everybody picks a flavour and eats on the bench.' }],
    end: 'everybody ate their ice cream',
    events: [
      { id: 'ice-cream-van.cones', what: 'The music is too loud, so we order with our fingers: which hand shows how many cones we want (or the guest holds up a hand and asks)? From 5 the children behind us ask us to order for them too. The seller puts that many cones in, everybody takes one. If one has none or a cone is left: how many are we; we count us together; at last Piko holds up her hand and counts us.',
        questions: ['N13:recognize', 'N13:check', ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
      { id: 'ice-cream-van.pay', what: 'From 6: every ice cream costs two euros, and today the child pays. Piko lays three little heaps of her money on the counter, one exactly right and the others one euro more or less: which money do we give, or how much money is this heap? Piko counts the heap aloud as it goes to the seller: too little and the seller waits, too much and a euro comes back; then the right heap. "Three ice creams, six euros."',
        questions: ['G10:predict', 'G10:recognize'], layout: 'row' },
    ],
  },
  {
    id: 'frog-pond',
    name: 'Helping the little frog home',
    station: 'playground',
    setting: 'frog-pond',
    twins: [],
    guests: [1, 1],
    ranges: [5, 10],
    occasions: ['Somebody is croaking at the pond. A little frog cannot find home.', 'A very small frog sits on a lily pad and looks sad.'],
    orders: [
      // Pip hops along the lily pads, a number track, from 0 to his home: one pad further each time, the numbers
      // (up, from 5), his flower one pad back or one further (up, from 5, on the pads to 10), and the main task
      // last: how many hops are still missing to get home?
      ['frog-pond.further', 'frog-pond.find', 'frog-pond.flower', 'frog-pond.tired'],
    ],
    parents: {
      why: 'Lily pads with numbers are a number track: each number has its place, and the next one is one further. How many hops are still missing is counting on to a goal.',
      tip: 'Hop along paving stones or stairs and count the steps: How many are still missing to the top?',
    },
    open: [{ id: 'frog-pond.home', what: 'Pip hops home; he and his mum dive into the water.' }],
    end: 'Pip is home and dived with his mum',
    events: [
      { id: 'frog-pond.further', what: 'Pip hops one pad further each time; we count along. Where does he hop now?',
        questions: ['N10:predict'], layout: 'row' },
      { id: 'frog-pond.find', what: 'Up, from 5: Pip does not know where to go. Where is the lily pad with the four?',
        questions: ['N20:do'], layout: 'row' },
      { id: 'frog-pond.flower', what: 'Up, from 5, on the pads to 10: Pip has lost his little flower; it lies on the pad behind him, or floats onto the pad in front of him. He sits on the seven and hops one back (or one further): where does he land? Pip hops onto the pad the child taps; when the flower is not there, the guest notices, we read the numbers together, and Pip hops on to it.',
        questions: [...ranged('N9-fewer:predict', [10]), ...ranged('N9-more:predict', [10])], layout: 'row' },
      { id: 'frog-pond.tired', what: 'Pip is tired. How many hops are still missing to get home? He hops that many; then how far is it still, then pad by pad.',
        questions: ranged('N15:apply', [5, 10]), layout: 'row', required: true },
    ],
  },
  {
    // The seesaw (station 11a of the flow of 10 December 2026): the guest and the player's character sit on it, one
    // side goes down, and it does not go up and down. The main task: the seesaw should go up and down, who sits
    // where? Piko sits on the side named lighter. Levels down: the guest says whose side always stays down; then
    // Piko sits down on the other side too, and it shows.
    id: 'seesaw',
    name: 'The seesaw',
    station: 'playground',
    setting: 'seesaw',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['The seesaw is free. We would like to seesaw.', 'Nobody is on the seesaw.'],
    orders: [['seesaw.guess', 'seesaw.ride']],
    parents: {
      why: 'A seesaw is a pair of scales: the heavier side goes down. To make it go up and down, the lighter one needs help.',
      tip: 'On a seesaw, ask: Which side will go down? Who has to sit where so that it goes up and down?',
    },
    open: [{ id: 'seesaw.together', what: 'Piko sits on the light side, and the seesaw goes up and down.' }],
    end: 'everybody seesawed',
    events: [
      { id: 'seesaw.guess', what: 'Before sitting down: which side of the seesaw will go down? The guest puts the old tyre under it.',
        questions: ['M3:predict'], layout: 'side-by-side' },
      { id: 'seesaw.ride', what: 'The seesaw should go up and down: who is heavier, so that Piko sits with the other one? Or the guest says who is heavier.',
        questions: ['M3:recognize', 'M3:check'], layout: 'side-by-side', required: true },
    ],
  },
  {
    // The bucket in the sandpit (station 11b of the flow of 10 December 2026): the mould must be full. The main
    // task: how often must the small bucket still pour until the mould is full? Levels down: the guest asks whether
    // it is full yet; then we pour on together, pour by pour. Which bucket is faster, and how often does the small
    // one fit into the big one, are the other ways of asking.
    id: 'sandpit',
    name: 'The bucket in the sandpit',
    station: 'playground',
    setting: 'sandpit',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['The sandpit is free. We would like to bake a sand cake.', 'Nobody is in the sandpit.'],
    parents: {
      why: 'Measuring with buckets means counting how often a small unit fits; a bigger unit needs fewer pours.',
      tip: 'Fill a big jug with a cup and count along: How many cups fit in? And with a bigger cup?',
    },
    open: [{ id: 'sandpit.bake', what: 'The full mould makes a sand cake.' }],
    end: 'the mould is full',
    events: [
      { id: 'sandpit.fill', what: 'The mould must be full: how often must the small one still pour, which bucket is faster, how often does it fit into the big one?',
        questions: ['M5:apply', 'M5:predict', 'M5:recognize'], layout: 'row', required: true },
    ],
  },

  {
    id: 'bake-order',
    name: 'What comes first when baking',
    station: 'home',
    setting: 'bake-cake',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['We are baking a cake. What do we do first?', 'Baking goes step by step: eggs, stirring, the oven.'],
    orders: [
      // What comes first (12a): the egg carton, the bowl and the oven; then the cake is baked in that order.
      ['bake-order.steps'],
    ],
    parents: {
      why: 'First, then, at the end: putting steps in order is the start of thinking in sequences and of telling a story.',
      tip: 'When you cook or bake together, ask: What do we do first? And then?',
    },
    open: [],
    end: 'the steps were done in order, the cake is baked and everybody gets a piece',
    events: [
      { id: 'bake-order.steps', what: 'Egg carton, bowl and oven: what do we do first, what comes next? An order that does not fit is tried: the tin is still empty. Then Piko does the first step, and the child says the next.',
        questions: ['M6:recognize', 'M6:predict', 'M6:check'], layout: 'row', required: true },
    ],
  },
  {
    id: 'bake-cake',
    name: 'Eggs for the cake',
    station: 'home',
    setting: 'bake-cake',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['We are baking a cake. The recipe shows how many eggs it needs.', 'The dough is started already; only the eggs are missing.'],
    orders: [
      // The main task (12b): as many eggs as the recipe shows. Above it, from about 5 and a half: the muffins on
      // the back of the recipe show a numeral, and the carton may not be enough (12c).
      ['bake-cake.eggs', 'bake-cake.muffins'],
    ],
    parents: {
      why: 'Fetching eggs by the recipe is counting out an amount: as many eggs as dots. A numeral instead of dots, and "is the carton enough?", come later.',
      tip: 'When you bake, let your child count out the eggs by the recipe, one egg for each one drawn.',
    },
    open: [{ id: 'bake-cake.stir', what: 'Who stirs? The dough is stirred until it is smooth.' }],
    end: 'the cake is baked and everybody gets a piece',
    events: [
      { id: 'bake-cake.eggs', what: 'The recipe shows the eggs as dots. Get as many eggs out of the carton as the recipe shows; then they are cracked into the bowl, one for each dot.',
        questions: [...ranged('N8-same:apply', [3, 5]), ...ranged('N8-same:check', [3, 5]), ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
      { id: 'bake-cake.muffins', what: 'On the back of the recipe: muffins for tomorrow, with a numeral. How many eggs is that? Are the eggs left in the carton enough? How many are missing? They go on the shopping list.',
        questions: ['N20:apply', ...ranged('N8-same:recognize', [5]), ...ranged('N15:apply', [5])], layout: 'row' },
    ]
  },
  {
    // Eating at home (station 13a; the ladder of plans/hauptaufgabe-stufen-konzept.md, content/model/main-tasks.js,
    // since 10 December 2026 the difference, plans/hauptaufgaben-vielfalt-bericht.md): the visitors ring, everybody
    // gets a plate at their place, but some places have no chair. How many chairs are missing? When it does not fit:
    // look at the places without a chair, count them together, fetch one chair after the other. We are three and the
    // visitors one or two: four or five at the table.
    id: 'lay-table',
    name: 'Eating at home',
    station: 'home',
    setting: 'lay-table',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['There is soup for dinner, and visitors are coming.', 'The doorbell rings: our visitors. Everybody needs a plate.'],
    orders: [
      ['lay-table.chairs'],
    ],
    parents: {
      why: 'Five plates, but only three chairs: how many are missing? Your child compares two numbers and finds the difference, the gap between them.',
      tip: 'When you lay the table, put out fewer chairs than plates and ask: how many chairs are missing?',
    },
    open: [{ id: 'lay-table.next-to', what: 'Who sits next to whom?' }],
    end: 'everybody has eaten, and the visitors go home',
    events: [
      { id: 'lay-table.chairs', what: 'The visitors are here and everybody has a plate at their place, but some places have no chair. How many chairs are missing (or the guest says how many and asks)? That many are fetched from the wall. When it does not fit: look at the places without a chair; count them together; at last one chair after the other.',
        questions: [...ranged('N19:apply', [3, 5]), ...ranged('N19:check', [3, 5]), ...ranged('N15:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
    ],
  },
  {
    // The floor free to play (14a): every toy goes into the box of its kind. Levels down within the visit: the
    // guest asks where a toy in a wrong box goes, then Piko puts one into its box and the child shows the next.
    id: 'tidy-room',
    name: 'The floor free to play',
    station: 'home',
    setting: 'tidy-room',
    twins: [],
    guests: [1, 1],
    occasions: ['Everything is lying on the floor in the bedroom. You cannot play like this.', 'We want to play, but the floor is full of toys.'],
    orders: [
      ['tidy-room.toys'],
    ],
    parents: {
      why: 'Tidying up is sorting: every thing has its box. Your child looks for what toys have in common.',
      tip: 'Tidy up together and ask: Which box does this go in?',
    },
    open: [],
    end: 'every toy is in its box, and the floor is free',
    events: [
      { id: 'tidy-room.toys', what: 'Every toy has its box: the cars to the cars. Put them away, or which box does this one go in? A toy in a wrong box: the guest asks where it goes; then Piko puts one in, and the child shows the next.',
        questions: ['P1:do', 'P1:recognize'], layout: 'spread', required: true },
    ],
  },
  {
    // Hide and seek (14b): the ball and the teddy go to their places first, then somebody hides. We count to ten
    // together; a look in the wrong place finds nobody, and then only two places are left to choose from.
    id: 'hide-seek',
    name: 'Hide and seek',
    station: 'home',
    setting: 'tidy-room',
    twins: [],
    guests: [1, 1],
    occasions: ['The bedroom is nearly tidy. Only the ball and the teddy are lying about.', 'We want to play hide and seek in the bedroom.'],
    orders: [
      ['hide-seek.ball', 'hide-seek.teddy', 'hide-seek.hide'],
      ['hide-seek.teddy', 'hide-seek.ball', 'hide-seek.hide'],
    ],
    parents: {
      why: 'Words like under, between and behind tell where things are. In hide and seek your child needs them to say where somebody is.',
      tip: 'Play hide and seek at home and ask: Where is she? Under the table, behind the curtain?',
    },
    open: [],
    end: 'the one who hid is found again',
    events: [
      { id: 'hide-seek.ball', what: 'The ball belongs under the bed (or on it, or next to it).',
        questions: ['S1:do'], layout: 'spread' },
      { id: 'hide-seek.teddy', what: 'The teddy sits between the pillows (or in front of them).',
        questions: ['S2:do'], layout: 'spread' },
      { id: 'hide-seek.hide', what: 'The floor is free. Somebody hides while we count to ten together: behind the curtain, in the chest, behind the tent, under the loft bed. Where? A wrong place: nobody there, then two places to choose from.',
        questions: ['S1:recognize', 'S2:recognize', 'S2:check'], layout: 'spread', required: true },
    ],
  },
  {
    // The shape box (14c): every block into its hole. Levels down within the visit: a block that does not fit
    // stays on top and the guest says so, the child tries another; then Piko says what the hole looks like and turns
    // a turned block once. Above it, from 5: the block with four corners is lost; do two triangles fill its hole?
    id: 'shape-box',
    name: 'The shape box',
    station: 'home',
    setting: 'tidy-room',
    twins: [],
    guests: [1, 1],
    occasions: ['The blocks fell out of the shape box.', 'The shape box is empty, and the blocks lie on the floor.'],
    orders: [
      // The blocks into the shape box, then from 5 the lost block's hole filled with two halves (S5).
      ['shape-box.shapes', 'shape-box.square'],
    ],
    parents: {
      why: 'Fitting a block into its hole means looking at shapes, and sometimes turning a block in your head first.',
      tip: 'Play with a shape box together and ask: Which one fits here? Does it fit if we turn it?',
    },
    open: [],
    end: 'every hole of the shape box is filled',
    events: [
      { id: 'shape-box.shapes', what: 'The blocks go into the shape box. Which block fits this hole? Will it fit if we turn it?',
        questions: ['S4:recognize', 'S6:predict'], layout: 'row', required: true },
      { id: 'shape-box.square', what: 'From 5: the block with four corners is lost, but two triangles lie under the bed. Do they fit together into its hole? Put them in.',
        questions: ['S5:do', 'S5:check'], layout: 'row' },
    ],
  },
  {
    id: 'build-stairs',
    name: 'The staircase to the jumping platform',
    station: 'home',
    setting: 'build-stairs',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['The staircase up to the platform in the jumping room has fallen apart.', 'The steps up to the platform lie all over the floor.'],
    orders: [
      // The main task (15): the steps in order. Above it, from 5: the top step wobbles and needs one block more than
      // the step before. Then everybody climbs up and jumps onto the mat (the end of the visit).
      ['build-stairs.order', 'build-stairs.short'],
    ],
    parents: {
      why: 'Stairs are towers from small to big: every step one block higher than the one before.',
      tip: 'Build towers with your child and ask: Which one is higher? Which one comes next?',
    },
    open: [],
    end: 'the staircase stands, everybody climbs up to the platform and jumps down onto the mat',
    events: [
      { id: 'build-stairs.order', what: 'The steps are towers of soft blocks. Put them in order, from the smallest to the biggest; which step goes here; or the guest stands them up and says every step is higher than the one before. Out of order: the guest climbs up and finds one crooked, the child says which step goes there; then two steps side by side.',
        questions: ['M2:do', 'M2:recognize', 'M2:check'], layout: 'row', required: true },
      { id: 'build-stairs.short', what: 'From 5: the top step wobbles, and blocks roll under the platform. It needs one more than the step before. How many are missing?',
        questions: [...ranged('N9-more:predict', [3, 5]), ...ranged('N15:recognize', [3, 5])], layout: 'row' },
    ],
  },
  {
    id: 'soft-shapes',
    name: 'A tall tower',
    station: 'home',
    setting: 'soft-shapes',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['The soft blocks are in the jumping room. Let us build a tall tower.', 'We want to build a tower as tall as we can.'],
    orders: [
      // The main task (16): which block goes at the bottom, then the tower grows and is knocked over onto the mat.
      // Above it, from 6: does this block roll down the slope?
      ['soft-shapes.tower', 'soft-shapes.roll'],
    ],
    parents: {
      why: 'Spheres roll, cubes stand still: building a tower, children find out which shapes can carry others.',
      tip: 'Build a tower together and ask: Which block goes at the bottom? Why does the ball not work?',
    },
    open: [],
    end: 'the tower stands tall, and everybody knocks it over onto the mat',
    events: [
      { id: 'soft-shapes.tower', what: 'We build a tall tower. Which block goes at the bottom (or the guest says which)? It is tried: on a sphere or a cone the next block tumbles off. Then Piko says the bottom needs a flat top; then Piko puts the cube there.',
        questions: ['G8:recognize', 'G8:check'], layout: 'row', required: true },
      { id: 'soft-shapes.roll', what: 'From 6: a block is put on top of the soft slope. Will it roll down?',
        questions: ['G8:predict'], layout: 'row' },
    ],
  },
  {
    // Flowers by the path (station 3a of the flow of 10 December 2026): we want a big bunch, and flowers bloom on
    // two meadows by the path, both on our side. Where are more?
    id: 'pick-flowers',
    name: 'Flowers by the path',
    station: 'pond',
    setting: 'pick-flowers',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['Flowers bloom on both sides of the path. We want a big bunch.', 'A big bunch of flowers for the nest.'],
    orders: [
      // The main task (3a): where are more? Above it, from about 5½: where are fewer, across the meadow (3c).
      ['pick-flowers.where', 'pick-flowers.cross'],
    ],
    parents: {
      why: 'Where are more? Comparing two amounts at a glance comes before counting them.',
      tip: 'On a walk, ask: Where are more flowers, here or there? Then pick where there are many.',
    },
    open: [{ id: 'pick-flowers.smell', what: 'The friends smell the flowers.' }],
    end: 'everybody has flowers, and the bunch is big',
    events: [
      { id: 'pick-flowers.where', what: 'Two meadows by the path, a few flowers on one, many on the other. Where are more? Or the guest points: more here. We go where it was said: the guest sees only a few and the child says again; then the flowers stand in two rows side by side; or a tiny bunch shows it, and we go over to the other meadow.',
        questions: ['N1-more:recognize', 'N1-more:check'], layout: 'side-by-side', required: true },
      { id: 'pick-flowers.cross', what: 'From about 5½ (3c): further on, the path crosses two other meadows, and we want to squash as few flowers as we can. Where are fewer? Or the guest points: fewer here. We step onto the meadow that was said; flowers trodden flat show it, they stand up again, and we cross the other meadow.',
        questions: ['N1-fewer:recognize', 'N1-fewer:check'], layout: 'side-by-side' },
    ],
  },
  {
    id: 'tidy-treehouse',
    name: 'Putting the ball game away complete',
    station: 'treehouse',
    setting: 'tidy-treehouse',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['The ball game from yesterday still lies on the rug. We put it away, and complete.', 'Oops, the balls of the game rolled all over the rug.'],
    orders: [
      // The main task (17a): are they still all the balls, after they rolled far apart? Above it, from about 5 and a
      // half: the tray of the game has too few balls in the basket; how many are missing?
      ['tidy-treehouse.balls', 'tidy-treehouse.missing'],
    ],
    parents: {
      why: 'Five balls lie far apart and look like more. Are there still five? Your child learns that a number stays the same however things lie. How many are missing is the step to taking away.',
      tip: 'Lay a few spoons close together, then far apart, and ask: Are there more now, or still the same?',
    },
    open: [],
    end: 'all the balls are back in the game, the game is on the shelf, and a game was played',
    events: [
      { id: 'tidy-treehouse.balls', what: 'The balls lie in the board; the guest bumps it and they roll far apart over the rug. Back in the board, how many will there be (or the guest says there are more now, some are not ours)? The guest puts that many back: balls left on the rug, or hollows left empty after the strange ones went into the basket. Levels down: how many balls are on the rug; count them together; Piko counts and puts them back.',
        questions: [...ranged('N7:predict', [3, 5]), ...ranged('N7:check', [3, 5]), ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'track', required: true },
      { id: 'tidy-treehouse.missing', what: 'The tray of the game has five hollows, but only three balls are left in the basket. How many are missing? The missing ones lie under the nest.',
        questions: ranged('N15:apply', [5]), layout: 'track' },
    ],
  },
  {
    id: 'play-treehouse',
    name: 'Playing in the treehouse',
    station: 'treehouse',
    setting: 'play-treehouse',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['A game against Piko, and afterwards we put it away together.', 'What shall we play today? Afterwards everything goes back.'],
    orders: [
      // The game; after the ball machine the balls go back into the track (and how many are still missing), after
      // memory for three the pairs of the child and the guest lie in two rows (17b: who has more, how many more).
      // Guessing the colour (from about 6 and a half, 17c): before a guess, can this colour come out (colour).
      // The dice game (17d): how many dots at a roll of the child (game), from about 5 and a half where the piece
      // lands, counting on (on).
      ['play-treehouse.game', 'play-treehouse.on', 'play-treehouse.colour', 'play-treehouse.back', 'play-treehouse.left', 'play-treehouse.more'],
    ],
    parents: {
      why: 'A game against each other, and a short talk afterwards: who has more, how many more, how many are missing?',
      tip: 'After a game, ask: Who has more cards? How many more? How many are still missing?',
    },
    open: [],
    end: 'a game was played, the game is back in its box on the shelf, and the player has climbed down',
    events: [
      { id: 'play-treehouse.game', what: 'The game the child chose. The ball machine: how many balls do you still need? Memory for three (the child, the guest and Piko; a pair found gives another go): afterwards the pairs of the child and the guest lie in two rows, one wide apart, and the guest says it has more; who has more pairs? Every pick is played out: Piko lays the pairs one to one; after a pick that does not fit we look together first and the child picks again; Piko says the result and the guest names its mistake. Hiding beads: Piko hid some under a cloth; how many did she hide? The dice game (17d; the child, the guest and Piko, whoever reaches the goal first chooses the game next time): at a roll of the child, how many dots does the die show? The piece moves as many fields as the child says; when that is not the dots, the guest wonders, we count the dots together, then the piece goes back and moves field by field, counted.',
        questions: ['N2:recognize', ...ranged('N15:apply', [3, 5, 10]), ...ranged('N8-more:recognize', [3, 5, 10]), ...ranged('N15:recognize', [5, 10])], layout: 'track', required: true },
      { id: 'play-treehouse.on', what: 'The dice game, from about 5 and a half: your piece is on the four and you rolled two; where do you land? The child taps a field and the piece goes there; when it is not the field, the guest wonders, the piece goes back and we count on from the four, field by field.',
        questions: ['N18:apply'], layout: 'track' },
      { id: 'play-treehouse.back', what: 'After the ball machine: the balls go back into the ball track. Put this many in.',
        questions: [...ranged('N5:do', [3, 5]), ...ranged('N5:check', [3, 5])], layout: 'track' },
      { id: 'play-treehouse.left', what: 'Only after the balls went back: Piko adds hers, and places stay empty. How many balls are still missing?',
        questions: ranged('N15:apply', [5, 10]), layout: 'track' },
      { id: 'play-treehouse.colour', what: 'Guessing the colour, from about 6 and a half (17c): balls are drawn from a bag, and before a guess the balls can be seen going in. Which colour will come out; can balls of this colour come out at all? After an answer that does not fit, the guest wonders what is inside, the bag is emptied, the balls of that colour are counted together, and Piko says what can come out.',
        questions: ['G13:predict'], layout: 'track' },
      { id: 'play-treehouse.more', what: 'After memory, when the child or the guest has more: how many more pairs is that?',
        questions: ranged('N19:recognize', [5, 10]), layout: 'rows' },
    ],
  },
];
