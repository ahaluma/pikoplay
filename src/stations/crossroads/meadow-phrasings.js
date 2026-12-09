// The meadow's own wording of its questions: the questions speak of the animals on the meadow, of animals
// coming out of the shed or flying in, going back in or flying away, and of animals behind the shed or in the
// tree (content/model/phrasings.js has the shared wording).
//
// Same rules as the shared phrasings (content/model/index.js, checkOwnPhrasings): every age group, at least
// two each, the same terms, {who} in a check question. The German is written in German, with Eulentour's
// sentences where it has one (inhalt/modell/gelegenheiten.js; formulierungen Z9, Z15·Vo, Z16, Z17·An „Auf dem
// Zaun sind {n} Vögel. {k} fliegen weg. Wie viele sind übrig?“), not translated from the English.
//
// The values each question gets come from meadow.js (vars), always with {things} for the animals of the day:
//   N9-more and N9-fewer: {n} how many there were (and {k} = 1 in German, for "ein Schaf", "eine Amsel");
//   N9 check: {n} before, {m} the claim, {who}; N9-more:do {n} how many are there.
//   N16 apply and predict: {m} before, {k} how many come; N16:check also {n} the claim; N16:do {m} now, {n} the goal.
//   N17 apply and predict: {n} before, {k} how many go; N17:check also {m} the claim.
//   N6:check {who}, {n} what was counted; N15:predict {n} all, {m} in sight, {hideout} where the others are;
//   N15:apply {m} before, {n} now.
//
// One file per language in meadow-phrasings/, one line here.
import en from './meadow-phrasings/en.js';
import de from './meadow-phrasings/de.js';

export default { en, de };

// Other terms than the shared wording, where the meadow asks more simply (checked by checkOwnPhrasings): the
// blackbirds that flew past are out of sight in the tree, so the meadow asks "How many?" as the pond does for the
// divers, not "Which card shows as many?".
export const TERMS = { 'N2:recognize': ['how many'] };
