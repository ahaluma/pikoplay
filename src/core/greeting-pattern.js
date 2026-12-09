// Changing greetings (Eulentour js/grussmuster.js; plan treehouse-patterns-plan.md, part 3): every character
// but Piko borrows the greetings of other characters and changes them in a pattern of its own, handed out once
// and then kept: the bear, say, "Howdy, Howdy, Hey, hey" (AAB, the "Hey, hey" is the frog's). At first
// everybody greets with their own words. The pattern comes to light slowly, at most one step a visit of the
// morning at the signpost (stepFor):
//   hunch      somebody greets with a borrowed word, and a friend notices: "That is what the frog usually says."
//   suspicion  the pattern has been heard twice in full; Piko reads the last greetings, somebody suspects a pattern.
//   riddle     only then is the child asked: how will the guest greet us today? Two right predictions and the
//              pattern is cracked: the guest thinks up a new one.
// Piko always says the same. The player's character never greets by itself (it only asks), so it has no
// pattern to guess, unlike in Eulentour.
//
// Pure, apart from the greetings that hold now (useGreetings): every greeting said in any station counts on
// (src/play/visit.js, greeting). The state lives in child.memory.greetings and stays on the device.
import { PICKABLE } from '../../content/characters.js';

// The patterns. A is the character's own word, B and C are borrowed. skill: predicting the next greeting.
export const PATTERNS = { AB: { row: 'AB', skill: 'P3' }, AAB: { row: 'AAB', skill: 'P5' }, ABB: { row: 'ABB', skill: 'P5' }, ABC: { row: 'ABC', skill: 'P5' } };
// How the patterns are handed out: more AB patterns for children under 4.
const SHARE = { little: ['AB', 'AB', 'AB', 'AB', 'AAB', 'ABB'], other: ['AB', 'AB', 'AAB', 'ABB', 'ABC'] };
export const KINDS = ['hello', 'bye'];
// So many full rounds of a pattern must have been heard before anybody suspects it, and before the riddle.
export const ROUNDS_BEFORE = 2;
// How often something must have struck them before the riddle: a borrowed word (hunch), then a pattern (suspicion).
export const HUNCHES = 2, SUSPICIONS = 2;
// Two right predictions, and the pattern is cracked.
export const CRACKED_AFTER = 2;

const one = (list, random) => list[Math.min(list.length - 1, Math.floor(random() * list.length))];
const shuffle = (list, random) => list.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const lenders = (c, taken) => PICKABLE.filter((x) => x !== c && !taken.includes(x));

function patternFor(c, pattern, random) {
  const borrow = [];
  while (borrow.length < new Set(PATTERNS[pattern].row).size - 1) borrow.push(one(lenders(c, borrow), random));
  return { pattern, borrow, n: { hello: 0, bye: 0 }, right: 0 };
}

// The greetings, with a pattern for every character that has none yet (a character added later gets one; the
// others keep theirs). age: the child's age.
export function assignGreetings(state, age, random = Math.random) {
  const old = state?.animals ?? {};
  const missing = PICKABLE.filter((c) => !PATTERNS[old[c]?.pattern]);
  if (state?.animals && !missing.length) return state;
  const share = SHARE[typeof age === 'number' && age < 4 ? 'little' : 'other'];
  const animals = { ...old };
  for (const c of missing) animals[c] = patternFor(c, one(share, random), random);
  return { animals, riddle: { hunch: 0, suspicion: 0, ...(state?.riddle ?? {}) } };
}

