// What comes first when baking (12a) played through the visit runner with a fake stage: the event is staged, the
// cake is baked at the end, an order that does not fit is tried (the tin is still empty) and the guest says what it
// sees, Piko then does the first step and always says the whole order, the player's character only asks, and the
// German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model, checkOwnPhrasings } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/bake-order.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import PHRASINGS, { TERMS } from '../src/stations/home/order-phrasings.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'bake-order');
const activity = model.activity['bake-order'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];
const ORDER = ['First we get the eggs.', 'Then we stir the dough in the bowl.', 'At the end the cake bakes in the oven.'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', first = null, player = PLAYERS[seed % 4] } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions);
    Object.assign(p, { activity: 'bake-order', group: GROUP(age), most: 5, anchorQuestions: [], task: null, setup: { ...p.setup, guests: 1 }, questions: first ? [first, ...all.filter((q) => q !== first)] : all });
    const stage = fakeStage({ answer });
    let after = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); after = { ...ctx.v }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player, guest: player === 'bear' ? 'hedgehog' : 'bear' }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, plan: p, stage, after, player };
  } finally {
    setLanguage('en');
  }
}
const said = (stage) => stage.log.filter((l) => l.text);
const WRONG = (spec, first) => (spec.kind === 'yesno' ? false : spec.kind === 'pick' ? spec.ids.at(-1) : first(spec));

test('what comes first is a script of home, its own activity, and the event stages its questions', () => {
  assert.equal(SCRIPTS['bake-order'], script);
  assert.ok(model.station.home.setup.activities.includes('bake-order'));
  for (const e of activity.events) for (const q of e.questions) assert.ok(script.events[e.id]?.questions?.[model.question[q].type], `${e.id}: ${q}`);
  assert.ok(!model.activity['bake-cake'].events.some((e) => e.questions.some((q) => q.startsWith('M6'))), 'what comes first left the eggs');
  assert.deepEqual(checkOwnPhrasings(model, PHRASINGS, 'bake-order', TERMS), []);
});

test('every visit asks about the order, ends with Piko saying the whole order, and bakes the cake', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 90; seed++) {
    const r = await run(seed, { first: ['M6:recognize', 'M6:predict', 'M6:check'][seed % 3], answer: seed % 2 ? WRONG : undefined, lang: seed % 5 ? 'en' : 'de' });
    for (const q of r.asked) asked.add(q);
    assert.ok(r.after.baking && r.after.cleared, `seed ${seed}: the cake was not baked`);
    if (seed % 5 === 0) continue;
    const lines = said(r.stage);
    const i = lines.findIndex((l) => l.text === ORDER[0] && lines[lines.indexOf(l) + 1]?.text === ORDER[1]);
    assert.ok(i >= 0 && lines[i + 2].text === ORDER[2] && lines[i].character === 'piko', `seed ${seed}`);
  }
  assert.deepEqual([...asked].sort(), ['M6:check', 'M6:predict', 'M6:recognize']);
});

test('baking first is tried: the guest sees the tin is empty, and Piko does the first step', async () => {
  let tried = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const r = await run(seed, { first: 'M6:recognize', answer: WRONG });
    if (!r.asked.includes('M6:recognize')) continue;
    const lines = said(r.stage);
    const i = lines.findIndex((l) => /tin is still empty|nothing in the tin/.test(l.text));
    assert.ok(i >= 0, `seed ${seed}`);
    assert.notEqual(lines[i].character, 'piko', `seed ${seed}: the guest sees it`);
    assert.ok(lines.slice(i).some((l) => /^(And what comes next\?|What do we do after that\?)$/.test(l.text)), `seed ${seed}`);
    tried += 1;
  }
  assert.ok(tried > 20, `tried ${tried}`);
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const { stage } = await run(seed, { lang: 'de', answer: seed % 2 ? WRONG : undefined });
    for (const l of said(stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|eggs?|oven|first)\b/, `seed ${seed}: "${l.text}"`);
  }
});
