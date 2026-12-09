// What is the baby frog at the frog pond called today (Eulentour js/froschname.js)? All frogs look alike, and Piko
// calls the little one by a name on every visit, as if she knew it for sure. She never says that she makes the
// names up. She changes between two or three of seven names in a pattern, such as "Pip, Lilo, Pip, Lilo" (AB) or
// "Fips, Fips, Mo" (AAB). The baby cannot say anything about it: it only croaks.
// The pattern comes to light slowly, through the phases (phaseOf):
//   sure       the first visits: Piko says the name, nobody asks.
//   doubt      the others doubt whether Piko really knows the name ("Last time he was Pip.").
//   hunch      a name comes back: "He was called that once before."
//   suspicion  the row of names has been heard twice in full; somebody says that they repeat in a pattern.
//   guess      only then is the child asked: "Today he is Lilo." Is that right? Two right answers, and the pattern
//              is cracked; Piko calls him something else from then on. With each new pattern one suspicion is
//              enough.
// Pure: no DOM. The state lives in child.memory.frogName and stays on the device; the station changes a copy.

export const NAMES = ['Pip', 'Lilo', 'Fips', 'Quaki', 'Mo', 'Kiki', 'Bobo'];
// The patterns. A, B and C are names. skill: whoever judges the next name trains this skill.
export const PATTERNS = { AB: { row: 'AB', skill: 'P3' }, AAB: { row: 'AAB', skill: 'P5' }, ABB: { row: 'ABB', skill: 'P5' }, ABC: { row: 'ABC', skill: 'P5' } };
// Under 4 mostly AB, otherwise mixed. The first pattern is always AB.
const SHARE = { little: ['AB', 'AB', 'AB', 'AAB'], other: ['AB', 'AAB', 'ABB', 'ABC'] };
// How often the child must have heard a pattern in full before anybody asks.
export const ROUNDS_BEFORE = 2;
// Two right answers, and the pattern is cracked.
export const CRACKED_AFTER = 2;
// From which visit (counted from 0) the others doubt, and from which something strikes them.
export const DOUBT_FROM = 2, HUNCH_FROM = 4;
// How often something must have struck them with the first pattern (hunch, then suspicion) before anybody asks.
export const SUSPICIONS = 2;

const one = (list, random) => list[Math.min(list.length - 1, Math.floor(random() * list.length))];

// A new pattern with new names. old: the names of the old pattern; they do not come back while that is possible.
export function newPattern(age, random, old = null) {
  const pattern = old ? one(SHARE[typeof age === 'number' && age < 4 ? 'little' : 'other'], random) : 'AB';
  const count = new Set(PATTERNS[pattern].row).size, names = [];
  const free = NAMES.filter((x) => !(old ?? []).includes(x));
  while (names.length < count) names.push(one(free.filter((x) => !names.includes(x)), random));
  return { pattern, names, n: 0, right: 0, struck: 0 };
}

// The state, made if there is none. last: the name of the last visit (also from an earlier pattern); visits: all
// visits; cracked: how many patterns are cracked; struck: how often something struck them with this pattern.
export function frogName(state, age, random = Math.random) {
  return state ?? { ...newPattern(age, random), last: null, visits: 0, cracked: 0 };
}

const lengthOf = (e) => PATTERNS[e.pattern].row.length;
// Has the pattern been heard twice in full?
const enough = (e) => e.n >= ROUNDS_BEFORE * lengthOf(e);

export function phaseOf(e) {
  const needed = e.cracked ? 1 : SUSPICIONS;
  if (e.struck >= needed && enough(e)) return 'guess';
  if (!e.cracked) {
    if (e.visits < DOUBT_FROM) return 'sure';
    if (e.visits < HUNCH_FROM) return 'doubt';
    // Every name has come once; today's is not new.
    if (!e.struck && e.n >= lengthOf(e)) return 'hunch';
  }
  return enough(e) ? 'suspicion' : 'doubt';
}

// The name at the i-th visit in this pattern.
export function nameAt(e, i) {
  const row = PATTERNS[e.pattern].row;
  return e.names[row.charCodeAt(i % row.length) - 65];
}

// Plans the visit without counting on. Returns
//   today     today's name            before   the one of last time, or null
//   phase     sure, doubt, hunch, suspicion or guess
//   history   null or the last names (two full rounds, the oldest first), at suspicion and guess
//   guess     null or { candidate, skill }: the name somebody claims (right about half the time)
//   pattern, names
export function planName(e, random = Math.random) {
  const len = lengthOf(e), today = nameAt(e, e.n), phase = phaseOf(e), k = ROUNDS_BEFORE * len;
  const history = enough(e) ? Array.from({ length: k }, (_, j) => nameAt(e, e.n - k + j)) : null;
  let guess = null;
  if (phase === 'guess') {
    const others = e.names.filter((x) => x !== today);
    guess = { candidate: random() < 0.5 ? today : one(others, random), skill: PATTERNS[e.pattern].skill };
  }
  return { today, before: e.last, phase, history: phase === 'suspicion' || phase === 'guess' ? history : null, guess, pattern: e.pattern, names: [...e.names] };
}

// The visit is played: count on. right: the child was asked today and the answer fitted. Hunch and suspicion
// count as something striking them. Returns { state, cracked }: cracked is true when the pattern is cracked; then
// there are new names next time. Does not change e.
export function rememberName(e, { today, right = false, phase = null }, age, random = Math.random) {
  const next = { ...e, names: [...e.names], last: today, n: e.n + 1, visits: e.visits + 1 };
  if (phase === 'hunch' || phase === 'suspicion') next.struck += 1;
  if (right) next.right += 1;
  if (next.right < CRACKED_AFTER) return { state: next, cracked: false };
  return { state: { ...next, ...newPattern(age, random, e.names), cracked: next.cracked + 1 }, cracked: true };
}
