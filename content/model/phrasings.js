// Phrasings: how a question sounds for each age group (little, middle, big, school). Key: the question type
// (family with part, and perspective), the same for every number range. Every group has at least two equally
// hard phrasings with the same terms (terms.js), for variety.
//
// Only questions that a built activity or an anchor ladder can ask need phrasings; the others get theirs
// with the station that asks them (index.js reports the gaps as notes).
//
// Placeholders: {things} the things (plural), {figure} a character, {who} who acts or claims, {n} {m} {k}
// numbers, {place} where something is, {hideout} what hides something.
// Sentence rules: see docs/model.md#phrasings (index.js, checkSentence).
export default {
  // N1 compare amounts roughly
  'N1-more:recognize': {
    little: ['Where are there more {things}?', 'Which side has more {things}?'],
    middle: ['Are there more {things} here or there?', 'Look: where are there more {things}?'],
    big: ['There are {things} here and over there. Where are there more?', 'Look at both sides. Where are there more {things}?'],
    school: ['Compare the two sides. Where are there more {things}?', 'There are {things} on both sides. Which side has more?'],
  },
  'N1-fewer:recognize': {
    little: ['Where are there fewer {things}?', 'Which side has fewer {things}?'],
    middle: ['Are there fewer {things} here or there?', 'Look: where are there fewer {things}?'],
    big: ['There are {things} here and over there. Where are there fewer?', 'Look at both sides. Where are there fewer {things}?'],
    school: ['Compare the two sides. Where are there fewer {things}?', 'There are {things} on both sides. Which side has fewer?'],
  },
  'N1-more:predict': {
    little: ['They will spread out. Where will there be more?', 'Soon they will stop moving. Where will there be more?'],
    middle: ['Soon the {things} spread out. Where will there be more?', 'The {things} are about to stop moving. Which side will have more?'],
    big: ['In a moment the {things} spread out. Where will there be more?', 'Watch the {things}. Where will more of them end up?'],
    school: ['In a moment the {things} spread over both sides. Where will there be more?', 'Before the {things} stop moving, which side will end up with more?'],
  },
  'N1-fewer:predict': {
    little: ['They will spread out. Where will there be fewer?', 'Soon they will stop moving. Where will there be fewer?'],
    middle: ['Soon the {things} spread out. Where will there be fewer?', 'The {things} are about to stop moving. Which side will have fewer?'],
    big: ['In a moment the {things} spread out. Where will there be fewer?', 'Watch the {things}. Where will fewer of them end up?'],
    school: ['In a moment the {things} spread over both sides. Where will there be fewer?', 'Before the {things} stop moving, which side will end up with fewer?'],
  },
  // N2 small amounts at a glance
  'N2:recognize': {
    little: ['Look quickly! Which one has just as many?', 'Look fast! Which one shows as many?'],
    middle: ['Look closely! Where are there just as many?', 'It closes again soon. Where are there just as many?'],
    big: ['Look very closely, it is quick! Where are there just as many?', 'That was only there for a moment. Where are there just as many?'],
    school: ['The {things} are only visible for a moment. Where are there just as many?', 'Remember the picture, it disappears soon. Where are there just as many?'],
  },
  // N3 number word sequence
  'N3:do': {
    little: ["Let's count together. One for each number.", 'Count with me! One for each number.'],
    middle: ['We count the {things} together. One at each number.', 'Count with me. One of the {things} at every number.'],
    big: ['We count the {things} together, one at each number.', 'I say the numbers, and you count along: one at every number.'],
    school: ['We count together. Exactly one of the {things} at each number.', 'I say the numbers, and you count along, exactly one at each number.'],
  },
  // N4 one-to-one counting
  'N4:do': {
    little: ['Count each one once.', 'Count every one once.'],
    middle: ["Count each of the {things} once. I'll count with you.", 'Count every one of the {things} once, with me.'],
    big: ["Count each of the {things} just once, and I'll count with you.", "You count the {things}, each one only once. I'll count with you."],
    school: ["Count each of the {things} exactly once, none twice. I'll count with you.", "Count the {things} one after another, each exactly once. I'll count with you."],
  },
  // N5 give an amount
  'N5:apply': {
    little: ['{n} friends are coming. Put one out for each.', 'Soon {n} friends will come. Each friend needs one.'],
    middle: ['{n} friends are coming soon. Put out one for each.', 'Soon {n} friends will be here. Get one ready for each.'],
    big: ['Soon {n} friends arrive, and each needs one of the {things}. Put them out.', '{n} friends will be here soon. Put out one for each.'],
    school: ['Soon {n} friends arrive. Put out exactly one for each.', '{n} friends are coming, and each gets one. Put out just enough for them.'],
  },
  'N5:check': {
    little: ['{who} gives {figure} {n} {things}. Is that right?', '{who} says there are {n} {things}. Is that right?'],
    middle: ['{who} gave {figure} {n} {things}. Is that right?', '{who} says there are {n} {things} for {figure}. Is that right?'],
    big: ['{who} gave {figure} some {things} and says: that makes {n}. Is that right?', '{who} thinks there are {n} {things} for {figure} now. Is that right?'],
    school: ['{who} put down {things} for {figure} and says: exactly {n}. Is that right?', '{who} claims there are exactly {n} {things} for {figure}. Is that right?'],
  },
  // N6 find how many
  'N6:recognize': {
    little: ['How many {things} are there?', 'How many {things} do you see?'],
    middle: ['How many {things} are {place}?', 'Look {place}. How many {things} are there?'],
    big: ['Look {place}. How many {things} can you see?', 'How many {things} are there {place}?'],
    school: ['Look at the {things} {place}. How many are there?', 'How many {things} can you see {place}?'],
  },
  'N6:apply': {
    little: ['Which card fits the {things}?', 'Which card shows these {things}?'],
    middle: ['Here are the {things}. Which card fits them?', 'Which card fits these {things}?'],
    big: ['Look at the {things}. Which card goes with them?', 'Here are some {things}. Which of the cards fits them?'],
    school: ['Which card fits these {things} exactly?', 'Here are some {things}. Which card matches them exactly?'],
  },
  // N7 amount stays the same
  'N7:recognize': {
    little: ['Now they are far apart. Are there more, fewer, or the same number?', 'They slide apart. Are there more, fewer, or the same number now?'],
    middle: ['{who} pushes the {things} apart. Are there more, fewer or the same number?', 'The {things} are far apart now. Are there more, fewer or the same number?'],
    big: ['{who} has pushed the {things} apart. Are there more, fewer or the same number now?', 'The row is long now. Are there more, fewer or the same number of {things}?'],
    school: ['{who} pushes the {things} far apart. Does that make more, fewer or the same number?', 'The {things} lie differently now. Are there more, fewer or the same number as before?'],
  },
  'N7:predict': {
    little: ['Soon they will be close together. How many will there be then?', '{who} pushes them close together. How many will there be then?'],
    middle: ['{who} will push the {things} close together. How many are there then?', 'Soon the {things} are close together. How many are there then?'],
    big: ['Soon {who} pushes the {things} close together. How many will there be?', 'What do you think? Once the {things} are close, how many are there?'],
    school: ['{who} is about to push the {things} close together. How many will there be?', 'Imagine the {things} lying close together. How many are there then?'],
  },
  // N8 compare amounts exactly
  'N8-same:apply': {
    little: ['We need one piece for each. How many pieces is that?', 'Each one gets a piece. How many pieces do we need?'],
    middle: ['Each one gets one piece. How many pieces do we need?', 'One piece for each of the {things}. How many pieces is that?'],
    big: ['Each of the {things} gets one piece. How many pieces do we need?', 'We want one piece for each. How many pieces is that?'],
    school: ['Each of the {things} should get exactly one piece. How many pieces do we need?', 'Exactly one piece for each of the {things}. How many pieces is that?'],
  },
  'N8-same:recognize': {
    little: ['Are there enough {things} for all of us?', 'Are the {things} enough for us?'],
    middle: ['Are there enough {things} for all of us?', 'Look at the {things}. Are there enough for us all?'],
    big: ['Look at the {things} closely. Are there enough for all of us?', 'Will the {things} be enough for all of us?'],
    school: ['Compare the {things} with all of us. Are there enough for everybody?', 'Will the {things} be enough for all of us, one for everybody?'],
  },
  // N11 ordinal numbers
  'N11:recognize': {
    little: ['Who is first?', 'Which one is first?'],
    middle: ['Who is first in the row?', 'Look at the row. Who is first?'],
    big: ['Look at the row. Who is swimming first?', 'They are all one behind the other. Who is first?'],
    school: ['They all swim in a row. Who is first?', 'Look where the row begins. Who is first?'],
  },
  // N12 share fairly
  'N12:do': {
    little: ['Share them, so we all get the same number.', 'Give us all the same number.'],
    middle: ['Share out the {things}, the same number for us all.', 'Can you share them out? We should all get the same number.'],
    big: ['Share out the {things} so we all get the same number.', 'Can you share them out? Everybody should get the same number.'],
    school: ['Share out the {things} fairly, so that everybody gets the same number.', 'Can you share the {things} out so we all get the same number?'],
  },
  'N12:check': {
    little: ['{who} says they all have the same number now. Is that right?', '{who} thinks they all got the same number. Is that right?'],
    middle: ['{who} shared them out and says: all the same number. Is that right?', '{who} says they all got the same number. Is that right?'],
    big: ['{who} looks at the heaps and says: they all have the same number. Is that right?', '{who} is sure they all got the same number of {things}. Is that right?'],
    school: ['{who} claims the {things} are shared so that all have the same number. Is that right?', '{who} says all the heaps have the same number of {things}. Is that right?'],
  },
  'N12:apply': {
    little: ['Two friends want to share fairly. Which heap works?', 'Which heap can two share fairly?'],
    middle: ['Two friends want to share fairly. Which heap can they share?', 'Which heap can two friends share fairly?'],
    big: ['Two friends would like to share fairly. Which heap works out fairly?', 'Which heap can two friends share fairly between them?'],
    school: ['Two friends want to share fairly. Which heap shares out exactly?', 'Which heap can two friends share fairly, with none remaining?'],
  },
  // N14 split into parts
  'N14:apply': {
    little: ['There are {n} {things} and two places. Show one way.', 'Put {n} {things} in two places.'],
    middle: ['There are {n} {things} and two places. How can they split up?', 'Put {n} {things} into two places. Is there another way?'],
    big: ['{n} {things} swim in two places. How can they split up?', 'Put {n} {things} into two places. Show another way too.'],
    school: ['{n} {things} split up between two places. Which ways are there?', 'Put {n} {things} into two places, then show another way.'],
  },
  'N14:predict': {
    little: ['{n} together. {m} are here. How many are in the other place?', 'There are {n}, and {m} are here. How many are in the other place?'],
    middle: ['{n} {things} together, {m} are here. How many are in the other place?', 'There are {n} {things}. {m} are here. How many are in the other place?'],
    big: ['{n} {things} together. {m} are here. How many are in the other place?', 'Of {n} {things}, {m} are here. How many are in the other place?'],
    school: ['{n} {things} together, and {m} of them are here. How many are in the other place?', 'Of {n} {things}, {m} are here. How many are in the other place?'],
  },
  'N14:check': {
    little: ['{who} says how many are in the other place. Is that right?', 'How many are in the other place? Is {who} right?'],
    middle: ['{who} says how many are in the other place. Is that right?', '{n} together, {m} here. Does {who} know how many are in the other place?'],
    big: ['{n} {things} together, {m} here. Does {who} know how many are in the other place?', 'Is {who} right about how many are in the other place?'],
    school: ['{n} {things} together, and {m} here. Is {who} right about how many are in the other place?', 'Is {who} right about how many are in the other place?'],
  },
  // N15 missing part
  'N15:predict': {
    little: ['There are {n}. You see {m}. How many are hidden?', 'There are {n} in all, and {m} are here. How many are hidden?'],
    middle: ['There are {n} {things}. You see {m}. How many are hidden?', '{n} {things} in all. You can see {m}. How many are hidden?'],
    big: ['There are {n} {things}, but you only see {m}. How many are hidden?', 'There are {n} in all. You see {m}. How many are hidden?'],
    school: ['There are {n} {things} in all, and {m} are visible. How many are hidden?', '{n} {things} are there, and you can see {m}. How many are hidden?'],
  },
  'N15:apply': {
    little: ['There are {n} places, and {m} are taken. How many are still coming?', '{m} are here already. How many are still coming?'],
    middle: ['There are {n} places, and {m} are taken. How many are still coming?', '{n} places are ready. {m} are taken. How many are still coming?'],
    big: ['There is room for {n}, and {m} are here. How many are still coming?', '{n} places are ready, and {m} are taken. How many are still coming?'],
    school: ['There is room for {n}, and {m} are already here. How many are still coming?', 'There are {n} places, and {m} are taken. How many are still coming?'],
  },
  'N15:check': {
    little: ['{who} says {k} are hidden. Is that right?', '{who} thinks {k} are hidden. Is that right?'],
    middle: ['{who} says {k} are hiding there. Is that right?', '{who} thinks {k} are hidden. Is that right?'],
    big: ['{who} looks closely and says: {k} are hidden. Is that right?', '{who} is sure: {k} are hiding there. Is that right?'],
    school: ['{who} claims: exactly {k} are hidden. Is that right?', '{who} thinks it over and says: {k} are hidden. Is that right?'],
  },
  // N16 add to
  'N16:predict': {
    little: ['{m} are hidden. {k} more come. How many are there now?', 'There are {m} in there. {k} more come. How many are there now?'],
    middle: ['Under {hideout} are {m}. {who} adds {k} more. How many are there now?', '{m} are hidden. {k} more join them. How many are there now?'],
    big: ['Under {hideout} are {m}, and {who} adds {k} more. How many are there now?', 'You can hardly see them: {m} and {k} more. How many are there now?'],
    school: ['Under {hideout} are {m}. {who} pushes {k} more under. How many are under it now?', 'Without looking: {m} {things} and {k} more. How many are there now?'],
  },
  'N16:do': {
    little: ['Here are {m}. Add more until there are {n}.', 'Add more. There should be {n}.'],
    middle: ['Here are {m}. Add more so there are {n}.', 'There are {m} {things}. Add more until there are {n}.'],
    big: ['There are {m} {things}. Add more so there are {n}.', 'There should be {n} {things}. Add more, as needed.'],
    school: ['There are {m} {things}. Add exactly enough more to make {n}.', 'There should be exactly {n} {things}. Add more until it fits.'],
  },
  'N16:check': {
    little: ['{m}, and {k} more come. {who} says that makes {n}. Is that right?', '{who} adds {k} more and says that makes {n}. Is that right?'],
    middle: ['{m}, and {k} more come. {who} says that makes {n}. Is that right?', '{who} works it out: {m} and {k} more make {n}. Is that right?'],
    big: ['There were {m}, and {k} more came. {who} says that makes {n}. Is that right?', '{who} thinks aloud: {m} and {k} more make {n}. Is that right?'],
    school: ['{k} more join {m} {things}. {who} says now there are {n}. Is that right?', '{who} claims: {m} and {k} more make {n}. Is that right?'],
  },
  'N16:apply': {
    little: ['{m} are here. {k} more come. How many are there now?', 'There are {m}, and {k} more come. How many are there now?'],
    middle: ['{m} {things} are here, and {k} more come. How many are there now?', '{m} {things} are on the water. {k} more come. How many are there now?'],
    big: ['There are {m} {things}, then {k} more arrive. How many are there now?', '{m} {things} are already here, and {k} more come. How many are there now?'],
    school: ['There are {m} {things}. Then {k} more arrive. How many are there now?', '{k} more join the {m} {things}. How many are there now?'],
  },
  // N17 take away
  'N17:check': {
    little: ['There are {n}, and {k} go away. {who} says {m} are left. Is that right?', '{k} go away. {who} says {m} are left. Is that right?'],
    middle: ['There are {n}, and {k} go away. {who} says {m} are left. Is that right?', '{who} works it out: {k} of the {n} go away, so {m} are left. Is that right?'],
    big: ['There were {n}, and {k} went away. {who} says {m} are left. Is that right?', '{who} thinks aloud: {n} take away {k}, so {m} are left. Is that right?'],
    school: ['{k} of the {n} {things} go away. {who} says {m} are left. Is that right?', '{who} claims: {n}, and {k} go away, so {m} are left. Is that right?'],
  },
  'N17:apply': {
    little: ['There are {n} {things}, and {k} fly away. How many are left?', '{k} fly away. How many are left?'],
    middle: ['{n} {things} are here, and {k} fly away. How many are left?', 'There are {n} {things}. {k} fly away. How many are left?'],
    big: ['There are {n} {things}, then {k} fly away. How many are left?', '{n} {things} are here, and {k} of them leave. How many are left?'],
    school: ['There are {n} {things}. Then {k} fly away. How many are left?', 'Of the {n} {things}, {k} fly away. How many are left?'],
  },
  // N19 difference
  'N19:apply': {
    little: ['There are {n} {things} and {m} pieces. How many are missing?', 'There are too few pieces. How many are missing?'],
    middle: ['There are {n} {things}, but only {m} pieces. How many pieces are missing?', 'There are {n} {things} and {m} pieces. How many are missing?'],
    big: ['{n} {things} are here, and there are {m} pieces. How many pieces are missing?', 'For {n} {things} there are only {m} pieces. How many are missing?'],
    school: ['{n} {things} are waiting, but only {m} pieces are here. How many are missing?', 'There are {m} pieces ready for {n} {things}. How many pieces are missing?'],
  },
  'N19:check': {
    little: ['There are {n} {things} and {m} pieces. {who} says {k} are missing. Is that right?', '{who} says {k} pieces are missing. Is that right?'],
    middle: ['There are {n} {things}, but only {m} pieces. {who} says {k} are missing. Is that right?', '{who} works it out: {n} {things}, {m} pieces, so {k} are missing. Is that right?'],
    big: ['For {n} {things} there are {m} pieces. {who} says {k} are missing. Is that right?', '{who} thinks aloud: {n} and {m}, so {k} are missing. Is that right?'],
    school: ['{n} {things} are waiting, and {m} pieces are here. {who} says {k} are missing. Is that right?', '{who} claims: {n} {things}, {m} pieces, so {k} are missing. Is that right?'],
  },
  'N19:recognize': {
    little: ['How many more {things} do you have than {who}?', 'How many more do you have than {who}?'],
    middle: ['How many more {things} do you have than {who}?', "Look at yours and at {who}'s. How many more do you have?"],
    big: ["Compare yours with {who}'s. How many more {things} do you have?", 'How many more {things} do you have than {who} has?'],
    school: ["Compare your {things} with {who}'s. How many more do you have?", 'You and {who} both have some {things}. How many more do you have?'],
  },
  // Asked at the frog pond: numerals, the number track, counting along, the missing part
  'N20:do': {
    little: ['Where is the {n}?', 'Find the {n}.'],
    middle: ['Where is the {n}?', 'Look closely. Where is the {n}?'],
    big: ['Look at the numbers. Where is the {n}?', 'Can you find the {n} among the numbers?'],
    school: ['Look at all the numbers. Where is the {n}?', 'Which of these numbers is the {n}?'],
  },
  'N20:recognize': {
    little: ['Which number is that?', 'What number is it?'],
    middle: ['Which number is that?', 'Look closely. Which number is it?'],
    big: ['Look at it closely. Which number is that?', 'Which number goes with it?'],
    school: ['Look closely at the sign. Which number is that?', 'Which number goes with it, do you think?'],
  },
  'N10:do': {
    little: ['Can you find a number bigger than {n}?', 'Where is one bigger than {n}?'],
    middle: ['Where is a number bigger than {n}?', 'Find a number that is bigger than {n}.'],
    big: ['Look along the track. Where is a number bigger than {n}?', 'Which number on the track is bigger than {n}?'],
    school: ['Look along the track. Find a number that is bigger than {n}.', 'Where on the track is a number bigger than {n}?'],
  },
  'N10:recognize': {
    little: ['Which number is hidden?', 'Which number is under there?'],
    middle: ['Which number is hidden there?', 'Something is covering a number. Which one is it?'],
    big: ['Look at the numbers around it. Which one is hidden?', 'Something is covering a number on the track. Which one is it?'],
    school: ['Look at the numbers on both sides. Which one is hidden?', 'Which number on the track is covered up?'],
  },
  'N10:predict': {
    little: ['It goes one step further. Where does it go then?', 'Where does the next step go?'],
    middle: ['It goes one step further. Where does it go then?', 'Where does the next step go?'],
    big: ['It always goes one step further. Where does it go now?', 'Think of the next step. Where does it go?'],
    school: ['It always goes one step further along the track. Where does it go now?', 'Think one step ahead. Where does it go next?'],
  },
  'N3:check': {
    little: ['{who} counted. Is that right?', '{who} counted along. Is that right?'],
    middle: ['{who} counted along. Is that right?', '{who} said the numbers. Is that right?'],
    big: ['{who} counted along the whole time. Is that right?', '{who} said the numbers while counting. Is that right?'],
    school: ['{who} counted along, number by number. Is that right?', '{who} said the numbers one after another. Is that right?'],
  },
  'N15:recognize': {
    little: ['How many are still missing to make {n}?', 'How many are missing up to {n}?'],
    middle: ['How many are missing up to {n}?', 'It goes up to {n}. How many are missing?'],
    big: ['Look how far it is to {n}. How many are missing?', 'It should go up to {n}. How many are missing?'],
    school: ['Look at the gap up to {n}. How many are missing?', 'It should reach {n}. How many are missing?'],
  },
  // N21 count to 20
  'N21:do': {
    little: ['Count each one once.', 'Count every one once.'],
    middle: ["Count each of the {things} once. I'll count with you.", 'Count every one of the {things} once, with me.'],
    big: ["That's a lot. Count each of the {things} once. I'll count with you.", "You count the {things}, each one only once. I'll count with you."],
    school: ["That's a lot of {things}. Count each exactly once. I'll count with you.", "Count the {things} one after another, each exactly once. I'll count with you."],
  },
  // N22 estimate roughly
  'N22:recognize': {
    little: ['About how many {things} are there?', 'Roughly how many {things} are there?'],
    middle: ['About how many {things} are there? Five, ten or twenty?', 'Just look, no counting: about how many are there?'],
    big: ['Without counting: about how many {things} are there?', 'Just look quickly. About how many {things} are there?'],
    school: ['Estimate without counting. About how many {things} are there?', 'Without counting: about how many {things} do you think there are?'],
  },
  'N22:predict': {
    little: ['Just as many come again. About how many will there be?', 'Again, just as many are coming. About how many then?'],
    middle: ['Just as many again are coming. About how many will there be?', 'Just as many will come again. About how many will there be then?'],
    big: ['Soon just as many {things} come again. About how many will there be?', 'Just as many {things} again are on their way. About how many then?'],
    school: ['In a moment, just as many {things} land again. About how many will there be?', 'Imagine just as many {things} coming again. About how many are there then?'],
  },
  'N22:check': {
    little: ['{who} says there are about {n}. Is that right?', '{who} thinks there are around {n}. Is that right?'],
    middle: ['{who} says: that is about {n}. Is that right?', '{who} takes a quick look and says: about {n}. Is that right?'],
    big: ['{who} only looks quickly and says: about {n}. Is that right?', '{who} estimates without counting: about {n}. Is that right?'],
    school: ['{who} estimates without counting and says: about {n}. Is that right?', '{who} claims there are about {n} {things}. Is that right?'],
  },
  // Asked at the pond (diving, bread)
  'N8-same:check': {
    little: ['{who} says there are enough pieces. Is that right?', '{who} thinks the pieces are enough. Is that right?'],
    middle: ['{who} says there are enough pieces for all. Is that right?', '{who} thinks the pieces are enough for all. Is that right?'],
    big: ['{who} looks at the pieces and says: that is enough for all. Is that right?', '{who} is sure the pieces are enough for all. Is that right?'],
    school: ['{who} claims there are enough pieces for all of them. Is that right?', '{who} says the pieces will be enough for all. Is that right?'],
  },
  'N7:check': {
    little: ['{who} says now there are {n}. Is that right?', '{who} thinks there are {n} now. Is that right?'],
    middle: ['{who} says now there are {n}. Is that right?', '{who} thinks there are {n} {things} now. Is that right?'],
    big: ['{who} looks and says: now there are {n} {things}. Is that right?', '{who} is sure there are {n} {things} now. Is that right?'],
    school: ['{who} claims there are only {n} {things} now. Is that right?', '{who} says that now there are {n} {things} in all. Is that right?'],
  },
  'N8-fewer:recognize': {
    little: ['Which side has fewer {things}?', 'Where are there fewer {things}?'],
    middle: ['Are there fewer {things} here or there?', 'Look at both. Where are there fewer {things}?'],
    big: ['Look closely at both. Where are there fewer {things}?', 'Both have some {things}. Where are there fewer?'],
    school: ['Compare both amounts. Where are there fewer {things}?', 'Count if you like. Where are there fewer {things}?'],
  },
  'N8-fewer:check': {
    little: ['{who} says where there are fewer. Is that right?', 'Fewer there? Is {who} right?'],
    middle: ['{who} says there are fewer {things} there. Is that right?', 'Are there fewer there, as {who} says?'],
    big: ['{who} thinks there are fewer {things} there. Is that right?', 'Are there really fewer there, as {who} says?'],
    school: ['{who} thinks there are fewer {things} on that side. Is that right?', 'Is {who} right that there are fewer there?'],
  },
  'N8-more:recognize': {
    little: ['Which side has more {things}?', 'Where are there more {things}?'],
    middle: ['Are there more {things} here or there?', 'Look at both. Where are there more {things}?'],
    big: ['Look closely at both. Where are there more {things}?', 'Both have some {things}. Where are there more?'],
    school: ['Compare both amounts. Where are there more {things}?', 'Count if you like. Where are there more {things}?'],
  },
  'N2:check': {
    little: ['{who} says there were {n}. Is that right?', '{who} thinks it was {n}. Is that right?'],
    middle: ['{who} had a quick look and says: {n}. Is that right?', '{who} says there were {n}. Is that right?'],
    big: ['{who} only looked for a moment and says: {n}. Is that right?', '{who} is sure there were {n}. Is that right?'],
    school: ['{who} saw them only for a moment and says: {n}. Is that right?', '{who} claims there were exactly {n}. Is that right?'],
  },
  // Generic wording (first asked at the crossroads, where 1b was struck on 10 December 2026).
  // N4 one-to-one counting: somebody counts, and may skip one
  'N4:check': {
    little: ['{who} counts. Did {who} count each one once?', '{who} is done counting. Was each one counted once?'],
    middle: ['{who} counts. Did {who} count each one once?', 'Watch {who} count. Did {who} count each one once?'],
    big: ['Watch closely how {who} counts. Did {who} count each one once?', '{who} points while counting. Did {who} count each one once?'],
    school: ['Watch {who} count. Did {who} count each one exactly once?', '{who} counts and points at them. Did {who} count each one exactly once?'],
  },
  // N9 one more, one fewer
  'N9-more:recognize': {
    little: ['There are {n} {things}. One more comes. How many are there now?', 'One more comes. How many are there now?'],
    middle: ['There are {n} {things}. One more comes. How many are there now?', 'Here are {n} {things}, and one more comes. How many are there now?'],
    big: ['There are {n} {things}, and one more comes. How many are there now?', 'One more joins the {n} {things}. How many are there now?'],
    school: ['There were {n} {things}. Then one more came. How many are there now?', 'One more comes to the {n} {things}. How many are there now?'],
  },
  'N9-more:predict': {
    little: ['There are {n}, and one more comes. How many will there be then?', 'One more is coming. How many will there be then?'],
    middle: ['There are {n}. One more comes. How many will there be?', 'If one more comes, how many {things} will there be?'],
    big: ['There are {n} {things}. If one more comes, how many will there be?', 'One more is coming to the {n}. How many will there be then?'],
    school: ['There are {n} {things}. One more will come. How many will there be then?', 'Think ahead: {n} {things} and one more. How many will that make?'],
  },
  'N9-fewer:predict': {
    little: ['There are {n}, and one goes away. How many will there be then?', 'One will go soon. How many will there be then?'],
    middle: ['There are {n}. One will go soon. How many will there be?', 'If one goes away, how many {things} will there be?'],
    big: ['There are {n} {things}. If one goes away, how many will there be?', 'One of the {n} will go soon. How many will there be then?'],
    school: ['There are {n} {things}. One will go away soon. How many will there be then?', 'Think ahead: {n} {things}, and one goes. How many will that leave?'],
  },
  'N9-fewer:recognize': {
    little: ['There are {n} {things}. One goes away. How many are there now?', 'One is gone. How many are there now?'],
    middle: ['There are {n} {things}. One goes away. How many are there now?', 'Here are {n} {things}, and one goes away. How many are there now?'],
    big: ['There are {n} {things}, and one goes away. How many are there now?', 'One of the {n} {things} goes away. How many are there now?'],
    school: ['There were {n} {things}. Then one went away. How many are there now?', 'One of the {n} {things} goes away. How many are there now?'],
  },
  'N9-more:check': {
    little: ['There are {n}, and one more comes. {who} says that makes {m}. Is that right?', 'One more came. {who} says that makes {m}. Is that right?'],
    middle: ['There are {n}, and one more comes. {who} says that makes {m}. Is that right?', 'One more comes to the {n}. {who} says that makes {m}. Is that right?'],
    big: ['There were {n}, and one more came. {who} says there are {m} now. Is that right?', '{who} works it out: {n} and one more make {m}. Is that right?'],
    school: ['One more comes to the {n} {things}. {who} says there are {m} now. Is that right?', '{who} claims that {n} and one more make {m}. Is that right?'],
  },
  'N9-more:do': {
    little: ['Here are {n}. Make it one more.', 'Can you make it one more?'],
    middle: ['Here are {n} {things}. Make it one more.', 'There are {n} {things}. Put out one more.'],
    big: ['There are {n} {things}. Make it exactly one more.', 'There are {n} {things}. There should be one more.'],
    school: ['There are {n} {things}. Make sure there is exactly one more.', 'There are {n} {things}. Can you make them exactly one more?'],
  },
  'N9-fewer:predict': {
    little: ['There are {n} {things}. One will go away. How many will there be then?', 'One will go away soon. How many will there be then?'],
    middle: ['There are {n}. One will go away. How many will there be?', 'If one goes away, how many {things} will there be?'],
    big: ['There are {n} {things}. If one goes away, how many will there be?', 'One of the {n} will go soon. How many will there be then?'],
    school: ['There are {n} {things}. One will go away. How many will there be then?', 'Think ahead: {n} {things} and one goes away. How many will that make?'],
  },
  'N9-fewer:check': {
    little: ['There are {n}, and one goes away. {who} says that leaves {m}. Is that right?', 'One went away. {who} says that leaves {m}. Is that right?'],
    middle: ['There are {n}, and one goes away. {who} says that leaves {m}. Is that right?', 'One of the {n} goes away. {who} says that leaves {m}. Is that right?'],
    big: ['There were {n}, and one went away. {who} says there are {m} now. Is that right?', '{who} works it out: {n} take away one is {m}. Is that right?'],
    school: ['One of the {n} {things} goes away. {who} says there are {m} now. Is that right?', '{who} claims that {n} take away one is {m}. Is that right?'],
  },
  // N17 take away, before it happens
  'N17:predict': {
    little: ['There are {n} {things}. {k} will go. How many are left then?', '{k} will go soon. How many are left then?'],
    middle: ['There are {n} {things}. Soon {k} will go. How many are left then?', '{n} {things} are here, and {k} will go soon. How many are left then?'],
    big: ['There are {n} {things}, and soon {k} will go away. How many are left then?', 'Before they go: {n} {things}, and {k} will leave. How many are left then?'],
    school: ['There are {n} {things}. In a moment {k} will go away. How many are left then?', 'Think ahead: {n} {things}, and {k} will leave soon. How many are left then?'],
  },
  // S3 left and right: the path splits, looking the way we walk
  'S3:apply': {
    little: ['Where is {place}?', 'Which way is {place}?'],
    middle: ['The path splits here. Which way is {place}?', 'Here the path splits. Where is {place}?'],
    big: ['The path splits here. Which way is {place} when we walk on?', 'Here the path splits in two. Which way is {place}?'],
    school: ['The path splits here. Looking the way we walk, which way is {place}?', 'Here the path splits in two. Which way is {place} from where we stand?'],
  },
  // M4 compare capacity: two containers that can be seen into (the picnic's cups and bottle bring their own
  // wording). Higher is not always more.
  'M4:recognize': {
    little: ['Which one has more in it?', 'In which one is there more?'],
    middle: ['Look at both. Which one has more in it?', 'Which of the two has more in it?'],
    big: ['Look closely at both. Which one has more in it?', 'Which of the two has more in it right now?'],
    school: ['Compare the two closely. Which one has more in it?', 'Look at both carefully. Which one has more in it?'],
  },
  'M4:predict': {
    little: ['We pour it over. How high will it be then?', 'We pour it into the other one. How high will it be?'],
    middle: ['We pour it into the other one. How high will it be?', 'If we pour it over, how high will it be?'],
    big: ['We pour it all into the other one. How high will it be there?', 'Before we pour it over: how high will it be?'],
    school: ['Think ahead: we pour it all into the other one. How high will it stand?', 'If we pour everything into the other one, how high will it stand?'],
  },
  'M4:check': {
    little: ['{who} says there is more in there. Is that right?', '{who} thinks this one has more in it. Is that right?'],
    middle: ['{who} thinks there is more in this one. Is that right?', '{who} says this one has more in it. Is that right?'],
    big: ['{who} looks at it and says: there is more in this one. Is that right?', '{who} is sure this one has more in it. Is that right?'],
    school: ['{who} says the higher one has more in it. Is that right?', '{who} claims there is more in this one because it is higher. Is that right?'],
  },
  'M4:apply': {
    little: ['We need a lot for later. Which one do we take?', 'Which one do we take for later?'],
    middle: ['We need a lot for later. Which one do we take?', 'Which one do we take, so we have plenty?'],
    big: ['We want plenty for later. Which one do we take along?', 'Which one should we fill, so there is plenty for later?'],
    school: ['We want plenty for later. Which of the two do we take along?', 'Think about later: which one gives us plenty to take along?'],
  },
  // P1 to P7 patterns (the bridge at the brook first; the ice-cream chain later): {things} are what the
  // pattern is made of (slats, rings).
  'P1:do': {
    little: ['Can you put the same colours together?', 'Put the same colours together.'],
    middle: ['Can you put the same colours together?', 'Put the {things} together by colour, please.'],
    big: ['Everything is mixed up. Can you put the same colours together?', 'Can you sort the {things} by colour?'],
    school: ['Everything is mixed up. Can you sort the {things} by their colour?', 'Sort the {things}, please: the same colours together.'],
  },
  'P1:check': {
    little: ['{who} says everything is sorted. Is that right?', '{who} thinks it is all sorted. Is that right?'],
    middle: ['{who} says the colours are sorted now. Is that right?', '{who} thinks all the colours are together. Is that right?'],
    big: ['{who} looks at the cloths and says: all sorted. Is that right?', '{who} is sure the colours are sorted now. Is that right?'],
    school: ['{who} claims that the {things} are sorted by colour. Is that right?', '{who} says the colours lie together now. Is that right?'],
  },
  'P2:do': {
    little: ['Which one goes in the gap?', 'Look at the plan. Which one goes here?'],
    middle: ['Look at the plan. Which one goes in the gap?', 'Can you fix it like the plan?'],
    big: ['Look at the plan. Which of the {things} go into the gaps?', 'Can you put it back together like the plan?'],
    school: ['Compare with the plan. Which of the {things} belong in the gaps?', 'Can you fix it so that it looks like the plan?'],
  },
  'P2:check': {
    little: ['{who} says it looks like the plan. Is that right?', '{who} thinks it is like the plan now. Is that right?'],
    middle: ['{who} says it looks like the plan now. Is that right?', '{who} thinks it is like the plan again. Is that right?'],
    big: ['{who} compares and says: just like the plan. Is that right?', '{who} is sure it looks like the plan now. Is that right?'],
    school: ['{who} claims it looks exactly like the plan now. Is that right?', '{who} says it matches the plan again. Is that right?'],
  },
  'P3:do': {
    little: ['How does it go on?', 'What comes next?'],
    middle: ['It stops here. How does it go on?', 'Can you make it go on the same way?'],
    big: ['The plan stops here. Can you make it go on the same way?', 'How does it go on? Put the next ones in.'],
    school: ['The plan only shows the beginning. Can you go on the same way?', 'Carry on the same way, please. How does it go on?'],
  },
  'P3:recognize': {
    little: ['Which one comes next?', 'What comes now?'],
    middle: ['Look at the row. Which one comes next?', 'Which one comes now?'],
    big: ['Look at the row closely. Which one comes next?', 'It always goes the same way. Which one comes next?'],
    school: ['Look how the row goes. Which one comes next?', 'The row goes on the same way. Which one comes next?'],
  },
  'P3:predict': {
    little: ['Which one goes at the end?', 'And which one goes at the end?'],
    middle: ['Which one goes right at the end?', 'Think ahead. Which one goes at the end?'],
    big: ['Think ahead: which one goes right at the end?', 'There are gaps in between. Which one goes at the end?'],
    school: ['Skip the gaps in your head. Which one goes at the end?', 'Which one goes right at the end, if it goes on the same way?'],
  },
  'P3:check': {
    little: ['{who} says what comes next. Is that right?', '{who} thinks that one comes next. Is that right?'],
    middle: ['{who} says which one comes next. Is that right?', '{who} thinks that one comes next. Is that right?'],
    big: ['{who} looks at the row and says what comes next. Is that right?', '{who} is sure which one comes next. Is that right?'],
    school: ['{who} claims to know which one comes next. Is that right?', '{who} says the row goes on with that one. Is that right?'],
  },
  'P4:do': {
    little: ['There is a gap. Which one goes in?', 'Which one goes in the gap?'],
    middle: ['There is a gap. Which one goes in?', 'Which one fits into the gap?'],
    big: ['There is a gap in the row. Which one goes in?', 'Look at the row. Which one fits into the gap?'],
    school: ['There is a gap in the row. Which one belongs there?', 'Look how the row goes. Which one fits into the gap?'],
  },
  'P4:recognize': {
    little: ['One is wrong. Which one?', 'Which one is wrong?'],
    middle: ['One of them is wrong. Which one?', 'Something is wrong here. Which one is it?'],
    big: ['One of the {things} is in the wrong place. Which one?', 'Look at the row. Which one is wrong?'],
    school: ['One of the {things} is in the wrong place. Which one do we change?', 'Look how the row goes. Which one is wrong?'],
  },
  'P4:check': {
    little: ['{who} says: that one is wrong. Is that right?', '{who} thinks that one is wrong. Is that right?'],
    middle: ['{who} says that one is wrong. Is that right?', '{who} thinks that one is in the wrong place. Is that right?'],
    big: ['{who} points at one and says: that one is wrong. Is that right?', '{who} is sure that one is in the wrong place. Is that right?'],
    school: ['{who} claims that one is in the wrong place. Is that right?', '{who} says that one is in the wrong place. Is that right?'],
  },
  'P5:do': {
    little: ['How does it go on?', 'What comes next?'],
    middle: ['It stops here. How does it go on?', 'Can you make it go on the same way?'],
    big: ['The plan stops here. Can you make it go on the same way?', 'How does it go on? Put the next ones in.'],
    school: ['The plan only shows the beginning. Can you go on the same way?', 'Carry on the same way, please. How does it go on?'],
  },
  'P5:recognize': {
    little: ['Which one comes next?', 'What comes now?'],
    middle: ['Look at the row. Which one comes next?', 'Which one comes now?'],
    big: ['Look at the row closely. Which one comes next?', 'It always goes the same way. Which one comes next?'],
    school: ['Look how the row goes. Which one comes next?', 'The row goes on the same way. Which one comes next?'],
  },
  'P5:predict': {
    little: ['Which one goes at the end?', 'And which one goes at the end?'],
    middle: ['Which one goes right at the end?', 'Think ahead. Which one goes at the end?'],
    big: ['Think ahead: which one goes right at the end?', 'There are gaps in between. Which one goes at the end?'],
    school: ['Skip the gaps in your head. Which one goes at the end?', 'Which one goes right at the end, if it goes on the same way?'],
  },
  'P5:check': {
    little: ['{who} says what comes next. Is that right?', '{who} thinks that one comes next. Is that right?'],
    middle: ['{who} says which one comes next. Is that right?', '{who} thinks that one comes next. Is that right?'],
    big: ['{who} looks at the row and says what comes next. Is that right?', '{who} is sure which one comes next. Is that right?'],
    school: ['{who} claims to know which one comes next. Is that right?', '{who} says the row goes on with that one. Is that right?'],
  },
  'P6:do': {
    little: ['Now we use other colours. Can you make it the same way?', 'Make the same pattern with other colours, please.'],
    middle: ['We use other colours. Can you make it the same way?', 'The pattern stays the same, but the colours change. Can you do it?'],
    big: ['We use other colours now. Can you make the same pattern?', 'The colours change, the pattern stays. Can you do it?'],
    school: ['Make the same pattern with other colours, please.', 'The colours are different now. Can you lay the same pattern?'],
  },
  'P6:check': {
    little: ['{who} says it is the same pattern. Is that right?', '{who} thinks the pattern is the same. Is that right?'],
    middle: ['{who} says it is the same pattern. Is that right?', '{who} thinks the pattern is the same. Is that right?'],
    big: ['{who} says: other colours, but the same pattern. Is that right?', '{who} is sure it is the same pattern. Is that right?'],
    school: ['{who} claims it is the same pattern, only in other colours. Is that right?', '{who} says the pattern stayed the same. Is that right?'],
  },
  'P7:recognize': {
    little: ['What comes again and again?', 'Which part comes again?'],
    middle: ['Which part comes again and again?', 'Look at the row. What comes again and again?'],
    big: ['Look at the whole row. Which part comes again and again?', 'Which piece of the row comes again and again?'],
    school: ['Look at the whole row. Which part keeps coming again?', 'The row is made of one part again and again. Which one?'],
  },
  'P7:check': {
    little: ['{who} says that part comes again. Is that right?', '{who} thinks that part comes again and again. Is that right?'],
    middle: ['{who} says that part comes again and again. Is that right?', '{who} thinks that part repeats. Is that right?'],
    big: ['{who} points at a part and says: this comes again and again. Is that right?', '{who} is sure that part repeats. Is that right?'],
    school: ['{who} claims the row is made of that part again and again. Is that right?', '{who} says that part keeps coming again. Is that right?'],
  },
  // The floor of the bridge: M1 compare length, M5 measure with units, N18 count on, N11 ordinal numbers.
  'M1:predict': {
    little: ['Which one is long enough?', 'Which one reaches across?'],
    middle: ['Which one is long enough to reach across?', 'Look at both. Which one reaches across?'],
    big: ['Look at both closely. Which one reaches all the way across?', 'Which of the two is long enough to reach across?'],
    school: ['Before we try: which of the two reaches all the way across?', 'Compare both. Which one is long enough to reach across?'],
  },
  'M5:predict': {
    little: ['How many fit in?', 'How many will fit?'],
    middle: ['One is this wide. How many fit in?', 'How many will fit into the gap?'],
    big: ['One is this wide. How many will fit into the gap?', 'Before we lay them: how many will fit in?'],
    school: ['One of them is this wide. How many will fit into the gap?', 'Think before we lay them. How many will fit in?'],
  },
  // Asked at the seesaw and the sandpit: M3 compare weight, M1 compare length, M5 measure with units.
  'M3:predict': {
    little: ['Which side will go down?', 'Which side goes down?'],
    middle: ['Which side will go down?', 'Look at both. Which side goes down?'],
    big: ['Before anybody sits down: which side will go down?', 'Look at both of them. Which side will go down?'],
    school: ['Think before anybody sits down. Which side will go down?', 'Compare both of them. Which side will go down?'],
  },
  'M3:recognize': {
    little: ['Who is heavier?', 'Which one is heavier?'],
    middle: ['Look at both. Who is heavier?', 'Who is heavier, do you think?'],
    big: ['Look at both sides closely. Who is heavier?', 'One side is down. Who is heavier?'],
    school: ['Look at how the two sides hang. Who is heavier?', 'One side is down, one is up. Who is heavier?'],
  },
  'M3:check': {
    little: ['{who} says: I am heavier. Is that right?', '{who} feels heavier. Is that right?'],
    middle: ['{who} says: I am the heavier one. Is that right?', '{who} thinks: I am heavier. Is that right?'],
    big: ['{who} looks at both sides and says: I am heavier. Is that right?', '{who} is sure: I am the heavier one. Is that right?'],
    school: ['{who} claims: I am the heavier of the two. Is that right?', '{who} says: I am heavier than you. Is that right?'],
  },
  'M1:recognize': {
    little: ['Does it reach the line?', 'Is it up to the line?'],
    middle: ['Does it reach up to the line?', 'Look at the line. Does it reach it?'],
    big: ['Look at the line closely. Does it reach up to it?', 'Does it reach all the way up to the line?'],
    school: ['Look closely at the top and the line. Does it reach it?', 'Does it reach all the way up to the line, do you think?'],
  },
  'M5:apply': {
    little: ['How often do we still have to pour?', 'How often do we pour again?'],
    middle: ['One part is full. How often do we have to pour again?', 'How often does the small one have to pour again?'],
    big: ['One part is full already. How often does the small one have to pour again?', 'How often does the small one have to still pour until it is full?'],
    school: ['One part is full already. How often does the small one have to pour until it is full?', 'How often does the small one have to still pour to fill it up?'],
  },
  'M5:recognize': {
    little: ['How often does it fit in?', 'How often does it go in?'],
    middle: ['How often does the small one fit in?', 'How often does it fit into the big one?'],
    big: ['Look at both. How often does the small one fit into the big one?', 'How often does the small one go into the big one?'],
    school: ['Compare both. How often does the small one fit into the big one?', 'How often does the small one have to pour until the big one is full?'],
  },
  'N18:apply': {
    little: ['The piece is on field {k}. It goes {m} on. Where does it land?', 'From field {k}, {m} fields on. Where is that?'],
    middle: ['The piece is on field {k}. It goes {m} on. Where does it land?', 'From field {k}, {m} fields on. Where is that?'],
    big: ['The piece is on field {k} and goes {m} fields on. Where does it land?', 'Count on from field {k}: {m} fields. Where is that?'],
    school: ['The piece is on field {k} and goes {m} fields on. Where does it land?', 'Start at field {k} and count on {m}. Which field is that?'],
  },
  'N18:predict': {
    little: ['{n} are there, and {k} come. How many are there then?', 'There are already {n}. Then {k} come. How many is that?'],
    middle: ['{n} are there already. {k} come. How many are there then?', 'There are {n}, and {k} come. How many are there then?'],
    big: ['{n} are there already, and {k} come. How many are there then?', 'Count on from {n}: {k} come. How many are there then?'],
    school: ['There are {n} already. Count on: {k} come. How many are there then?', 'Start at {n} and count on {k}. How many is that?'],
  },
  'N11:apply': {
    little: ['Go to {place}, please.', 'Can you go to {place}?'],
    middle: ['Can you go and stand on {place}?', 'Where is {place}? Can you go there?'],
    big: ['Count from the start. Can you go to {place}?', 'Can you find {place} and go there?'],
    school: ['Counting from the start, can you go and stand on {place}?', 'Find {place}, counted from the start, and go there.'],
  },
  // N11 ordinal numbers: do and check (the line at the slide)
  'N11:do': {
    little: ['Stand in {place}, please.', 'Can you stand in {place}?'],
    middle: ['There is room. Can you stand in {place}?', 'Can you go and stand in {place}?'],
    big: ['Count from the front. Can you stand in {place}?', 'There is room. Can you go and stand in {place}?'],
    school: ['Counting from the front, can you stand in {place}?', 'Count from the front and go and stand in {place}.'],
  },
  'N11:check': {
    little: ['{who} says which place it is. Is that right?', '{who} counted the place. Is that right?'],
    middle: ['{who} says which place that is. Is that right?', '{who} counted the place in the line. Is that right?'],
    big: ['{who} counted from the front and says which place it is. Is that right?', '{who} is sure about the place in the line. Is that right?'],
    school: ['{who} counted from the front of the line. Is that place right?', '{who} claims to know the place in the line. Is that right?'],
  },
  // S2 in front of, behind, between
  'S2:do': {
    little: ['Can you stand {place}?', 'Stand {place}, please.'],
    middle: ['There is room. Can you stand {place}?', 'Can you go and stand {place}?'],
    big: ['Look at the line. Can you stand {place}?', 'There is room for you. Can you stand {place}?'],
    school: ['Look at who is standing where. Can you stand {place}?', 'There is room in the line. Can you go and stand {place}?'],
  },
  'S2:recognize': {
    little: ['Who is {place}?', 'Who stands {place}?'],
    middle: ['Who is standing {place}?', 'Look around. Who is standing {place}?'],
    big: ['Look at the line. Who is standing {place}?', 'Who is standing right {place}?'],
    school: ['Look along the line. Who is standing right {place}?', 'You are in the line. Who is standing {place}?'],
  },
  'S2:check': {
    little: ['{who} says who stands there. Is that right?', '{who} tells us who stands there. Is that right?'],
    middle: ['{who} says who is standing there. Is that right?', '{who} told us who stands there. Is that right?'],
    big: ['{who} looked at the line and said who stands there. Is that right?', '{who} is sure who is standing there. Is that right?'],
    school: ['{who} claims to know who is standing there. Is that right?', '{who} looked along the line and said it. Is that right?'],
  },
  // Added with home, baking (docs/station-plans.md): N5 do, N13 recognize, N14 do, N20 apply, M6.
  'N5:do': {
    little: ['Can you get {n} {things}?', 'Get {n} {things}, please.'],
    middle: ['Can you get {n} {things} for us?', 'We need {n} {things}. Can you get them?'],
    big: ['We need exactly {n} {things}. Can you get them?', 'Can you put out {n} {things} for us?'],
    school: ['We need exactly {n} {things}. Can you get them out?', 'Can you get exactly {n} {things} out for us?'],
  },
  'N13:recognize': {
    little: ['How many are there?', 'Look quickly. How many are there?'],
    middle: ['Look at the rows. How many {things} are there?', 'How many {things} can you see in the rows?'],
    big: ['Look at the rows closely. How many {things} are there?', 'The {things} stand in rows. How many are there?'],
    school: ['Look at the rows without counting. How many {things} are there?', 'The {things} stand in rows. How many are there altogether?'],
  },
  'N13:check': {
    little: ['{who} says there are {n}. Is that right?', '{who} thinks it is {n}. Is that right?'],
    middle: ['{who} looks at the rows and says: {n}. Is that right?', '{who} says there are {n} {things}. Is that right?'],
    big: ['{who} looks at the rows quickly and says: {n}. Is that right?', '{who} is sure there are {n} {things}. Is that right?'],
    school: ['{who} sees the rows only for a moment and says: {n}. Is that right?', '{who} claims there are exactly {n} {things}. Is that right?'],
  },
  'N14:do': {
    little: ['Can you split the {n} another way?', 'Put the {n} into two groups another way.'],
    middle: ['Can you split the {n} {things} another way?', 'Put the {n} {things} in two groups, another way.'],
    big: ['Can you split the {n} {things} into two parts another way?', 'Find another way to split the {n} {things} in two.'],
    school: ['Can you split the {n} {things} into two parts in another way?', 'Find a different way to split the {n} {things} into two parts.'],
  },
  'N20:apply': {
    little: ['Look at the number. How many is that?', 'How many does it say?'],
    middle: ['Look at the number. How many {things} is that?', 'There is a number. How many {things} do we need?'],
    big: ['Look at the number closely. How many {things} do we need?', 'There is a number on it. How many {things} does it say?'],
    school: ['Look closely at the number on it. How many {things} do we need?', 'The number tells us something. How many {things} do we need?'],
  },
  'M6:recognize': {
    little: ['What do we do first?', 'What comes first?'],
    middle: ['What do we do first?', 'Look at the things. What comes first?'],
    big: ['Everything is mixed up. What do we do first?', 'Look at the three things. Which comes first?'],
    school: ['It is all mixed up. Which step comes first?', 'Think about the order. What do we do first of all?'],
  },
  'M6:predict': {
    little: ['That is done. What comes next?', 'And what comes next?'],
    middle: ['We did that already. What comes next?', 'That is done. What do we do next?'],
    big: ['We have done that already. What comes next now?', 'The start is done. What do we do next?'],
    school: ['We have done the start. What comes next now?', 'That is finished. Which step comes next?'],
  },
  'M6:check': {
    little: ['{who} says it goes in this order. Is that right?', 'Is {who} right about the order?'],
    middle: ['{who} says this is the right order. Is that right?', 'Is the order that {who} says right?'],
    big: ['{who} is sure about the order. Is that right?', 'Listen to the order {who} says. Is that right?'],
    school: ['{who} explains the order like that. Is that right?', 'Is the order right, the way {who} says it?'],
  },
  // Laying the table at home (N6 predict, N9 apply, S3 do and check, S4 recognize).
  'N6:predict': {
    little: ['How many {things} do we need?', 'How many {things} will we need?'],
    middle: ['Have a think. How many {things} do we need?', 'Before we get them: how many {things} do we need?'],
    big: ['Before we get them, think: how many {things} do we need?', 'How many {things} will we need, do you think?'],
    school: ['Think ahead before we get them: how many {things} will we need?', 'Before anybody gets them: how many {things} will we need?'],
  },
  'N9-more:apply': {
    little: ['One more is here. How many do we need now?', 'One more came. How many {things} do we need now?'],
    middle: ['One more has come. How many {things} do we need now?', 'Now one more is here. How many {things} do we need?'],
    big: ['One more has come along. How many {things} do we need now?', 'There is one more of us now. How many {things} do we need?'],
    school: ['One more person has come along. How many {things} do we need now?', 'Now we are one more than before. How many {things} do we need?'],
  },
  'S3:do': {
    little: ['Put the {things} on the right.', 'The {things} go on the right.'],
    middle: ['Can you put the {things} on the right?', 'Put the {things} down on the right side, please.'],
    big: ['Can you put the {things} down on the right side?', 'The {things} belong on the right. Can you put them there?'],
    school: ['The {things} belong on the right side. Can you put them there?', 'Can you put the {things} down on the right side, as you see it?'],
  },
  'S3:check': {
    little: ['{who} says they are all on the right. Is that true?', '{who} thinks they are all on the right. Is that true?'],
    middle: ['{who} says all the {things} are on the right. Is that true?', '{who} thinks all the {things} are on the right. Is that true?'],
    big: ['{who} put the {things} down and says they are all on the right. Is that true?', '{who} is sure all the {things} are on the right. Is that true?'],
    school: ['{who} put the {things} down and says they are all on the right. Is that true?', '{who} is sure that all the {things} are on the right side. Is that true?'],
  },
  'S4:recognize': {
    little: ['What is {place}?', 'Show me something {place}.'],
    middle: ['What is {place} here?', 'Can you find something {place}?'],
    big: ['Look closely. Which of these things is {place}?', 'Can you find something here that is {place}?'],
    school: ['Look at the shapes closely. Which thing is {place}?', 'Which of these things is {place}? Look at the shape.'],
  },
  // Shapes and solids in the jumping room (S4 check, G8 recognize, predict and check).
  'S4:check': {
    little: ['{who} says so. Is that right?', 'Is {who} right?'],
    middle: ['{who} says what shape it is. Is that right?', 'Is {who} right about the shape?'],
    big: ['{who} is sure about the shape. Is that right?', 'Look at the shape. Is {who} right?'],
    school: ['{who} is sure what shape this is. Is that right?', 'Look at the shape closely. Is {who} right?'],
  },
  'S5:do': {
    little: ['Put the pieces in the shape.', 'Will you put the pieces in?'],
    middle: ['Will you put the pieces in so the shape is full?', 'Put the pieces in the shape.'],
    big: ['Will you fit the pieces together so the shape is full?', 'Put the pieces in so there is no gap.'],
    school: ['Will you fit the pieces together so the shape is filled up?', 'Can you fill the shape with these pieces?'],
  },
  'S5:check': {
    little: ['{who} says so. Is that right?', 'Is {who} right?'],
    middle: ['{who} says the pieces fit together. Is that right?', 'Is {who} right about the pieces?'],
    big: ['{who} is sure about the pieces. Is that right?', 'Look at the shape. Is {who} right?'],
    school: ['{who} is sure about how the pieces fit. Is that right?', 'Look at the shape closely. Is {who} right?'],
  },
  // G4 counting backwards: somebody counts down and stops.
  'G4:do': {
    little: ['Ten, nine, eight … What comes next?', 'We count backwards. What comes next?'],
    middle: ['We count backwards. What comes next?', 'Backwards: ten, nine, eight … And then?'],
    big: ['We count backwards from {n}. What comes next?', 'Counting backwards, what comes after that?'],
    school: ['We count backwards from {n}. Which number comes next?', 'Counting backwards: which number comes next?'],
  },
  // G2 pairs that make ten: a ten frame, partly filled.
  'G2:recognize': {
    little: ['{m} are in. How many more to make ten?', 'How many more to make ten?'],
    middle: ['{m} are in. How many more to make ten?', 'There is room for ten. {m} are in. How many more?'],
    big: ['{m} {things} are in. How many more to make ten?', 'Ten fit in, {m} are in. How many more to make ten?'],
    school: ['{m} {things} are in. How many more to make ten?', 'Ten fit in, and {m} are in. How many more to make ten?'],
  },
  // G5, G6, G14 to G16: groups of two (the boat hire at the pond), equal groups, pairs and what is left over.
  'G15:predict': {
    little: ['{n} {things}, two in each group. How many groups?', 'Two in each group. How many groups are there?'],
    middle: ['{n} {things}, two in each group. How many groups are there?', 'Two go in each group. How many groups for {n} {things}?'],
    big: ['There are {n} {things}, two in each group. How many groups are there?', 'Two in each group. How many groups do {n} {things} make?'],
    school: ['There are {n} {things}, and exactly two go in each group. How many groups are there?', 'Two in each group. How many groups do {n} {things} make?'],
  },
  'G15:check': {
    little: ['{who} says how many groups, two in each. Is that right?', 'Two in each group. How many groups? Is {who} right?'],
    middle: ['{who} says how many groups there are, two in each. Is that right?', 'Two in each group. Is {who} right about how many groups?'],
    big: ['Two go in each group. Is {who} right about how many groups there are?', '{who} says how many groups {n} {things} make, two in each. Is that right?'],
    school: ['Exactly two go in each group. Is {who} right about how many groups there are?', '{who} says how many groups there are, two in each. Is that right?'],
  },
  'G14:recognize': {
    little: ['Are there as many in each group?', 'As many in each group?'],
    middle: ['Are there as many {things} in each group?', 'Look at the groups. Are there as many in each?'],
    big: ['Look at the groups. Are there as many {things} in each?', 'Are there as many {things} in every group?'],
    school: ['Look closely. Are there as many {things} in every group?', 'Are there as many {things} in each group?'],
  },
  'G5:recognize': {
    little: ['They are in twos. How many pairs?', 'How many pairs are there?'],
    middle: ['They are in twos. How many pairs are there?', 'How many pairs are there now?'],
    big: ['The {things} are in twos. How many pairs are there?', 'Look at the twos. How many pairs are there?'],
    school: ['The {n} {things} are in twos. How many pairs are there?', 'Look at the twos. How many pairs are there?'],
  },
  'G6:predict': {
    little: ['Does each one have a partner?', 'A partner for each one?'],
    middle: ['Does each one have a partner?', 'Will each one find a partner?'],
    big: ['There are {n} {things}. Does each one have a partner?', 'Will each one find a partner?'],
    school: ['There are {n} {things}. Will each one find a partner?', 'Does each of the {n} {things} have a partner?'],
  },
  'G16:predict': {
    little: ['Two in each group. How many are left over?', 'How many are left over, two in each group?'],
    middle: ['Two in each group. How many {things} are left over?', '{n} {things}, two in each group. How many are left over?'],
    big: ['{n} {things}, two in each group. How many are left over?', 'Two in each group. How many {things} are left over?'],
    school: ['There are {n} {things}, two in each group. How many are left over?', 'Two in each group. How many of the {n} {things} are left over?'],
  },
  // G10 money: little heaps of coins up to ten.
  'G10:predict': {
    little: ['We need {n} euros. Which money is right?', 'Which money is {n} euros?'],
    middle: ['We need {n} euros. Which money is right?', 'Which heap is exactly {n} euros?'],
    big: ['It costs {n} euros. Which heap is exactly right?', 'Which money is exactly {n} euros?'],
    school: ['It costs {n} euros. Which heap is exactly {n} euros?', 'Which money do we give for {n} euros?'],
  },
  'G10:recognize': {
    little: ['How much money is this?', 'How much money is here?'],
    middle: ['How much money is this?', 'Look at these coins. How much money is it?'],
    big: ['Look at these coins. How much money is it?', 'How much money is in this heap?'],
    school: ['Look at the coins and notes. How much money is it?', 'How much money is in this heap?'],
  },
  // G12 tally chart: lines bundled in fives.
  'G12:recognize': {
    little: ['Look at the lines. How many are there?', 'How many lines are there?'],
    middle: ['Look at the lines. How many are there?', 'How many lines are on the chart?'],
    big: ['Read the lines. How many {things} is that?', 'How many lines are there?'],
    school: ['Read the lines in fives. How many {things} is that?', 'How many lines are on the chart?'],
  },
  'G12:check': {
    little: ['{who} reads the lines. Is that right?', 'Is {who} right about the lines?'],
    middle: ['{who} reads the lines. Is that right?', 'Is {who} right about the lines?'],
    big: ['{who} has read the lines. Is that right?', 'Did {who} read the lines right?'],
    school: ['{who} has read the tally. Is that right?', 'Did {who} read the lines in fives right?'],
  },
  'G8:predict': {
    little: ['Will it roll down?', 'Does it roll?'],
    middle: ['Will this block roll down the slope?', 'Look at the block. Will it roll?'],
    big: ['Look at its shape. Will this block roll down the slope?', 'Will this block roll down, do you think?'],
    school: ['Look at the shape of the block. Will it roll down the slope?', 'Will this block roll down the slope or stay put?'],
  },
  'G8:recognize': {
    little: ['Which one can hold a block?', 'Which one can we put a block on?'],
    middle: ['Which block can we put another block on?', 'On which block will a block stay on top?'],
    big: ['Look at the shapes. Which block can we put another block on?', 'On which block will another block stay on top?'],
    school: ['Look at the shapes closely. Which block can we put another block on?', 'On which of these blocks will another block stay on top?'],
  },
  'G8:check': {
    little: ['{who} says so. Is that right?', 'Is {who} right?'],
    middle: ['{who} says a block stays on top. Is that right?', 'Is {who} right about the tower?'],
    big: ['{who} is sure a block stays on top there. Is that right?', 'Look at the shape. Is {who} right?'],
    school: ['{who} is sure another block will stay on top there. Is that right?', 'Look at the shape of the block. Is {who} right?'],
  },
  // Tidying up the bedroom (P1 recognize, S1 do and recognize, S6 predict).
  'P1:recognize': {
    little: ['Where does this go?', 'Which ones does it go with?'],
    middle: ['Where does this one belong?', 'Which {things} does this go with?'],
    big: ['Look closely. Which {things} does this belong with?', 'Where does this one belong, do you think?'],
    school: ['Look at what it is. Which {things} does it belong with?', 'Which {things} does this one belong with?'],
  },
  // Which box does this go into (P1 apply): the treehouse.
  'P1:apply': {
    little: ['Which box is this for?', 'Where does this go?'],
    middle: ['Which box does this go into?', 'Here is another one. Which box is it for?'],
    big: ['Look at what it is. Which box does it go into?', 'Which box does this one belong in?'],
    school: ['Look at what it is. Which of the boxes does it go into?', 'Which box does this one belong in, do you think?'],
  },
  'S1:do': {
    little: ['Put it {place}.', 'Can you put it {place}?'],
    middle: ['Can you put it {place}, please?', 'Put it {place}, please.'],
    big: ['It belongs {place}. Can you put it there?', 'Can you put it {place} for us?'],
    school: ['It belongs {place}. Can you put it exactly there?', 'Can you put it exactly {place}?'],
  },
  'S1:recognize': {
    little: ['Where is {figure}?', 'Can you find {figure}?'],
    middle: ['Where is {figure} hiding?', 'Do you know where {figure} is? Show me.'],
    big: ['Where could {figure} be hiding? Show me.', 'Do you know where {figure} is hiding?'],
    school: ['Look closely. Where is {figure} hiding?', 'Where could {figure} have hidden? Show me.'],
  },
  'S6:predict': {
    little: ['If we turn it, will it fit?', 'We turn it. Will it fit then?'],
    middle: ['Will it fit if we turn it round?', 'What if we turn it? Will it fit then?'],
    big: ['Look at the shape. Will it fit if we turn it?', 'If we turn it round, will it fit then?'],
    school: ['Look at the shape closely. Will it fit once we turn it?', 'If we turn it, will it fit into the hole?'],
  },
  // The staircase to the platform in the jumping room (M2 do and recognize, M1 check).
  'M2:do': {
    little: ['Put them in a row, from small to big.', 'Line them up, small to big.'],
    middle: ['Put the {things} in a row, from small to big.', 'Line up the {things} from the smallest to the biggest.'],
    big: ['Line up the {things} by size, from the smallest to the biggest.', 'Put the {things} in a row, from the smallest to the biggest.'],
    school: ['Put all the {things} in order by size, from the smallest to the biggest.', 'Line up the {things} by size, starting with the smallest.'],
  },
  'M2:recognize': {
    little: ['Which one comes next?', 'Which one goes here?'],
    middle: ['Which one comes next in the row?', 'Look at the row. Which one goes here?'],
    big: ['Look at the row closely. Which one comes next?', 'From small to big: which one goes here?'],
    school: ['The row goes from small to big. Which one comes next?', 'Look at the row. Which one belongs in this place?'],
  },
  'M1:check': {
    little: ['{who} says so. Is that right?', 'Is {who} right?'],
    middle: ['{who} says this one is longer. Is that right?', 'Is {who} right about which one is longer?'],
    big: ['{who} looks at both and says: this one is longer. Is that right?', '{who} is sure this one is longer. Is that right?'],
    school: ['{who} compares both and says: this one is longer. Is that right?', '{who} claims this one is the longer one. Is that right?'],
  },
  // Across the meadow (N1 fewer check).
  'N1-fewer:check': {
    little: ['{who} says there are fewer here. Is that right?', '{who} thinks there are fewer here. Is that right?'],
    middle: ['{who} says there are fewer here. Is that right?', '{who} points here and says there are fewer here. Is that right?'],
    big: ['{who} points at one side and says there are fewer here. Is that right?', '{who} is sure there are fewer here. Is that right?'],
    school: ['{who} claims there are fewer on this side. Is that right?', '{who} points at one side and says there are fewer. Is that right?'],
  },
  // Over the ditch (N1 more check, M1 do, M2 check, N6 check).
  'N1-more:check': {
    little: ['{who} says there are more here. Is that right?', '{who} thinks there are more here. Is that right?'],
    middle: ['{who} says there are more here. Is that right?', '{who} points here and says there are more here. Is that right?'],
    big: ['{who} points at one side and says there are more here. Is that right?', '{who} is sure there are more here. Is that right?'],
    school: ['{who} claims there are more on this side. Is that right?', '{who} points at one side and says there are more. Is that right?'],
  },
  'M1:do': {
    little: ['Push them to one end.', 'Line them up at one end.'],
    middle: ['Push them to one end. Then we can see which one is longer.', 'Line them up at one end. Which is longer?'],
    big: ['Push the {things} to one end to see which is longer.', 'Line up the {things} at one end. Which one is longer?'],
    school: ['Push the {things} so they line up at one end, so we can tell which is longer.', 'Line up the {things} at one end, then we can see which is longer.'],
  },
  'M2:check': {
    little: ['{who} made a row. Is the row right?', '{who} is done. Is the row right?'],
    middle: ['{who} put them in order. Is the row right?', '{who} says: my row is in order. Is that right?'],
    big: ['{who} put the {things} in order by length. Is the row right?', '{who} is sure the row is in order. Is that right?'],
    school: ['{who} claims the {things} lie from shortest to longest. Is that right?', '{who} put the {things} in order. Is the row without a mistake?'],
  },
  'N6:check': {
    little: ['{who} says there are {n}. Is that right?', '{who} counted and got {n}. Is that right?'],
    middle: ['{who} counted and got {n}. Is that right?', '{who} says that makes {n} {things}. Is that right?'],
    big: ['{who} counted the {things} and says: {n}. Is that right?', '{who} is done counting and says: {n} {things}. Is that right?'],
    school: ['{who} counted the {things} and got {n}. Is that right?', '{who} claims there are exactly {n} {things}. Is that right?'],
  },
  'G13:predict': {
    little: ['Can {things} come out?', 'Could {things} come out?'],
    middle: ['Look inside. Can {things} come out?', 'Can {things} come out now?'],
    big: ['Look at what is inside. Can {things} come out?', 'Is it possible that {things} come out?'],
    school: ['Look at everything inside. Is it possible that {things} come out?', 'Can {things} come out at all?'],
  },
};
