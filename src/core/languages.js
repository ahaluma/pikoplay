// The languages of PikoPlay (docs/languages.md). English is the language the game is written in; every other
// language is a translation with the same keys.
//
// Which language holds right now is a value that stays until it is set again, like the stage's tempo: the
// frame sets it when a page opens (the device's language) and when a child starts to play (the child's
// language). So the many small helpers that put words together need no extra argument, and the controller
// and the model stay untouched: only what is spoken or written asks for the language.
// Pure: no DOM, no storage.

//   name   how the language calls itself, for the choice in the parents' area
//   bcp    the language tag for the speech engine and the page's lang attribute
//   ready  the language is in the choice. A language only comes into the choice when everything a child
//          can hear is translated, so that no child ever hears half one language and half another.
//          Before that, ?lang=<code> shows it for checking.
export const LANGUAGES = {
  en: { name: 'English', bcp: 'en-GB', ready: true },
  de: { name: 'Deutsch', bcp: 'de-DE', ready: false },
};
export const CODES = Object.keys(LANGUAGES);
export const SOURCE = 'en';
export const TRANSLATED = CODES.filter((c) => c !== SOURCE);
export const CHOOSABLE = CODES.filter((c) => LANGUAGES[c].ready);

const now = { code: SOURCE };

export function setLanguage(code = SOURCE) {
  if (!LANGUAGES[code]) throw new Error(`There is no such language: ${code}`);
  now.code = code;
}

export const language = () => now.code;
export const bcp = (code = now.code) => LANGUAGES[code].bcp;

// Runs fn in a language and sets the one before back afterwards (tests, tools).
export function inLanguage(code, fn) {
  const before = now.code;
  setLanguage(code);
  let result;
  try {
    result = fn();
  } catch (e) {
    now.code = before;
    throw e;
  }
  if (result && typeof result.then === 'function') return result.finally(() => { now.code = before; });
  now.code = before;
  return result;
}

// A stored language code, or null if it is none of ours.
export const cleanLanguage = (code) => (LANGUAGES[code] ? code : null);

// The language for a new device or a new child: the first of the browser's languages that can be chosen,
// else English. list: navigator.languages, like ['de-AT', 'en'].
export function languageFromBrowser(list = [], choosable = CHOOSABLE) {
  for (const l of list ?? []) {
    const code = String(l ?? '').toLowerCase().split(/[-_]/)[0];
    if (choosable.includes(code)) return code;
  }
  return SOURCE;
}

// ?lang=<code> shows a page and the game in that language, ready or not: for checking a translation. It
// wins over the device's and the child's language and is never stored. null without it.
export function languageFromAddress(search = '') {
  return cleanLanguage(new URLSearchParams(search).get('lang'));
}

// The languages a parent can choose from on this page: the ready ones, and the one from the address.
export const choosable = (search = '') => {
  const shown = languageFromAddress(search);
  return CODES.filter((c) => LANGUAGES[c].ready || c === shown);
};
