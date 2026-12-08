// Who may ask a question, and in check questions, who makes the claim the child judges.
// PikoPlay has no leading owl: Piko is one friend among others. Who actually speaks is chosen by the
// rotating cast (src/core/cast.js), so that everybody gets about the same share of talk.
//
//   asks    who may put the question to the child. Never the player: the player's character IS the child.
//   claims  check questions: who says something the child judges (may be wrong on purpose)
//
// Questions that are not the child's go to the group. Then anybody may ask, the player's character too
// (GROUP_ASKS), and somebody else answers.
export const CHARACTERS = ['piko', 'guest', 'player'];

export const BY_PERSPECTIVE = {
  do: { asks: ['piko', 'guest'] },
  recognize: { asks: ['piko', 'guest'] },
  predict: { asks: ['piko', 'guest'] },
  check: { asks: ['piko', 'guest'], claims: ['piko', 'guest'] },
  apply: { asks: ['piko', 'guest'] },
};

export const GROUP_ASKS = ['piko', 'guest', 'player'];
