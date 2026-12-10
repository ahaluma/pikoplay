// At the mats nobody stands on the steps without a mat (the person's note of 10 December 2026: "why do those
// already up there have no mat?"): the children wait at the foot of the steps and climb up once they hold one.
// Every mat on the stage is held by somebody or lies ready by the box. When is it my turn has no mats at all,
// and we queue up at the back before the places are talked about (10 December 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { SLIDE_SCRIPTS } from '../src/stations/playground/queue-slide.js';
import { lineSpots } from '../src/stations/playground/scene.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

async function visit(id, seed, check) {
  const random = seeded(seed);
  const p = plan(model, { age: 5, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
  Object.assign(p, {
    activity: id, group: 'big', most: 5, anchorQuestions: [],
    setup: { ...p.setup, guests: seed % 2, range: seed % 3 ? 5 : 3, waiting: 2 + (seed % 4) },
    questions: model.activity[id].events.flatMap((e) => e.questions).sort(() => random() - 0.5),
  });
  const stage = fakeStage({});
  const script = SLIDE_SCRIPTS[id];
  let ctx = null;
  const after = (fn) => async (c, ...a) => { ctx = c; const r = await fn(c, ...a); check(c, stage); return r; };
  const events = Object.fromEntries(Object.entries(script.events).map(([k, e]) => [k, { ...e, show: after(e.show), reveal: after(e.reveal) }]));
  await playVisit({ model, sm: stateModels.find((s) => s.activity === id), plan: p, script: { ...script, begin: after(script.begin), events }, stage, cast: { player: 'fox', guest: seed % 2 ? 'bear' : null }, state: { profile: { age: 5 } }, day: '2027-01-01', random });
  return ctx;
}

const same = (a, b) => a && b && Math.abs(a.x - b.x) < 0.01 && Math.abs(a.y - b.y) < 0.01;

function nobodyUpWithoutMat(ctx, stage) {
  const q = ctx.q, steps = lineSpots(q.n).slice(0, q.n);
  for (const c of q.line) {
    const at = stage.things.get(`fig:${c}`)?.at;
    if (steps.some((s) => same(s, at))) assert.ok(q.mats.has(c), `${c} stands on a step without a mat`);
  }
  const owned = new Set([...q.mats.values(), ...q.pile]);
  for (const [k] of stage.things) if (/^mat-\d+$/.test(k)) assert.ok(owned.has(k), `${k} lies about on its own`);
}

test('at the mats the children wait at the foot of the steps and climb up with a mat', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    let first = true;
    await visit('slide-mats', seed, (ctx, stage) => {
      if (first) {
        first = false;
        assert.equal(ctx.q.mats.size, 0, 'nobody has a mat before the station begins');
        for (const c of ctx.q.line) assert.ok(!lineSpots(ctx.q.n).slice(0, ctx.q.n).some((s) => same(s, stage.things.get(`fig:${c}`).at)), `${c} is up already`);
      }
      nobodyUpWithoutMat(ctx, stage);
    });
  }
});

test('when it is somebody\'s turn there are no mats at all, and we queue up at the back first', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    let first = true;
    await visit('slide-turn', seed, (ctx, stage) => {
      if (first) {
        first = false;
        const ours = ctx.roles.map((r) => ctx.character(r));
        assert.deepEqual(ctx.q.line.slice(-ours.length).sort(), [...ours].sort(), 'we stand at the back of the line');
      }
      assert.equal(ctx.q.mats.size, 0);
      for (const [k] of stage.things) assert.doesNotMatch(k, /^mat-\d+$/);
    });
  }
});
