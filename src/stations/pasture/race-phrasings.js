// The race's own wording of its questions (content/model/phrasings.js has the shared wording): the guest counts
// to the last stone and gets stuck, or counts the whole row and asks. Same rules as the shared phrasings
// (content/model/index.js, checkOwnPhrasings). One file per language.
import en from './race-phrasings/en.js';
import de from './race-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: what comes next, not one at each number.
export const TERMS = { 'N3:do': [] };
