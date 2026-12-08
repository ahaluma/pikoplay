// Eating at home played through the visit runner with a fake stage: every event is staged, visits end with
// everybody at a laid table (a plate, a chair, a napkin and the spoon on the right for each) and the cake shared
// fairly, every answer plays out, the player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/lay-table.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/table-phrasings.js';
import { LINES } from '../src/stations/home/table-lines.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { thingPicture } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'lay-table');
const activity = model.activity['lay-table'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4], table = 3 + (seed % 3) } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: 'lay-table', group: GROUP(age), most: 5, anchorQuestions: [],
      setup: { ...p.setup, guests, range: table <= 3 ? 3 : 5, table },
      questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v, roles: [...ctx.roles] }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: guests ? (player === 'bear' ? 'hedgehog' : 'bear') : null }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}

const said = (stage) => stage.log.filter((l) => l.text).map((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : spec.kind === 'number' ? spec.options.at(-1) : first(spec));

test('eating at home is a script of home, and every event stages its questions', () => {
  assert.equal(SCRIPTS['lay-table'], script);
  for (const e of activity.events) {
    const scene = script.events[e.id];
    assert.ok(scene, `no scene for ${e.id}`);
    for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'lay-table', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the dining room has five places with plate, napkin, spoon and chair, spare chairs, the door and the dresser', () => {
  const b = homeBackdrop('dining');
  for (const p of ['seat:0', 'seat:4', 'wait:piko', 'wait:player', 'wait:guest', 'dish:2', 'napkin:2', 'spoon:2:r', 'spoon:2:l', 'chair:4', 'spare:0', 'spare:2',
    'dishes', 'spoons', 'cake', 'sandwiches', 'table', 'door', 'by:door', 'by:dresser', 'by:wall']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['seat:5', 'dish:-1', 'spoon:1:x', 'spoon:1', 'spare:3', 'wait:visitor0']) assert.equal(b.place(p, b.layout), null, p);
  // As the child sees it: the spoon on the right lies right of the plate.
  assert.ok(b.place('spoon:1:r', b.layout).x > b.place('dish:1', b.layout).x);
  assert.ok(b.place('spoon:1:l', b.layout).x < b.place('dish:1', b.layout).x);
  const { world, front } = b.paint(b.layout);
  assert.ok(world.length > 1000 && front.includes('path'));
  for (let i = 0; i < 3; i++) assert.ok(b.layout.seats[`visitor${i}`], `visitor${i}`);
  // The cake shows the pieces still on it.
  assert.equal((thingPicture('cake', 604).match(/<path/g) ?? []).length, 4);
  assert.ok(thingPicture('dish', 1) !== thingPicture('dish', 0));
});

test('300 visits end with everybody at a laid table, the cake shared fairly and the visitors gone home', async () => {
  const asked = new Set(), events = new Set();
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.equal(v.plates, v.total, `seed ${seed}: ${v.plates} plates for ${v.total}`);
    const seats = [2, 1, 3, 0, 4].slice(0, v.total);
    for (const s of seats) {
      assert.ok(v.chair.has(s), `seed ${seed}: no chair at ${s}`);
      assert.ok(v.napkin[s], `seed ${seed}: no napkin at ${s}`);
      assert.equal(v.spoon[s]?.side, 'r', `seed ${seed}: spoon at ${s}`);
      assert.equal(v.cake.on[s]?.length, v.cake.each, `seed ${seed}: cake at ${s}`);
    }
    assert.deepEqual(v.cake.pieces, [], `seed ${seed}: pieces left on the cake`);
    assert.ok(v.ate, `seed ${seed}: nobody ate`);
    assert.ok(v.visitors.length >= 1 && v.roles.every((r) => !r.startsWith('visitor')), `seed ${seed}: visitors`);
    assert.ok(r.events.includes('lay-table.plates') && r.events.includes('lay-table.doorbell'), `seed ${seed}: ${r.events}`);
  }
  assert.equal(events.size, activity.events.length, [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['N12:apply', 'N12:do', 'N15:apply', 'N16:apply', 'N19:apply', 'N5:do', 'N6:predict', 'N8-same:recognize', 'N9-more:apply', 'S3:check', 'S3:do', 'S4:recognize']);
});

test('the plates the child brings stay on the table until somebody counts them', async () => {
  let back = 0;
  for (let seed = 1; seed <= 60; seed++) {
    // The fake child puts out three plates; two are needed.
    const { stage, asked } = await run(seed, { first: 'N5-3:do', guests: 0, table: 3 });
    if (!asked.includes('N5-3:do')) continue;
    assert.ok(said(stage).includes('One plate is left over. It goes back.'), `seed ${seed}`);
    back += 1;
  }
  assert.ok(back > 0);
});

test('a spoon laid on the left stays there until somebody goes round the table', async () => {
  // The child lays every spoon on the left of its plate.
  const left = (spec, first) => {
    if (spec.kind !== 'feed' || !spec.targets().some((t) => t.startsWith('spot-'))) return first(spec);
    return (async () => {
      while (!spec.until()) await spec.onFeed(spec.things()[0], spec.targets().find((t) => t.startsWith('spot-l-')));
      return true;
    })();
  };
  let moved = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked } = await run(seed, { first: 'S3:do', age: 6, answer: left });
    if (!asked.includes('S3:do')) continue;
    const text = said(stage);
    const i = text.indexOf('This spoon is on the left.');
    assert.ok(i > 0 && text.slice(0, i).includes("Let's check."), `seed ${seed}`);
    moved += 1;
  }
  assert.ok(moved > 0);
});

test('a wrong number of plates at the door plays out: somebody counts them and fetches or takes back', async () => {
  let counted = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked } = await run(seed, { first: 'N9-more-5:apply', answer: WRONG, age: 5, table: 4 });
    if (!asked.includes('N9-more-5:apply')) continue;
    const text = said(stage);
    if (text.some((t) => /plates? (is|are) left over|still missing/.test(t))) counted += 1;
  }
  assert.ok(counted > 0, 'nobody counted the plates');
});

test('the player\'s character only asks, says "Let\'s check." or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 60; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang, answer: seed % 2 ? WRONG : undefined });
      stage.log.forEach((l, i) => {
        if (!l.text || l.character !== player) return;
        const afterAnswer = stage.log.slice(0, i).reverse().find((x) => x.text || x.answer)?.answer;
        if (afterAnswer || ["Let's check.", 'Das prüfen wir.'].includes(l.text) || /\?$/.test(l.text)) return;
        assert.fail(`seed ${seed}: the player's character said "${l.text}"`);
      });
    }
  }
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 90; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|plates?|chairs?|spoons?|pieces?|right|left)\b|\b1 sitzen\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
