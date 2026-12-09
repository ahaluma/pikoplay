import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupQuestion, whoBrings, whoAsks, whoClaims, claimFits, heardClaim } from '../src/core/cast.js';
import { seeded } from '../tools/simulate.mjs';

test('who speaks follows from the role: Piko asks the child, only the guest claims', () => {
  assert.equal(whoAsks(['piko', 'guest']), 'piko');
  // Nobody names themselves: a question about what Piko did is asked by the guest.
  assert.equal(whoAsks(['piko', 'guest'], { notAsking: 'piko' }), 'guest');
  assert.equal(whoAsks(['guest']), 'guest');
  assert.equal(whoClaims(['piko', 'guest']), 'guest');
  assert.equal(whoClaims(['piko']), null);
});

test('the player\'s character asks group questions too, and somebody else answers, never the player\'s character', () => {
  const askers = new Set(), random = seeded(1);
  for (let i = 0; i < 40; i++) {
    const r = groupQuestion(['player', 'piko', 'guest'], random);
    askers.add(r.asks);
    assert.notEqual(r.answers, 'player');
    assert.notEqual(r.answers, r.asks);
  }
  assert.ok(askers.has('player'));
  assert.deepEqual(groupQuestion(['player', 'piko'], seeded(1)), { asks: 'player', answers: 'piko' });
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

test('the guest is right about half the time, never three times alike in a row (decided 9 December 2026)', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const random = seeded(seed);
    let claims = [];
    const all = [];
    for (let i = 0; i < 200; i++) {
      const right = claimFits(claims, random);
      all.push(right);
      claims = heardClaim(claims, right);
    }
    assert.ok(claims.length <= 10, 'only the last ten are kept');
    for (let i = 2; i < all.length; i++) assert.ok(!(all[i] === all[i - 1] && all[i] === all[i - 2]), `seed ${seed}: three alike at ${i}`);
    const share = all.filter(Boolean).length / all.length;
    assert.ok(share > 0.4 && share < 0.6, `seed ${seed}: right ${share}`);
  }
  // After two wrong claims the next is right, and the other way round.
  assert.equal(claimFits([false, false], () => 0.99), true);
  assert.equal(claimFits([true, true], () => 0), false);
});
