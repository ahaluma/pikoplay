// Speech output: every character with its own voice (src/stage/voices.js), all with the same device voice.
// Everything the game says is spoken; children do not read (docs/concept.md).
import { voiceOf, SPEECH_SPEED, PACE, chooseDeviceVoice } from './voices.js';

export const LANGUAGE = { code: 'en', bcp: 'en-GB' };

// What the speech engine gets: no quotation marks or ellipses, single spaces.
export const forEar = (text) => String(text).replace(/[“”"…]/g, '').replace(/\s+([,.!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();

// About how long a sentence takes. Without sound, the stage waits this long so it can be read.
export const speakingTime = (text) => Math.max(800, text.length * 62 + 400);

export class Speaker {
  // synth: window.speechSynthesis or a fake. tempo: 1, or 0.03 in a fast run. mute: never use the engine.
  constructor({ synth = globalThis.speechSynthesis, Utterance = globalThis.SpeechSynthesisUtterance, mute = false, tempo = 1, group = 'middle' } = {}) {
    Object.assign(this, { synth, Utterance, mute, tempo, group, on: true, voice: undefined, log: [] });
  }

  get audible() {
    return Boolean(this.on && !this.mute && this.tempo === 1 && this.synth && this.Utterance);
  }

  // The one device voice, chosen once per session.
  deviceVoice() {
    if (this.voice === undefined) this.voice = chooseDeviceVoice(this.synth?.getVoices?.() ?? [], LANGUAGE.code, globalThis.navigator?.languages ?? []);
    return this.voice;
  }

  // On some devices speech only works after a touch: nudge it once, empty, at the start.
  wake() {
    try {
      this.synth?.getVoices?.();
      if (this.audible) this.synth.speak(new this.Utterance(''));
    } catch {
      // No speech output: the game still shows the sentences in the caption.
    }
  }

  switchOn(on) {
    this.on = on;
    if (!on) this.hush();
  }

  hush() {
    try {
      this.synth?.cancel?.();
    } catch {
      // nothing to stop
    }
  }

  // Speaks the sentence in the character's voice. Without a character it is an error. Ends when the sentence
  // has ended. The age group makes all voices equally slower or faster and leaves its pause after a sentence.
  speak(who, text) {
    const pace = PACE[this.group] ?? PACE.middle, { pitch, rate: own } = voiceOf(who);
    const rate = Math.round(own * pace.rate * SPEECH_SPEED * 100) / 100;
    const sentence = forEar(text), voice = this.deviceVoice();
    this.log.push({ who, text: sentence, pitch, rate });
    if (this.log.length > 200) this.log.shift();
    const ms = speakingTime(sentence) / pace.rate / SPEECH_SPEED;
    const pause = (pace.pause * this.tempo) / SPEECH_SPEED;
    return new Promise((spoken) => {
      const done = () => (pause ? setTimeout(spoken, pause) : spoken());
      if (!this.audible) {
        setTimeout(done, ms * this.tempo);
        return;
      }
      try {
        const u = new this.Utterance(sentence);
        u.lang = voice?.lang ?? LANGUAGE.bcp;
        if (voice) u.voice = voice;
        u.pitch = pitch;
        u.rate = rate;
        let finished = false;
        const end = () => {
          if (finished) return;
          finished = true;
          done();
        };
        u.onend = end;
        u.onerror = end;
        // Some engines never report the end: go on after a generous time.
        setTimeout(end, ms * 2.4);
        this.synth.cancel();
        this.synth.speak(u);
      } catch {
        setTimeout(done, ms);
      }
    });
  }
}