// Whose word the character says the i-th time. Piko and unknown characters always say their own.
export function wordAt(g, c, i) {
  const e = g?.animals?.[c];
  if (!e) return c;
  const row = PATTERNS[e.pattern].row, b = row[((i % row.length) + row.length) % row.length];
  return b === 'A' ? c : e.borrow[b.charCodeAt(0) - 66];
}
export const nextWord = (g, c, kind = 'hello') => wordAt(g, c, g?.animals?.[c]?.n?.[kind] ?? 0);
// The character greets (or says goodbye): whose word it is, and counts on. Changes g.
export function speak(g, c, kind = 'hello') {
  const e = g?.animals?.[c];
  if (!e) return c;
  const who = nextWord(g, c, kind);
  e.n = { ...e.n, [kind]: (e.n?.[kind] ?? 0) + 1 };
  return who;
}
// The last k greetings, the oldest first.
export function recent(g, c, k, kind = 'hello') {
  const n = g?.animals?.[c]?.n?.[kind] ?? 0;
  return Array.from({ length: k }, (_, j) => wordAt(g, c, n - k + j));
}
// The words of the pattern in its order: own, then borrowed.
export const wordsOf = (g, c) => [c, ...(g.animals[c]?.borrow ?? [])];
const roundLength = (g, c) => PATTERNS[g.animals[c].pattern].row.length;
export const heardEnough = (g, c) => Boolean(g?.animals?.[c]) && (g.animals[c].n.hello ?? 0) >= ROUNDS_BEFORE * roundLength(g, c);

// What comes when this character greets today: 'hunch' while not enough has struck them and it is about to say a
// borrowed word; 'suspicion' once its pattern has been heard twice in full; then 'riddle'. Otherwise null.
export function stepFor(g, c) {
  const r = g?.riddle ?? {}, e = g?.animals?.[c];
  if (!e) return null;
  if ((r.hunch ?? 0) < HUNCHES) return e.n.hello >= 1 && nextWord(g, c) !== c ? 'hunch' : null;
  if (!heardEnough(g, c)) return null;
  return (r.suspicion ?? 0) < SUSPICIONS ? 'suspicion' : 'riddle';
}
// Hunch or suspicion has been played. Changes g.
export function noticed(g, step) {
  g.riddle = { ...g.riddle, [step]: (g.riddle?.[step] ?? 0) + 1 };
}

// The riddle about c, without counting on:
//   history  the last greetings (two full rounds), the oldest first
//   today    whose word c says today        after   whose word the time after
//   cards    the faces to choose from, today's always among them: two for the youngest (both from the
//            pattern), otherwise three (with AB one that c never says)
//   pattern, skill
export function planRiddle(g, c, { easy = false } = {}, random = Math.random) {
  const e = g.animals[c], { row, skill } = PATTERNS[e.pattern];
  const history = recent(g, c, ROUNDS_BEFORE * row.length);
  const today = nextWord(g, c), after = wordAt(g, c, e.n.hello + 1);
  const own = wordsOf(g, c), others = own.filter((w) => w !== today);
  const cards = easy ? [today, one(others, random)]
    : [today, ...others, ...(others.length < 2 ? [one(PICKABLE.filter((w) => !own.includes(w)), random)] : [])].slice(0, 3);
  return { history, today, after, cards: shuffle(cards, random), pattern: e.pattern, skill };
}

// The child predicted c's greeting. Returns true when the pattern is cracked; then c has a new one from now
// on, which starts again from the beginning. Changes g.
export function crack(g, c, random = Math.random) {
  const e = g.animals[c];
  e.right = (e.right ?? 0) + 1;
  if (e.right < CRACKED_AFTER) return false;
  const pattern = one(Object.keys(PATTERNS).filter((m) => m !== e.pattern), random);
  g.animals[c] = { ...patternFor(c, pattern, random), before: [...(e.before ?? []), e.pattern] };
  return true;
}

// ---------- The greetings that hold now
//
// The frame sets them before every visit and keeps them afterwards (src/frame/game.js). Without them every
// character greets with its own words (tests, previews).
let now = null;
export function useGreetings(state, age, random = Math.random) {
  now = structuredClone(assignGreetings(state ?? null, age, random));
  return now;
}
export const clearGreetings = () => { now = null; };
export const greetingsNow = () => now;
