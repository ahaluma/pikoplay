// A dialogue, never a monologue (docs/concept.md): nobody says more than two sentences in a row. The runner
// hands a third one to the other friend, unless it speaks of the speaker themselves, belongs to counting, is
// pinned by the script or is part of a question.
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

test('the third sentence in a row goes to the other friend, and the count starts again', async () => {
  const said = await hear(async (ctx) => {
    for (const t of ['There is the pond.', 'The ducks are waiting.', 'They look hungry.', 'The water sparkles.', 'Here they come.']) await ctx.say('piko', t);
  });
  assert.deepEqual(said, ['piko: There is the pond.', 'piko: The ducks are waiting.', 'penguin: They look hungry.', 'piko: The water sparkles.', 'piko: Here they come.']);
});

test('what only the speaker can say stays with them: about themselves, counting, pinned by the script', async () => {
  const said = await hear(async (ctx) => {
    await ctx.say('piko', 'There is the pond.');
    await ctx.say('piko', 'The ducks are waiting.');
    await ctx.say('piko', 'I will get the bread out.');
    await ctx.say('piko', 'One.');
    await ctx.say('piko', 'Two.');
    await ctx.say('piko', 'Here they come.', { keep: true });
    await ctx.say('piko', 'Now we feed them.');
  });
  assert.deepEqual(said, ['piko: There is the pond.', 'piko: The ducks are waiting.', 'piko: I will get the bread out.', 'piko: One.', 'piko: Two.', 'piko: Here they come.', 'penguin: Now we feed them.']);
});

test('the player\'s character is never handed a sentence, and Piko alone keeps hers', async () => {
  const lines = ['There is the pond.', 'The ducks are waiting.', 'They look hungry.', 'Here they come.'];
  const alone = await hear(async (ctx) => { for (const t of lines) await ctx.say('piko', t); }, { guest: null });
  assert.deepEqual(alone, lines.map((t) => `piko: ${t}`));
  const withGuest = await hear(async (ctx) => { for (const t of lines) await ctx.say('guest', t); });
  assert.ok(!withGuest.some((l) => l.startsWith('fox:')), withGuest.join(' | '));
});

test('at the pond, few sentences are part of a monologue', async () => {
  let all = 0, inRuns = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const random = seeded(seed), age = 3 + (seed % 4);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { random, stations: ['pond'] });
    if (p.activity !== 'feed-ducks') continue;
    const stage = fakeStage(seed % 2 ? { answer: (spec, first) => (spec.kind === 'number' ? spec.options.at(-1) : spec.kind === 'yesno' ? false : first(spec)) } : {});
    await playVisit({ model, sm, plan: p, script: pond, stage, cast: { player: 'fox', guest: 'penguin' }, state: { profile: { age } }, day: '2027-01-01', random });
    // What is said, without counting words; the child's own doing ends a run.
    const said = stage.log.filter((l) => l.answer || (l.text && !/^[\p{L}-]+[.!]$/u.test(l.text))).map((l) => (l.answer ? '#child' : l.character));
    all += said.filter((c) => c !== '#child').length;
    for (let i = 0; i < said.length;) {
      let j = i;
      while (said[j + 1] === said[i]) j++;
      if (said[i] !== '#child' && j - i + 1 >= 3) inRuns += j - i + 1;
      i = j + 1;
    }
  }
  // Before the rule, about one sentence in eight was the third or later of one speaker; what is left speaks
  // of the speaker themselves or belongs to a question.
  assert.ok(all > 1000 && inRuns / all < 0.06, `${inRuns} of ${all} sentences in a monologue`);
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
