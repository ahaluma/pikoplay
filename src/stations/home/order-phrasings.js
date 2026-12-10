// What comes first when baking: its own wording of its questions (content/model/phrasings.js has the shared
// wording). Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file per language.
import en from './order-phrasings/en.js';
import de from './order-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: what comes after getting the eggs first.
export const TERMS = { 'M6:predict': ['first'] };
