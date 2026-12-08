// The crossroads' own wording of its questions: the questions speak of us, the friends at the signpost, and of
// whoever passes by, not of things in general (content/model/phrasings.js has the shared wording).
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question. The German is written in German, with Eulentour's
// crossroads sentences where it has one (js/stationen/kreuzung/saetze.js: zaehlen.frage, kommt.frage,
// geht.frage, weg.frage), not translated from the English.
//
// The values each question gets come from who-comes-along.js (vars): N9-more:recognize and N9-fewer:recognize
// {n} how many we were; N16:apply {m} how many we were, {k} how many came; N17:predict {n} how many we are,
// {k} how many will go; N17:apply {n} how many we were, {k} how many went; N4:check {who} who counted;
// S3:apply {place} left or right.
//
// One file per language in phrasings/, one line here.
import en from './phrasings/en.js';
import de from './phrasings/de.js';

export default { en, de };

// Questions whose wording here uses other terms than the shared wording (checked by checkOwnPhrasings). None.
export const TERMS = {};
