// Tidying the treehouse's own wording of its questions (content/model/phrasings.js has the shared wording): a
// ball in each hollow, and how many are missing. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './tidy-phrasings/en.js';
import de from './tidy-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: a ball for each hollow; how many
// balls are missing.
export const TERMS = { 'N8-same:apply': ['each'], 'N15:apply': ['how many', 'missing'] };
