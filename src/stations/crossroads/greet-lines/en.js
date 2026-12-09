// The changing greetings, in English. From Eulentour's greeting riddle (js/skript/raetsel-saetze.en.js:
// raetsel.*) where it has a line, otherwise written in English. The same keys as greet-lines/de.js. The player's
// character only asks questions here, or says the child's answer.
import { CHARACTERS } from '../../../../content/characters.js';

const the = (c) => CHARACTERS[c]?.name ?? c;
const The = (c) => { const n = the(c); return n.charAt(0).toUpperCase() + n.slice(1); };

export default {
  // ---------- Hunch: somebody greets with a borrowed word
  hunch: (word, from) => [`${The(from)} usually says ${word}.`, `That is how ${the(from)} usually says hello.`],
  hunchAnswer: ['I like that word.', 'I borrowed that one.'],

  // ---------- Suspicion: the pattern has been heard twice in full
  various: (c) => [`${The(c)} says hello one way, then another.`, `${The(c)} says hello differently each time.`],
  lastTime: (c) => [`This is how ${the(c)} said hello the last few days.`, `That is what ${the(c)} said the last few times.`],
  // The player's character asks.
  askPattern: ['Do you say hello in a pattern?', 'Is there a pattern in it?'],
  secret: ['That is my secret.', "I'm not telling!"],
  listen: ['Next time we will listen closely.', "Next time we'll listen really well."],

  // ---------- The riddle: how will the bear say hello today?
  joke: (c) => [`Maybe ${the(c)} says cock-a-doodle-doo today.`, `Maybe ${the(c)} just hums today.`, `Maybe ${the(c)} sings a song today.`],
  guess: (c, word) => `I think ${the(c)} will say ${word}.`,
  soon: 'We will hear it in a moment.',
  predicted: ['You knew it before it happened!', 'That is exactly what you said.'],
  soToday: (c, word) => [`So today ${the(c)} says ${word}.`, `So today is a ${word} day.`],
  // Whoever greeted explains their pattern.
  explain: {
    AB: (a, b) => `I always take turns. First ${a}, then ${b}.`,
    AAB: (a, b) => `I say ${a} two times. Then ${b} one time.`,
    ABB: (a, b) => `I say ${a} one time. Then ${b} two times.`,
    ABC: (a, b, c) => `First ${a}, then ${b}, then ${c}. And then all over again.`,
  },
  from: (word, b) => [`${The(b)} usually says ${word}.`, `I got ${word} from ${the(b)}.`],
  nextTime: (c, word) => [`Then next time ${the(c)} will say ${word}.`, `Next time it will be ${word}.`],
  // Predicted for the second time.
  cracked: ['You found out my secret!', 'Now you know my pattern.'],
  newOne: ['From now on I say hello with a new pattern.', 'I will think up a new pattern.'],
  again: ['Then there will be something to guess again soon.', 'We will find out the new one too.'],

  // ---------- The guest on the bench (like guestWaiting in lines/en.js)
  sees: ['There is {guest} on the bench.', 'Look, {guest} is already waiting for us.'],
  welcome: ['{hello} Come with us, {guest}.', '{hello} Nice to see you, {guest}.'],
};
