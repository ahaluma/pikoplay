// Android and other devices: speech output, voices that come late, captions where nothing can be heard,
// and the device check of the parents' area (docs/frame.md#what-a-device-needs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Speaker } from '../src/stage/speech.js';
import { inAppBrowser, chromeLink, deviceCheck, deviceVoices, browserFor } from '../src/frame/device.js';

class Utterance { constructor(text) { this.text = text; } }
const GB = { name: 'English United Kingdom', lang: 'en-GB', localService: true };
const DE = { name: 'de-de-x-deb-local', lang: 'de-DE', localService: true };

const CHROME = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const WEBVIEW = 'Mozilla/5.0 (Linux; Android 13; Pixel 7; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36';
const INSTAGRAM = `${CHROME} Instagram 312.0.0.0 Android`;
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

test('voices that Android lists only later are taken as soon as they are there', async () => {
  let list = [];
  const spoken = [];
  const synth = { getVoices: () => list, cancel() {}, speak(u) { spoken.push(u); setTimeout(() => { u.onstart?.(); u.onend(); }, 1); } };
  const s = new Speaker({ synth, Utterance, language: 'de' });
  await s.speak('piko', 'Hallo.');
  assert.equal(spoken[0].voice, undefined, 'no voice yet: the default voice of the language speaks');
  assert.equal(spoken[0].lang, 'de-DE');
  list = [GB, DE];
  await s.speak('piko', 'Da sind die Enten.');
  assert.equal(spoken[1].voice.name, DE.name);
  list = [GB];
  await s.speak('piko', 'Noch einmal.');
  assert.equal(spoken[2].voice.name, DE.name, 'once chosen from a real list, the voice stays');
});

test('captions show by themselves where the child would hear nothing', async () => {
  const synth = (voices) => ({ getVoices: () => voices, cancel() {}, speak(u) { setTimeout(() => { u.onstart?.(); u.onend(); }, 1); } });
  assert.equal(new Speaker({ synth: synth([GB, DE]), Utterance, language: 'de' }).captions, false);
  assert.equal(new Speaker({ synth: synth([]), Utterance, language: 'de' }).captions, false, 'voices not loaded yet: it may still speak');
  assert.equal(new Speaker({ synth: synth([GB]), Utterance, language: 'de' }).captions, true, 'no German voice');
  assert.equal(new Speaker({ synth: undefined, Utterance: undefined, language: 'en' }).captions, true, 'no speech output (WebView)');
  assert.equal(new Speaker({ synth: synth([GB]), Utterance, language: 'en', mute: true }).captions, true);

  const failing = { getVoices: () => [GB], cancel() {}, speak(u) { setTimeout(() => u.onerror({ error: 'synthesis-failed' }), 1); } };
  const s = new Speaker({ synth: failing, Utterance, language: 'en' });
  assert.equal(s.captions, false);
  await s.speak('piko', 'Hello.');
  assert.equal(s.captions, true, 'the engine cannot speak here');

  const stopped = { getVoices: () => [GB], cancel() {}, speak(u) { setTimeout(() => u.onerror({ error: 'interrupted' }), 1); } };
  const t = new Speaker({ synth: stopped, Utterance, language: 'en' });
  await t.speak('piko', 'Hello.');
  assert.equal(t.captions, false, 'stopped by the game is no failure');
});

test('an app\'s built-in browser is recognised, and Android gets a link to Chrome', () => {
  assert.equal(inAppBrowser(CHROME), false);
  assert.equal(inAppBrowser(WEBVIEW), true);
  assert.equal(inAppBrowser(INSTAGRAM), true);
  assert.equal(inAppBrowser(IPHONE), false);
  assert.equal(chromeLink('https://example.org/pikoplay/play.html?lang=de', CHROME),
    'intent://example.org/pikoplay/play.html?lang=de#Intent;scheme=https;package=com.android.chrome;end');
  assert.equal(chromeLink('https://example.org/play.html', IPHONE), null);
});

