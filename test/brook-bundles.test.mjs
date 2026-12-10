// A long piece of railing is missing (station 7c, railing-bundles.js): which bundle fits again and again? The
// bundle the child picks, or the guest's after its claim, is laid in from the left; a wrong one is noticed by the
// guest, its slats come out again, the right one is laid in, and Piko says the result after every answer. The
// railing is whole before going across.
import test from 'node:test';
import { plain } from '../src/stage/pointer.js';
import assert from 'node:assert/strict';
import { model } from '../content/model/index.js';
import stateModels from '../content/model/states/index.js';
import { plan } from '../src/core/controller.js';
import { playVisit } from '../src/play/visit.js';
import { setLanguage } from '../src/core/languages.js';
import script from '../src/stations/brook/railing-bundles.js';
import { SCRIPTS } from '../src/stations/brook/index.js';
import { LINES } from '../src/stations/brook/lines.js';
import { fakeStage } from './helpers/fake-stage.mjs';
import { takenUp } from './helpers/reaction.mjs';
import { seeded } from '../tools/simulate.mjs';

const sm = stateModels.find((s) => s.activity === 'railing-bundles');
const activity = model.activity['railing-bundles'];
const ALL = activity.events.flatMap((e) => e.questions);
const EN = LINES.en;
const GUEST = 'bear';

async function visit(seed, { first = null, lang = 'en' } = {}) {
  setLanguage(lang);
  try {
    const random = seeded(seed), r0 = seeded(seed * 7 + 3);
    const age = 6;
    const p = plan(model, { age, anchors: {}, knowledge: {} }, { stations: ['brook'], random });
    Object.assign(p, {
      activity: 'railing-bundles', group: 'school', most: 5, anchorQuestions: [], setup: { ...p.setup, guests: 1, range: 3 },
      questions: first ? [first, ...ALL.filter((q) => q !== first)] : [...ALL],
    });
    const answer = (spec, f) => (spec.kind === 'yesno' ? r0() < 0.5 : spec.kind === 'pick' ? spec.ids[Math.floor(r0() * spec.ids.length)] : f(spec));
    const stage = fakeStage({ answer });
    let railing = null;
    const watched = { ...script, end: async (ctx) => { await script.end(ctx); railing = { want: ctx.bridge.want, have: ctx.bridge.have.map((id) => (id ? ctx.bridge.colour[id] : null)) }; } };
    const r = await playVisit({ model, sm, plan: p, script: watched, stage, cast: { player: 'fox', guest: GUEST }, state: { profile: { age } }, day: '2027-01-01', random });
    return { ...r, stage, railing, said: stage.log.filter((l) => l.text || l.answer) };
  } finally {
    setLanguage('en');
  }
}

test('the brook plays the bundles, and its event stages its questions', () => {
  assert.equal(SCRIPTS['railing-bundles'], script);
  assert.ok(model.station.brook.setup.activities.includes('railing-bundles'));
  for (const e of activity.events) for (const q of e.questions) assert.ok(script.events[e.id]?.questions?.[model.question[q].type], `${e.id}: ${q}`);
});

test('the bundle is laid in; a wrong one is noticed by the guest, taken out, and the result is said after every answer', async () => {
  let wrong = 0, checks = 0;
  for (const t of ['P7:recognize', 'P7:check']) {
    for (let seed = 1; seed <= 60; seed++) {
      const first = ALL.find((q) => model.question[q].type === t);
      const { said, asked, railing, stage } = await visit(seed, { first });
      checks += takenUp(stage.log, { seed });
      assert.deepEqual(railing.have, railing.want, `${t} seed ${seed}: the railing is not whole`);
      if (!asked.includes(first)) continue;
      const text = said.map((l) => l.text);
      assert.ok(EN.bundlesLong.includes(text.find((x) => EN.bundlesLong.includes(x))), `${t} seed ${seed}: no reason`);
      const answered = said.findIndex((l) => ['pick', 'yesno'].includes(l.answer));
      const lay = text.findIndex((x, k) => k > answered && EN.layAlong.includes(x));
      assert.ok(lay > answered, `${t} seed ${seed}: not laid in`);
      const result = text.findIndex((x, k) => k > lay && /, and again, and again\. The railing is whole\.$/.test(x ?? ''));
      assert.ok(result > lay, `${t} seed ${seed}: no result`);
      assert.equal(said[result].character, 'piko');
      const notice = text.findIndex((x) => EN.noticeBundle.includes(x));
      if (notice < 0) continue;
      wrong += 1;
      assert.equal(said[notice].character, GUEST);
      assert.ok(notice < result && EN.outAgain.includes(text[notice + 1]) && text[notice + 2] === plain(EN.layRight), `${t} seed ${seed}: ${text.slice(notice, result + 1).join(' | ')}`);
    }
  }
  assert.ok(wrong > 10 && checks > 0, `wrong ${wrong}, checks ${checks}`);
});

test('in German everything said is German, with no placeholder left', async () => {
  for (let seed = 1; seed <= 40; seed++) {
    const { stage } = await visit(seed, { lang: 'de' });
    for (const l of stage.log.filter((x) => x.text)) {
      assert.doesNotMatch(l.text, /\{|\}|undefined|\[object|\b(the|is|again|slats?|red|blue|yellow|purple)\b/, `seed ${seed}: "${l.text}"`);
    }
  }
});
