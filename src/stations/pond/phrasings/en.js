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
  // A claim about all the ducks while some are under the water.
  'N7:check': {
    little: ['{who} says there are only {n} ducks now. Is that right?', '{who} thinks there are {n} ducks now. Is that right?'],
    middle: ['{who} says: now there are only {n} ducks. Is that right?', '{who} thinks there are {n} ducks in all now. Is that right?'],
    big: ['{who} looks at the water and says: now there are {n} ducks. Is that right?', '{who} is sure there are {n} ducks in all now. Is that right?'],
    school: ['{who} claims the pond has {n} ducks now. Is that right?', '{who} says there are {n} ducks in all, with the ones under the water. Is that right?'],
  },
  // The ones under the water still count: how many ducks get bread when they are all up?
  'N7:predict': {
    little: ['Soon they all come back up and get bread. How many ducks will there be?', 'Soon all the ducks are back on top. How many will there be then?'],
    middle: ['When they all come back up, they get bread. How many ducks will there be?', 'Soon the ducks come up for the bread. How many will there be in all?'],
    big: ['In a moment they come up again, and then they get bread. How many ducks will there be?', 'Think of the ones under the water too. How many ducks want bread in all?'],
    school: ['Some are under the water. When all are back up, they get bread. How many ducks will there be?', 'Count the ones under the water too. How many ducks want bread in all?'],
  },
  // Two ducks share the crumbs (share-crumbs.js): both, not "us all".
  'N12:do': {
    little: ['Share the crumbs, so both ducks get the same number.', 'Give both ducks the same number of crumbs.'],
    middle: ['Share out the crumbs, the same number for both ducks.', 'Can you share out the crumbs? Both ducks should get the same number.'],
    big: ['Share out the crumbs so both ducks get the same number.', 'Can you share them out? Both ducks should get the same number.'],
    school: ['Share out the crumbs fairly, so both ducks get the same number.', 'Can you share the crumbs so the two ducks get the same number?'],
  },
  'N12:check': {
    little: ['{who} says both ducks have the same number now. Is that right?', '{who} thinks both heaps have the same number. Is that right?'],
    middle: ['{who} says both ducks got the same number. Is that right?', '{who} thinks both heaps have the same number now. Is that right?'],
    big: ['{who} looks at the heaps and says: both have the same number. Is that right?', '{who} is sure both ducks got the same number. Is that right?'],
    school: ['{who} claims the two heaps have the same number of crumbs. Is that right?', '{who} says both ducks got the same number of crumbs. Is that right?'],
  },
};
