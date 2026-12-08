// Placement through anchor skills (content/model/anchors.js). The probe moves up or down a ladder until the
// border is found. Whoever can do a step can do the ones below. The result is a provisional starting point.
//
// The state of a probe is small, so the world's memory can keep it across days (memory entry "anchors"):
//   { low, high }  low: highest step the child can do (-1: none); high: lowest step it cannot do
//                  (ladder length: none). The border is found when high − low = 1.
// An answer can come from anywhere: any station that asks an anchor question.

export function newProbe(ladder) {
  return { low: -1, high: ladder.steps.length };
}

export function done(probe) {
  return probe.high - probe.low <= 1;
}

// The step to ask next: the middle between the bounds. null when the border is found.
export function middleStep(ladder, probe) {
  if (done(probe)) return null;
  return ladder.steps[Math.floor((probe.low + probe.high + 1) / 2)];
}

// Records an answer. An answer to a step outside the open span changes nothing.
export function recordStep(ladder, probe, skill, correct) {
  const i = ladder.steps.indexOf(skill);
  if (i < 0 || i <= probe.low || i >= probe.high) return probe;
  return correct ? { ...probe, low: i } : { ...probe, high: i };
}
