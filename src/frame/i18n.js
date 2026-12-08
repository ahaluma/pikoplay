// The website in the language of this device (docs/languages.md): t() for texts the scripts write, and
// translatePage() for the static pages, whose English text is marked with data-t="key".
//
//   data-t="key"          the element's content (may hold a link or a <b>)
//   data-t-label="key"    its aria-label
//   data-t-content="key"  its content attribute (<meta>)
import { table } from '../../content/lang/index.js';
import { LANGUAGES, SOURCE, language, setLanguage, bcp, cleanLanguage, languageFromAddress, languageFromBrowser, CHOOSABLE } from '../core/languages.js';
import { load } from './storage.js';

const UI = table('ui');

export { language };

// A text of the website in the language that holds, with {name} and the like filled in. A text missing in
// a translation is an error in the tests; in the browser the English one stands in.
export function t(key, vars = {}, code = language()) {
  const text = UI[code]?.[key] ?? UI[SOURCE][key];
  if (text === undefined) throw new Error(`No text for: ${key}`);
  return text.replace(/\{(\w+)\}/g, (_, k) => (vars[k] === undefined ? `{${k}}` : String(vars[k])));
}

// The language of this device: ?lang=<code> for checking, else what the parents chose (settings.language) if
// it can be chosen, else the browser's.
export function deviceLanguage({ search = globalThis.location?.search ?? '', settings = safeSettings(), browser = globalThis.navigator?.languages ?? [] } = {}) {
  const stored = cleanLanguage(settings?.language);
  return languageFromAddress(search) ?? (CHOOSABLE.includes(stored) ? stored : null) ?? languageFromBrowser(browser);
}

// The language a child hears: ?lang=<code> for checking, else the child's own while it can be chosen (a
// child set up during a check keeps its language, but hears it only once the language is ready).
export function childLanguage(child, { search = globalThis.location?.search ?? '' } = {}) {
  const own = cleanLanguage(child?.state?.profile?.language);
  return languageFromAddress(search) ?? (CHOOSABLE.includes(own) ? own : SOURCE);
}

function safeSettings() {
  try { return load().settings; } catch { return {}; }
}

// Sets the language and writes it into the page: lang attribute, marked texts, and ?lang= kept on the links
// to the other pages while it is used for checking.
export function translatePage(doc = globalThis.document, code = deviceLanguage()) {
  setLanguage(code);
  if (!doc) return code;
  doc.documentElement.lang = bcp(code).split('-')[0];
  if (code !== SOURCE) {
    for (const el of doc.querySelectorAll('[data-t]')) el.innerHTML = t(el.dataset.t);
    for (const el of doc.querySelectorAll('[data-t-label]')) el.setAttribute('aria-label', t(el.dataset.tLabel));
    for (const el of doc.querySelectorAll('[data-t-content]')) el.setAttribute('content', t(el.dataset.tContent));
  }
  keepAddressLanguage(doc);
  return code;
}

// While ?lang= is used, links to the other pages keep it, so a whole visit can be checked in one language.
export function keepAddressLanguage(root = globalThis.document) {
  const shown = languageFromAddress(globalThis.location?.search ?? '');
  if (!shown || !root) return;
  for (const a of root.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (!/^(\.\/|[\w-]+\.html)/.test(href) || /[?&]lang=/.test(href)) continue;
    const [path, hash = ''] = href.split('#');
    a.setAttribute('href', `${path}${path.includes('?') ? '&' : '?'}lang=${shown}${hash ? `#${hash}` : ''}`);
  }
}

export const languageName = (code) => LANGUAGES[code].name;
