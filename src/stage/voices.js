// A voice of its own for every character. It comes only from pitch and rate on top of the one device voice,
// so that it works on devices with a single English voice. The values live in content/characters.js.
// Pure: the device voices come in as an argument.
import { CHARACTERS } from '../../content/characters.js';

// All characters speak this much faster than the table (1.2 = 20 % faster). The gaps between voices stay.
export const SPEECH_SPEED = 1.2;

// Eleven voices from one: any two characters are at least this far apart in pitch or in rate.
export const PITCH_GAP = 0.25;
export const RATE_GAP = 0.2;
const far = (a, b, gap) => Math.abs(a - b) > gap - 1e-9;

// A call without a character or with an unknown one is an error.
export function voiceOf(who) {
  const voice = CHARACTERS[who]?.voice;
  if (!voice) throw new Error(`No voice for the character: ${who}`);
  return voice;
}

export const distinct = (a, b) => far(voiceOf(a).pitch, voiceOf(b).pitch, PITCH_GAP) || far(voiceOf(a).rate, voiceOf(b).rate, RATE_GAP);

// Speech pace by the child's age group (src/core/age-group.js): the little ones hear everybody a bit slower
// and get a pause after each sentence.
export const PACE = {
  little: { rate: 0.85, pause: 500 },
  middle: { rate: 1, pause: 0 },
  big: { rate: 1.04, pause: 0 },
  school: { rate: 1.1, pause: 0 },
};

// The device's voices in a language ('en'), regional ones first in the order the browser prefers.
function inLanguage(voices, code, preferred = []) {
  const all = (voices ?? []).filter((v) => new RegExp(`^${code}([-_]|$)`, 'i').test(v.lang ?? ''));
  const norm = (s) => String(s).toLowerCase().replace('_', '-');
  const region = preferred.map(norm).filter((p) => p.startsWith(`${code}-`));
  const front = all.filter((v) => region.includes(norm(v.lang)));
  return [...front, ...all.filter((v) => !front.includes(v))];
}

// The one device voice for all characters: the first local one in the language, otherwise the first one in
// the language. null without a fitting voice (then the browser's default speaks, in the right language).
export function chooseDeviceVoice(voices, code = 'en', preferred = []) {
  const list = inLanguage(voices, code, preferred);
  return list.find((v) => v.localService) ?? list[0] ?? null;
}
