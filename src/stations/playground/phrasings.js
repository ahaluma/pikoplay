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
  // A mat for everybody in the line (station 8c): the ladder of "one for each".
  'slide-mats.mats': { en: { ...EN.COUNT, ...EN.MATS }, de: { ...DE.COUNT, ...DE.MATS } },
  // One comes or goes.
  'slide-mats.come': { en: { ...en, ...EN.COME_ONE }, de: { ...de, ...DE.COME_ONE } },
  'slide-mats.go': { en: { ...en, ...EN.GO_ONE }, de: { ...de, ...DE.GO_ONE } },
};
export const EVENT_TERMS = {
  'slide-turn.move-up': { 'N11:recognize': [] },
  'slide-mats.mats': { 'N6:recognize': ['how many'], 'N8-same:apply': ['each'] },
  'slide-mats.come': { ...TERMS, 'N9-more:recognize': ['how many', 'more'] },
  'slide-mats.go': { ...TERMS, 'N9-fewer:recognize': ['how many'] },
};
