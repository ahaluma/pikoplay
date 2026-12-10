// The wording of the plate questions at the picnic (station 4a, plates.js): how many of us are there, and how
// many plates do we take out. Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings).
// One file per language in plates-phrasings/, one line here.
import en from './plates-phrasings/en.js';
import de from './plates-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording (checked by checkOwnPhrasings).
export const TERMS = {};
