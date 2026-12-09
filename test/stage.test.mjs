// The stage: characters, voices, things, tap help and the pond backdrop. Only the pure parts; the preview
// (index.html) shows the rest in a browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CHARACTERS, PICKABLE, PIKO } from '../content/characters.js';
import { CHARACTERS as ROLES } from '../content/model/figures.js';
import { DRAWING, BACK, FIGURES, HEAD_Y, HEAD_H, HALF_WIDTH, SCALE, stamp } from '../src/stage/figures.js';
import { voiceOf, distinct, chooseDeviceVoice, PACE, speakingRate, MIN_RATE } from '../src/stage/voices.js';
import { Speaker, forEar, sayAs } from '../src/stage/speech.js';
import { THINGS, THING_SIZE, thingPicture, dotPicture, SIDEWAYS } from '../src/stage/things.js';
import { magnet, pulled, tapRadius, handMove, MIN_TARGET } from '../src/stage/input.js';
import { Stage, INTERFACE, seatOf, namedPlace } from '../src/stage/stage.js';
import { isAnswer } from '../src/stage/script-stage.js';
import { pondBackdrop, PLACES, LAYER } from '../src/stage/backdrops/pond.js';
import { GROUPS } from '../src/core/age-group.js';
import { seeded, switches } from '../src/stage/tools.js';

test('Piko and fourteen characters to pick, each drawn from the front and the back, with sizes', () => {
  assert.equal(PICKABLE.length, 14);
  assert.ok(!PICKABLE.includes(PIKO));
  assert.ok(PICKABLE.includes('polarbear'));
  assert.deepEqual([...FIGURES].sort(), Object.keys(CHARACTERS).sort());
  for (const f of FIGURES) {
    for (const part of ['class="breathe"', 'class="head"', 'class="lid"', 'class="mouth"']) assert.ok(DRAWING[f]().includes(part), `${f}: ${part}`);
    assert.ok(BACK[f]().length > 20, `${f} from behind`);
    for (const table of [HEAD_Y, HEAD_H, HALF_WIDTH]) assert.ok(table[f] > 0, f);
    assert.ok(SCALE[f] > 0.5 && SCALE[f] < 1.5, `${f}: scale ${SCALE[f]}`);
    assert.ok(stamp(f).includes('clip-path'), f);
  }
});

test('taller characters stand taller', () => {
  const byHeight = PICKABLE.slice().sort((a, b) => CHARACTERS[b].height - CHARACTERS[a].height);
  assert.deepEqual(PICKABLE, byHeight);
});

test('every two characters sound different, and an unknown character has no voice', () => {
  for (const a of FIGURES) for (const b of FIGURES) if (a < b) assert.ok(distinct(a, b), `${a} and ${b} sound the same`);
  assert.throws(() => voiceOf('queen'), /No voice for the character: queen/);
  assert.throws(() => voiceOf(undefined), /No voice/);
  for (const g of GROUPS) assert.ok(PACE[g], g);
});

test('everybody speaks slower than a device voice normally does, the little ones slowest, never too slow', () => {
  for (const g of GROUPS) assert.ok(speakingRate(1, g) < 1, `a plain voice is not slower for ${g}`);
  assert.ok(speakingRate(1, 'little') < speakingRate(1, 'middle'));
  for (const g of GROUPS) for (const c of FIGURES) assert.ok(speakingRate(voiceOf(c).rate, g) >= MIN_RATE, `${c} drags for ${g}`);
});

test('the device voice: English, regional first, local first', () => {
  const voices = [
    { name: 'German', lang: 'de-DE', localService: true },
    { name: 'US remote', lang: 'en-US', localService: false },
    { name: 'GB local', lang: 'en-GB', localService: true },
    { name: 'IN', lang: 'en_IN', localService: false },
  ];
  assert.equal(chooseDeviceVoice(voices, 'en').name, 'GB local');
  assert.equal(chooseDeviceVoice(voices, 'en', ['en-IN']).name, 'GB local');
  assert.equal(chooseDeviceVoice(voices.filter((v) => v.localService === false), 'en', ['en-IN']).name, 'IN');
  assert.equal(chooseDeviceVoice([{ name: 'German', lang: 'de-DE' }], 'en'), null);
});

