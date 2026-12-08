import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { model } from '../content/model/index.js';
import { CHARACTERS } from '../content/characters.js';
import UI from '../content/lang/ui.js';
import DE_NAMES from '../content/lang/de/names.js';
import { LANGUAGES, CODES, TRANSLATED, setLanguage, language, inLanguage, languageFromBrowser, languageFromAddress, choosable, cleanLanguage } from '../src/core/languages.js';
import { t, deviceLanguage, childLanguage } from '../src/frame/i18n.js';
import { MODEL_TEXT, skillName, activityTip, stationName } from '../src/frame/model-text.js';
import { nameOf } from '../src/frame/faces.js';
import { newChild, editChild, addChild, cleanChild } from '../src/frame/children.js';
import { emptyData } from '../src/frame/storage.js';
import { summaryLine } from '../src/frame/report.js';
import { Speaker } from '../src/stage/speech.js';
import { choosePlayerVoice } from '../src/stage/voices.js';

const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

test('the language holds until it is set again; inLanguage sets the one before back', () => {
  assert.equal(language(), 'en');
  assert.equal(inLanguage('de', () => language()), 'de');
  assert.equal(language(), 'en');
  assert.throws(() => inLanguage('de', () => { throw new Error('x'); }));
  assert.equal(language(), 'en');
  assert.throws(() => setLanguage('xx'));
});

test('the browser, the address and stored values give a language only when it is one of ours', () => {
  assert.equal(languageFromBrowser(['de-AT', 'en'], ['en', 'de']), 'de');
  assert.equal(languageFromBrowser(['fr-FR', 'en-US'], ['en', 'de']), 'en');
  assert.equal(languageFromBrowser(['de-DE'], ['en']), 'en', 'a language that is not ready is not taken from the browser');
  assert.equal(languageFromBrowser([]), 'en');
  assert.equal(languageFromAddress('?lang=de&fast'), 'de');
  assert.equal(languageFromAddress('?lang=xx'), null);
  assert.equal(cleanLanguage('de'), 'de');
  assert.equal(cleanLanguage('klingon'), null);
  assert.ok(choosable('?lang=de').includes('de'), '?lang= shows a language for checking, ready or not');
  for (const c of choosable('')) assert.ok(LANGUAGES[c].ready);
});

test('the device language: ?lang= first, then what the parents chose if it can be chosen, then the browser', () => {
  assert.equal(deviceLanguage({ search: '?lang=de', settings: { language: 'en' }, browser: ['en'] }), 'de');
  assert.equal(deviceLanguage({ search: '', settings: { language: 'en' }, browser: ['de'] }), 'en');
  assert.equal(deviceLanguage({ search: '', settings: { language: null }, browser: ['fr'] }), 'en');
  const notReady = CODES.find((c) => !LANGUAGES[c].ready);
  if (notReady) assert.equal(deviceLanguage({ search: '', settings: { language: notReady }, browser: [] }), 'en');
});

test('a child keeps its language; it hears it while the language can be chosen, or with ?lang=', () => {
  const c = newChild({ name: 'Mia', language: 'de' }, { id: 'a', now: 1 });
  assert.equal(c.state.profile.language, 'de');
  assert.equal(newChild({ name: 'Mia' }).state.profile.language, 'en');
  assert.equal(newChild({ name: 'Mia', language: 'xx' }).state.profile.language, 'en');
  assert.equal(cleanChild({ ...c, state: { ...c.state, profile: { ...c.state.profile, language: 'xx' } } }).state.profile.language, 'en');
  const d = editChild(addChild(emptyData(), c), 'a', { language: 'en' });
  assert.equal(d.children[0].state.profile.language, 'en');
  assert.equal(childLanguage(c, { search: '?lang=de' }), 'de');
  assert.equal(childLanguage(c, { search: '' }), LANGUAGES.de.ready ? 'de' : 'en');
});

test('every website text is there in every language, with the same placeholders', () => {
  const keys = Object.keys(UI.en);
  for (const code of CODES) {
    assert.ok(UI[code], `no website texts for ${code}`);
    assert.deepEqual(Object.keys(UI[code]).sort(), [...keys].sort(), `keys of ${code}`);
    for (const k of keys) {
      assert.ok(UI[code][k].trim(), `${code} ${k} is empty`);
      assert.equal(placeholders(UI[code][k]), placeholders(UI.en[k]), `${code} ${k}: placeholders`);
    }
  }
  assert.equal(t('gate.task', { a: 3, b: 4 }, 'de'), 'Wie viel ist 3 mal 4?');
  assert.throws(() => t('no.such.key'));
});

