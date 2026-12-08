// Perspectives: the ways a skill is asked. A question belongs to exactly one skill and one perspective.
// rank: order of learning (0 first). deep: shows that the idea is in the head, not only in the hands; a skill
// is only secure with a correct answer from a deep perspective (controller.js, status).
export default [
  { id: 'do', name: 'Do', what: 'act yourself', rank: 0 },
  { id: 'recognize', name: 'Recognize', what: 'judge a situation', rank: 0 },
  { id: 'predict', name: 'Predict', what: 'say what will happen before it happens', rank: 1, deep: true },
  { id: 'check', name: 'Check', what: 'judge a claim somebody makes', rank: 1, deep: true },
  { id: 'apply', name: 'Apply', what: 'the same idea in a new situation', rank: 2, deep: true },
];

// Age groups decide HOW a question sounds: style, words, sentence length. They come from age only, never
// from the maths level. fallback: which group is used when a phrasing is missing.
export const AGE_GROUPS = [
  { id: 'little', ages: 'under 4', fallback: 'middle' },
  { id: 'middle', ages: '4', fallback: null },
  { id: 'big', ages: '5', fallback: 'middle' },
  { id: 'school', ages: '6 and up', fallback: 'big' },
];

export const DOMAINS = [
  { id: 'number', name: 'Number and amount' },
  { id: 'pattern', name: 'Patterns' },
  { id: 'space', name: 'Space and shape' },
  { id: 'measure', name: 'Measuring' },
];

// Answer forms. two: only two possible answers, so guessing succeeds half of the time.
export const ANSWERS = [
  { id: 'act', what: 'the child acts (drags, taps things)' },
  { id: 'pick3', what: 'pick one of three' },
  { id: 'pick2', what: 'pick one of two', two: true },
  { id: 'yesno', what: 'thumbs up or down', two: true },
];
