// What the friends and the seller say at the ice-cream van, in every language (docs/languages.md): one file per
// language in van-lines/, one line here. The same keys in every language; a test checks it.
import en from './van-lines/en.js';
import de from './van-lines/de.js';

export const LINES = { en, de };
