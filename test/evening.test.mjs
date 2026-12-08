import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pikoRoom, playerRoom, starrySky } from '../src/stage/backdrops/evening.js';
import { FIGURES } from '../src/stage/figures.js';

// The pictures after the goodbye: Piko's room, a room for every character, and the starry sky.
test('the evening pictures draw for every character, with nothing missing', () => {
  const pictures = [pikoRoom(), starrySky(), ...FIGURES.filter((f) => f !== 'piko').map((f) => playerRoom(f))];
  for (const svg of pictures) {
    assert.match(svg, /^<svg viewBox="0 0 1200 675"/);
    assert.doesNotMatch(svg, /undefined|NaN/);
  }
  assert.match(pikoRoom(), /class="ball-roll"/, 'Piko plays with the ball');
  assert.match(playerRoom('fox'), /class="ball-roll"/, 'the child\'s character plays with the ball');
  assert.equal(starrySky(), starrySky(), 'the same sky every evening');
});
