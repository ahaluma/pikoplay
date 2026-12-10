// The way through the house (src/stations/home/rooms.js): every visit at home starts in the kids' room and plays
// in at least two rooms. The kids' room activities go on to the kitchen at the end; the others arrive in the kids'
// room and then go to their own room.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import { ROOM } from '../src/stations/home/rooms.js';
import { LINES } from '../src/stations/home/rooms-lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const GROUP = ['little', 'middle', 'big', 'school'];

async function run(activity, seed, { lang = 'en', guest = 'bear' } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age: 3 + (seed % 4), anchors: {}, knowledge: {} }, { stations: ['home'], random });
    Object.assign(p, { activity, group: GROUP[seed % 4], setup: { ...p.setup, guests: guest ? 1 : 0, ...(activity === 'build-stairs' ? { steps: 3 } : {}) } });
    const stage = fakeStage();
    const sm = stateModels.find((s) => s.activity === activity);
    await playVisit({ model, sm, plan: p, script: SCRIPTS[activity], stage, cast: { player: 'fox', guest: guest ?? undefined }, state: { profile: { age: 4 } }, day: '2027-01-01', random });
    return stage.log;
  } finally {
    setLanguage('en');
  }
}

test('every home activity has its room', () => {
  for (const activity of Object.keys(SCRIPTS)) assert.ok(ROOM[activity], activity);
});

test('every visit starts in the kids\' room and plays in two rooms at least', async () => {
  for (const activity of Object.keys(SCRIPTS)) {
    for (let seed = 1; seed <= 4; seed++) {
      const log = await run(activity, seed, { lang: seed % 2 ? 'en' : 'de', guest: seed === 4 ? null : 'bear' });
      // Another room's activity arrives in the kids' room first, then shows its own room; a kids' room activity
      // starts there and goes on to the kitchen at the end.
      const changes = log.filter((l) => l.room);
      if (ROOM[activity] !== 'bedroom') assert.deepEqual(log[0], { room: 'bedroom' }, `${activity} seed ${seed}`);
      else assert.deepEqual(changes, [{ room: 'kitchen' }], `${activity} seed ${seed}`);
    }
  }
});

test('on the way through the house the player\'s character only asks', async () => {
  for (const activity of Object.keys(SCRIPTS)) {
    const log = await run(activity, 2);
    const own = new Set(Object.values(LINES.en).flat(2).filter((t) => typeof t === 'string'));
    for (const l of log) if (l.character === 'fox' && own.has(l.text)) assert.ok(l.text.endsWith('?'), `${activity}: "${l.text}"`);
  }
});

test('every line of the way through the house is there in every language, with two wordings at least', () => {
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) {
    assert.deepEqual(Object.keys(lines).sort(), keys, code);
    for (const k of keys) assert.ok(lines[k].length >= 2, `${code} ${k}`);
  }
});
