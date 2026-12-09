// The ditch's own wording of its questions (content/model/phrasings.js has the shared wording): the boards, the
// stick, the ditch, the footprints. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './ditch-phrasings/en.js';
import de from './ditch-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: the footprints are counted (the shared
// wording of M5 apply is about pouring).
export const TERMS = { 'M5:apply': ['how many'] };
