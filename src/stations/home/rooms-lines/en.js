// On the way through the house (src/stations/home/rooms.js): arriving in the kids' room, going on to another
// room, a drink in the kitchen. From the English of Eulentour's home where there is a line
// (js/stationen/zuhause/saetze.en.js: a.ab.A2, a.ab.B2); the rest written directly in English. The same keys as
// rooms-lines/de.js. Conversations are lists of turns [who, line]: 'a' a friend, 'b' another friend ('b?' only
// when there is one), 'p' the player's character (it only asks). It is the player's house.
export default {
  // Arriving: every visit starts in the kids' room.
  arrive: [
    [['a', 'I love your room.'], ['b?', 'Ooh, the tent! I want to go in there later.']],
    [['a', 'Here we are.'], ['b?', 'Your room is my favourite.']],
    [['a', 'Hello, room!'], ['b?', 'Look, the big map above the bed.']],
  ],
  // On to the room we play in today.
  toKitchen: [
    [['p', 'Shall we go to the kitchen?'], ['a', "Yes, let's."]],
    [['p', 'Are you coming to the kitchen?'], ['a', 'Sure.']],
  ],
  toDining: [
    [['p', 'Shall we go to the dining room?'], ['a', "Yes, let's."]],
    [['p', 'Are you coming to the dining room?'], ['a', "Sure, we're coming."]],
  ],
  toJumping: [
    [['p', 'Shall we go to the jumping room?'], ['a', 'Oh yes!']],
    [['p', 'Do you want to go to the jumping room?'], ['a', 'Hooray, the jumping room!']],
  ],
  // After playing in the kids' room we go to the kitchen (Eulentour a.ab.A2).
  hungry: [
    [['a', "Now I'm hungry."], ['p', 'Shall we go to the kitchen?'], ['b', "Yes, let's."]],
    [['a', "I'm thirsty."], ['p', 'Do you want to go to the kitchen?'], ['b?', 'Good idea.']],
  ],
  // Whoever's turn it is gets the juice from the fridge.
  juice: ["I'll get us some juice.", "Let's see what's in the fridge."],
  juiceMine: [
    [['p', 'Shall I get us some juice?'], ['a', 'Oh yes.']],
    [['p', 'Would you like something to drink?'], ['a', 'Yes, please.']],
  ],
  here: ["Here's some juice.", 'Here, for all of us.'],
  yum: ['Mmm, yummy.', "That's better."],
  // Without the question about going out (a thorough run, tests).
  moveOn: [
    [['p', 'Shall we go out again?'], ['a', "Yes. Let's go back to the crossroads."]],
    [['p', 'Where are we going now?'], ['a', 'Out again, to the crossroads.']],
  ],
};
