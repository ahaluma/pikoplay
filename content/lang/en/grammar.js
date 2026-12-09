// English grammar the game needs when it puts sentences together (docs/languages.md). Every language brings
// its own file with the same two parts; the game's code knows no language.
//
//   one       after the number 1 the verb becomes singular: [pattern, replacement] pairs, applied in order
//             to a filled sentence ("1 are hidden" becomes "1 is hidden")
//   sentence  what a question phrasing must not do (content/model/index.js, checkSentence): a question tag
//             at the end, a negative question, an interjection or verdict, words on how to operate the game
export default {
  one: [[/\b1 (more )?are\b/g, '1 $1is'], [/\b1 (more )?come\b/g, '1 $1comes'], [/\b1 fly\b/g, '1 flies'], [/\b1 go\b/g, '1 goes'], [/\b1 sit\b/g, '1 sits'], [/\bthere are 1(?!\d)/g, 'there is 1']],
  sentence: {
    tag: /, (right|okay|isn't it)\?$/i,
    negative: (t) => /^(Aren't|Isn't|Don't|Doesn't|Can't|Haven't|Hasn't)\b/.test(t) || /\b(Are|Is|Do|Does|Can|Has|Have) [^?]*\bnot\b[^?]*\?/.test(t),
    verdict: /\b(Oh|Aha|Hm+|Yay|Wow|Great|Super|Well done|Good job|Correct|Wrong)\b/,
    operate: /\b(tap|taps|tapping|drag|click|press|touch|swipe|button)\b/i,
  },
};
