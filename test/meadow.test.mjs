// The pasture (a place of its own since the flow of 10 December 2026: coming and going, and are all there?) played
// through the visit runner with a fake stage: every event is staged, the
// animals on the meadow always match the story's number, changes stay in the visit's number range, every answer
// plays out (the farmer's chalk lines end as many as the animals, hidden ones come back), the player's character only asks,
// and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { MOST_ANIMALS } from '../content/model/states/pasture.js';
import { plan } from '../src/core/controller.js';
import { rangeOf } from '../src/core/ranges.js';
import { tree } from '../src/core/state-tree.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script, { allThere } from '../src/stations/pasture/meadow.js';
import { SCRIPTS } from '../src/stations/pasture/index.js';
import PHRASINGS, { TERMS } from '../src/stations/pasture/meadow-phrasings.js';
import { LINES } from '../src/stations/pasture/meadow-lines.js';
import { meadowBackdrop } from '../src/stage/backdrops/meadow.js';
import { animalPicture } from '../src/stage/animals.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const activity = model.activity.meadow;
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];
const KINDS = ['sheep', 'cows', 'blackbirds'];
const ANIMALS = [2, 3, 4, 5, 6, 7, 8];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, animals = ANIMALS[seed % ANIMALS.length], kind = KINDS[seed % 3], only = null, player = PLAYERS[seed % 4], id = 'meadow' } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const sm = stateModels.find((s) => s.activity === id), script = SCRIPTS[id];
    // The number word sequence is probed already, so the pasture's plan is not the race.
    const p = plan(model, { age, anchors: { 'number-words': { low: 2, high: 3 } }, knowledge: {} }, { stations: ['pasture'], random });
    const all = model.activity[id].events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: id, group: GROUP(age), most: 3, anchorQuestions: [], setup: { ...p.setup, guests, animals, kind },
      questions: only ? [only] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = {
      ...script,
      end: async (ctx) => {
        after = { tally: ctx.v.tally, on: ctx.v.on.length, world: ctx.world.animals, kind: ctx.v.kind, visible: ctx.v.on.filter((id) => stage.things.get(id)?.visible !== false).length };
        await script.end(ctx);
      },
    };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('both small stations are scripts of the pasture, and every event stages its questions', () => {
  assert.equal(SCRIPTS.meadow, script);
  assert.equal(SCRIPTS['all-there'], allThere);
  for (const e of [...activity.events, ...model.activity['all-there'].events]) {
    const scene = SCRIPTS[e.id.startsWith('all-there') ? 'all-there' : 'meadow'].events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'meadow', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) {
    assert.deepEqual(Object.keys(lines).sort(), keys, code);
    for (const [key, v] of Object.entries(lines)) {
      // A line by kind of animal has all three kinds.
      if (v && typeof v === 'object' && !Array.isArray(v) && 'sheep' in v) assert.deepEqual(Object.keys(v).sort(), [...KINDS].sort(), `${code} ${key}`);
    }
  }
});

test('the meadow has the path, the fence, the shed and the tree, with room for every animal', () => {
  const b = meadowBackdrop();
  for (const p of ['stand:piko', 'stand:player', 'stand:guest', 'stand:visitor', 'spot:0', 'spot:9', 'rail:0', 'branch:5', 'door', 'behind:shed', 'behind:tree', 'tree', 'meadow', 'sky:left', 'sky:right', 'left', 'right']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['spot:10', 'spot:01', 'behind:bench', 'spot:1:2']) assert.equal(b.place(p, b.layout), null, p);
  // The friends stand on the path at the back and face the meadow in front of them: every spot, the fence and
  // the meadow lie below them; at the signpost they stand on the path too.
  for (const r of ['piko', 'player', 'guest']) {
    const stand = b.place(`stand:${r}`, b.layout), post = b.place(`post:${r}`, b.layout);
    for (let i = 0; i < 10; i++) assert.ok(b.place(`spot:${i}`, b.layout).y > stand.y + 60, `spot:${i} below ${r}`);
    assert.ok(b.place('rail:0', b.layout).y > stand.y && b.place('meadow', b.layout).y > stand.y);
    assert.ok(post.x < stand.x && Math.abs(post.y - stand.y) < 30, r);
  }
  assert.ok(b.paint(b.layout).world.length > 2000);
  for (const k of KINDS) assert.ok(10 >= MOST_ANIMALS[k], k);
  assert.notEqual(animalPicture('sheep'), animalPicture('cows'));
  assert.notEqual(animalPicture('blackbirds'), animalPicture('blackbirds', { flying: true }));
  assert.match(animalPicture('cows', { right: true }), /scale\(-1 1\)/);
});

