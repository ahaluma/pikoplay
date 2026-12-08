import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickSpeaker, said, shares, groupQuestion, whoBrings } from '../src/core/cast.js';
import { seeded } from '../tools/simulate.mjs';

test('turns rotate: everybody speaks about the same share', () => {
  const present = ['player', 'piko', 'guest'];
  const random = seeded(3);
  let talk = {};
  for (let i = 0; i < 30; i++) talk = said(talk, pickSpeaker(present, talk, random));
  for (const s of Object.values(shares(present, talk))) assert.ok(Math.abs(s - 1 / 3) < 0.01);
});

test('the player\'s character asks group questions too, and somebody else answers', () => {
  const r = groupQuestion(['player', 'piko', 'guest'], { piko: 2, guest: 2 }, seeded(1));
  assert.equal(r.asks, 'player');
  assert.ok(['piko', 'guest'].includes(r.answers));
  const two = groupQuestion(['player', 'piko'], { player: 0, piko: 5 }, seeded(1));
  assert.deepEqual(two, { asks: 'player', answers: 'piko' });
});

test('bringing things rotates and never repeats right away', () => {
  const present = ['player', 'piko', 'guest'];
  let brought = [];
  const who = [];
  for (const item of ['juice', 'blanket', 'biscuits', 'juice', 'blanket', 'biscuits']) {
    const r = whoBrings(present, item, brought, { random: seeded(who.length + 1) });
    who.push(r.who);
    brought = r.brought;
  }
  for (let i = 1; i < who.length; i++) assert.notEqual(who[i], who[i - 1]);
  for (const c of present) assert.equal(who.filter((x) => x === c).length, 2);
});
