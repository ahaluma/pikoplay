// German grammar the game needs when it puts sentences together (docs/languages.md); the same two parts as
// content/lang/en/grammar.js.
//
//   one       after or before the number 1 the verb becomes singular ("1 ist versteckt", "Da fliegt 1 weg")
//   ear       only for the speech engine, never the caption: words some device voices say wrongly are
//             written the way they should sound
//   sentence  no "oder?" at the end, no "Ist das nicht …?", no sounds the speech engine spells or that
//             judge, no words on how to operate the game
const SINGULAR = { landen: 'landet', kommen: 'kommt', kamen: 'kam', fliegen: 'fliegt', gehen: 'geht', sitzen: 'sitzt' };

export default {
  one: [
    [/(?<![\p{L}\d])1 sind\b/gu, '1 ist'], [/\bsind 1 (?!\p{L}+e?n\b)/gu, 'ist 1 '], [/(?<![\p{L}\d])1 waren\b/gu, '1 war'],
    [/(?<![\p{L}\d])1 kommen\b/gu, '1 kommt'], [/(?<![\p{L}\d])1 fliegen\b/gu, '1 fliegt'], [/(?<![\p{L}\d])1 gehen\b/gu, '1 geht'],
    [/(?<![\p{L}\d])1 landen\b/gu, '1 landet'], [/(?<![\p{L}\d])1 sitzen\b/gu, '1 sitzt'], [/(?<![\p{L}\d])1 haben\b/gu, '1 hat'], [/(?<![\p{L}\d])1 kamen\b/gu, '1 kam'],
    // The verb before the number: "Da fliegen 1 weg" becomes "Da fliegt 1 weg".
    [/\b(landen|kommen|kamen|fliegen|gehen|sitzen)( noch| schon)? 1(?!\d)/gu, (_, v, noch = '') => `${SINGULAR[v]}${noch} 1`],
    [/\bsind( noch)? 1 (dazugekommen|weggeflogen|weggeschwommen)\b/gu, 'ist$1 1 $2'],
    // "Jetzt sind es 1" wird "Jetzt ist es 1".
    [/\bsind es 1(?!\d)/gu, 'ist es 1'],
  ],
  // "Elstern" came out as "Eltern" on a device (user, 9 December 2026): the hyphen keeps the s in "Els".
  ear: [[/\bElster(n?)\b/gu, 'Els-ter$1']],
  sentence: {
    tag: /, (oder|ne|gell|nicht wahr)\?$/i,
    negative: (t) => /(^|[.:!] )(Ist|Sind|Hat|Haben|Kann|Können|Gibt|Stimmt|Reicht|Reichen)\b[^?]*\bnicht\b[^?]*\?/.test(t),
    verdict: /\b(Oh|Oha|Aha|Ah|Hm+|Mhm|Juhu|Hurra|Wow|Super|Toll|Prima|Klasse|Gut gemacht|Richtig|Falsch|Ups|Hoppla)\b/,
    operate: /\b(tipp\w*|antipp\w*|drück\w*|klick\w*|wisch\w*|zieh\w*|Knopf|Taste|berühr\w*)\b/i,
  },
};
