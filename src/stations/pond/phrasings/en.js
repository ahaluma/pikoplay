// The pond's own wording of its questions, in English (see ../phrasings.js for the rules).
export default {
  // Counting and the number card: the shared wording says "each one" and "these"; the pond names the ducks.
  'N4:do': {
    little: ['Count each duck once.', 'Count every duck once.'],
    middle: ["Count each of the ducks once. I'll count with you.", 'Count all the ducks with me, each one once.'],
    big: ["Count the ducks, each one just once. I'll count with you.", "You count the ducks, each one only once. I'll count along with you."],
    school: ["Count each of the ducks exactly once, none twice. I'll count with you.", "Count the ducks one after another, each exactly once. I'll count along with you."],
  },
  // Which of Piko's three little bags of bread fits the ducks (one piece for each, said in the lead-in)?
  'N6:apply': {
    little: ['Which bag fits the ducks?', 'Look at the ducks. Which bag fits?'],
    middle: ['Which bag of bread fits the ducks?', 'Look at the ducks. Which bag is just right?'],
    big: ['Look at the ducks and the bags. Which bag fits them?', 'Which bag has just enough bread for the ducks?'],
    school: ['Which bag holds just the right amount for these ducks?', 'Look at the ducks. Which bag of bread matches them exactly?'],
  },
  // How many ducks: the guest is about to fetch the bread, one piece for each duck (said in the lead-in).
  'N6:recognize': {
    little: ['How many ducks are on the pond?', 'How many ducks want bread?'],
    middle: ['How many ducks are on the pond?', 'How many ducks are waiting for bread?'],
    big: ['How many ducks are waiting for bread?', 'How many ducks are there on the pond?'],
    school: ['How many ducks are waiting for bread on the pond?', 'How many ducks are there? Then we know how much bread to get.'],
  },
  // Bread for the ducks on the water (not friends who are coming).
  'N5:apply': {
    little: ['There are {n} ducks. Put out a piece for each one.', 'Every duck wants a piece of bread. Put out enough for them.'],
    middle: ['There are {n} ducks. Put out one piece of bread for each.', 'Every duck should get one piece. Put out the bread for them.'],
    big: ['{n} ducks are waiting, and each wants one piece. Put out the bread.', 'Every duck on the pond should get one piece. Put out just enough.'],
    school: ['{n} ducks are hungry. Put out exactly one piece of bread for each.', 'Every duck should get exactly one piece. Put out just enough bread.'],
  },
  // The bread lies on the board; nobody has given it to the ducks yet.
  'N5:check': {
    little: ['{who} says there are {n} {things}. Is that right?', '{who} put out {n} {things}. Is that right?'],
    middle: ['{who} says there are {n} {things} for {figure}. Is that right?', '{who} has put out {n} {things}. Is that right?'],
    big: ['{who} has put out some bread and says: {n} {things}. Is that right?', '{who} thinks there are {n} {things} for {figure} now. Is that right?'],
    school: ['{who} put the bread out and says: exactly {n} {things}. Is that right?', '{who} claims there are exactly {n} {things} for {figure}. Is that right?'],
  },
  // One piece for each duck: how many pieces do we need? The number that is said goes on the board.
  // A duck lands before the feeding: one more piece is needed.
  'N9-more:apply': {
    little: ['Here comes one more duck. How many pieces do we need now?', 'One more duck came. How many pieces do we need?'],
    middle: ['One more duck is here. How many pieces do we need now?', 'Now there is one more duck. How many pieces do we need?'],
    big: ['One more duck has landed. How many pieces of bread do we need now?', 'There is one more duck on the pond. How many pieces do we need?'],
    school: ['One more duck has landed on the pond. How many pieces of bread do we need now?', 'Now there is one more duck than before. How many pieces do we need?'],
  },
  'N8-same:apply': {
    little: ['Each duck gets one piece. How many pieces do we need?', 'Every duck gets a piece. How many pieces is that?'],
    middle: ['Each duck gets exactly one piece. How many pieces do we need?', 'One piece for every duck. How many pieces is that?'],
    big: ['Each duck on the pond should get one piece. How many pieces do we need?', 'One piece of bread for every duck. How many pieces is that?'],
    school: ['Every duck should get exactly one piece of bread. How many pieces do we need?', 'Exactly one piece for each duck on the pond. How many pieces is that?'],
  },
  // Somebody put bread out and says it is enough.
  'N8-same:check': {
    little: ['{who} says: that is enough bread. Is that right?', '{who} thinks the bread is enough. Is that right?'],
    middle: ['{who} says the bread is enough for the ducks. Is that right?', '{who} thinks there is enough bread for all. Is that right?'],
    big: ['{who} looks at the board and says: that is enough bread. Is that right?', '{who} is sure the bread is enough for all the ducks. Is that right?'],
    school: ['{who} claims the bread on the board is enough for all ducks. Is that right?', '{who} says there is enough bread for all the ducks. Is that right?'],
  },
  // Some ducks just dived (one or two for the youngest): how many dived? Asked straight out, with dot cards.
  'N2:recognize': {
    little: ['Splash! How many ducks dived? We wait for them.', 'Some ducks are under the water. How many are there?', 'Look, they dived! How many ducks went down?'],
    middle: ['Some ducks dived. How many do we wait for?', 'Splash! How many ducks are under the water?', 'How many ducks dived just now? We wait until they are back.'],
    big: ['Some ducks dived for crumbs. How many dived?', 'Splash, down they go! How many ducks are under the water?', 'We wait until they are all back up. How many dived?'],
    school: ['Some ducks are under the water now. How many dived?', 'Splash, a few ducks went down for crumbs. How many do we wait for?', 'You saw them dive just now. How many ducks was that?'],
  },
  // Somebody says how many dived.
  'N2:check': {
    little: ['{who} says: {n} dived. Is that right?', '{who} thinks {n} dived. Is that right?'],
    middle: ['{who} says: {n} ducks dived. Is that right?', '{who} thinks {n} are under the water. Is that right?'],
    big: ['{who} watched them dive and says {n} went down. Is that right?', '{who} is sure {n} ducks dived for crumbs. Is that right?'],
    school: ['{who} saw them dive and says: exactly {n} ducks. Is that right?', '{who} claims {n} dived for crumbs. Is that right?'],
  },
  // The ones on top are visible; how many are under the water?
  'N15:predict': {
    little: ['There are {n} ducks. {m} are on top. How many are we waiting for?', 'There were {n} ducks. {m} are still here. How many dived?'],
    middle: ['There are {n} ducks, and {m} are swimming on top. How many are we still waiting for?', '{n} ducks in all, {m} on top. How many are under the water?'],
    big: ['There were {n} ducks, and {m} are still on top. How many are we still waiting for?', '{n} ducks in all, but only {m} swim on top. How many dived?'],
    school: ['{n} ducks were there, and {m} stayed on top. How many are we still waiting for?', 'Of {n} ducks, {m} are still swimming on top. How many are under the water?'],
  },
  // The ones under the water still count: how many are there in all?
  'N7:predict': {
    little: ['Soon they all come back up and get crumbs. How many ducks will there be?', 'Soon all the ducks are back on top. How many will there be then?'],
    middle: ['When they all come back up, they get crumbs. How many ducks will there be?', 'Soon the ducks come up for crumbs. How many will there be in all?'],
    big: ['In a moment they come up again, and then they get crumbs. How many ducks will there be?', 'Think of the ones under the water too. How many ducks want crumbs in all?'],
    school: ['Some are under the water. When all are back up, they get crumbs. How many ducks will there be?', 'Count the ones under the water too. How many ducks want crumbs in all?'],
  },
  // A claim about all the ducks while some are under the water.
  'N7:check': {
    little: ['{who} says there are only {n} ducks now. Is that right?', '{who} thinks there are {n} ducks now. Is that right?'],
    middle: ['{who} says: now there are only {n} ducks. Is that right?', '{who} thinks there are {n} ducks in all now. Is that right?'],
    big: ['{who} looks at the water and says: now there are {n} ducks. Is that right?', '{who} is sure there are {n} ducks in all now. Is that right?'],
    school: ['{who} claims the pond has {n} ducks now. Is that right?', '{who} says there are {n} ducks in all, with the ones under the water. Is that right?'],
  },
  // Ducks land or fly away (from five), told as it happens at the pond, not as a sum.
  'N16:apply': {
    little: ['There were {m} ducks. {k} more landed. How many are there now?', 'Splash, here come {k} more! How many ducks are there now?', '{k} more came for bread. How many ducks are there now?'],
    middle: ['We had {m} ducks, and {k} more just landed. How many are there now?', 'Look, {k} more landed next to the {m}. How many now?', '{k} more came for the bread. How many ducks are there now?'],
    big: ['There were {m} ducks, and {k} more just landed. How many are there now?', '{k} more smelled the bread and joined the {m}. How many now?', 'We had {m} ducks. Now {k} more are here too. How many ducks is that?'],
    school: ['There were {m} ducks on the pond, and {k} more just landed. How many are there now?', '{k} more joined the {m} ducks that were already here. How many ducks is that now?', 'We had {m} ducks, and {k} more came for our bread. How many ducks are there now?'],
  },
  'N16:check': {
    little: ['{k} more ducks landed. {who} says there are {n} now. Is that right?', '{k} more ducks came. {who} says {n} now. Is that right?'],
    middle: ['{k} more just landed. {who} says there are {n} ducks now. Is that right?', 'With {k} more, {who} says there are {n}. Is that right?'],
    big: ['There were {m}, and {k} more landed. {who} says: now there are {n}. Is that right?', 'With {k} more here, {who} says there are {n} ducks. Is that right?'],
    school: ['There were {m} ducks, then {k} more landed. {who} says there are {n} now. Is that right?', 'With the {k} more that just landed, {who} says there are {n}. Is that right?'],
  },
  'N17:apply': {
    little: ['{k} ducks flew away. How many are left?', 'There were {n} ducks. {k} flew off. How many are left?', 'Bye, ducks! How many are left?'],
    middle: ['{k} just flew away. How many ducks are left?', 'We had {n} ducks, and {k} flew off. How many are left?', '{k} had enough and flew away. How many are left?'],
    big: ['There were {n} ducks, and {k} just flew away. How many are left?', '{k} had enough bread and flew off. How many ducks are left?', 'We had {n} ducks. {k} flew away. How many are left now?'],
    school: ['There were {n} ducks on the pond, and {k} just flew away. How many are left?', '{k} of our {n} ducks had enough and flew off. How many are left?', 'Of the {n} ducks, {k} flew away full. How many are left on the water?'],
  },
  'N17:check': {
    little: ['{k} ducks flew away. {who} says {m} are left. Is that right?', '{who} says {m} ducks are left. Is that right?'],
    middle: ['{k} flew off. {who} says {m} ducks are left. Is that right?', '{who} looks and says: {m} are left. Is that right?'],
    big: ['There were {n}, and {k} flew away. {who} says {m} are left. Is that right?', '{who} is sure {m} ducks are left now. Is that right?'],
    school: ['{k} of the {n} ducks flew off. {who} says {m} are left. Is that right?', '{who} looks at the pond and says {m} are left. Is that right?'],
  },
  // One duck lands or flies away (one more, one fewer); two or more are N16 and N17 above.
  'N9-more:recognize': {
    little: ['There were {n} ducks. One more landed. How many are there now?', 'Splash, here comes one more! How many ducks are there now?'],
    middle: ['We had {n} ducks, and one more just landed. How many are there now?', 'One more came for the bread. How many ducks are there now?'],
    big: ['There were {n} ducks, and one more just landed. How many are there now?', 'One more smelled the bread and joined the {n}. How many now?'],
    school: ['There were {n} ducks on the pond, and one more just landed. How many are there now?', 'One more joined the {n} ducks that were already here. How many ducks is that now?'],
  },
  'N9-fewer:recognize': {
    little: ['There were {n} ducks. One flew away. How many are there now?', 'Bye, duck! How many ducks are there now?'],
    middle: ['We had {n} ducks, and one flew off. How many are there now?', 'One duck had enough and flew away. How many are there now?'],
    big: ['There were {n} ducks, and one just flew away. How many are there now?', 'One duck had enough bread and flew off. How many ducks are there now?'],
    school: ['There were {n} ducks on the pond, and one just flew away. How many are there now?', 'One of our {n} ducks had enough and flew off. How many ducks are there now?'],
  },
};
