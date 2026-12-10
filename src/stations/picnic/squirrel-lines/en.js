// What the friends say with the squirrels at the picnic, in English (docs/languages.md). The squirrels are new
// (plans/fehlende-faehigkeiten-bericht.md), so there is no Eulentour line to take over. The same keys as
// squirrel-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only
// when there is one), 'p' the player's character (it only asks).
const NUMBER = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = (t) => String(t).charAt(0).toUpperCase() + String(t).slice(1);
const nuts = (n) => (n === 1 ? 'one nut' : `${NUMBER[n]} nuts`);

export default {
  // The words the shared questions fill in (src/play/visit.js, fill).
  words: { things: 'nuts', singular: { nuts: '1 nut' } },
  numberSay: (n) => `${cap(NUMBER[n])}.`,

  // ---------- Arriving: the picnic is over, a bag of nuts is left
  arrive: [
    [['a', 'What a lovely picnic that was.'], ['p', 'Is there anything left?'], ['b?', 'Only a bag of nuts.']],
    [['a', "I'm full."], ['p', 'What is in the little bag?'], ['a', 'Nuts. Nobody wanted them.']],
  ],
  squirrelsCome: ['Look, two squirrels are coming down the tree.', 'Shh, two squirrels are climbing down the tree.'],
  collecting: ['They are collecting nuts for the winter.', 'They need nuts for the winter.'],
  rule: ['We can give them our nuts. The squirrel with fewer nuts gets the next one.', 'The squirrel with fewer nuts gets a nut from our bag. That is fair.'],
  whoGets: ['Who gets the nut?', 'Which one gets the nut?'],
  // ---------- Which one has fewer (N8 fewer)?
  pickSay: ['This one.', 'That one.'],
  claimFewer: ['This one has fewer, its pile is so small.', 'Look, this little pile. This one has fewer.'],
  rightSay: (yes) => (yes ? "Yes, that's right." : "I don't think that's right."),
  giveNut: ['Here you are, a nut for you.', 'This nut is for you.'],
  crossOther: ['Oh, the other one looks cross.', 'Uh-oh, the other squirrel is grumbling.'],
  takeBack: ["I'll take the nut back for now.", "Then the nut goes back in the bag for now."],
  oopsSmall: ['Oh, I only looked at how small the pile is.', 'Oops, the little pile fooled me.'],
  // Levels down
  hintFar: ['The nuts lie so far apart.', 'So many nuts, all over the place.'],
  hintCount: ['Now I do not know how many there are.', 'How many are there, anyway?'],
  lineUp: (n) => (n === 1 ? "I'll put one in a row." : `I'll put ${NUMBER[n]} in a row.`),
  stillThere: ['There is still a nut lying there!', 'Oh, there are more.'],
  notThatMany: ['Oh, there are not that many.', 'Hm, I have run out of nuts.'],
  nutsSay: (n) => `${cap(nuts(n))}.`,
  otherOne: ['And how many does this one have?', 'And this one?'],
  andThisOne: (n) => [`And this one has ${nuts(n)}.`, `This one has ${nuts(n)}.`],
  sideBySide: ["I'll lay the nuts side by side.", 'Let me put the nuts next to each other.'],
  leftOver: (k) => (k === 1 ? 'One nut is left over here. That squirrel has fewer.' : `${cap(NUMBER[k])} nuts are left over here. That squirrel has fewer.`),
  // Piko brings it together.
  compare: (a, b) => `This one had ${nuts(a)}, that one ${nuts(b)}. ${cap(NUMBER[a])} is fewer.`,
  oneMore: ['It still has fewer. Here is another one.', 'Still fewer. One more for you.'],
  result: (n) => `Now both have ${nuts(n)}.`,
  carry: ['They carry their nuts up the tree.', 'Off they go, up the tree with their nuts.'],
  // ---------- Going on
  goodbye: [
    [['a', 'Bye, squirrels!'], ['p', 'Where are we going now?'], ['a', "Let's go on."]],
    [['a', 'Now they have nuts for the winter.'], ['p', 'Shall we go on?'], ['b?', 'Yes, come on.']],
  ],
};
