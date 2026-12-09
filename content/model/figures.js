// Who may ask a question, and in check questions, who makes the claim the child judges.
// Who actually speaks follows from the role (src/core/cast.js, docs/concept.md "Who says what"): Piko asks the
// maths questions where she may; the guest asks when Piko may not (the question is about what she did).
//
//   asks    who may put the question to the child. Never the player: the player's character IS the child.
//   claims  check questions: who says something the child judges (may be wrong on purpose). Only the guest:
//           Piko never makes a wrong claim (decided 9 December 2026).
//
// Questions that are not the child's go to the group. Then anybody may ask, the player's character too
// (GROUP_ASKS), and somebody else answers.
export const CHARACTERS = ['piko', 'guest', 'player'];

export const BY_PERSPECTIVE = {
  do: { asks: ['piko', 'guest'] },
  recognize: { asks: ['piko', 'guest'] },
  predict: { asks: ['piko', 'guest'] },
  check: { asks: ['piko', 'guest'], claims: ['guest'] },
  apply: { asks: ['piko', 'guest'] },
};

export const GROUP_ASKS = ['piko', 'guest', 'player'];
