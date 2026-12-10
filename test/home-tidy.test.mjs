// The three stations of the bedroom (14a the floor free to play, 14b hide and seek, 14c the shape box) played
// through the visit runner with a fake stage: every event is staged, visits end with every toy in the box of its
// kind, the blocks in the shape box, the ball and the teddy in their places and the one who hid found again; a
// toy in a wrong box gets the levels down (the guest asks, then Piko puts one in and the child shows the next);
// hide and seek counts to ten together and offers two places after a wrong look; every answer plays out, the
// player's character only asks, and the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/tidy-room.js';
import hideSeek from '../src/stations/home/hide-seek.js';
import shapeBox from '../src/stations/home/shape-box.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/tidy-phrasings.js';
import { LINES } from '../src/stations/home/tidy-lines.js';
import { homeBackdrop } from '../src/stage/backdrops/home.js';
import { thingPicture, TOY_KINDS } from '../src/stage/things.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { startsCheck } from './helpers/reaction.mjs';

const ROOM = ['tidy-room', 'hide-seek', 'shape-box'];
const SCRIPT = { 'tidy-room': script, 'hide-seek': hideSeek, 'shape-box': shapeBox };
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { act = ROOM[seed % 3], age = 3 + (seed % 4), answer, lang = 'en', guests = seed % 2, first = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const activity = model.activity[act], sm = stateModels.find((x) => x.activity === act), script = SCRIPT[act];
    const all = activity.events.flatMap((e) => e.questions).map((q) => [random(), q]).sort((a, b) => a[0] - b[0]).map(([, q]) => q);
    Object.assign(p, {
      activity: act, group: GROUP(age), most: 5, anchorQuestions: [], setup: { ...p.setup, guests },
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

test('the three stations of the bedroom are scripts of home, and every event stages its questions', () => {
  for (const act of ROOM) {
    assert.equal(SCRIPTS[act], SCRIPT[act]);
    assert.ok(model.station.home.setup.activities.includes(act), act);
    for (const e of model.activity[act].events) {
      const scene = SCRIPT[act].events[e.id];
      assert.ok(scene, `no scene for ${e.id}`);
      for (const q of e.questions) assert.ok(scene.questions?.[model.question[q].type], `${e.id}: ${q} is not staged`);
    }
  }
});

test('the own wording follows the rules, and every line is there in every language', () => {
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'tidy-room', TERMS), []);
  const keys = Object.keys(LINES.en).sort();
  for (const [code, lines] of Object.entries(LINES)) assert.deepEqual(Object.keys(lines).sort(), keys, code);
});

test('the kids room has the toy boxes, the shape box, the loft bed and four hiding places', () => {
  const b = homeBackdrop('bedroom');
  for (const p of ['room:piko', 'room:guest', 'box:0', 'box:2', 'toy:0', 'toy:8', 'shapes', 'block:0', 'block:3', 'ball', 'teddy', 'ball:under', 'ball:on', 'ball:next',
    'teddy:between', 'teddy:front', 'teddy:end', 'hide:curtain', 'hide:chest', 'hide:tent', 'hide:bed', 'seek:curtain', 'seek:chest', 'seek:tent', 'seek:bed', 'hideout:chest']) assert.ok(b.place(p, b.layout), p);
  for (const p of ['box:3', 'toy:9', 'block:4', 'room:visitor0', 'ball:over', 'hide:door', 'hide:wardrobe', 'seek:door']) assert.equal(b.place(p, b.layout), null, p);
  // The ball under the bed lies lower than the ball on it; the teddy in front of the pillows lower than between them.
  assert.ok(b.place('ball:under', b.layout).y > b.place('ball:on', b.layout).y);
  assert.ok(b.place('teddy:front', b.layout).y > b.place('teddy:between', b.layout).y);
  const { world, front } = b.paint(b.layout);
  assert.ok(world.length > 1000 && front.length > 1000);
  // As in Eulentour: the girl's room (also without a sex given) or the boy's room, with other toys and colours.
  const boy = homeBackdrop('bedroom', { boy: true });
  assert.notEqual(boy.paint(boy.layout).world, world);
  assert.notEqual(boy.paint(boy.layout).front, front);
  assert.ok(!/undefined|NaN/.test(world + front + boy.paint(boy.layout).world + boy.paint(boy.layout).front));
  for (const k of TOY_KINDS.keys()) assert.ok(thingPicture('toy', k * 10).length > 50 && thingPicture('toybox', k).length > 50);
  assert.notEqual(thingPicture('block', 1), thingPicture('block', 11));
});

test('300 visits end with everything in its place and the one who hid found again', async () => {
  const asked = new Set(), events = new Set();
  let hid = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const r = await run(seed, { answer: seed % 3 === 0 ? WRONG : undefined });
    assert.ok(r.asked.length <= r.plan.most);
    for (const q of r.asked) asked.add(model.question[q].type);
    for (const e of r.events) events.add(e);
    const v = r.after;
    assert.equal(v.toys.length, ['little', 'middle'].includes(r.plan.group) ? 6 : 9, `seed ${seed}: toys`);
    for (const t of v.toys) assert.equal(v.kinds[t.box], t.kind, `seed ${seed}: a ${TOY_KINDS[t.kind]} in the wrong box`);
    assert.ok(v.blocks.every((b) => b.in || b.lost), `seed ${seed}: blocks`);
    // From 5 the block with four corners is lost in the shape box, and the two halves fill its hole.
    assert.equal(v.blocks[2].lost, r.plan.activity === 'shape-box' && !['little', 'middle'].includes(r.plan.group), `seed ${seed}: lost`);
    if (v.blocks[2].lost) assert.ok(v.halves.every(Boolean), `seed ${seed}: halves`);
    assert.notEqual(v.ball, 'floor', `seed ${seed}: ball`);
    assert.notEqual(v.teddy, 'floor', `seed ${seed}: teddy`);
    if (v.hider) { hid += 1; assert.ok(v.found && v.roles.includes(v.hider), `seed ${seed}: ${v.hider} still hidden`); }
    assert.equal(r.events[0], { 'tidy-room': 'tidy-room.toys', 'hide-seek': r.events[0], 'shape-box': 'shape-box.shapes' }[r.plan.activity]);
    if (r.plan.activity === 'hide-seek') assert.ok(r.events.includes('hide-seek.hide'), `seed ${seed}: no hide and seek`);
  }
  assert.ok(hid > 30, `${hid} games of hide and seek`);
  assert.equal(events.size, ROOM.reduce((n, a) => n + model.activity[a].events.length, 0), [...events].join(', '));
  assert.deepEqual([...asked].sort(), ['P1:do', 'P1:recognize', 'S1:do', 'S1:recognize', 'S2:check', 'S2:do', 'S2:recognize', 'S4:recognize', 'S5:check', 'S5:do', 'S6:predict']);
});

