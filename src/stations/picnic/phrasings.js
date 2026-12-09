// The picnic's own wording of its questions: they speak of our plates, the tray and what somebody gives the
// child (content/model/phrasings.js has the shared wording).
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question.
//
// The values each question gets come from share-snack.js (vars): N12:apply {k} how many each of us has;
// N8-same:check {who} who claims it; N8-more:recognize {figure} the friend the child compares with;
// N9-more:predict {who} who gives one more, {n} how many the child has.
//
// One file per language in phrasings/, one line here.
import en from './phrasings/en.js';
import de from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording (checked by checkOwnPhrasings): how
// many are left over when each of us has the same; do we all have the same number.
export const TERMS = {
  'N12:apply': ['each', 'how many', 'left over'],
  'N8-same:check': ['the same number'],
  // The bottle question says what is asked: which holds more.
  'M4:apply': ['more'],
};
