// The spoon on the right (13b) played through the visit runner with a fake stage: the event is staged, every visit
// ends with every spoon on the right and the soup eaten, a spoon laid on the left stays until it is seen, then the
// guest asks where the spoon goes and Piko shows the right side, and if one is still on the left Piko moves one
// first and the child the next. The guest names its own mistake once it is seen; the player's character only
// asks; the German is German.
import test from 'node:test';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/home/lay-spoons.js';
import { SCRIPTS } from '../src/stations/home/index.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { seeded } from '../tools/simulate.mjs';
import { startsCheck } from './helpers/reaction.mjs';

const sm = stateModels.find((s) => s.activity === 'lay-spoons');
const activity = model.activity['lay-spoons'];
const GROUP = (age) => (age < 4 ? 'little' : age < 5 ? 'middle' : age < 6 ? 'big' : 'school');
const PLAYERS = ['fox', 'mouse', 'bear', 'cat'];

async function run(seed, { age = 3 + (seed % 4), answer, lang = 'en', first = null, player = PLAYERS[seed % 4], table = 4 + (seed % 2) } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed);
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['home'], random });
    const all = activity.events.flatMap((e) => e.questions);
    Object.assign(p, {
      activity: 'lay-spoons', group: GROUP(age), most: 5, anchorQuestions: [], task: null,
      setup: { ...p.setup, guests: 1, table }, questions: first ? [first, ...all.filter((q) => q !== first)] : all,
    });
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
// The child lays every spoon on the left of its plate, every time it may.
const LEFT = (spec, first) => {
  if (spec.kind !== 'feed' || !spec.targets().some((t) => t.startsWith('spot-'))) return WRONG(spec, first);
  return (async () => {
    while (!spec.until()) await spec.onFeed(spec.things()[0], spec.targets().find((t) => t.startsWith('spot-l-')));
    return true;
  })();
};

test('the spoon on the right is a script of home, its own activity, and the event stages its questions', () => {
  assert.equal(SCRIPTS['lay-spoons'], script);
  assert.ok(model.station.home.setup.activities.includes('lay-spoons'));
  for (const e of activity.events) for (const q of e.questions) assert.ok(script.events[e.id]?.questions?.[model.question[q].type], `${e.id}: ${q}`);
  assert.ok(!model.activity['lay-table'].events.some((e) => e.questions.some((q) => q.startsWith('S3'))), 'the spoons left eating at home');
});

test('every visit asks about the spoons and ends with every spoon on the right and the soup eaten', async () => {
  const asked = new Set();
  for (let seed = 1; seed <= 120; seed++) {
    const r = await run(seed, { first: seed % 2 ? 'S3:do' : 'S3:check', answer: [undefined, WRONG, LEFT][seed % 3] });
    for (const q of r.asked) asked.add(q);
    const v = r.after;
    assert.equal(v.plates, v.total, `seed ${seed}`);
    for (const s of [2, 1, 3, 0, 4].slice(0, v.total)) assert.equal(v.spoon[s]?.side, 'r', `seed ${seed}: spoon at ${s}`);
    assert.ok(v.ate, `seed ${seed}: nobody ate`);
  }
  assert.deepEqual([...asked].sort(), ['S3:check', 'S3:do']);
});

test('spoons laid on the left: the guest asks, Piko shows the right side, then Piko moves one and the child the next', async () => {
  let seen = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { stage, asked } = await run(seed, { first: 'S3:do', answer: LEFT });
    if (!asked.includes('S3:do')) continue;
    const lines = said(stage), text = lines.map((l) => l.text);
    const ask = lines.findIndex((l) => /^(Where does the spoon go again\?|Which side does the spoon go on\?)$/.test(l.text));
    assert.ok(ask >= 0 && lines[ask].character !== 'piko', `seed ${seed}: the guest asks`);
    const show = lines.findIndex((l) => /^(Right is here|The spoon goes to the right of the plate\. Right is here)/.test(l.text));
    assert.ok(show > ask && lines[show].character === 'piko', `seed ${seed}: Piko shows the right side`);
    const one = lines.findIndex((l) => /move this one to the right|put this one to the right/.test(l.text));
    assert.ok(one > show && lines[one].character === 'piko' && text.slice(show, one).some(startsCheck), `seed ${seed}: Piko moves one`);
    assert.ok(text.slice(one).some((t) => /^(And this one\?|And where does this one go\?)$/.test(t)), `seed ${seed}: the child the next`);
    seen += 1;
  }
  assert.ok(seen > 20, `seen ${seen}`);
});

test('the guest lays a spoon on the left and says all are right: once it is seen, the guest names it', async () => {
  let named = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { stage, asked } = await run(seed, { first: 'S3:check', answer: WRONG });
    if (!asked.includes('S3:check')) continue;
    const lines = said(stage);
    const left = lines.findIndex((l) => l.text === 'This spoon is on the left.');
    const mine = lines.findIndex((l) => /wrong side|that one was on the left/.test(l.text));
    if (left < 0) { assert.equal(mine, -1, `seed ${seed}`); continue; }
    assert.ok(mine > left && lines[mine].character === r(stage), `seed ${seed}`);
    named += 1;
  }
  assert.ok(named > 5, `named ${named}`);
  function r(stage) { return stage.log.find((l) => l.text && /wrong side|that one was on the left/.test(l.text)).character; }
});

test('the player\'s character only asks, or says the child\'s answer', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const lang of ['en', 'de']) {
      const { stage, player } = await run(seed, { lang, answer: [undefined, WRONG, LEFT][seed % 3] });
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
    const { stage } = await run(seed, { lang: 'de', answer: [undefined, WRONG, LEFT][seed % 3] });
    for (const l of said(stage)) assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|NaN|\b(the|is|are|spoons?|right|left)\b/, `seed ${seed}: "${l.text}"`);
  }
});
