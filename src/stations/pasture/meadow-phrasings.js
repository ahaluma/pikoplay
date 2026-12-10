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
//   N16 apply and predict: {m} before, {k} how many come; N16:check also {n} the claim; N16:do {m} now, {n} the goal.
//   N17 apply and predict: {n} before, {k} how many go; N17:check also {m} the claim.
//   N8-same {food} one piece (a berry), {foods} the pieces (berries); N15:predict {n} all, {m} in sight, {hideout} where the others are.
//
// One file per language in meadow-phrasings/, one line here.
import en from './meadow-phrasings/en.js';
import de from './meadow-phrasings/de.js';

export default { en, de };

// Other terms than the shared wording (checked by checkOwnPhrasings): none since the blackbirds flying past are
// gone (the flow of 10 December 2026).
export const TERMS = { 'N8-same:apply': ['each'] };