test('the device check names speech, a voice per language and offline', async () => {
  assert.deepEqual(deviceCheck({ codes: ['en', 'de'], voices: [GB], speech: true, ua: CHROME, offline: true }),
    { speech: 'ok', inApp: false, voices: { en: 'ok', de: 'missing' }, offline: true, ios: false, app: false });
  assert.deepEqual(deviceCheck({ codes: ['de'], voices: [], speech: true, ua: CHROME }).voices, { de: 'unknown' });
  assert.deepEqual(deviceCheck({ codes: ['de'], voices: [], speech: false, ua: WEBVIEW }),
    { speech: 'none', inApp: true, voices: { de: 'missing' }, offline: false, ios: false, app: false });
  const phone = deviceCheck({ codes: ['de'], voices: [DE], speech: true, ua: IPHONE, app: true });
  assert.equal(phone.ios, true);
  assert.equal(phone.app, true);
  assert.equal(deviceCheck({ ua: IPHONE, speech: true, app: false }).app, false);

  assert.deepEqual(await deviceVoices({ getVoices: () => [GB] }), [GB]);
  let list = [];
  const listeners = [];
  const late = { getVoices: () => list, addEventListener: (_, f) => listeners.push(f), removeEventListener() {} };
  const waiting = deviceVoices(late, 1000);
  list = [GB, DE];
  listeners.forEach((f) => f());
  assert.deepEqual(await waiting, [GB, DE]);
  assert.deepEqual(await deviceVoices({ getVoices: () => [], addEventListener() {}, removeEventListener() {} }, 5), []);
  assert.deepEqual(await deviceVoices(undefined), []);
});

test('iPhone and iPad are sent to Safari, everybody else to Chrome', () => {
  assert.equal(browserFor(IPHONE), 'Safari');
  assert.equal(browserFor(`${IPHONE} Instagram 312.0`), 'Safari', 'an app on the iPhone');
  assert.equal(browserFor('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.5 Safari/605.1.15', 5), 'Safari', 'an iPad says it is a Mac');
  assert.equal(browserFor(CHROME), 'Chrome');
  assert.equal(browserFor(WEBVIEW), 'Chrome');
  assert.equal(chromeLink('https://example.org/play.html', `${IPHONE} Instagram 312.0`), null, 'no Chrome button on the iPhone');
});

test('the game wakes speech before it waits for anything, so Safari lets it speak', async () => {
  const { readFileSync } = await import('node:fs');
  const game = readFileSync(new URL('../src/frame/game.js', import.meta.url), 'utf8');
  assert.equal((game.match(/\.wake\(\);\s*\n\s*await enterFullscreen\(\);/g) ?? []).length, 1, 'the one start wakes speech first');
  assert.equal((game.match(/startOnce\(\(\) => (visit|runVisit)\(id\)\)/g) ?? []).length, 2, 'a child and a parents\' run both start through it');
  assert.doesNotMatch(game, /await enterFullscreen\(\);[^}]*\.wake\(\)/, 'never after the await');
});

test('a second tap while the page turns does not start a second visit', async () => {
  const { readFileSync } = await import('node:fs');
  const game = readFileSync(new URL('../src/frame/game.js', import.meta.url), 'utf8');
  assert.match(game, /async function startOnce\(play\) \{\s*if \(started\) return;\s*started = true;/);
});

test('the game does not wait for an orientation lock that never answers', async () => {
  const { enterFullscreen } = await import('../src/frame/screen.js');
  const saved = { document: globalThis.document, screen: globalThis.screen };
  globalThis.document = { fullscreenElement: {} };
  globalThis.screen = { orientation: { lock: () => new Promise(() => {}) } };
  try {
    const t0 = Date.now();
    await enterFullscreen({});
    assert.ok(Date.now() - t0 < 2500, 'went on after the wait');
  } finally {
    Object.assign(globalThis, saved);
  }
});
