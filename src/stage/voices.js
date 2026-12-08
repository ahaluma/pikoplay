// One voice per character, made only from pitch and speaking rate, so it works on devices with a single
// English voice. Characters who talk to each other differ clearly in pitch or rate.
export const RATE = 1.15;

export const VOICES = {
  bear: { pitch: 0.5, rate: 0.75 },
  kangaroo: { pitch: 0.75, rate: 1.3 },
  frog: { pitch: 0.6, rate: 1.25 },
  fox: { pitch: 0.75, rate: 1.0 },
  smiley: { pitch: 0.9, rate: 0.8 },
  piko: { pitch: 1.0, rate: 0.9 },
  dino: { pitch: 1.25, rate: 1.05 },
  cat: { pitch: 1.25, rate: 0.75 },
  penguin: { pitch: 1.4, rate: 0.95 },
  squirrel: { pitch: 1.4, rate: 1.35 },
  hedgehog: { pitch: 1.55, rate: 0.8 },
  unicorn: { pitch: 1.65, rate: 1.1 },
  hare: { pitch: 1.8, rate: 1.2 },
  mouse: { pitch: 2.0, rate: 0.95 },
};

export function voiceOf(character) {
  const v = VOICES[character];
  if (!v) throw new Error(`No voice for ${character}`);
  return v;
}

// About how long a sentence takes; without sound the stage waits this long so it can be read.
export const duration = (text) => Math.max(900, text.length * 60 + 400);

// Picks the device's English voice: the browser's own language first if it is English, then any English one.
export function pickVoice(voices = [], languages = []) {
  const en = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
  for (const l of languages) {
    const hit = en.find((v) => v.lang.toLowerCase() === l.toLowerCase());
    if (hit) return hit;
  }
  return en.find((v) => v.localService) ?? en[0] ?? null;
}

// Speech output with each character's voice. Ends when the sentence is spoken (or, silent, after its duration).
export class Speaker {
  constructor({ synth = globalThis.speechSynthesis, Utterance = globalThis.SpeechSynthesisUtterance, on = true, speed = 1 } = {}) {
    Object.assign(this, { synth, Utterance, on, speed, log: [] });
  }

  get audible() {
    return Boolean(this.on && this.speed === 1 && this.synth && this.Utterance);
  }

  voice() {
    this.chosen ??= pickVoice(this.synth?.getVoices?.() ?? [], globalThis.navigator?.languages ?? []);
    return this.chosen;
  }

  // Some devices only speak after a touch: call once from a tap.
  wake() {
    try { if (this.audible) this.synth.speak(new this.Utterance('')); } catch { /* no speech output */ }
  }

  stop() {
    try { this.synth?.cancel?.(); } catch { /* nothing to stop */ }
  }

  speak(character, text) {
    const { pitch, rate } = voiceOf(character);
    this.log.push({ character, text });
    if (this.log.length > 200) this.log.shift();
    const ms = (duration(text) / RATE) * this.speed;
    return new Promise((done) => {
      if (!this.audible) { setTimeout(done, ms); return; }
      let finished = false;
      const end = () => { if (!finished) { finished = true; done(); } };
      try {
        const u = new this.Utterance(text);
        const v = this.voice();
        u.lang = v?.lang ?? 'en-GB';
        if (v) u.voice = v;
        u.pitch = pitch;
        u.rate = Math.round(rate * RATE * 100) / 100;
        u.onend = end;
        u.onerror = end;
        setTimeout(end, ms * 2.5);
        this.synth.cancel();
        this.synth.speak(u);
      } catch { setTimeout(end, ms); }
    });
  }
}
