// Four language groups by the child's age (content/model/perspectives.js, AGE_GROUPS). The group comes from
// age only, never from the maths level.
export const GROUPS = ['little', 'middle', 'big', 'school'];

// Without an age the middle group applies.
export function ageGroup(age) {
  if (typeof age !== 'number' || Number.isNaN(age)) return 'middle';
  if (age < 4) return 'little';
  if (age < 5) return 'middle';
  if (age < 6) return 'big';
  return 'school';
}
