// Laying the table's own wording of its questions (content/model/phrasings.js has the shared wording): a plate for
// everybody, the chairs, the spoon. Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings).
// One file per language.
import en from './table-phrasings/en.js';
import de from './table-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: a plate for each one.
export const TERMS = { 'N8-same:apply': ['each'] };
