// The little train's own wording of its questions (content/model/phrasings.js has the shared wording). Same
// rules as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file per language.
import en from './train-phrasings/en.js';
import de from './train-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording.
export const TERMS = {};
