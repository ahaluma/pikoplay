// The seesaw and the sandpit at the playground played through the visit runner with a fake stage: every event is
// staged, visits end with everybody off the seesaw and the cakes shared fairly, the seesaw tips to the heavier
// side, the bucket the child picks fills the mould, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { CHARACTERS } from '../content/characters.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import { SEESAW_SCRIPTS } from '../src/stations/playground/seesaw-sandpit.js';
import { SCRIPTS } from '../src/stations/playground/index.js';
import PHRASINGS, { TERMS } from '../src/stations/playground/seesaw-phrasings.js';
import { LINES } from '../src/stations/playground/seesaw-lines.js';
import { playgroundBackdrop } from '../src/stage/backdrops/playground.js';
import { seatOf } from '../src/stage/stage.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const IDS = ['seesaw', 'sandpit'];
// The activity a question belongs to: measuring with buckets is the sandpit, the rest the seesaw.
const idOf = (q) => (q && /^M5/.test(q) ? 'sandpit' : 'seesaw');
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4], id = first ? idOf(first) : IDS[Math.floor(seed / 4) % 2] } = {}) {
  const sm = stateModels.find((s) => s.activity === id), activity = model.activity[id], script = SEESAW_SCRIPTS[id];
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['playground'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: id, group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range: 3 },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null, tipped = null;
    const guest = guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null;
    const watched = {
      ...script,
      end: async (ctx) => {
        tipped = { heavy: ctx.v.heavy, partner: ctx.v.partner.c };
        await script.end(ctx);
        after = { ...ctx.v };
      },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, tipped, player, id };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids[0] : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('the seesaw and the sandpit are scripts of the playground, and every event stages its questions', () => {
  assert.equal(model.activity['seesaw-sandpit'], undefined);
  for (const id of IDS) {
    assert.equal(SCRIPTS[id], SEESAW_SCRIPTS[id]);
    for (const e of model.activity[id].events) {
      const scene = SEESAW_SCRIPTS[id].events[e.id];
      assert.ok(scene, `no scene for ${e.id}`);
      for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
    }
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'seesaw and sandpit', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the seesaw part of the backdrop has the seesaw, the stick and the sandpit', () => {
  const b = playgroundBackdrop('seesaw');
  for (const k of ['piko', 'player', 'guest', 'kid0']) assert.ok(seatOf(b.layout, k), k);
  for (const p of ['seesaw', 'ride:0:down', 'ride:1:up', 'ride:0:in:level', 'by:0', 'by:1', 'sand:2', 'heap', 'mould', 'bucket:1', 'over:mould', 'over:bucket']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['ride:2:down', 'ride:0:sideways']) assert.equal(b.place(p, b.layout), null, p);
  assert.ok(b.place('ride:0:down', b.layout).y > b.place('ride:0:up', b.layout).y, 'down is lower');
});

test('200 visits end with everybody off the seesaw and every question asked somewhere', async () => {
  const asked = new Set(), events = new Set();
  const all = IDS.flatMap((id) => model.activity[id].events);
  for (let seed = 1; seed <= 200; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    assert.equal(r.after.down, null, `seed ${seed}: the seesaw is still tipped`);
    assert.deepEqual(r.after.riders, [], `seed ${seed}: somebody still sits on it`);
    if (r.id === 'sandpit') { assert.ok(r.after.inSand, `seed ${seed}: never in the sandpit`); continue; }
    assert.ok(r.after.rode, `seed ${seed}: nobody seesawed`);
    // The heavier side is the taller character's.
    const { heavy, partner } = r.tipped;
    assert.equal(heavy === 0, CHARACTERS[partner].height > CHARACTERS[r.player].height, `seed ${seed}: the wrong side went down`);
  }
  assert.equal(events.size, all.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['M3:check', 'M3:predict', 'M3:recognize', 'M5:apply', 'M5:predict', 'M5:recognize']);
});

test('the bucket the child picks fills the mould, and the other bucket fills a second one', async () => {
  let shown = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked } = await run(seed, { answer: WRONG, first: 'M5:predict', age: 4 });
    if (!asked.includes('M5:predict')) continue;
    const text = said(stage);
    if (text.includes("I'll take the small bucket.") && text.includes('Four small buckets, or two big ones. The big bucket is faster.')) shown += 1;
  }
  assert.ok(shown > 0, 'the small bucket never filled the mould');
});

test('the small bucket pours as often as the child says; a part still empty is noticed, the guest asks, then we pour on together', async () => {
  let more = 0, asked2 = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const answer = (spec, first) => (spec.kind === 'number' ? spec.options[0] : first(spec));
    const { stage, asked } = await run(seed, { answer, first: 'M5:apply', age: 6 });
    if (!asked.includes('M5:apply')) continue;
    const text = said(stage);
    const empty = text.indexOf('A part is still empty.');
    if (empty < 0) continue;
    assert.ok(/^Is (it|the mould) full yet\?$/.test(text[empty + 1]), `seed ${seed}: "${text[empty + 1]}"`);
    asked2 += 1;
    if (text.some((t) => t.startsWith('Shall we pour on and count together?'))) more += 1;
    assert.ok(text.some((t) => /^(One more bucket|\w+ more buckets)\. The mould is full\.$/.test(t)), `seed ${seed}: no result`);
  }
  assert.ok(asked2 > 0 && more > 0, `asked ${asked2}, poured on ${more}`);
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== player) return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    const { stage } = await run(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|Let us|bucket|mould|heavier|side)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
