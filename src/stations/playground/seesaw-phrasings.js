// The seesaw and sandpit's own wording of its questions (content/model/phrasings.js has the shared wording): the
// head at the line of the measuring stick, the buckets and the mould. Same rules as the shared phrasings
// (content/model/index.js, checkOwnPhrasings). One file per language.
import en from './seesaw-phrasings/en.js';
import de from './seesaw-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: which bucket is faster, not how many
// fit in.
export const TERMS = { 'M5:predict': [] };
