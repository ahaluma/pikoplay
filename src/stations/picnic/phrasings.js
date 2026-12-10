// The picnic's own wording of its questions: they speak of our plates, the tray, the mole and the cups
// (content/model/phrasings.js has the shared wording). Plates for everybody (station 4a) has its own wording
// in plates-phrasings.js, because its N8-same:apply speaks of plates, not cups.
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question.
//
// The values each question gets come from share-snack.js (vars): N17:predict {n} how many are on the tray,
// {k} how many each of us gets.
//
// One file per language in phrasings/, one line here.
import en from './phrasings/en.js';
import de from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording (checked by checkOwnPhrasings).
// What is left for the mole says how many each of us gets.
export const TERMS = { 'N17:predict': ['each', 'how many', 'left over'] };
