// The playground's own wording of its questions (content/model/phrasings.js has the shared wording). Same rules
// as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file per language in phrasings/.
import en, * as EN from './phrasings/en.js';
import de, * as DE from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: none.
export const TERMS = {};

// Wording for one event only (src/play/visit.js, eventPhrasings), with its terms: after the line moved up,
// "which place are you in now" is the same question type as "who is first", without the word "first".
const both = (key) => ({ en: EN[key], de: DE[key] });
export const EVENT_PHRASINGS = {
  'slide-turn.move-up': both('MOVE_UP'),
  // One more child is coming (station 8c): how many mats then; how many are waiting now; counting them.
  'slide-mats.come': { en: { ...EN.COUNT, ...EN.ONE_MORE }, de: { ...DE.COUNT, ...DE.ONE_MORE } },
  // One goes home (from 5).
  'slide-mats.go': { en: { ...en, ...EN.GO_ONE }, de: { ...de, ...DE.GO_ONE } },
};
export const EVENT_TERMS = {
  'slide-turn.move-up': { 'N11:recognize': [] },
  'slide-mats.come': { 'N6:recognize': ['how many'] },
  'slide-mats.go': { ...TERMS, 'N9-fewer:recognize': ['how many'] },
};
