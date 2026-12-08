// The ice-cream van's own wording of its questions (content/model/phrasings.js has the shared wording). The van
// has its own table, apart from the slide's (phrasings.js): there "who is first", here "who is last". Same
// rules as the shared phrasings (content/model/index.js, checkOwnPhrasings). One file per language.
import en from './van-phrasings/en.js';
import de from './van-phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording: the last one in the queue, not the
// first; how many scoops each gets, not which heap shares fairly.
export const TERMS = { 'N11:recognize': [], 'N12:apply': ['each', 'how many'] };
