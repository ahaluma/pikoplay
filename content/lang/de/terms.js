// The terms (content/model/terms.js) as they show in a German sentence. Same ids as in English: a German
// phrasing must use the same terms as the English ones of its question, so both are equally hard. The words
// are those of Eulentour (inhalt/modell/begriffe.js). English says "three more" where German says "drei
// dazu", so 'more' is either word. Word edges are written out because \b does not know umlauts.
const word = (w) => new RegExp(`(?<![\\p{L}])(${w})(?![\\p{L}])`, 'iu');

export default [
  { id: 'more', pattern: word('mehr|dazu') },
  { id: 'fewer', pattern: word('weniger') },
  { id: 'how many', pattern: word('wie viele') },
  { id: 'as many', pattern: word('(genauso|so) viele') },
  { id: 'the same number', pattern: word('gleich viele') },
  { id: 'left over', pattern: word('übrig') },
  { id: 'missing', pattern: word('fehlt|fehlen') },
  { id: 'each', pattern: word('jede[rsmn]?') },
  { id: 'first', pattern: word('erste[rnms]?|zuerst') },
  { id: 'not', pattern: word('nicht|kein\\p{L}*') },
];
