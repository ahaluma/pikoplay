// The hen house's own wording of its questions (content/model/phrasings.js has the shared wording): the eggs in
// the nest, under the hen, in the carton. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './egg-phrasings/en.js';
import de from './egg-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording.
export const TERMS = {};
