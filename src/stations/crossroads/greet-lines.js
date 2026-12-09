// What the friends say about the changing greetings (src/core/greeting-pattern.js), in every language
// (docs/languages.md): one file per language in greet-lines/, one line here. The same keys in every language;
// a test checks it. c, b: characters; word, a, next: greetings without their full stop ("Howdy").
import en from './greet-lines/en.js';
import de from './greet-lines/de.js';

export const LINES = { en, de };