test('the speaker speaks in the character\'s voice, and waits without sound', async () => {
  const spoken = [];
  class Utterance { constructor(text) { this.text = text; } }
  const synth = { getVoices: () => [{ name: 'GB', lang: 'en-GB', localService: true }], cancel() {}, speak(u) { spoken.push(u); setTimeout(() => { u.onstart?.(); u.onend(); }, 1); } };
  const s = new Speaker({ synth, Utterance });
  await s.speak('bear', 'Look, “the ducks” …');
  assert.equal(spoken[0].text, 'Look, the ducks');
  assert.equal(spoken[0].pitch, 0.5);
  assert.equal(spoken[0].voice.name, 'GB');
  assert.equal(s.log[0].who, 'bear');
  const quiet = new Speaker({ synth, Utterance, mute: true, tempo: 0.001 });
  await quiet.speak('piko', 'Hello.');
  assert.equal(spoken.length, 1);
  assert.throws(() => s.speak('queen', 'Hi.'), /No voice/);
  assert.equal(forEar('One …  two.'), 'One two.');
  assert.equal(sayAs('Schau mal, Amseln! Eine Amsel fliegt weg.', 'de'), 'Schau mal, Amseln! Eine Amsel fliegt weg.');
  assert.equal(sayAs('Die Eltern schauen zu.', 'de'), 'Die Eltern schauen zu.');
  assert.equal(sayAs('Look, blackbirds!', 'en'), 'Look, blackbirds!');
});

test('every thing has a picture and a size; dot pictures go to twenty', () => {
  for (const t of THINGS) {
    assert.ok(thingPicture(t).length > 20, t);
    assert.ok(THING_SIZE[t], t);
  }
  for (const s of SIDEWAYS) assert.ok(THINGS.includes(s), s);
  for (let n = 0; n <= 20; n += 1) assert.ok(dotPicture(n).startsWith('<svg'), String(n));
  assert.throws(() => dotPicture(21), /No dot picture/);
  assert.throws(() => thingPicture('teapot'), /Unknown thing: teapot/);
});

test('tap help: generous targets, never smaller than 60 pixels, the hand never gives away an answer', () => {
  const a = { x: 0, y: 0, rx: 20, ry: 20, value: 'a' }, b = { x: 100, y: 0, rx: 20, ry: 20, value: 'b' };
  assert.equal(magnet([a, b], { x: 30, y: 10 }, 30).value, 'a');
  assert.equal(magnet([a, b], { x: 80, y: 0 }, 30).value, 'b');
  assert.equal(magnet([a, b], { x: 50, y: 200 }, 30), null);
  assert.equal(tapRadius(5, 1), MIN_TARGET / 2);
  assert.equal(tapRadius(5, 0.1, 40), 40);
  assert.equal(tapRadius(50, 1), 62);
  assert.equal(handMove([a]).kind, 'tap');
  assert.equal(handMove([a], [b]).kind, 'drag');
  // Several targets: the hand only lifts the thing or moves over all targets, so it never picks one.
  assert.equal(handMove([a], [a, b]).kind, 'lift');
  assert.deepEqual(handMove([a, b]).path, [a, b]);
});

test('moving things: destinations pull from far, spots draw the thing to their middle, areas only inside', () => {
  const spot = { x: 0, y: 0, rx: 20, ry: 20, value: 'board' };
  const pull = 100;
  // Well beside the spot, but within its pull: it counts. Beyond the pull: it does not.
  assert.equal(magnet([spot], { x: 110, y: 0 }, pull), spot);
  assert.equal(magnet([spot], { x: 130, y: 0 }, pull), null);
  // The pull catches the thing with a visible jump toward the middle, and holds it there near the centre.
  const edge = pulled(spot, { x: 110, y: 0 }, pull);
  assert.ok(edge.x < 110 * 0.7, String(edge.x));
  assert.deepEqual(pulled(spot, { x: 20, y: 0 }, pull), { x: 0, y: 0 });
  assert.deepEqual(pulled(null, { x: 300, y: 5 }, pull), { x: 300, y: 5 });
  // A free area (a bay) keeps the thing where it was let go, only drawn inside the edge.
  const bay = { x: 0, y: 0, rx: 200, ry: 100, free: true, value: 'left' };
  assert.deepEqual(pulled(bay, { x: 50, y: 20 }, pull), { x: 50, y: 20 });
  const out = pulled(bay, { x: 260, y: 0 }, pull);
  assert.ok(Math.abs(out.x - 170) < 1e-9 && out.y === 0, JSON.stringify(out));
  // A thing brought to a destination ends the question; a tap beside or on a character does not.
  assert.ok(isAnswer({ thing: 'd1', target: 'right', at: null }));
  assert.ok(!isAnswer({ miss: true }) && !isAnswer({ figure: 'piko' }));
  // The nearest destination wins.
  const far = { x: 400, y: 0, rx: 20, ry: 20, value: 'far' };
  assert.equal(magnet([spot, far], { x: 260, y: 0 }, 200), far);
});

