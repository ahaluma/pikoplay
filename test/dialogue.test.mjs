// Who speaks follows from the role (docs/concept.md, decided 9 December 2026): Piko may talk as much as the child
// needs, a monologue included. The guest does not lecture: the runner hands the guest's third sentence in a row
// to Piko, unless it speaks of the guest themselves, belongs to counting, is pinned by the script or is part of
// a question. Story talk still goes back and forth between the friends.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import pond from '../src/stations/pond/feed-ducks.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'feed-ducks');

// A visit with no scenes: only what `begin` says is heard.
async function hear(begin, { guest = 'penguin' } = {}) {
  const random = seeded(3);
  const p = plan(model, { age: 5, anchors: {}, knowledge: {} }, { random, stations: ['pond'] });
  const stage = fakeStage();
  await playVisit({ model, sm, plan: { ...p, activity: 'feed-ducks' }, script: { activity: 'feed-ducks', words: pond.words, events: {}, begin }, stage, cast: { player: 'fox', guest }, state: { profile: { age: 5 } }, day: '2027-01-01', random });
  return stage.log.filter((l) => l.text).map((l) => `${l.character}: ${l.text}`);
}

test('Piko keeps every sentence she says, a monologue included', async () => {
  const lines = ['There is the pond.', 'The ducks are waiting.', 'They look hungry.', 'The water sparkles.', 'Here they come.'];
  const said = await hear(async (ctx) => { for (const t of lines) await ctx.say('piko', t); });
  assert.deepEqual(said, lines.map((t) => `piko: ${t}`));
});

test('the guest\'s third sentence in a row goes to Piko, unless only the guest can say it', async () => {
  const said = await hear(async (ctx) => {
    await ctx.say('guest', 'There is the pond.');
    await ctx.say('guest', 'The ducks are waiting.');
    await ctx.say('guest', 'They look hungry.');
    await ctx.say('guest', 'The water sparkles.');
    await ctx.say('guest', 'I will get the bread out.');
    await ctx.say('guest', 'One.');
    await ctx.say('guest', 'Here they come.', { keep: true });
  });
  assert.deepEqual(said, ['penguin: There is the pond.', 'penguin: The ducks are waiting.', 'piko: They look hungry.', 'penguin: The water sparkles.', 'penguin: I will get the bread out.', 'penguin: One.', 'penguin: Here they come.']);
});

test('the player\'s character is never handed a sentence, and Piko alone keeps hers', async () => {
  const lines = ['There is the pond.', 'The ducks are waiting.', 'They look hungry.', 'Here they come.'];
  const alone = await hear(async (ctx) => { for (const t of lines) await ctx.say('piko', t); }, { guest: null });
  assert.deepEqual(alone, lines.map((t) => `piko: ${t}`));
  const withGuest = await hear(async (ctx) => { for (const t of lines) await ctx.say('guest', t); });
  assert.ok(!withGuest.some((l) => l.startsWith('fox:')), withGuest.join(' | '));
});

test('what anybody may say is said by somebody other than the last speaker', async () => {
  const said = await hear(async (ctx) => {
    await ctx.say('piko', 'There is the pond.');
    await ctx.anyone('The ducks are waiting.');
    await ctx.anyone('They look hungry.');
    await ctx.say(ctx.friend(), 'Here they come.');
  });
  assert.deepEqual(said.map((l) => l.split(':')[0]), ['piko', 'penguin', 'piko', 'penguin']);
});
