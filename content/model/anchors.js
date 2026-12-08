// Anchor ladders: skills that a few questions can place. A ladder orders them from easy to hard; whoever can
// do a step can do the ones below. The probe starts near the child's age and moves up or down
// (src/core/anchor-probe.js, src/core/controller.js anchorStep). The result is a provisional starting point
// that playing confirms or corrects.
//   steps     skills from easy to hard
//   question  for each step the question that tests it (one answer, little guessing)
export default [
  {
    id: 'count', name: 'Counting: how many are there?',
    // Counting to twenty (N21) joins the top again when a station asks it; the pond no longer does.
    steps: ['N6-3', 'N6-5', 'N6-10'],
    question: { 'N6-3': 'N6-3:recognize', 'N6-5': 'N6-5:recognize', 'N6-10': 'N6-10:recognize' },
  },
  {
    id: 'number-words', name: 'Number word sequence: keep counting',
    steps: ['N3-3', 'N3-5', 'N3-10', 'N21'],
    question: { 'N3-3': 'N3-3:do', 'N3-5': 'N3-5:do', 'N3-10': 'N3-10:do', N21: 'N21:do' },
  },
];
