// The frog pond's own wording of its questions (content/model/phrasings.js has the shared wording): Pip, the lily
// pads with their numbers, the hops. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './pond-phrasings/en.js';
import de from './pond-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: how many hops are still missing to get
// home; one back or one further on the pads asks where Pip lands, not how many.
export const TERMS = { 'N15:apply': ['how many', 'missing'], 'N9-fewer:predict': [], 'N9-more:predict': [] };
