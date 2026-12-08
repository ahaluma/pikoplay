// What the friends say at the picnic, in every language (docs/languages.md): one file per language in
// lines/, one line here. The same keys in every language; a test checks it.
import en from './lines/en.js';
import de from './lines/de.js';
import juiceEn from './lines/juice-en.js';
import juiceDe from './lines/juice-de.js';

export const LINES = { en, de };
// The juice (pour-juice.js) has its own lines, in the same way.
export const JUICE_LINES = { en: juiceEn, de: juiceDe };
