// The sex in the child's profile sets the voice of the player's character.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { voiceOf, playerVoice, choosePlayerVoice, soundsUnlikeChild, PLAYER_PITCH, OWN_PITCH, PITCH_GAP } from '../src/stage/voices.js';
import { Speaker } from '../src/stage/speech.js';
import { PICKABLE } from '../content/characters.js';
import { chooseGuest } from '../src/stations/pond/index.js';
import { newChild, editChild, cleanChild } from '../src/frame/children.js';
import { addChild as add } from '../src/frame/children.js';
import { emptyData } from '../src/frame/storage.js';
import { seeded } from '../tools/simulate.mjs';

test('the sex is part of the profile: girl, boy or not given, and can be changed', () => {
  assert.equal(newChild({ name: 'Mia', sex: 'girl' }).state.profile.sex, 'girl');
  assert.equal(newChild({ name: 'Mia', sex: 'queen' }).state.profile.sex, null);
  assert.equal(newChild({ name: 'Mia' }).state.profile.sex, null);
  let d = add(emptyData(), newChild({ name: 'Ben', sex: 'boy' }, { id: 'b' }));
  d = editChild(d, 'b', { sex: 'girl' });
  assert.equal(d.children[0].state.profile.sex, 'girl');
  d = editChild(d, 'b', { sex: null });
  assert.equal(d.children[0].state.profile.sex, null);
  d = editChild(editChild(d, 'b', { sex: 'boy' }), 'b', { age: 5 });
  assert.equal(d.children[0].state.profile.sex, 'boy', 'other changes keep it');
  assert.equal(cleanChild(d.children[0]).state.profile.sex, 'boy');
});

test('the player\'s character speaks high for a girl, low for a boy, with its own rate; without a sex, its own voice', () => {
  for (const c of PICKABLE) {
    assert.deepEqual(playerVoice(c, null), voiceOf(c));
    assert.equal(playerVoice(c, 'girl').pitch, PLAYER_PITCH.girl);
    assert.equal(playerVoice(c, 'boy').pitch, PLAYER_PITCH.boy);
    assert.equal(playerVoice(c, 'girl').rate, voiceOf(c).rate);
    assert.equal(playerVoice(c, 'boy', true).pitch, OWN_PITCH.boy);
  }
});

test('a female or male device voice is found by its name; "female" is never a boy', () => {
  const voices = [
    { name: 'Google UK English Female', lang: 'en-GB', localService: false },
    { name: 'Google UK English Male', lang: 'en-GB', localService: false },
    { name: 'Daniel', lang: 'en-GB', localService: true },
    { name: 'Samantha', lang: 'en-US', localService: true },
    { name: 'Anna', lang: 'de-DE', localService: true },
  ];
  assert.equal(choosePlayerVoice(voices, 'girl').name, 'Samantha');
  assert.equal(choosePlayerVoice(voices, 'boy').name, 'Daniel');
  assert.equal(choosePlayerVoice(voices.filter((v) => !v.localService), 'boy').name, 'Google UK English Male');
  assert.equal(choosePlayerVoice(voices, null), null);
  assert.equal(choosePlayerVoice([{ name: 'Google UK English Female', lang: 'en-GB' }], 'boy'), null);
});

test('the speaker uses the child\'s voice only for the player\'s character', async () => {
  const s = new Speaker({ tempo: 0.001, mute: true, player: 'fox', sex: 'girl', synth: { getVoices: () => [] } });
  await s.speak('fox', 'Hello.');
  await s.speak('bear', 'Hello.');
  assert.equal(s.log[0].pitch, PLAYER_PITCH.girl);
  assert.equal(s.log[1].pitch, voiceOf('bear').pitch);
  const none = new Speaker({ tempo: 0.001, mute: true, player: 'fox', synth: { getVoices: () => [] } });
  await none.speak('fox', 'Hello.');
  assert.equal(none.log[0].pitch, voiceOf('fox').pitch);
});

test('a guest never sounds like the child', () => {
  const random = seeded(2);
  for (const sex of ['girl', 'boy']) {
    for (let i = 0; i < 100; i++) {
      const g = chooseGuest({ setup: { guests: 1 } }, 'smiley', random, sex);
      assert.ok(Math.abs(voiceOf(g).pitch - PLAYER_PITCH[sex]) >= PITCH_GAP - 1e-9, `${g} for a ${sex}`);
    }
  }
  assert.ok(PICKABLE.some((c) => soundsUnlikeChild(c, 'girl')) && PICKABLE.some((c) => soundsUnlikeChild(c, 'boy')));
});
