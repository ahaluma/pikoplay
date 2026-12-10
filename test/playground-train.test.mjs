// The little train at the playground (new on 10 December 2026, plans/bahn-station-bericht.md) played through the
// visit runner with a fake stage: the guest ends in the car it wished, counted from the locomotive, everybody of us
// sits in a car of their own, the guest's claims are tried out and its mistakes are a child's, from 5 a child of the
// playground sits between two of us, the driver says no maths, the player's character only asks, and the German is
// German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import train from '../src/stations/playground/little-train.js';
import { SCRIPTS } from '../src/stations/playground/index.js';
import PHRASINGS, { TERMS } from '../src/stations/playground/train-phrasings.js';
import { LINES } from '../src/stations/playground/train-lines.js';
import { playgroundBackdrop } from '../src/stage/backdrops/playground.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const ID = 'little-train';
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
// The child says yes to every claim and puts the guest into the first free car.
const WRONG = (spec, first) => (spec.kind === 'yesno' ? true : first(spec));
// The child puts the guest (and the child of the playground) into the right car, and doubts every claim.
const RIGHT = (target) => (spec, first) => {
  if (spec.kind === 'yesno') return false;
  if (spec.kind === 'feed') { const t = target(); spec.onFeed(spec.things()[0], `car-${t}`); return true; }
  return first(spec);
};
const GUEST = 'bear';

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', range = age >= 5 ? 5 : 3, only = null, hook = {} } = {}) {
  setLanguage(lang);
  const sm = stateModels.find((s) => s.activity === ID), activity = model.activity[ID];
  try {
    const random = seeded(seed * 7919);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = only ?? activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, { activity: ID, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range }, range, questions: all });
    delete p.task;
    const stage = fakeStage({ answer });
    let after = null, seats = null, ctxRef = null;
    const watched = {
      ...train,
      begin: async (ctx) => { ctxRef = ctx; hook.ctx = ctx; await train.begin(ctx); },
      events: { ...train.events, 'little-train.seats': { ...train.events['little-train.seats'], solved: async (ctx, l) => { await train.events['little-train.seats'].solved(ctx, l); seats = { k: ctx.facts.k, j: ctx.facts.j, solvedAt: ctx.solvedAt, guestCar: ctx.v.cars.findIndex((c) => c.who === GUEST) + 1 }; } } },
      end: async (ctx) => {
        after = { cars: ctx.v.cars.map((c) => c.who), n: ctx.v.n, driver: ctx.v.driver, ours: ctx.roles.map((r) => ctx.character(r)), kid: ctx.v.kid };
        await train.end(ctx);
      },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, seats, ctx: ctxRef, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

test('the little train is a script of the playground, and every event stages its questions', () => {
  assert.equal(SCRIPTS[ID], train);
  assert.ok(model.station.playground?.setup?.activities.includes(ID) ?? model.stations.find((s) => s.id === 'playground').setup.activities.includes(ID));
  for (const e of model.activity[ID].events) {
    const scene = train.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the little train\'s own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, ID, TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the train part of the backdrop has a seat for the driver and every place resolves', () => {
  const b = playgroundBackdrop('train');
  for (const k of ['piko', 'player', 'guest', 'driver', 'kid0']) assert.ok(seatOf(b.layout, k), k);
  for (const p of ['wagon:0', 'wagon:4', 'aboard:0', 'aboard:4', 'loco', 'cab']) assert.ok(b.place(p, b.layout), p);
  assert.equal(b.place('wagon:5', b.layout), null);
  assert.ok(b.paint(b.layout).world.length > 0);
});

test('200 visits end with the guest in the car it wished, everybody of us in a car of their own, and ask every question', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    for (const q of r.asked) asked.add(model.question[q].type);
    assert.ok(r.seats, `seed ${seed}: the seats were not played`);
    assert.equal(r.seats.guestCar, r.seats.k, `seed ${seed}: the guest sits in car ${r.seats.guestCar}, not ${r.seats.k}`);
    const seated = r.after.cars.filter(Boolean);
    for (const c of r.after.ours) assert.ok(seated.includes(c), `seed ${seed}: ${c} has no car`);
    assert.equal(new Set(seated).size, seated.length, `seed ${seed}: two in one car`);
    assert.equal(r.after.n, r.plan.range >= 5 ? 5 : 3, `seed ${seed}`);
    assert.ok(!r.after.ours.includes(r.after.driver), `seed ${seed}: the driver is one of us`);
    // One result, by Piko.
    const results = r.said.filter((l) => /^The bear is sitting in the \w+ car\.$/.test(l.text ?? ''));
    assert.equal(results.length, 1, `seed ${seed}: ${r.said.map((l) => l.text ?? `[${l.answer}]`).join(' | ')}`);
    assert.equal(results[0].character, 'piko');
  }
  assert.deepEqual([...asked].sort(), ['N11:check', 'N11:do', 'N4:do', 'S2:do']);
});

test('the guest\'s mistakes are a child\'s: it counted the locomotive too, or from the back; then we count from the locomotive', async () => {
  const kinds = new Set();
  let right = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { age: 5, answer: WRONG, only: ['N11:check', 'N11:do', 'N4-5:do'] });
    const text = r.said.map((l) => l.text ?? '');
    const claim = text.findIndex((t) => /^(There, now I'm sitting|Here I am, in) the \w+ car\.$|^Here I am, in the \w+ car\.$/.test(t));
    if (claim < 0) continue;
    const notice = text.findIndex((t) => /counted the locomotive|locomotive isn't a car|counted from the back|wrong end/.test(t));
    if (notice < 0) { right += 1; continue; }
    kinds.add(/locomotive/.test(text[notice]) ? 'loco' : 'back');
    assert.equal(r.said[notice].character, GUEST);
    // We count from the locomotive after the notice, and Piko says which car it is.
    assert.ok(text.slice(notice).some((t) => /^First\.$/.test(t)), `seed ${seed}: ${text.join(' | ')}`);
  }
  assert.deepEqual([...kinds].sort(), ['back', 'loco']);
  assert.ok(right > 20, `right ${right}`);
});

test('put in the right car, the guest stays there and nobody counts; a child of the playground put between stays there too', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const hook = {};
    const r = await run(seed, { age: 6, hook, only: ['N11:do', 'N4-5:do', 'S2:do'], answer: RIGHT(() => hook.ctx.facts.gap ?? hook.ctx.facts.k - 1) });
    const text = r.said.map((l) => l.text ?? '');
    assert.ok(r.asked.includes('N11:do'), `seed ${seed}`);
    assert.ok(!r.asked.includes('N4-5:do'), `seed ${seed}: counted although it fitted`);
    assert.ok(!text.some((t) => /is this really|am I in the|not in between|isn't in between/.test(t)), `seed ${seed}: ${text.join(' | ')}`);
    assert.equal(r.ctx.solvedAt, 0, `seed ${seed}`);
  }
});

test('a doubted claim of the guest is counted at once, and a rightly doubted one is the main task solved', async () => {
  let doubtedWrong = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const r = await run(seed, { age: 5, only: ['N11:check', 'N11:do', 'N4-5:do'], answer: (spec, first) => (spec.kind === 'yesno' ? false : first(spec)) });
    if (!r.asked.includes('N11:check')) continue;
    assert.ok(r.asked.includes('N4-5:do'), `seed ${seed}: no counting after the doubt`);
    const f = r.seats;
    if (f.j !== f.k) { doubtedWrong += 1; assert.equal(r.ctx.solvedAt, 0, `seed ${seed}`); }
  }
  assert.ok(doubtedWrong > 10, `${doubtedWrong}`);
});

test('from 5 a child of the playground would like to sit between two of us, and ends there', async () => {
  let seen = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const r = await run(seed, { age: 5 + (seed % 2), only: ['N11:do', 'N4-5:do', 'S2:do'] });
    const text = r.said.map((l) => l.text ?? '');
    const wish = text.find((t) => /^I'd like to sit between .+ and .+\.$/.test(t));
    if (!wish) continue;
    seen += 1;
    const kid = r.after.kid, i = r.after.cars.indexOf(kid);
    assert.ok(i > 0 && r.after.cars[i - 1] && r.after.cars[i + 1], `seed ${seed}: the child sits in car ${i + 1} of ${r.after.cars.join(',')}`);
    assert.ok(text.some((t) => /is sitting between .+ and .+\.$/.test(t)), `seed ${seed}`);
  }
  assert.ok(seen > 30, `seen ${seen}`);
});

test('the driver says no maths beyond showing the first car', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, after } = await run(seed);
    for (const l of stage.log.filter((x) => x.text && x.character === after.driver)) assert.doesNotMatch(l.text, /\b(second|third|fourth|fifth|how many)/i, `seed ${seed}: "${l.text}"`);
  }
});

test('the player\'s character only asks, or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage } = await run(seed, { lang, answer: seed % 2 ? WRONG : undefined });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== 'fox') return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|car|cars|locomotive)\b/, `seed ${seed}: "${l.text}"`);
  }
});
