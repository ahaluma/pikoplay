// The language packs (docs/languages.md): one folder per language, one line here. The game's code never
// names a language; it asks this table for the part it needs in the language that holds.
//
// Every language brings:   grammar  numbers  talk  ui
// Every language but English (the language the model is written in) also brings:
//                          names (characters, with cases where the language has them)
//                          model (skill names, tips and station names for parents)
//                          phrasings and terms (the question wordings and the words a child must understand)
//
// Adding a language: copy a folder, write it in that language (never word for word), add it here and to
// LANGUAGES (src/core/languages.js) with ready: false. The tests list what is still missing.
import enGrammar from './en/grammar.js';
import enNumbers from './en/numbers.js';
import enTalk from './en/talk.js';
import enUi from './en/ui.js';
import deGrammar from './de/grammar.js';
import deNumbers from './de/numbers.js';
import deTalk from './de/talk.js';
import deUi from './de/ui.js';
import deNames from './de/names.js';
import * as deModel from './de/model.js';
import dePhrasings from './de/phrasings.js';
import deTerms from './de/terms.js';

export const PACKS = {
  en: { grammar: enGrammar, numbers: enNumbers, talk: enTalk, ui: enUi },
  de: { grammar: deGrammar, numbers: deNumbers, talk: deTalk, ui: deUi, names: deNames, model: deModel, phrasings: dePhrasings, terms: deTerms },
};

// One part of every language that has it: table('talk') is { en: {...}, de: {...} }.
export const table = (part) => Object.fromEntries(Object.entries(PACKS).filter(([, p]) => p[part]).map(([code, p]) => [code, p[part]]));

// What every language must bring, and what every language but the source must bring too.
export const PARTS = ['grammar', 'numbers', 'talk', 'ui'];
export const TRANSLATED_PARTS = ['names', 'model', 'phrasings', 'terms'];
