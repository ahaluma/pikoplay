// The snakes' own wording of their questions (content/model/phrasings.js has the shared wording): the snake of
// soft blocks, the wrong block, the gap, building it again, jumping on the mat. Same rules as the shared phrasings
// (content/model/index.js, checkOwnPhrasings). One file per language.
import en from './patterns-phrasings/en.js';
import de from './patterns-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: none.
export const TERMS = {};