// The English text stays in the pages, for search engines and without JavaScript; it must be the one in the
// table, so a translator only works from the table.
test('the pages carry the English text of the table, and every key they mark exists', () => {
  const norm = (s) => s.replace(/\s+/g, ' ').trim().replace(/&#39;/g, "'");
  for (const page of ['index.html', 'play.html', 'parents.html', 'install.html']) {
    const html = readFileSync(page, 'utf8');
    const content = [...html.matchAll(/<(\w+)\b[^>]*\sdata-t="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)];
    assert.ok(content.length, `${page} marks no text`);
    for (const [, , key, inner] of content) {
      assert.ok(UI.en[key] !== undefined, `${page}: no text for ${key}`);
      assert.equal(norm(inner), norm(UI.en[key]), `${page}: ${key}`);
    }
    for (const [, attr, key] of html.matchAll(/data-t-(label|content)="([^"]+)"/g)) {
      assert.ok(UI.en[key] !== undefined, `${page}: no text for ${key}`);
      const el = html.slice(0, html.indexOf(`data-t-${attr}="${key}"`)).lastIndexOf('<');
      const tag = html.slice(el, html.indexOf('>', el));
      const value = tag.match(attr === 'label' ? /(?<![-\w])aria-label="([^"]*)"/ : /(?<![-\w])content="([^"]*)"/)[1];
      assert.equal(value, UI.en[key], `${page}: ${attr} ${key}`);
    }
  }
});

test('what parents read of the model is there in every translation: skills, tips, stations', () => {
  for (const code of TRANSLATED) {
    const m = MODEL_TEXT[code];
    assert.ok(m, `no model texts for ${code}`);
    for (const s of model.skills) assert.ok(m.skills[s.id], `${code}: no name for skill ${s.id}`);
    assert.deepEqual(Object.keys(m.skills).filter((id) => !model.skill[id]), [], `${code}: names for skills that do not exist`);
    for (const a of model.activities.filter((x) => x.parents)) {
      assert.ok(m.activities[a.id]?.tip && m.activities[a.id]?.why && m.activities[a.id]?.name, `${code}: activity ${a.id}`);
    }
    for (const s of model.stations) assert.ok(m.stations[s.id], `${code}: station ${s.id}`);
  }
  assert.equal(skillName(model, 'N6-3', 'de'), 'Anzahl bestimmen bis 3');
  assert.equal(skillName(model, 'N6-3', 'en'), 'Find how many up to 3');
  assert.match(activityTip(model, 'feed-ducks', 'de'), /Enten/);
  assert.equal(stationName(model, 'pond', 'de'), 'Teich');
});

test('every character has a German name with its cases', () => {
  for (const c of Object.keys(CHARACTERS)) {
    const n = DE_NAMES[c];
    assert.ok(n, `no German name for ${c}`);
    for (const k of ['name', 'nom', 'acc', 'dat', 'pronoun']) assert.ok(n[k], `${c}: ${k}`);
    assert.ok(n.nom.endsWith(n.name) || n.nom === n.name, `${c}: ${n.nom}`);
  }
  assert.equal(nameOf('bear', 'de'), 'Bär');
  assert.equal(nameOf('bear', 'en'), 'Bear');
});

test('the parents area speaks the language that holds', () => {
  const c = newChild({ name: 'Mia' }, { id: 'a', now: 1 });
  assert.equal(inLanguage('de', () => summaryLine(model, c)), 'Hat noch nicht gespielt.');
  assert.equal(summaryLine(model, c), 'Has not played yet.');
});

test('the speaker takes a device voice in its language', () => {
  const voices = [
    { name: 'Daniel', lang: 'en-GB', localService: true },
    { name: 'Anna', lang: 'de-DE', localService: true },
    { name: 'Markus', lang: 'de-DE', localService: true },
  ];
  const synth = { getVoices: () => voices };
  assert.equal(new Speaker({ synth, language: 'de' }).deviceVoice().lang, 'de-DE');
  assert.equal(new Speaker({ synth, language: 'en' }).deviceVoice().lang, 'en-GB');
  assert.equal(inLanguage('de', () => new Speaker({ synth })).language, 'de');
  assert.equal(choosePlayerVoice(voices, 'girl', 'de')?.name, 'Anna');
  assert.equal(choosePlayerVoice(voices, 'boy', 'de')?.name, 'Markus');
});

test('translatePage writes the marked texts, labels and meta contents, and the lang attribute', async () => {
  const { translatePage } = await import('../src/frame/i18n.js');
  const el = (data) => ({ dataset: data, innerHTML: '', attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } });
  const text = el({ t: 'nav.parents' }), label = el({ tLabel: 'landing.friends' }), meta = el({ tContent: 'site.title' });
  const doc = {
    documentElement: { lang: 'en' },
    querySelectorAll: (sel) => ({ '[data-t]': [text], '[data-t-label]': [label], '[data-t-content]': [meta], 'a[href]': [] })[sel] ?? [],
  };
  try {
    translatePage(doc, 'de');
    assert.equal(doc.documentElement.lang, 'de');
    assert.equal(text.innerHTML, 'Eltern');
    assert.equal(label.attrs['aria-label'], 'Piko und Freunde');
    assert.equal(meta.attrs.content, UI.de['site.title']);
  } finally {
    setLanguage('en');
  }
});
