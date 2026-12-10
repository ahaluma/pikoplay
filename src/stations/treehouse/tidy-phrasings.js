// Tidying the treehouse's own wording of its questions (content/model/phrasings.js has the shared wording): are
// they still all the balls, and how many are missing. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './tidy-phrasings/en.js';
import de from './tidy-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: how many balls are missing.
export const TERMS = { 'N15:apply': ['how many', 'missing'] };
