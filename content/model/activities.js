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
    // Two ducks share (station 2c, plans/pond-share-two-report.md): the crumbs left in the bag go fairly to the
    // two ducks at the bank. The child shares by hand, or says whether the guest shared fairly.
    id: 'share-crumbs',
    name: 'Two ducks share',
    station: 'pond',
    setting: 'share-crumbs',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['Two ducks are waiting, and a few crumbs are left in the bag.', 'Both ducks should get the same.'],
    parents: {
      why: 'Sharing fairly between two is the first step towards halving: one for you, one for you, and sometimes one is left over.',
      tip: 'Let your child share grapes or crackers between two plates: one for you, one for me.',
    },
    open: [{ id: 'share-crumbs.watch', what: 'The two ducks eat their crumbs side by side.' }],
    end: 'both ducks have eaten',
    events: [
      { id: 'share-crumbs.share', what: 'The crumbs lie on the board. Share them so both ducks get the same, or is the guest\'s sharing fair? Heaps that differ are counted and made fair; one left over goes back into the bag.',
        questions: ['N12:do', 'N12:check'], layout: 'side-by-side', required: true },
    ],
  },
  {
    // Pretzels for the way (station 1a, plans/grober-verlauf-stationen.md): whoever brings the bag wants everybody
    // to get one. How many are we? Or did the guest count each of us once? The guest takes that many out and
    // hands them out. Everybody present is counted: the player's character, Piko and the guest.
    id: 'pretzels',
    name: 'Pretzels for the way',
    station: 'crossroads',
    setting: 'pretzels',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['Good morning! Our outing starts at the signpost.', 'Somebody brought pretzels for the way, one for each of us.'],
    parents: {
      why: 'One pretzel for each of us: your child gets them ready before anybody takes one, so it has to find out how many we are and put out just as many.',
      tip: 'When you hand out snacks, let your child get them ready first: one for each of us.',
    },
    open: [{ id: 'pretzels.eat', what: 'Everybody holds their pretzel for the way.' }],
    end: 'setting off',
    events: [
      { id: 'pretzels.share', what: 'Everybody should get a pretzel. The child puts pretzels on the bench for each of us (or the guest does and asks if it is enough), then everybody takes one. If somebody has none or one is left: how many are we; then we count us together; at last each of us gets theirs one by one.',
        questions: [...ranged('N8-same:apply', [3]), ...ranged('N8-same:check', [3]), ...ranged('N6:recognize', [3]), ...ranged('N4:do', [3])], layout: 'row', required: true },
    ],
  },
  {
    // Someone walks along (station 1b): everybody already has a pretzel when somebody passing by walks with us for a
    // bit. Is there still one for them? How many are we now? Before we set off they go on: how many are we then?
    id: 'who-comes-along',
    name: 'Someone walks along',
    station: 'crossroads',
    setting: 'who-comes-along',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['Good morning! Our outing starts at the signpost.', 'Somebody is coming along the path.'],
    orders: [['who-comes-along.arrives', 'who-comes-along.leaves']],
    parents: {
      why: 'When friends meet, your child counts who is there, and sees that one more or one fewer changes the number.',
      tip: 'When you set off together, ask: How many are we today? And how many when somebody joins us?',
    },
    open: [{ id: 'who-comes-along.wave', what: 'The friends greet whoever comes by and wave goodbye.' }],
    end: 'setting off',
    events: [
      { id: 'who-comes-along.arrives', what: 'Somebody passing by joins us and should get a pretzel too. How many are we now? The guest hands out that many in all.',
        // With a guest always there we are three before somebody joins, so one more up to 3 cannot come up here.
        questions: ranged('N9-more:recognize', [5]), layout: 'row', required: true, arriving: true },
      { id: 'who-comes-along.leaves', what: 'Before we set off we sit on the bench, wet with dew, and the one passing by goes on. How many will we be then, and how many are we now? The guest wipes that many places dry.',
        questions: [...ranged('N9-fewer:predict', [3]), ...ranged('N9-fewer:recognize', [3])], layout: 'row', required: true, arriving: true },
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
      { id: 'way-to-mill.way', what: 'The hiker asks the way to the mill; the signpost shows it goes left. Everybody faces the way the child looks. Which way is left? The hiker walks the way the child showed; the other way shows other places.',
        questions: ['S3:apply'], layout: 'row', required: true },
    ],
  },
  {
    // Feeding at the pasture (station 5a of the flow of 10 December 2026; the ladder of
    // plans/hauptaufgabe-stufen-konzept.md, content/model/main-tasks.js): sheep, cows or blackbirds, one kind per
    // visit, and every animal gets a piece of the apple (a berry for blackbirds). The main task: the child puts the
    // pieces on the fence. When it does not fit: say how many animals, count them together, bring each its piece.
    // Above it, once the main task is secure: several come out of the shed or go in (N16 add to, N17 take away).
    id: 'meadow',
    name: 'Feeding at the pasture',
    station: 'pasture',
    setting: 'meadow',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Sheep, cows or blackbirds are on the pasture today.', 'Somebody brought an apple for the animals: one piece for each.'],
    orders: [
      // Feeding first. Then, as levels up, several come and several go, in either order.
      ['meadow.feed', 'meadow.several-come', 'meadow.several-go'],
      ['meadow.feed', 'meadow.several-go', 'meadow.several-come'],
    ],
    parents: {
      why: 'One piece of apple for each animal: your child finds out how many animals there are and puts out just as many pieces. Later, when several come or go, your child sees how the number changes, and adds or takes away without writing a sum.',
      tip: 'When you feed animals or hand things out, let your child get them ready first: one for each. And when two more come, how many do we need now?',
    },
    open: [{ id: 'meadow.watch', what: 'The friends watch the animals graze and the blackbirds hop about.' }],
    end: 'the animals graze on, and the friends go on',
    events: [
      { id: 'meadow.feed', what: 'Every animal on the meadow should get one piece of apple (one berry). The child puts the pieces on the fence (or the guest does and asks if it is enough), then the animals come and eat. If one waits or a piece is left: how many animals are there; if that does not fit either, they are counted together; at last each gets its piece one by one.',
        questions: [...ranged('N8-same:apply'), ...ranged('N8-same:check'), ...ranged('N6:recognize'), ...ranged('N4:do')], layout: 'spread', required: true },
      { id: 'meadow.several-come', what: 'Several animals come out of the shed. How many are on the meadow now, or will there be? One piece for each.',
        questions: [...ranged('N16:apply'), ...ranged('N16:predict'), ...ranged('N16:check'), ...ranged('N16:do', [3, 5])], layout: 'spread', arriving: true },
      { id: 'meadow.several-go', what: 'Several animals go into the shed or fly away. How many are left on the meadow, or will be? One piece for each.',
        questions: [...ranged('N17:apply'), ...ranged('N17:predict'), ...ranged('N17:check')], layout: 'spread', arriving: true },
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
    // Plates for everybody (station 4a of the flow of 10 December 2026). We unpack, and everybody needs a plate:
    // how many of us are there, or how many plates do we take out of the basket? The guest takes out as many as
    // the child says. Then the picnic runs on: the guest shares out the snack, the rest goes to the mole, we eat.
    id: 'picnic-plates',
    name: 'Plates for everybody',
    station: 'picnic',
    setting: 'picnic-plates',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['I am hungry. Let us have a picnic.', 'I brought a snack for all of us.'],
    parents: {
      why: 'One plate for each of us: your child matches two amounts one to one, people and plates.',
      tip: 'Let your child lay the table: one plate for everybody who eats. How many plates do we need?',
    },
    open: [
      { id: 'picnic-plates.eat', what: 'The guest shares out the snack, what is left goes to the mole, and everybody eats.' },
      { id: 'picnic-plates.tidy', what: 'The child puts the napkin into the bin.' },
    ],
    end: 'eaten, the mole has its piece, and tidied up',
    events: [
      { id: 'picnic-plates.plates', what: 'Everybody needs a plate. How many of us are there, or how many plates do we take out? That many come out of the basket.',
        questions: [...ranged('N6:recognize', [3]), ...ranged('N8-same:apply', [3])], layout: 'side-by-side', required: true },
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
      // The cups come out before anybody pours.
      ['pour-juice.cups', 'pour-juice.which-more', 'pour-juice.pour-over', 'pour-juice.tall-wide'],
      ['pour-juice.cups', 'pour-juice.which-more', 'pour-juice.tall-wide', 'pour-juice.pour-over'],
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
      { id: 'pour-juice.cups', what: 'One cup for each of us. How many cups do we need? As many cups come out as the child says.',
        questions: ranged('N8-same:apply', [3]), layout: 'side-by-side', required: true },
      { id: 'pour-juice.which-more', what: 'A friend pours, and one cup gets more. In which cup is more juice? Then it is poured fair.',
        questions: ['M4:recognize'], layout: 'side-by-side' },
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
    // boards out of the floor. Which board reaches across both beams? How many boards fit into the hole? Up to the
    // hole there are some already: how many with the new ones? Then everybody walks across, board by board.
    id: 'mend-floor',
    name: 'Mending the floor',
    station: 'brook',
    setting: 'mend-floor',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['The flood broke the bridge. Let us mend it.', 'There is a hole in the bridge. We can fix it.'],
    orders: [
      ['mend-floor.board', 'mend-floor.measure', 'mend-floor.cross'],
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
        questions: ['M1:predict'], layout: 'side-by-side' },
      { id: 'mend-floor.measure', what: 'One board is this wide. How many fit into the hole? As many go in as the child says.',
        questions: ['M5:predict'], layout: 'row', required: true },
      { id: 'mend-floor.cross', what: 'On the mended bridge: a friend stands on one board. Can you go to the fourth?',
        questions: ['N11:apply'], layout: 'row' },
    ],
  },
  {
    // When is it my turn (station 8a of the flow of 10 December 2026)? The friends wait at the back of the line at
    // the slide. Who slides first? Who slides second, or which place is the guest in (so when does it slide)?
    // Everybody slides in order: "First the rabbit, then the mouse, then you."
    id: 'slide-turn',
    name: 'When is it my turn?',
    station: 'playground',
    setting: 'slide-turn',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Everybody wants to slide. When is it our turn?', 'Some are waiting at the slide already. We wait for our turn.'],
    parents: {
      why: 'A line has a front: first, second, third. Whoever knows the places knows when it is their turn.',
      tip: 'When you queue at the bakery or the slide, ask: Which place are we in? Who goes before us?',
    },
    open: [{ id: 'slide-turn.slide', what: 'Everybody slides down in order, the player\'s character too.' }],
    end: 'everybody slid',
    events: [
      { id: 'slide-turn.front', what: 'Children of the playground wait on the steps. Who is first, at the top? The guest calls them.',
        questions: ['N11:recognize'], layout: 'row' },
      { id: 'slide-turn.move-up', what: 'Everybody slides in order from the top. Who slides second (the red mat is for them)? Or the guest says its place, and so when it slides.',
        questions: ['N11:recognize', 'N11:check'], layout: 'row', required: true },
    ],
  },
  {
    // Joining our friends in the line (station 8b): we want to stand next to them. Somebody makes room: stand in
    // the third place, or between the fox and the hedgehog. Who stands in front of you? "Fox, you, hedgehog."
    id: 'queue-slide',
    name: 'Joining the line',
    station: 'playground',
    setting: 'queue-slide',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['Everybody wants to slide. We join the line.', 'Our friends wait at the slide. We want to stand with them.'],
    orders: [['queue-slide.join', 'queue-slide.neighbours']],
    parents: {
      why: 'In front of, behind, between: who stands where in a line is the same line seen from you.',
      tip: 'When you queue, ask: Who is in front of us? Who is behind us? Can you stand between me and Dad?',
    },
    open: [{ id: 'queue-slide.slide', what: 'Everybody slides down, the player\'s character too.' }],
    end: 'everybody slid',
    events: [
      { id: 'queue-slide.join', what: 'We join the line: somebody makes room (the third place, between two), and we go into the room.',
        questions: ['N11:do', 'S2:do'], layout: 'row', required: true },
      { id: 'queue-slide.neighbours', what: 'Waiting in the line, the wind blows off the hat of whoever stands in front of you (or behind you). Who do you give it to? Or the guest says whose it is.',
        questions: ['S2:recognize', 'S2:check'], layout: 'row' },
    ],
  },
  {
    // A mat for everybody in the line (station 8c; the ladder of plans/hauptaufgabe-stufen-konzept.md,
    // content/model/main-tasks.js): the child puts the mats out by the box, one for each child in the line. When it
    // does not fit: say how many children, count them together, bring each a mat. Above it, once the main task is
    // secure: one goes home, one comes (N9).
    id: 'slide-mats',
    name: 'A mat for everybody',
    station: 'playground',
    setting: 'slide-mats',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['Everybody slides on a mat today. How many do we need?', 'Some are waiting at the slide already. Each needs a mat.'],
    orders: [
      ['slide-mats.mats', 'slide-mats.go', 'slide-mats.come'],
      ['slide-mats.mats', 'slide-mats.come', 'slide-mats.go'],
    ],
    parents: {
      why: 'One mat for each child: your child finds out how many are waiting and gets just as many mats ready. Later, one more and one fewer: whoever knows how many there are can say how many there will be when one comes or goes.',
      tip: 'Let your child get things ready for everybody, one each. And when somebody joins you at the table, ask: How many are we now?',
    },
    open: [{ id: 'slide-mats.slide', what: 'Everybody slides down on a mat, the player\'s character too.' }],
    end: 'everybody slid',
    events: [
      { id: 'slide-mats.mats', what: 'Every child in the line needs a mat. The child puts mats out by the box (or the guest does and asks if it is enough), then each child takes one. If one has none or a mat is left: how many children are there; if that does not fit either, they are counted together; at last each gets a mat one by one.',
        questions: [...ranged('N8-same:apply', [3, 5]), ...ranged('N8-same:check', [3, 5]), ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'row', required: true },
      { id: 'slide-mats.go', what: 'One child goes home. How many are still waiting? The mats show it.',
        questions: ranged('N9-fewer:recognize', [3, 5]), layout: 'row', arriving: true },
      { id: 'slide-mats.come', what: 'One more child comes and joins the line. How many are waiting now? One mat for each.',
        questions: ranged('N9-more:recognize', [3, 5]), layout: 'row', arriving: true },
    ],
  },
  {
    id: 'ice-cream-van',
    name: 'At the ice-cream van',
    station: 'playground',
    setting: 'ice-cream-van',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['It is hot, and the ice-cream van is here. Everybody gets a cone.', 'The ice-cream van has come. We would like an ice cream.'],
    parents: {
      why: 'One cone for each of us: your child matches one to one and finds out how many are needed.',
      tip: 'When you buy something for the family, ask first: How many do we need, so that everybody gets one?',
    },
    open: [{ id: 'ice-cream-van.eat', what: 'Everybody picks a flavour and eats on the bench.' }],
    end: 'everybody ate their ice cream',
    events: [
      { id: 'ice-cream-van.cones', what: 'Everybody gets a cone with ice cream. The child gets a cone into the holder for each of us (or the guest orders and asks if it is enough), then everybody takes one. If one has none or a cone is left: how many are we; if that does not fit either, we count us together; at last each gets a cone one by one.',
        questions: [...ranged('N8-same:apply', [3]), ...ranged('N8-same:check', [3]), ...ranged('N6:recognize', [3]), ...ranged('N4:do', [3])], layout: 'row', required: true },
    ],
  },
  {
    // More scoops (station 9b, from 6): the guest got more scoops than the child, and everybody should have the
    // same. How many more has the guest? The seller puts the child's number onto the child's cone.
    id: 'ice-cream-scoops',
    name: 'More scoops',
    station: 'playground',
    setting: 'ice-cream-van',
    twins: [],
    guests: [1, 1],
    ranges: [3],
    occasions: ['It is hot, and the ice-cream van is here.', 'The ice-cream van has come again.'],
    parents: {
      why: 'Two amounts side by side: how many more has one? Your child sees the difference and makes them the same.',
      tip: 'Lay two rows of buttons side by side and ask: How many more are in this row? What do we need so both have the same?',
    },
    open: [{ id: 'ice-cream-scoops.eat', what: 'Everybody eats on the bench.' }],
    end: 'everybody ate their ice cream',
    events: [
      { id: 'ice-cream-scoops.more', what: 'The guest has more scoops than the child. How many more? The seller puts the child\'s number onto the child\'s cone; if they still differ, the scoops are counted together and put right.',
        questions: ranged('N19:recognize', [3]), layout: 'side-by-side', required: true },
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
      // Pip hops along the lily pads, a number track, from 0 to his home: counting along first, then reading and
      // finding numbers, then hopping forward and back, and at last how many hops are still missing to get home.
      // His name comes first: Piko names him, and once the pattern is suspected, is today's name right?
      ['frog-pond.name', 'frog-pond.count', 'frog-pond.further', 'frog-pond.find', 'frog-pond.read', 'frog-pond.leaf', 'frog-pond.bigger',
        'frog-pond.forward', 'frog-pond.fly', 'frog-pond.back', 'frog-pond.tired'],
      // For the hopping (Eulentour's first-grade level): finding a number first, then forward, the fly, back and
      // home, so a visit of five scenes reaches them.
      ['frog-pond.name', 'frog-pond.find', 'frog-pond.forward', 'frog-pond.fly', 'frog-pond.back', 'frog-pond.tired'],
    ],
    parents: {
      why: 'Lily pads with numbers are a number track: each number has its place, the next one is one further, and a bigger number lies further along. Hopping forward and back is adding and taking away before any plus or minus sign.',
      tip: 'Hop along paving stones or stairs and count the steps: Where will you be after two more? How many are still missing to the top?',
    },
    open: [{ id: 'frog-pond.home', what: 'Pip hops home; he and his mum dive into the water.' }],
    end: 'Pip is home and dived with his mum',
    events: [
      { id: 'frog-pond.name', what: 'Piko calls the baby frog by a name, a different one on each visit, in a pattern. Once the pattern is suspected, the guest says his name for today. Is that right?',
        questions: ['P3:check', 'P5:check'], layout: 'row', required: true },
      { id: 'frog-pond.count', what: 'The guest counts the pads while Pip hops and calls the number to his mum, and sometimes skips one. Did they count right? His mum looks where it was called.',
        questions: ranged('N3:check', [5, 10]), layout: 'row' },
      { id: 'frog-pond.further', what: 'Pip hops one pad further each time; we count along. Where does he hop now?',
        questions: ['N10:predict'], layout: 'row' },
      { id: 'frog-pond.find', what: 'Pip does not know where to go. Where is the lily pad with the four?',
        questions: ['N20:do'], layout: 'row' },
      { id: 'frog-pond.read', what: 'A fly lures Pip a little further. Which pad is he on now?',
        questions: ['N20:recognize'], layout: 'row' },
      { id: 'frog-pond.leaf', what: 'The wind blows a leaf onto a pad. Which number is under the leaf?',
        questions: ['N10:recognize'], layout: 'row', hidden: true },
      { id: 'frog-pond.bigger', what: 'Flies buzz up ahead. Where is a number bigger than the one Pip is on?',
        questions: ['N10:do'], layout: 'row' },
      // One pad first (one more, one fewer), later more (adding, taking away): decided 9 December 2026.
      { id: 'frog-pond.forward', what: 'Somebody calls: hop two pads forward! Where will Pip land?',
        questions: [...ranged('N9-more:predict', [5, 10]), ...ranged('N16:predict', [5, 10])], layout: 'row' },
      { id: 'frog-pond.fly', what: 'A fly sits further along. How many hops does Pip need to the fly?',
        questions: ranged('N15:recognize', [5, 10]), layout: 'row' },
      { id: 'frog-pond.back', what: 'A fly buzzes behind Pip. Hop two pads back! Where will he land?',
        questions: [...ranged('N9-fewer:predict', [5, 10]), ...ranged('N17:predict', [5, 10])], layout: 'row' },
      { id: 'frog-pond.tired', what: 'Pip is tired. How many hops are still missing to get home? Then he hops home.',
        questions: ranged('N15:apply', [5, 10]), layout: 'row' },
    ],
  },
  {
    id: 'seesaw-sandpit',
    name: 'At the seesaw and in the sandpit',
    station: 'playground',
    setting: 'seesaw-sandpit',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5, 10],
    occasions: ['The seesaw is free. We would like to seesaw.', 'Nobody is on the seesaw, and the sandpit is empty too.'],
    orders: [
      // On the seesaw first, then the measuring stick by the big slide, then the sandpit: fill the mould, share
      // the sand cakes.
      ['seesaw-sandpit.guess', 'seesaw-sandpit.ride', 'seesaw-sandpit.measure', 'seesaw-sandpit.fill', 'seesaw-sandpit.cakes'],
    ],
    parents: {
      why: 'A seesaw is a pair of scales: the heavier side goes down. Measuring with buckets means counting how often a small unit fits; a bigger unit needs fewer pours.',
      tip: 'Fill a big jug with a cup and count along: How many cups fit in? And with a bigger cup?',
    },
    open: [{ id: 'seesaw-sandpit.together', what: 'Piko sits on the light side, and the seesaw goes up and down.' }],
    end: 'everybody seesawed, and the sand cakes are shared',
    events: [
      { id: 'seesaw-sandpit.guess', what: 'Before sitting down: which side of the seesaw will go down? The guest puts the old tyre under it.',
        questions: ['M3:predict'], layout: 'side-by-side' },
      { id: 'seesaw-sandpit.ride', what: 'On the seesaw, one side is down: who is heavier? Piko sits with the other one. Or the guest says who is heavier.',
        questions: ['M3:recognize', 'M3:check'], layout: 'side-by-side' },
      { id: 'seesaw-sandpit.measure', what: 'At the measuring stick by the big slide: does the head reach the line? Piko lays her wing on the head.',
        questions: ['M1:recognize'], layout: 'side-by-side' },
      { id: 'seesaw-sandpit.fill', what: 'The mould must be full: which bucket is faster, how often must the small one still pour, how often does it fit into the big one?',
        questions: ['M5:predict', 'M5:apply', 'M5:recognize'], layout: 'row' },
      { id: 'seesaw-sandpit.cakes', what: 'The full mould makes sand cakes, two for each of us. Share them out.',
        questions: ['N12:do'], layout: 'side-by-side' },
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
    // Eating at home (station 13a; the ladder of plans/hauptaufgabe-stufen-konzept.md, content/model/main-tasks.js):
    // the visitors ring first and stand in the room, then everybody should sit at the table with a plate. The child
    // puts plates out on the dresser, one for each of us. When it does not fit: say how many we are, count us
    // together, bring each a plate. Above it, from 6: chairs are short, how many are missing? The spoons are their
    // own station (lay-spoons, 13b). We are three and the visitors one or two: four or five at the table.
    id: 'lay-table',
    name: 'Eating at home',
    station: 'home',
    setting: 'lay-table',
    twins: [],
    guests: [1, 1],
    ranges: [5],
    occasions: ['There is soup for dinner, and visitors are coming.', 'The doorbell rings: our visitors. Everybody needs a plate.'],
    orders: [
      ['lay-table.plates', 'lay-table.chairs'],
    ],
    parents: {
      why: 'Laying the table is matching: one plate for each person. Your child finds out how many we are and puts out just as many plates.',
      tip: 'Let your child lay the table: one plate for everybody who eats. How many do we need?',
    },
    open: [{ id: 'lay-table.next-to', what: 'Who sits next to whom?' }],
    end: 'everybody has eaten, and the visitors go home',
    events: [
      { id: 'lay-table.plates', what: 'The visitors are here. Everybody should sit at the table with a plate. The child puts plates out on the dresser (or the guest does and asks if it is enough), then everybody takes one to their place. If one has none or a plate is left: how many are we; if that does not fit either, we count us together; at last each gets a plate one by one.',
        questions: [...ranged('N8-same:apply', [5]), ...ranged('N8-same:check', [5]), ...ranged('N6:recognize', [5]), ...ranged('N4:do', [5])], layout: 'row', required: true },
      { id: 'lay-table.chairs', what: 'From 6: some places have no chair. How many chairs are missing? That many are fetched from the wall.',
        questions: ranged('N19:apply', [5]), layout: 'row' },
    ],
  },
  {
    // The spoon on the right (13b): its own station in the dining room. The plates are on the table; the spoon goes
    // to the right of each plate. Levels down within the visit: the guest asks where the spoon goes, then Piko moves
    // one first and the child the next.
    id: 'lay-spoons',
    name: 'The spoon on the right',
    station: 'home',
    setting: 'lay-table',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['There is soup for dinner, and visitors are coming. The plates are on the table already.', 'The plates are on the table. Now the spoons.'],
    orders: [
      ['lay-spoons.right'],
    ],
    parents: {
      why: 'Right and left are hard words for young children. Laying the spoon on the right of every plate practises them in a real job.',
      tip: 'When you lay the table, say where things go: the spoon to the right of the plate.',
    },
    open: [],
    end: 'every spoon lies on the right, everybody has eaten, and the visitors go home',
    events: [
      { id: 'lay-spoons.right', what: 'The spoon goes to the right of the plate. The child lays the spoons, or the guest does and says all are on the right. A spoon on the left: the guest asks where it goes, Piko shows the right side; then Piko moves one first.',
        questions: ['S3:do', 'S3:check'], layout: 'row', required: true },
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
      // The steps in order, two steps compared, the top step wobbles and loses blocks, then up and down onto the mat.
      ['build-stairs.order', 'build-stairs.compare', 'build-stairs.short', 'build-stairs.climb'],
      ['build-stairs.order', 'build-stairs.short', 'build-stairs.compare', 'build-stairs.climb'],
    ],
    parents: {
      why: 'Stairs are towers from small to big: every step one block higher than the one before.',
      tip: 'Build towers with your child and ask: Which one is higher? Which one comes next?',
    },
    open: [],
    end: 'the staircase stands, everybody climbs up to the platform and jumps down onto the mat',
    events: [
      { id: 'build-stairs.order', what: 'The steps are towers of soft blocks. Put them in order, from the smallest to the biggest. Which step goes here?',
        questions: ['M2:do', 'M2:recognize'], layout: 'row', required: true },
      { id: 'build-stairs.compare', what: 'Somebody says: this step is higher than that one. Is that right?',
        questions: ['M1:check'], layout: 'row' },
      { id: 'build-stairs.short', what: 'The top step wobbles, and blocks roll under the platform. It needs one more than the step before. How many are missing?',
        questions: [...ranged('N9-more:predict', [3, 5]), ...ranged('N15:recognize', [3, 5])], layout: 'row' },
      { id: 'build-stairs.climb', what: 'The staircase stands. How many steps up to the platform?',
        questions: ranged('N6:recognize', [3, 5]), layout: 'row', required: true },
    ],
  },
  {
    id: 'soft-shapes',
    name: 'Shapes in the jumping room',
    station: 'home',
    setting: 'soft-shapes',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['The soft blocks lie all over the jumping room. Let us tidy them into the baskets.', 'Before we jump, the soft blocks go into their baskets.'],
    orders: [
      // The blocks into their baskets by shape, which block is which, does it roll, can we stack it, then jumping.
      ['soft-shapes.sort', 'soft-shapes.which', 'soft-shapes.roll', 'soft-shapes.stack', 'soft-shapes.jump'],
      ['soft-shapes.sort', 'soft-shapes.stack', 'soft-shapes.which', 'soft-shapes.roll', 'soft-shapes.jump'],
    ],
    parents: {
      why: 'Spheres roll, cubes stand still: children learn the shapes of solids by handling them, sorting them and trying them out.',
      tip: 'Collect a ball, a box and a tin and ask: Which one rolls? Which one can we put something on?',
    },
    open: [],
    end: 'the soft blocks are in their baskets, and everybody jumps wildly on the mat',
    events: [
      { id: 'soft-shapes.sort', what: 'The soft blocks lie all over the floor. Each shape has its basket. Which basket does this block go in?',
        questions: ['P1:do', 'P1:recognize'], layout: 'spread', required: true },
      { id: 'soft-shapes.which', what: 'One block of each shape stands in a row. Which block is round all over? Somebody says: that is a cube. Is that right?',
        questions: ['S4:recognize', 'S4:check'], layout: 'row' },
      { id: 'soft-shapes.roll', what: 'A block is put on top of the soft slope. Will it roll down?',
        questions: ['G8:predict'], layout: 'row' },
      { id: 'soft-shapes.stack', what: 'We build a tower. Which block can we put another block on? Somebody says: we can put one on the sphere. Is that right?',
        questions: ['G8:recognize', 'G8:check'], layout: 'row' },
      { id: 'soft-shapes.jump', what: 'All blocks are tidied away. Now everybody jumps wildly on the mat. Jump three times!',
        questions: ranged('N5:do', [3, 5]), layout: 'row', required: true },
    ],
  },
  {
    id: 'soft-patterns',
    name: 'Snakes in the jumping room',
    station: 'home',
    setting: 'soft-patterns',
    twins: [],
    guests: [1, 1],
    ranges: [3, 5],
    occasions: ['We lay the soft blocks in a long snake: sphere, cube, sphere, cube.', 'Before we jump, we build a snake of soft blocks.'],
    orders: [
      // How the snake goes on, the wrong block or the gap, a trickier snake, build the same again, then jumping.
      ['soft-patterns.snake', 'soft-patterns.wrong', 'soft-patterns.longer', 'soft-patterns.copy', 'soft-patterns.jump'],
      ['soft-patterns.snake', 'soft-patterns.copy', 'soft-patterns.wrong', 'soft-patterns.longer', 'soft-patterns.jump'],
    ],
    parents: {
      why: 'A pattern repeats: whoever sees how it goes on can say what comes next. That is the start of rules and of counting in steps.',
      tip: 'Lay a row of spoons and forks, spoon, fork, spoon, and ask: What comes next?',
    },
    open: [],
    end: 'the snakes of soft blocks are laid, and everybody jumps wildly on the mat',
    events: [
      { id: 'soft-patterns.snake', what: 'Sphere, cube, sphere, cube: how does the snake go on? Somebody says: next comes a sphere. Is that right?',
        questions: ['P3:do', 'P3:recognize', 'P3:predict', 'P3:check'], layout: 'row', required: true },
      { id: 'soft-patterns.wrong', what: 'One block in the snake is wrong. Which one? Or one is missing: which block goes in the gap?',
        questions: ['P4:recognize', 'P4:do'], layout: 'row' },
      { id: 'soft-patterns.longer', what: 'A trickier snake: cube, cube, sphere, cube, cube, sphere. How does it go on?',
        questions: ['P5:do', 'P5:predict'], layout: 'row' },
      { id: 'soft-patterns.copy', what: 'A friend lays a short snake. Build the same snake below it.',
        questions: ['P2:do'], layout: 'row' },
      { id: 'soft-patterns.jump', what: 'The snakes are cleared away. Now everybody jumps wildly on the mat. Jump three times!',
        questions: ranged('N5:do', [3, 5]), layout: 'row', required: true },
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
    parents: {
      why: 'Where are more? Comparing two amounts at a glance comes before counting them.',
      tip: 'On a walk, ask: Where are more flowers, here or there? Then pick where there are many.',
    },
    open: [{ id: 'pick-flowers.smell', what: 'The friends smell the flowers.' }],
    end: 'everybody has flowers, and the bunch is big',
    events: [
      { id: 'pick-flowers.where', what: 'Two meadows by the path, a few flowers on one, many on the other. Where are more? Or the guest points: more here. We pick where it was said; a tiny bunch shows it, and we go over to the other meadow.',
        questions: ['N1-more:recognize', 'N1-more:check'], layout: 'side-by-side', required: true },
    ],
  },
  {
    // Across the meadow (station 3c, added 10 December 2026): the way to the pond goes across one of the two
    // meadows by the path, and we want to tread on as few flowers as we can. Where are fewer?
    id: 'cross-meadow',
    name: 'Across the meadow',
    station: 'pond',
    setting: 'cross-meadow',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['The way to the pond goes across a meadow. We want to squash as few flowers as we can.', 'Flowers on both meadows. Which one shall we cross?'],
    parents: {
      why: 'Where are fewer? Comparing two amounts at a glance, from the other side: fewer is as important a word as more.',
      tip: 'On a walk, ask: Where are fewer puddles, here or there? Then walk where there are fewer.',
    },
    open: [{ id: 'cross-meadow.walk', what: 'The friends walk carefully between the flowers.' }],
    end: 'everybody is across, and the flowers are fine',
    events: [
      { id: 'cross-meadow.where', what: 'Two meadows by the path, a few flowers on one, many on the other. Where are fewer? Or the guest points: fewer here. We step onto the meadow that was said; flowers trodden flat show it, they stand up again, and we cross the other meadow.',
        questions: ['N1-fewer:recognize', 'N1-fewer:check'], layout: 'side-by-side', required: true },
    ],
  },
  {
    // The board over the ditch (station 3b): we want to get across dry, and the board must lie on both banks.
    // Two boards side by side: which one is longer?
    id: 'cross-ditch',
    name: 'Over the ditch',
    station: 'pond',
    setting: 'cross-ditch',
    twins: [],
    guests: [1, 1],
    ranges: [],
    occasions: ['The path ends at a ditch, too wide to jump. We lay a board across.', 'Two boards lie by the ditch. Which one reaches?'],
    orders: [['cross-ditch.compare', 'cross-ditch.across']],
    parents: {
      why: 'Longer, shorter: measuring begins with laying things side by side at one end.',
      tip: 'Collect sticks with your child and ask: Which one is longer? Lay them side by side to see.',
    },
    open: [],
    end: 'the board lies across the ditch, and everybody is over there',
    events: [
      { id: 'cross-ditch.compare', what: 'Two boards lie askew. Push them to the stick, or say which one is longer; that one is tried first.',
        questions: ['M1:do', 'M1:recognize'], layout: 'side-by-side', required: true },
      { id: 'cross-ditch.across', what: 'The guest says: this board reaches across. It is tried; a short one slips into the water and the long one holds.',
        questions: ['M1:check'], layout: 'side-by-side', required: true },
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
    occasions: ['The ball game from yesterday still lies on the rug. We put it away, and complete.', 'The balls of the game are still in the basket, not in the game.'],
    orders: [
      // The main task (17a): a ball in every hollow of the game. Above it, from about 5 and a half: the tray of the
      // game has too few balls in the basket; how many are missing?
      ['tidy-treehouse.balls', 'tidy-treehouse.missing'],
    ],
    parents: {
      why: 'A ball for every hollow is matching one to one: as many balls as hollows. How many are missing is the step to taking away.',
      tip: 'When you put a game away, ask: Is everything there? How many are missing?',
    },
    open: [],
    end: 'every hollow of the game has its ball, the game is on the shelf, and a game was played',
    events: [
      { id: 'tidy-treehouse.balls', what: 'In every hollow of the game goes one ball: the child takes as many balls from the basket as there are hollows, and the guest puts them in.',
        questions: [...ranged('N8-same:apply', [3, 5]), ...ranged('N8-same:check', [3, 5]), ...ranged('N6:recognize', [3, 5]), ...ranged('N4:do', [3, 5])], layout: 'track', required: true },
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
    guests: [0, 0],
    ranges: [3, 5, 10],
    occasions: ['A game against Piko, and afterwards we put it away together.', 'What shall we play today? Afterwards everything goes back.'],
    orders: [
      // The game; after the ball machine the balls go back into the track (and how many are still missing), after
      // memory the pairs lie in two rows (who has more, how many more).
      // Guessing the colour: before a guess (colour), afterwards the balls kept in two rows (kept, more).
      ['play-treehouse.game', 'play-treehouse.colour', 'play-treehouse.kept', 'play-treehouse.back', 'play-treehouse.left', 'play-treehouse.more'],
    ],
    parents: {
      why: 'A game against each other, and a short talk afterwards: who has more, how many more, how many are missing?',
      tip: 'After a game, ask: Who has more cards? How many more? How many are still missing?',
    },
    open: [],
    end: 'a game was played, the game is back in its box on the shelf, and the player has climbed down',
    events: [
      { id: 'play-treehouse.game', what: 'The game the child chose. The ball machine: how many balls do you still need? Memory: afterwards the pairs lie in two rows; who has more pairs? Hiding beads: Piko hid some under a cloth; how many did she hide?',
        questions: [...ranged('N15:apply', [5, 10]), ...ranged('N8-more:recognize', [5, 10]), ...ranged('N15:recognize', [5, 10])], layout: 'track', required: true },
      { id: 'play-treehouse.back', what: 'After the ball machine: the balls go back into the ball track. Put this many in.',
        questions: ranged('N5:do', [3, 5]), layout: 'track' },
      { id: 'play-treehouse.left', what: 'Only after the balls went back: Piko adds hers, and places stay empty. How many balls are still missing?',
        questions: ranged('N15:apply', [5, 10]), layout: 'track' },
      { id: 'play-treehouse.colour', what: 'Guessing the colour, before a guess: which colour is there most of in the machine? Can balls of this colour come out at all?',
        questions: [...ranged('N8-more:recognize', [5, 10]), 'G13:predict'], layout: 'track' },
      { id: 'play-treehouse.kept', what: 'After guessing the colour: the balls each kept lie in two rows. Who kept more?',
        questions: ranged('N8-more:recognize', [5]), layout: 'rows' },
      { id: 'play-treehouse.more', what: 'After memory or guessing the colour, when somebody has more: how many more is that?',
        questions: ranged('N19:recognize', [5, 10]), layout: 'rows' },
    ],
  },
];
