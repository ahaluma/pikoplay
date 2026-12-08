// The pond preview: the stage with Piko, the player's character and a guest at the pond, ducks to tap, and
// no maths yet. It shows that the stage, the characters, speech and tap help work, until the pond station
// (next step) and the frame (step 4) take over. See docs/stage.md.
//
//   ?guest=fox  pick the guest    ?guest=none  no guest    ?mute  captions instead of speech
//   ?fast       everything runs at 3 % of the time         ?seed=7  fixed chance
import { Stage } from './stage/stage.js';
import { pondBackdrop } from './stage/backdrops/pond.js';
import { Speaker } from './stage/speech.js';
import { switches, seeded, beat } from './stage/tools.js';
import { PICKABLE } from '../content/characters.js';
import { pickSpeaker, said, whoBrings } from './core/cast.js';

const s = switches(globalThis.location?.search ?? '');
beat.tempo = s.tempo;
const random = s.seed ? seeded(s.seed) : Math.random;

const PLAYER = 'smiley';
const others = PICKABLE.filter((c) => c !== PLAYER);
const guest = s.guest === 'none' ? null : others.includes(s.guest) ? s.guest : others[Math.floor(random() * others.length)];
// The cast of this scene: key -> drawing. Only these keys have a seat; nobody asks for another one.
const cast = { piko: 'piko', player: PLAYER, ...(guest ? { guest } : {}) };
const present = Object.keys(cast);

const speaker = new Speaker({ tempo: s.tempo, mute: s.mute });
const stage = new Stage(document.querySelector('#stage'), { speaker, patient: s.patient });
let talk = {};

// Whoever has spoken least says the line; everybody else looks at them.
async function line(text, from = present) {
  const who = pickSpeaker(from, talk, random);
  await Promise.all(present.filter((k) => k !== who).map((k) => stage.look(k, who)));
  await stage.say(who, text);
  talk = said(talk, who);
  return who;
}

const everybodyLooks = (at) => Promise.all(present.map((k) => stage.look(k, at)));

async function visit() {
  stage.showStation(pondBackdrop());
  for (const key of present) stage.addCharacter(key, cast[key], { outside: 'right' });
  const ducks = [];
  for (let i = 0; i < 5; i += 1) ducks.push(await stage.bring('duck', `duck:far:${i}`, { s: 0.7 }));

  // The round button starts: on many devices speech only works after a first touch.
  await stage.next({ ms: 600000 });
  stage.clearAnswers();
  speaker.wake();

  // Everybody comes at the same time: Piko flies, the others walk.
  await Promise.all(present.map((k, i) => stage.pause(i * 250).then(() => (k === 'piko' ? stage.flyTo(k, `seat:${k}`) : stage.walkTo(k, `seat:${k}`)))));
  await Promise.all(ducks.map((d, i) => stage.slide(d, `duck:front:${i}`, { ms: 1400, s: 1 })));
  await everybodyLooks('duck:front:2');

  await line('Look, the ducks are swimming over.');
  if (guest) await stage.thinks('guest', 1500);
  await line('I think they are hungry.');

  // Bringing things rotates: today somebody else may bring the bread.
  const { who } = whoBrings(present, 'bread', [], { random });
  const bag = await stage.bring('bag', 'bag');
  await stage.glow(bag);
  await line('I brought bread.', [who]);

  // Tap a duck. Nobody says how: everybody looks at the ducks, the ducks glow, and after a while a hand shows it.
  for (let round = 0; round < 2; round += 1) {
    await everybodyLooks('duck:front:2');
    const tapped = await stage.tap(ducks.map((d, i) => ({ at: d, value: i })));
    if (tapped == null || typeof tapped === 'object') continue;
    const duck = ducks[tapped];
    await everybodyLooks(duck);
    await stage.change(duck, 'duck-diving');
    await stage.pause(700);
    await stage.change(duck, 'duck');
  }

  await everybodyLooks('player');
  await line('The ducks are happy.');
  await Promise.all(ducks.map((d, i) => stage.slide(d, `duck:back:${i}`, { ms: 1200, s: 0.9 })));
  await stage.next();
  visit();
}

visit();
