// Laying the table's own wording of its questions (content/model/phrasings.js has the shared wording): plates,
// chairs, the doorbell, the cake. Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings).
// One file per language.
import en from './table-phrasings/en.js';
import de from './table-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: a plate for each one; the same number
// for each; how many pieces each one gets.
export const TERMS = { 'N5:do': ['each'], 'N12:do': ['each', 'the same number'], 'N12:apply': ['each', 'how many'] };
