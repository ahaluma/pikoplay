// The baking's own wording of its questions (content/model/phrasings.js has the shared wording): the recipe, the
// egg carton, the bowl. Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file
// per language.
import en from './bake-phrasings/en.js';
import de from './bake-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: an egg for each dot; what comes after
// getting the eggs first; how many eggs are missing.
export const TERMS = { 'N8-same:apply': ['each'], 'M6:predict': ['first'], 'N15:apply': ['how many', 'missing'] };
