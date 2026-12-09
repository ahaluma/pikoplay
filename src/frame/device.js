// What this device and browser can do for PikoPlay (docs/frame.md#what-a-device-needs). The game needs a
// browser that speaks (speechSynthesis) with a voice in the child's language. The built-in browser of apps
// like Facebook or Instagram on Android has no speech output: there the game page and the parents' area say so
// and offer to open the page in Chrome.
//
// Pure apart from the defaults (navigator, speechSynthesis), which tests replace.
import { voicesIn } from '../stage/voices.js';
import { platformOf } from './install.js';
import { isStandalone } from './screen.js';

// An app's built-in browser: Android WebView ("; wv)") or a known in-app browser by its name in the user
// agent. Chrome Custom Tabs (WhatsApp, Gmail) are real Chrome and are not caught here.
export function inAppBrowser(ua = globalThis.navigator?.userAgent ?? '') {
  return /; wv\)/.test(ua) || /FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|Line\/|TikTok|musical_ly|Snapchat|Pinterest/.test(ua);
}

// A link that opens this page in Chrome on Android (an intent link); null elsewhere.
export function chromeLink(href = globalThis.location?.href ?? '', ua = globalThis.navigator?.userAgent ?? '') {
  if (!/Android/.test(ua)) return null;
  const url = new URL(href);
  return `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=${url.protocol.replace(':', '')};package=com.android.chrome;end`;
}

// The browser to recommend: Safari on iPhone and iPad (every browser there is Safari inside, and only Safari
// installs on the home screen), Chrome elsewhere.
export function browserFor(ua = globalThis.navigator?.userAgent ?? '', touchPoints = globalThis.navigator?.maxTouchPoints ?? 0) {
  return platformOf(ua, touchPoints) === 'ios' ? 'Safari' : 'Chrome';
}

// Whether the browser has speech output at all.
export const canSpeak = (w = globalThis) => Boolean(w.speechSynthesis && w.SpeechSynthesisUtterance);

// The device's voices. Android Chrome lists them a moment after the page opens: wait for them up to ms.
export function deviceVoices(synth = globalThis.speechSynthesis, ms = 1500) {
  const now = () => { try { return synth?.getVoices?.() ?? []; } catch { return []; } };
  if (!synth || now().length) return Promise.resolve(now());
  return new Promise((done) => {
    const finish = () => { synth.removeEventListener?.('voiceschanged', finish); clearTimeout(clock); done(now()); };
    const clock = setTimeout(finish, ms);
    synth.addEventListener?.('voiceschanged', finish);
  });
}

// What a parent needs to know about this device, for the languages the children play in.
//   speech:  'ok', 'none' (no speech output in this browser)
//   inApp:   the page runs in an app's built-in browser
//   voices:  { code: 'ok' | 'missing' | 'unknown' }  unknown: the browser lists no voices at all (it may still
//            speak with its default voice)
//   offline: the service worker keeps the files, so the game plays without internet
//   ios:     an iPhone or iPad
//   app:     PikoPlay runs from the home screen (on iPhone and iPad: its own data, kept even without visits)
export function deviceCheck({ codes = [], voices = [], speech = canSpeak(), ua = globalThis.navigator?.userAgent ?? '', touchPoints = globalThis.navigator?.maxTouchPoints ?? 0,
  offline = false, app = Boolean(isStandalone()) } = {}) {
  const voiceState = (code) => {
    if (!speech) return 'missing';
    if (!voices.length) return 'unknown';
    return voicesIn(voices, code).length ? 'ok' : 'missing';
  };
  return {
    speech: speech ? 'ok' : 'none',
    inApp: inAppBrowser(ua),
    voices: Object.fromEntries(codes.map((c) => [c, voiceState(c)])),
    offline,
    ios: platformOf(ua, touchPoints) === 'ios',
    app,
  };
}