test('changes stay in the visit\'s number range, cows stay five or fewer, and one comes before several can', () => {
  const sm = stateModels.find((x) => x.activity === 'meadow');
  for (const kind of KINDS) {
    for (const animals of ANIMALS) {
      const start = sm.start({ animals, kind, guests: 0 });
      const t = tree(model, sm, start);
      const range = start.world.range;
      for (const n of t.nodes.values()) {
        const w = n.example.world;
        assert.ok(w.animals >= 1 && w.animals <= w.most, `${kind} ${animals}: ${w.animals}`);
        for (const q of n.questions) {
          const r = model.skill[model.question[q].skill].range;
          if (r) assert.equal(r, range, `${kind} ${animals}: ${q} in a visit up to ${range}`);
        }
      }
      if (kind === 'cows') assert.ok(start.world.kind === 'sheep' || start.world.most === 5);
    }
  }
  // The second step needs the first: add to and take away require one more and one fewer.
  assert.ok(model.skill['N16-3'].requires.includes('N9-more-3'));
  assert.ok(model.skill['N17-3'].requires.includes('N9-fewer-3'));
});

test('300 visits end with as many animals on the meadow as the story says, every one in sight', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    assert.equal(r.after.on, r.after.world, `seed ${seed}: ${r.after.on} animals, the story says ${r.after.world}`);
    assert.equal(r.after.visible, r.after.on, `seed ${seed}: an animal is still hidden`);
    if (r.after.kind === 'cows') assert.ok(r.after.on <= 5);
    assert.equal(r.events[0], 'meadow.let-out');
    assert.equal(r.after.tally, r.after.on, `seed ${seed}: ${r.after.tally} chalk lines for ${r.after.on}`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  // The guest reading the tally (G12:check) comes seldom here, with few school children: test/meadow-tally.test.mjs asks it.
  const types = [...new Set(activity.events.flatMap((e) => e.questions).map((q) => model.question[q].type))].filter((t) => t !== 'G12:check').sort();
  assert.deepEqual([...asked].filter((t) => t !== 'G12:check').sort(), types);
});

test('lines that do not match the animals are noticed by the guest and wiped off; the lines end as many as the animals', async () => {
  let more = 0, fewer = 0;
  for (let seed = 1; seed <= 120; seed++) {
    for (const pick of [(o) => o[0], (o) => o.at(-1)]) {
      const answer = (spec, first) => (spec.kind === 'number' ? pick(spec.options) : spec.kind === 'yesno' ? true : first(spec));
      const r = await run(seed, { only: seed % 2 ? 'N16-3:predict' : 'N16-5:predict', answer, age: 6 });
      const text = said(r.stage);
      if (text.some((t) => /than lines!|lines aren't enough/.test(t))) more += 1;
      if (text.some((t) => /more lines than|too many lines/.test(t))) fewer += 1;
      assert.equal(r.after.tally, r.after.on, `seed ${seed}`);
    }
  }
  assert.ok(more > 0 && fewer > 0, `more ${more}, fewer ${fewer}`);
});

test('the farmer says how many; hidden animals come out again and are counted after an answer that did not fit', async () => {
  let counted = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const r = await run(seed, { id: 'all-there', only: seed % 2 ? 'N15-3:predict' : 'N15-5:predict', animals: seed % 2 ? 3 : 5, age: 6, answer: WRONG });
    assert.ok(said(r.stage).some((t) => /I have (three|four|five) (sheep|cows)\. Are they all here\?$/.test(t)) || !r.events.length, `seed ${seed}: no farmer`);
    if (!r.asked.some((q) => q.startsWith('N15'))) continue;
    const text = said(r.stage);
    assert.ok(text.some((t) => /^(Here they come back|They are coming out again|They are hopping down again|Here it comes back|It's coming out again|It's hopping down again)\.$/.test(t)), `seed ${seed}`);
    if (text.some((t) => /(was|were) (behind the shed|in the tree)\.$/.test(t))) counted += 1;
  }
  assert.ok(counted > 0);
});

test('the player\'s character only asks, or says the child\'s answer, never "Let\'s check."', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang, answer: seed % 2 ? WRONG : undefined });
      stage.log.forEach((l, i) => {
        if (!l.text) return;
        assert.ok(l.character, `seed ${seed}: nobody said "${l.text}"`);
        if (l.character !== player) return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left and no number word after a plural', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|sheep|cows?|blackbirds?|one|two|three)\b/, `seed ${seed}: "${l.text}"`);
      // "1 Schafe", "es waren 1", "sind es 1": the singular is always spelled out.
      assert.doesNotMatch(l.text, /(?<!\d)1 (Schafe|Kühe|Amseln)|waren 1\b|sind es 1\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});

test('in English nothing says "there are 1" or "1 more blackbirds"', async () => {
  for (let seed = 1; seed <= 120; seed++) {
    const { stage } = await run(seed, { answer: seed % 2 ? WRONG : undefined });
    for (const t of said(stage)) assert.doesNotMatch(t, /\{|\}|undefined|NaN|there are 1\b|\b1 (more )?(cows|blackbirds)\b|\b1 are\b/, `seed ${seed}: "${t}"`);
  }
});