test('the stage offers every method of its interface', () => {
  for (const m of INTERFACE) assert.equal(typeof Stage.prototype[m], 'function', m);
});

test('the pond has a seat for every role of the cast, and every place resolves', () => {
  const backdrop = pondBackdrop(), L = backdrop.layout;
  for (const role of ROLES) assert.ok(seatOf(L, role).x > 0, role);
  const names = ['duck:front:0', 'duck:back:4', 'duck:far:12', 'bay:left', 'bay:right:3', 'bay:left:crumb:1', 'flight:right:2',
    'reeds:1', 'flock:19', 'chain:3', 'scatter:7', 'air:2', 'sky:1', 'board', 'board:9', 'bag', 'basket', 'bin', 'at:board', 'at:bin',
    'stand:2', 'left', 'right'];
  for (const n of names) {
    const p = namedPlace(n, L, backdrop, {});
    for (const k of ['x', 'y', 'rx', 'ry']) assert.ok(Number.isFinite(p[k]), `${n}.${k}`);
  }
  assert.deepEqual([...new Set(names.map((n) => n.split(':')[0]))].sort(), [...PLACES].sort());
  for (const kind of Object.keys(LAYER)) assert.ok(THINGS.includes(kind), kind);
  const v = backdrop.views(1280, 720);
  for (const name of ['wide', 'near', 'bread', 'bays']) assert.equal(v[name].length, 4, name);
  // The close views stay inside the wide one.
  for (const name of ['bread', 'bays']) {
    assert.ok(v[name][0] >= v.near[0] && v[name][0] + v[name][2] <= v.near[0] + v.near[2] + 1e-9, name);
  }
});

test('a missing seat is a clear error, never "no seat: undefined"', () => {
  const backdrop = pondBackdrop(), L = backdrop.layout;
  assert.throws(() => seatOf(L, 'bear'), /No seat for "bear" at the pond; seats: piko, player, guest/);
  assert.throws(() => seatOf(L, undefined), /No seat for "undefined"/);
  // Without a guest in the scene, the guest's seat is not a place.
  const present = { piko: 'piko', player: 'smiley' };
  assert.ok(namedPlace('seat:player', L, backdrop, present).x > 0);
  assert.throws(() => namedPlace('seat:guest', L, backdrop, present), /"guest" is not in the scene, so there is no seat:guest; in the scene: piko, player/);
  assert.throws(() => namedPlace('pier', L, backdrop, present), /Unknown place at the pond: pier/);
});

test('switches and seeded chance', () => {
  const s = switches('?fast&mute&seed=7&guest=none');
  assert.equal(s.tempo, 0.03);
  assert.equal(s.mute, true);
  assert.equal(s.guest, 'none');
  const a = seeded(7), b = seeded(7);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
});

test('the speaker waits for the real end of a sentence, not for an end the engine reports at once', async () => {
  class Utterance { constructor(text) { this.text = text; } }
  // An engine that reports the end at once, before the sentence started, and only then speaks it.
  let cancels = 0;
  const synth = {
    speaking: false, pending: false, getVoices: () => [{ name: 'GB', lang: 'en-GB', localService: true }],
    cancel() { cancels += 1; },
    speak(u) {
      setTimeout(() => u.onend(), 1);
      setTimeout(() => { this.speaking = true; u.onstart(); }, 20);
      setTimeout(() => { this.speaking = false; u.onend(); }, 120);
    },
  };
  const s = new Speaker({ synth, Utterance });
  const t0 = Date.now();
  await s.speak('piko', 'Hi.');
  assert.ok(Date.now() - t0 >= 110, `went on after ${Date.now() - t0} ms, before the voice had ended`);
  assert.equal(cancels, 0, 'nothing was speaking, so nothing is cancelled before the sentence');
  // A sentence still speaking is stopped for the next one; the sentence is kept while it speaks.
  synth.speaking = true;
  synth.speak = (u) => { assert.equal(s.current, u); setTimeout(() => { u.onstart(); u.onend(); }, 1); };
  await s.speak('piko', 'Hello.');
  assert.equal(cancels, 1);
  assert.equal(s.current, null);
});
