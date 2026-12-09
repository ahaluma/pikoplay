// The cast of a scene: who speaks, who asks, who claims, who brings what (docs/concept.md, "Who says what").
// Who speaks follows from the role, not from a share of talk (decided 9 December 2026):
//   piko    the special teacher: sets up the situation, asks the maths questions, takes up every answer
//           without a verdict, invites the child to count or look together, counts along and says the result.
//           She never makes a wrong claim.
//   guest   the child's training partner: brings things, tries first, notices, makes all the claims (right
//           about half the time) and asks the child for help with them.
//   player  the child's own character: asks questions that come from the story, or says the child's answer.
// Bringing things still rotates through everybody present, the player's character included.
//
// Pure: memory comes in, new memory goes out, randomness comes from outside.
//
//   present  the characters in the scene, e.g. ['player', 'piko', 'guest']
import { GROUP_ASKS } from '../../content/model/figures.js';

// The teacher and the training partner (docs/concept.md).
export const TEACHER = 'piko';
export const PARTNER = 'guest';

// Of the candidates, the one with the lowest count; on a tie, chance. null without candidates. Used where
// something should be shared out evenly (bringing things), not for who speaks.
export function pickSpeaker(candidates, counts = {}, random = Math.random) {
  if (!candidates.length) return null;
  const least = Math.min(...candidates.map((c) => counts[c] ?? 0));
  const tied = candidates.filter((c) => (counts[c] ?? 0) === least);
  return tied[Math.floor(random() * tied.length)];
}

// Counts what somebody said. Returns new talk counts. Only kept to look at afterwards (tests, the preview):
// nobody is chosen by it.
export const said = (talk, who, units = 1) => ({ ...talk, [who]: (talk[who] ?? 0) + units });

// Who asks the child a maths question: Piko, unless she may not (the question is about what she did; nobody
// names themselves) or is not there; then the guest. askers: who the model lets ask it.
export function whoAsks(askers, { notAsking = null } = {}) {
  const free = askers.filter((c) => c !== notAsking);
  const from = free.length ? free : askers;
  return from.includes(TEACHER) ? TEACHER : from[0] ?? null;
}

// Who makes a claim the child judges: the guest, if the model lets the guest claim and the guest is there.
// Piko never claims anything (decided 9 December 2026). null when nobody fits: the question is then asked
// about somebody else's claim only where a script pins one (spec.who).
export function whoClaims(claimants) {
  return claimants.includes(PARTNER) ? PARTNER : null;
}

// A question that is not the child's goes to the group: the player's character asks (its questions come from
// the story) or a friend does, and somebody else answers; never the player's character, which would answer
// for the child. Returns { asks, answers }.
export function groupQuestion(present, random = Math.random) {
  const answerers = (asks) => present.filter((c) => c !== asks && c !== 'player');
  const askers = GROUP_ASKS.filter((c) => present.includes(c) && answerers(c).length);
  const asks = askers.length ? askers[Math.floor(random() * askers.length)] : present[0];
  const could = answerers(asks);
  const answers = could.length ? could[Math.floor(random() * could.length)] : present.find((c) => c !== asks) ?? asks;
  return { asks, answers };
}

// Who brings an item today. Bringing things rotates: whoever brought least often lately, never the one who
// brought last if somebody else is there. brought: the latest entries [{ who, item }], newest last (memory
// entry "brought"). Returns { who, brought } with the new memory, keeping the last `keep` entries.
export function whoBrings(present, item, brought = [], { keep = 6, random = Math.random } = {}) {
  const lastOne = brought.at(-1)?.who;
  const candidates = present.length > 1 ? present.filter((c) => c !== lastOne) : present;
  const count = Object.fromEntries(candidates.map((c) => [c, brought.filter((b) => b.who === c).length]));
  const who = pickSpeaker(candidates, count, random);
  return { who, brought: [...brought, { who, item }].slice(-keep) };
}

// Whether the guest's next claim is right (decided 9 December 2026: about half and half, so that the child has to
// think before answering yes or no; otherwise the yes/no questions are biased). claims: whether the latest claims
// the child heard were right, newest last (memory entry "claims"). Never three alike in a row, and leaning
// towards whatever was rarer lately, so that over the days it comes out even.
export function claimFits(claims = [], random = Math.random) {
  const [a, b] = claims.slice(-2);
  if (claims.length >= 2 && a === b) return !a;
  const recent = claims.slice(-10);
  const right = recent.filter(Boolean).length, wrong = recent.length - right;
  const p = Math.min(0.8, Math.max(0.2, 0.5 + (wrong - right) * 0.1));
  return random() < p;
}

// The claims the child heard, kept for claimFits: the last `keep`.
export const heardClaim = (claims = [], right, keep = 10) => [...claims, Boolean(right)].slice(-keep);