test('toys in a wrong box: the guest asks where it goes, then Piko puts one in and the child shows the next', async () => {
  let moved = 0;
  for (let seed = 1; seed <= 40; seed++) {
    // The fake child puts every toy into the first box.
    const { stage, asked, after } = await run(seed, { act: 'tidy-room', guests: 1, first: 'P1:do', answer: (spec, first) => (spec.kind === 'pick' ? spec.ids.find((id) => id !== 'box-0') ?? spec.ids[0] : first(spec)) });
    if (!asked.includes('P1:do')) continue;
    const lines = stage.log.filter((l) => l.text), text = lines.map((l) => l.text);
    // Level 1: the guest asks; level 2: Piko puts one in, and the child shows the box for the next.
    const ask = lines.findIndex((l) => /^(Where does this go\?|Hmm\. Where does this one go\?)$/.test(l.text));
    assert.ok(ask > 0 && !['piko', PLAYERS[seed % 4]].includes(lines[ask].character), `seed ${seed}: the guest asks`);
    const i = text.findIndex((t, k) => k > ask && / goes with the /.test(t));
    assert.ok(i > ask && lines[i].character === 'piko' && text.slice(ask, i).some(startsCheck), `seed ${seed}: Piko puts one in`);
    assert.ok(text.slice(i).some((t) => /^(And this one\?|And where does this go\?)$/.test(t)), `seed ${seed}: the child the next`);
    for (const t of after.toys) assert.equal(after.kinds[t.box], t.kind, `seed ${seed}`);
    moved += 1;
  }
  assert.ok(moved > 0);
});

