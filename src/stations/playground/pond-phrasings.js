// The frog pond's own wording of its questions (content/model/phrasings.js has the shared wording): Pip, the lily
// pads with their numbers, the hops. Same rules as the shared phrasings (content/model/index.js,
// checkOwnPhrasings). One file per language.
import en from './pond-phrasings/en.js';
import de from './pond-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: where Pip lands, not how many there are
// then; how many hops Pip needs to the fly; how many hops are still missing to get home.
export const TERMS = { 'N16:predict': [], 'N17:predict': [], 'N9-more:predict': [], 'N9-fewer:predict': [], 'N15:recognize': ['how many'], 'N15:apply': ['how many', 'missing'] };
