// The playground's own wording of its questions (content/model/phrasings.js has the shared wording). Same rules
// as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file per language in phrasings/.
import en, { MOVE_UP as moveUpEn } from './phrasings/en.js';
import de, { MOVE_UP as moveUpDe } from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: who still waits, not who is left.
export const TERMS = { 'N17:apply': ['how many'] };

// Wording for one event only (src/play/visit.js, eventPhrasings), with its terms: after the line moved up,
// "which place are you in now" is the same question type as "who is first", without the word "first".
export const EVENT_PHRASINGS = { 'queue-slide.move-up': { en: moveUpEn, de: moveUpDe } };
export const EVENT_TERMS = { 'queue-slide.move-up': { 'N11:recognize': [] } };
