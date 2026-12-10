// Everybody comes to the picnic with a backpack (the kangaroo with its pouch): the plates, napkins, blanket,
// tray, snack box, basket and bottle come out of somebody's backpack and go back in when we tidy up. Who
// carries which shared thing is chance.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import snack from '../src/stations/picnic/share-snack.js';
import juice from '../src/stations/picnic/pour-juice.js';
import plates from '../src/stations/picnic/plates.js';
import { packFront, packBack, opening, PACK_COLOURS } from '../src/stage/packs.js';
import { FIGURES } from '../src/stage/figures.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

async function run(script, seed, guest = 'bear') {
  const random = seeded(seed);
  const sm = stateModels.find((s) => s.activity === script.activity);
  const p = plan(model, { age: 5, anchors: {}, knowledge: {} }, { stations: ['picnic'], random });
  p.activity = script.activity;
  p.setup = { ...p.setup, guests: 1 };
  const stage = fakeStage();
  const r = await playVisit({ model, sm, plan: p, script, stage, cast: { player: 'fox', guest }, state: { profile: { age: 5 } }, day: '2027-01-01', random, brought: [] });
  return { ...r, stage };
}

test('every character but the kangaroo is drawn with a backpack, and the kangaroo uses its pouch', () => {
  for (const f of FIGURES) {
    const front = packFront(f, PACK_COLOURS[0]);
    if (f === 'kangaroo') {
      assert.deepEqual(front, { behind: '', straps: '' });
      assert.equal(packBack(f, PACK_COLOURS[0]), '');
      assert.equal(opening(f).front, true);
    } else {
      assert.ok(front.behind.includes('class="pack"'), f);
      assert.ok(packBack(f, PACK_COLOURS[0]).includes('pack-back'), f);
      assert.equal(opening(f).front, false, f);
    }
  }
});

for (const script of [snack, plates, juice]) {
  test(`${script.activity}: everybody wears a backpack, and what is unpacked goes back into the same one`, async () => {
    for (let seed = 1; seed <= 12; seed++) {
      const { stage } = await run(script, seed, seed % 2 ? 'kangaroo' : 'bear');
      const worn = stage.log.filter((l) => l.wears).map((l) => l.wears);
      const present = [...stage.things.keys()].filter((k) => k.startsWith('fig:')).map((k) => k.slice(4));
      assert.deepEqual(worn.sort(), present.sort(), `seed ${seed}`);
      const out = Object.fromEntries(stage.log.filter((l) => l.takeOut).map((l) => [l.takeOut, l.from]));
      const back = Object.fromEntries(stage.log.filter((l) => l.putIn).map((l) => [l.putIn, l.into]));
      assert.ok(out.blanket, `seed ${seed}: the blanket comes out of a backpack`);
      assert.notEqual(out.blanket, 'fox', `seed ${seed}: the player's character only asks, so a friend brings the blanket`);
      for (const [id, who] of Object.entries(back)) assert.equal(who, out[id], `seed ${seed}: ${id} goes back where it came from`);
      for (const id of script === snack ? ['blanket', 'tray', 'box'] : script === plates ? ['blanket', 'tray', 'box', 'basket'] : ['blanket', 'basket', 'bottle']) assert.ok(back[id], `seed ${seed}: ${id} is packed away`);
    }
  });
}

test('who carries the blanket changes from visit to visit', async () => {
  const carriers = new Set();
  for (let seed = 1; seed <= 12; seed++) {
    const { stage } = await run(snack, seed);
    carriers.add(stage.log.find((l) => l.takeOut === 'blanket').from);
  }
  assert.ok(carriers.size > 1, [...carriers].join(', '));
});
