// The crossroads' own wording of its questions: the questions speak of us, the friends at the signpost, and of
// whoever passes by, not of things in general (content/model/phrasings.js has the shared wording).
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question. The German is written in German, with Eulentour's
// crossroads sentences where it has one (js/stationen/kreuzung/saetze.js: zaehlen.frage, kommt.frage,
// geht.frage, weg.frage), not translated from the English.
//
// The values each question gets come from the scripts (vars): S3:apply {place} left or right (way-to-mill.js);
// N17:predict, N17:check and N6:recognize {n} pretzels at first, {k} taken, {m} the guest's claim; N4:do (the
// ladder in pretzels.js).
//
// One file per language in phrasings/, one line here.
import en from './phrasings/en.js';
import de from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording (checked by checkOwnPhrasings). None.
export const TERMS = { 'N6:recognize': ['how many', 'left over'], 'N4:do': ['how many', 'left over'] };
