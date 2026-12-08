// Tidying up's own wording of its questions (content/model/phrasings.js has the shared wording): the toy boxes,
// the shape box, the teddy, hide and seek. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './tidy-phrasings/en.js';
import de from './tidy-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: every thing has its box.
export const TERMS = { 'P1:do': ['each'] };
