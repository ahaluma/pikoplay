// The pond's own wording of its questions, where the shared wording (content/model/phrasings.js) would speak of
// another scene. Here the question says what the child sees at the pond: ducks, one piece of bread for each,
// ducks diving for crumbs. Every other question keeps the shared wording.
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question. The German is written in German, with Eulentour's pond
// sentences where it has one (js/stationen/teich/saetze.js: brot.jede, brot.genau, brot.frage,
// tauchen.kruemel), not translated from the English.
//
// The values each question gets come from feed-ducks.js (vars): N5:apply and N8-same:apply {n} ducks;
// N5:check {who} who put the bread out, {n} {things} pieces of bread, {figure}; N8-same:check {who};
// N15:predict {n} ducks in all, {m} on top; N7:check {who}, {n} the claim.
//
// Other terms than the shared wording, where the pond asks more simply (TERMS): the divers are under the water
// (seen through it, pale and deep), so "Which card shows as many?" would compare with ducks that are down there. The pond asks
// "How many dived?" instead (decided 8 December 2026). All its phrasings of that question use the same terms.
//
// One file per language in phrasings/, one line here.
import en from './phrasings/en.js';
import de from './phrasings/de.js';

export default { en, de };

// Questions whose pond wording uses other terms than the shared wording (checked by checkOwnPhrasings).
export const TERMS = { 'N2:recognize': ['how many'] };
