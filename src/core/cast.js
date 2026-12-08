// The cast of a scene: who speaks, who asks, who brings what. PikoPlay has no leading character. Piko the owl
// is one friend among others, and turns rotate so that every character present speaks about
// 1 / (number of characters) of the time (docs/concept.md, "The group: everyone takes turns").
//
// Pure: talk counts and memory come in, new ones go out, randomness comes from outside.
//
//   present  the characters in the scene, e.g. ['player', 'piko', 'guest']
//   talk     { character: units spoken in this scene }; a unit is one sentence
import { GROUP_ASKS } from '../../content/model/figures.js';

// Everybody's share of the talk so far (0 to 1). Characters without talk have 0.
export function shares(present, talk = {}) {
  const total = present.reduce((n, c) => n + (talk[c] ?? 0), 0);
  return Object.fromEntries(present.map((c) => [c, total ? (talk[c] ?? 0) / total : 0]));
}

// Of the candidates, the one who has spoken least so far; on a tie, chance. null without candidates.
export function pickSpeaker(candidates, talk = {}, random = Math.random) {
  if (!candidates.length) return null;
  const least = Math.min(...candidates.map((c) => talk[c] ?? 0));
  const tied = candidates.filter((c) => (talk[c] ?? 0) === least);
  return tied[Math.floor(random() * tied.length)];
}

// Counts what somebody said. Returns new talk counts.
export const said = (talk, who, units = 1) => ({ ...talk, [who]: (talk[who] ?? 0) + units });

// A question that is not the child's goes to the group: anybody present may ask it, the player's character
// too, and somebody else answers. Returns { asks, answers }.
export function groupQuestion(present, talk = {}, random = Math.random) {
  // The player's character never answers for the child in a group question: the answer is not the child's.
  // So somebody asks who leaves an answerer other than the player (with two present, the player asks).
  const answerers = (asks) => present.filter((c) => c !== asks && c !== 'player');
  const askers = GROUP_ASKS.filter((c) => present.includes(c));
  const fitting = askers.filter((c) => answerers(c).length);
  const asks = pickSpeaker(fitting.length ? fitting : askers, talk, random);
  const answers = pickSpeaker(answerers(asks), talk, random) ?? pickSpeaker(present.filter((c) => c !== asks), talk, random);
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
