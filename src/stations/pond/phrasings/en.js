// The pond's own wording of its questions, in English (see ../phrasings.js for the rules).
export default {
  // How many ducks: the guest is about to fetch the bread, one piece for each duck (said in the lead-in).
  'N6:recognize': {
    little: ['How many ducks are on the pond?', 'How many ducks want bread?'],
    middle: ['How many ducks are on the pond?', 'How many ducks are waiting for bread?'],
    big: ['How many ducks are waiting for bread?', 'How many ducks are there on the pond?'],
    school: ['How many ducks are waiting for bread on the pond?', 'How many ducks are there? Then we know how much bread to get.'],
  },
  'N8-same:apply': {
    little: ['Every duck should get one piece of bread. Put one out for each.', 'One piece for every duck. Put the bread on the board.'],
    middle: ['Every duck should get one piece of bread. Put one out for each.', "We're feeding the ducks, one piece each. Will you put the bread on the board?"],
    big: ['Put enough pieces on the board for every duck to get one.', "We're feeding the ducks, exactly one piece each. Will you put the bread on the board?"],
    school: ['Put just enough pieces on the board for every duck to get exactly one.', 'Every duck should get exactly one piece, or they start fighting. Will you put the bread on the board?'],
  },
  // Counting the ducks together, when the bread did not fit (level 2).
  'N4:do': {
    little: ["Shall we count the ducks together, each one once? I'll count along.", "Count the ducks, each one only once. I'll count along."],
    middle: ["Shall we count the ducks together, each one once? I'll count along.", "Count the ducks, each one only once. I'll count along."],
    big: ["Shall we count the ducks together, each one once? I'll count along.", "Count the ducks, each one only once, and I'll count along."],
    school: ["Count the ducks one after the other, each exactly once. I'll count along.", "Shall we count the ducks together? Each exactly once, I'll count along."],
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