test('the shape box: a block that does not fit stays on top, the guest says so, the child tries another, then Piko says the hole', async () => {
  let tried = 0, turned = 0;
  for (let seed = 1; seed <= 80; seed++) {
    // The fake child always picks the first block: often one that does not fit.
    const off = (spec, first) => (spec.kind === 'pick' ? spec.ids[0] : first(spec));
    const { stage, asked } = await run(seed, { act: 'shape-box', guests: 1, first: 'S4:recognize', answer: off });
    if (!asked.includes('S4:recognize')) continue;
    const lines = stage.log.filter((l) => l.text), text = lines.map((l) => l.text);
    const no = lines.findIndex((l) => /^(That doesn't fit\.|Hmm, that doesn't fit\.)$/.test(l.text));
    if (no < 0) continue;
    assert.ok(!['piko', PLAYERS[seed % 4]].includes(lines[no].character), `seed ${seed}: the guest says it`);
    if (text.some((t) => /^(I'll turn it once\.|Look, I'll turn it round once\.)$/.test(t))) turned += 1;
    tried += 1;
  }
  assert.ok(tried > 10 && turned > 0, `tried ${tried}, turned ${turned}`);
});

test('from 5 two triangles fill the hole of the lost block, and a wrong claim of the guest is named once it is seen', async () => {
  let played = 0, named = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked, after } = await run(seed, { act: 'shape-box', age: 5 + (seed % 2), guests: 1, first: seed % 2 ? 'S5:do' : 'S5:check', answer: seed % 3 ? undefined : WRONG });
    assert.ok(after.blocks[2].lost && after.halves.every(Boolean), `seed ${seed}`);
    if (!asked.some((q) => q.startsWith('S5'))) continue;
    const text = said(stage);
    assert.ok(text.some((t) => /^(Two triangles together make a square\.|The two triangles together fill the hole with four corners\.)$/.test(t)), `seed ${seed}`);
    if (text.includes('Triangles never fit into the hole with four corners.')) { assert.ok(text.some((t) => /they do fit together|Together they fit/.test(t)), `seed ${seed}`); named += 1; }
    played += 1;
  }
  assert.ok(played > 20 && named > 0, `played ${played}, named ${named}`);
});

test('in hide and seek we count to ten together, look where the child points first, then offer two places', async () => {
  let looked = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { stage, asked, after } = await run(seed, { act: 'hide-seek', answer: WRONG, age: 5, guests: 1 });
    const q = asked.find((x) => /^S[12]:recognize$/.test(x));
    if (!q || !after.hider) continue;
    const text = said(stage);
    const pointed = stage.log.filter((l) => l.answer === 'pick').length;
    if (text.includes("There's nobody here.") || text.includes('Hee hee. Not there!')) {
      looked += 1;
      assert.ok(text.some((t) => /^Where else can .+ be\? .+ or .+\?$/.test(t)), `seed ${seed}: two places`);
    }
    assert.ok(text.includes('Ten. Coming!'), `seed ${seed}: we count to ten`);
    assert.ok(pointed > 0);
  }
  assert.ok(looked > 0, 'nobody looked in the wrong place');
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

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 90; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|Let us|box|toys?|block|ball|bed|under|behind)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
