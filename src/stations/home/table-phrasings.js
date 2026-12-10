// Laying the table's own wording of its questions (content/model/phrasings.js has the shared wording): a plate for
// the chairs (are there enough, how many are missing). Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings).
// One file per language.
import en from './table-phrasings/en.js';
import de from './table-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: the chairs that are missing.
export const TERMS = { 'N15:recognize': ['how many', 'missing'], 'N4:do': ['how many', 'missing'] };
