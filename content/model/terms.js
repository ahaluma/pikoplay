// Terms: words a child must understand to understand a question. Every phrasing of a question must use the
// same terms, otherwise the phrasings would not be equally hard (index.js, validateModel).
//   pattern  how the term is found in an English sentence
//   since    the family that introduces the word
//   age      how hard the word is, in years, where known
// Only terms that built phrasings use are listed; new phrasings bring their terms along.
export default [
  { id: 'more', pattern: /\bmore\b/i, since: 'N1', age: 3.5 },
  { id: 'fewer', pattern: /\bfewer\b/i, since: 'N1', age: 4 },
  { id: 'how many', pattern: /\bhow many\b/i, since: 'N6' },
  { id: 'as many', pattern: /\bas many\b/i, since: 'N2' },
  { id: 'the same number', pattern: /\bsame number\b/i, since: 'N8', age: 4.5 },
  { id: 'left over', pattern: /\b(are|is) left\b|\bleft over\b/i, since: 'N17' },
  { id: 'missing', pattern: /\bmissing\b/i, since: 'P4' },
  { id: 'each', pattern: /\b(each|every)\b/i, since: 'N12' },
  { id: 'first', pattern: /\bfirst\b/i, since: 'N11', age: 4.5 },
  { id: 'not', pattern: /\bnot\b|n't\b/i, age: 4 },
];

// The terms in a sentence, sorted.
export function termsIn(terms, sentence) {
  return terms.filter((t) => t.pattern.test(sentence)).map((t) => t.id).sort();
}
