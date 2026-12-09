// The playground's own wording of its questions (content/model/phrasings.js has the shared wording). Same rules
// as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file per language in phrasings/.
import en, * as EN from './phrasings/en.js';
import de, * as DE from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: who still waits, not who is left.
export const TERMS = { 'N17:apply': ['how many'] };

// Wording for one event only (src/play/visit.js, eventPhrasings), with its terms: after the line moved up,
// "which place are you in now" is the same question type as "who is first", without the word "first".
const both = (key) => ({ en: EN[key], de: DE[key] });
export const EVENT_PHRASINGS = {
  'queue-slide.move-up': both('MOVE_UP'),
  // The steps of blocks: which step, how many blocks, one more, the fallen block, how many steps higher.
  'queue-slide.which-step': both('WHICH_STEP'),
  'queue-slide.blocks': both('BLOCKS'),
  'queue-slide.next-step': both('NEXT_STEP'),
  'queue-slide.fallen': both('FALLEN'),
  'queue-slide.higher': both('HIGHER'),
  // One comes or goes; the questions about more than one keep the playground's wording.
  'queue-slide.come': { en: { ...en, ...EN.COME_ONE }, de: { ...de, ...DE.COME_ONE } },
  'queue-slide.go': { en: { ...en, ...EN.GO_ONE }, de: { ...de, ...DE.GO_ONE } },
};
export const EVENT_TERMS = {
  'queue-slide.move-up': { 'N11:recognize': [] },
  'queue-slide.which-step': { 'N11:recognize': [] },
  'queue-slide.blocks': { 'N6:recognize': ['how many'] },
  'queue-slide.next-step': { 'N9-more:predict': ['how many', 'more'] },
  'queue-slide.fallen': { 'P4:recognize': ['missing'] },
  'queue-slide.higher': { 'N19:recognize': ['how many'] },
  'queue-slide.come': { ...TERMS, 'N9-more:recognize': ['how many', 'more'] },
  'queue-slide.go': { ...TERMS, 'N9-fewer:recognize': ['how many'] },
};
